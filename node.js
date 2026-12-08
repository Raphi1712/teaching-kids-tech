
const http = require('http');
const crypto = require('crypto');
const { Pool } = require('pg');

const PORT = process.env.PORT || 3000;

// ===== Datenbank (Neon/PostgreSQL) fuer Login und gespeicherten Code =====
// DATABASE_URL steht in den Environment-Variablen auf Render, nie im Code.
const db = process.env.DATABASE_URL ? new Pool({ connectionString: process.env.DATABASE_URL }) : null;
// Neon schliesst ungenutzte Verbindungen nach ein paar Minuten. Ohne diesen Handler wuerde der ganze Server abstuerzen.
if (db) db.on('error', (error) => console.error('Datenbank-Verbindung getrennt:', error.message));

// Tabellen beim Start anlegen, falls es sie noch nicht gibt.
// Klassen legt die Lehrkraft im Neon SQL Editor an:
//   INSERT INTO classes (name, class_code) VALUES ('6b', 'KLASSE-6B');
const SCHEMA = `
CREATE TABLE IF NOT EXISTS classes (
	id         SERIAL PRIMARY KEY,
	name       TEXT NOT NULL,
	class_code TEXT UNIQUE NOT NULL
);
CREATE TABLE IF NOT EXISTS students (
	id           SERIAL PRIMARY KEY,
	class_id     INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
	display_name TEXT NOT NULL,
	pin_hash     TEXT NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS students_name_per_class ON students (class_id, lower(display_name));
CREATE TABLE IF NOT EXISTS sessions (
	token_hash TEXT PRIMARY KEY,
	student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
	created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS progress (
	student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
	level_id   TEXT NOT NULL,
	code       TEXT NOT NULL,
	updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
	PRIMARY KEY (student_id, level_id)
);`;

// Einmal pro Serverstart; schlaegt es fehl (Datenbank kurz nicht erreichbar), beim naechsten Aufruf erneut versuchen
let schemaReady = null;
function ensureSchema() {
	if (!schemaReady) {
		schemaReady = db.query(SCHEMA).catch((error) => {
			schemaReady = null;
			throw error;
		});
	}
	return schemaReady;
}

// PIN nie im Klartext speichern: scrypt mit zufaelligem Salz
function hashPin(pin) {
	const salt = crypto.randomBytes(16).toString('hex');
	return salt + ':' + crypto.scryptSync(pin, salt, 32).toString('hex');
}
function checkPin(pin, stored) {
	const [salt, hash] = stored.split(':');
	return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), crypto.scryptSync(pin, salt, 32));
}
const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

// Nach 5 falschen PINs ist das Konto 5 Minuten gesperrt (Raten verhindern)
const failedLogins = new Map();

function sendJson(res, status, data) {
	res.writeHead(status, {
		'Content-Type': 'application/json; charset=utf-8',
		'Access-Control-Allow-Origin': '*',
	});
	res.end(JSON.stringify(data));
}

function readJson(req) {
	return new Promise((resolve, reject) => {
		let body = '';
		req.on('data', (chunk) => {
			body += chunk;
			if (body.length > 500000) {
				reject(new Error('too large'));
				req.destroy();
			}
		});
		req.on('end', () => {
			try {
				resolve(body ? JSON.parse(body) : {});
			} catch (error) {
				reject(error);
			}
		});
	});
}

// Angemeldeten Schueler aus "Authorization: Bearer <token>" holen (Login gilt 90 Tage)
async function getStudent(req) {
	const token = (req.headers.authorization || '').replace(/^Bearer /, '');
	if (!token) return null;
	const result = await db.query(
		`SELECT student_id FROM sessions WHERE token_hash = $1 AND created_at > now() - interval '90 days'`,
		[hashToken(token)]
	);
	return result.rows[0] ? result.rows[0].student_id : null;
}

// Anmelden mit Klassencode, Name und 4-stelliger PIN.
// Gibt es den Namen in der Klasse noch nicht, wird das Konto mit dieser PIN neu angelegt.
async function login(req, res) {
	const data = await readJson(req);
	const classCode = String(data.classCode || '').trim();
	const name = String(data.name || '').trim().replace(/\s+/g, ' ');
	const pin = String(data.pin || '');
	if (!classCode || !name || name.length > 40 || !/^\d{4}$/.test(pin)) {
		return sendJson(res, 400, { error: 'invalid' });
	}

	const classResult = await db.query('SELECT id, name FROM classes WHERE upper(class_code) = upper($1)', [classCode]);
	const schoolClass = classResult.rows[0];
	if (!schoolClass) {
		return sendJson(res, 404, { error: 'class' });
	}

	const lockKey = schoolClass.id + ':' + name.toLowerCase();
	const lock = failedLogins.get(lockKey);
	if (lock && lock.until > Date.now()) {
		return sendJson(res, 429, { error: 'locked' });
	}

	let created = false;
	let student = (await db.query(
		'SELECT id, display_name, pin_hash FROM students WHERE class_id = $1 AND lower(display_name) = lower($2)',
		[schoolClass.id, name]
	)).rows[0];
	if (!student) {
		student = (await db.query(
			'INSERT INTO students (class_id, display_name, pin_hash) VALUES ($1, $2, $3) RETURNING id, display_name',
			[schoolClass.id, name, hashPin(pin)]
		)).rows[0];
		created = true;
	} else if (!checkPin(pin, student.pin_hash)) {
		const fails = (lock ? lock.fails : 0) + 1;
		failedLogins.set(lockKey, { fails, until: fails >= 5 ? Date.now() + 5 * 60 * 1000 : 0 });
		return sendJson(res, 401, { error: 'pin' });
	}
	failedLogins.delete(lockKey);

	const token = crypto.randomBytes(32).toString('hex');
	await db.query('INSERT INTO sessions (token_hash, student_id) VALUES ($1, $2)', [hashToken(token), student.id]);
	sendJson(res, 200, { token, studentId: student.id, name: student.display_name, className: schoolClass.name, created });
}

// Login, Abmelden und gespeicherter Code pro Level
async function handleAccountRoute(req, res, url) {
	if (!db) {
		return sendJson(res, 503, { error: 'no database' });
	}
	await ensureSchema();
	if (req.method === 'POST' && url.pathname === '/api/login') {
		return login(req, res);
	}

	const studentId = await getStudent(req);
	if (!studentId) {
		return sendJson(res, 401, { error: 'login' });
	}

	if (req.method === 'POST' && url.pathname === '/api/logout') {
		const token = req.headers.authorization.replace(/^Bearer /, '');
		await db.query('DELETE FROM sessions WHERE token_hash = $1', [hashToken(token)]);
		return sendJson(res, 200, { ok: true });
	}
	if (req.method === 'GET' && url.pathname === '/api/progress') {
		const result = await db.query(
			'SELECT code FROM progress WHERE student_id = $1 AND level_id = $2',
			[studentId, url.searchParams.get('level') || '']
		);
		return sendJson(res, 200, { code: result.rows[0] ? result.rows[0].code : null });
	}
	if (req.method === 'PUT' && url.pathname === '/api/progress') {
		const data = await readJson(req);
		if (typeof data.level !== 'string' || typeof data.code !== 'string') {
			return sendJson(res, 400, { error: 'invalid' });
		}
		await db.query(
			`INSERT INTO progress (student_id, level_id, code, updated_at) VALUES ($1, $2, $3, now())
			 ON CONFLICT (student_id, level_id) DO UPDATE SET code = EXCLUDED.code, updated_at = now()`,
			[studentId, data.level, data.code]
		);
		return sendJson(res, 200, { ok: true });
	}
	sendJson(res, 404, { error: 'Route nicht gefunden' });
}

const server = http.createServer((req, res) => {

	console.log('OPTIONS request received');
	if (req.method === 'OPTIONS') {
		res.writeHead(204, {
			'Access-Control-Allow-Origin': '*',
			'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
			'Access-Control-Allow-Headers': 'Content-Type, Authorization',
		});
		res.end();
		return;
	}

	const url = new URL(req.url, 'http://localhost');
	if (['/api/login', '/api/logout', '/api/progress'].includes(url.pathname)) {
		handleAccountRoute(req, res, url).catch((error) => {
			console.error('Fehler bei', url.pathname, error.message);
			sendJson(res, 500, { error: 'server' });
		});
		return;
	}

	if (req.method === 'POST' && req.url === '/api/chat') {
		console.log('Anfrage an /api/chat erhalten');
		let body = '';

		req.on('data', (chunk) => {
			body += chunk;
		});

		req.on('end', async () => {

			const data = body ? JSON.parse(body) : {};
			const userMessage = data.message || '';
			const note = typeof data.note === 'string' ? data.note.trim() : '';
			const solution = typeof data.solution === 'string' ? data.solution.trim() : '';
			const currentCode = typeof data.code === 'string' ? data.code.trim() : '';
			const output = typeof data.output === 'string' ? data.output.trim() : ''; 
			const task = typeof data.task === 'string' ? data.output.trim() : ''; 	
			const explaniation = typeof data.explaniation === 'string' ? data.explaniation.trim() : '';
			const messages = [
				{
					role: 'system',
					content: [
						note && `Aufgabenhinweis:\n${note}`,
						output && `Context:\n${data.output}`,
						solution && `Musterlösung des levels:\n${solution}`,
						currentCode && `Aktueller Code:\n${currentCode}`,
						task && `Aufgabe:\n${task}`,
						explaniation && `Erklärung:\n${explaniation}`
					].filter(Boolean).join('\n\n')
				},
				{
					role: 'user',
					content: userMessage
				}
			];
			console.log(process.env.OPENROUTER_API_KEY)
			const orRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {

				method: 'POST',
				headers: {
             'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					model: 'openrouter/free',
					messages: messages,
				})
			});

			console.log("OpenRouter status:", orRes.status);
			const orData = await orRes.json();
			console.log('Antwort von OpenRouter:', orData);
			const reply = orData?.choices?.[0]?.message?.content || 'Keine Antwort erhalten';
			console.log('Antwort an Frontend:', reply);
			// 3) Antwort an dein Frontend
			res.writeHead(200, {
				'Content-Type': 'application/json; charset=utf-8',
				'Access-Control-Allow-Origin': '*'
			});
			res.end(JSON.stringify({ reply }));
		});

		return;
	}

	res.writeHead(404, {
		'Content-Type': 'application/json; charset=utf-8',
		'Access-Control-Allow-Origin': '*',
	});
	res.end(JSON.stringify({ error: 'Route nicht gefunden' }));
});

server.listen(PORT, "0.0.0", () => {
	console.log(`Server läuft auf http://localhost:${PORT}`);
});

if (db) {
	ensureSchema()
		.then(() => console.log('Datenbank bereit'))
		.catch((error) => console.error('Datenbank nicht erreichbar:', error.message));
} else {
	console.log('Keine DATABASE_URL gesetzt: Login ist ausgeschaltet, der KI-Chat funktioniert trotzdem');
}
