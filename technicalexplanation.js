let technicalExplanation = {
  "1.1.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen und Methoden.
Verwendung: Eine Zeichenfläche erstellst du so: createCanvas(<Breite>, <Höhe>);. Beispiel: createCanvas(800, 800);. Mit background(<Rot>, <Grün>, <Blau>); färbst du den Hintergrund. Beispiel: background(250, 0, 0); erzeugt Rot.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Dabei färbt background(250, 0, 0); die ganze Zeichenfläche rot.
Wichtige Tipps: setup() läuft nur einmal am Anfang, draw() immer wieder. Jeder Befehl endet mit einem Semikolon. Die drei Werte in background() stehen für Rot, Grün und Blau und gehen jeweils von 0 bis 255. Achte darauf, dass jede geöffnete Klammer { auch wieder mit } geschlossen wird.
`,
  "1.1.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen und Methoden.
Verwendung: Mit nur einem Wert in background(<Helligkeit>); färbst du den Hintergrund grau. Beispiel: background(80); ergibt Dunkelgrau. Eine Ellipse schreibst du so: ellipse(<x-Position>, <y-Position>, <Breite>, <Höhe>);. Beispiel: ellipse(400, 400, 250, 250);. Mit fill(<Rot>, <Grün>, <Blau>); legst du vorher ihre Farbe fest.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(80); den Hintergrund dunkelgrau. Dann legt fill(255, 220, 0); die Farbe Gelb fest und ellipse(400, 400, 250, 250); zeichnet einen gelben Kreis in die Mitte.
Wichtige Tipps: Bei nur einem Wert in background() gilt: 0 ist Schwarz, 255 ist Weiß. Die Mitte der Zeichenfläche liegt bei x = 400 und y = 400. fill() muss vor der Ellipse stehen, damit sie die gewünschte Farbe erhält. Sind Breite und Höhe gleich, entsteht ein Kreis.
`,
  "1.1.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen und Methoden.
Verwendung: Einen Kreis schreibst du so: circle(<x-Position>, <y-Position>, <Durchmesser>);. Ein Rechteck erstellst du mit rect(<x>, <y>, <Breite>, <Höhe>);. Text schreibst du mit text("<Text>", <x>, <y>); und die Schriftgröße legst du vorher mit textSize(<Größe>); fest. Beispiel: textSize(64);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(180, 220, 255); den Hintergrund hellblau. Anschließend zeichnet das Programm eine gelbe Sonne, eine orange Bodenfläche und den dunklen Text „Hallo, p5!“.
Wichtige Tipps: Bei rect() geben die ersten beiden Werte die linke obere Ecke an. Bei text() muss der Text in Anführungszeichen stehen. textSize() muss vor text() stehen. fill() bestimmt auch die Farbe des Textes, deshalb steht vor dem Text ein dunkles fill(40, 40, 60);.
`,
  "1.2.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen und Methoden.
Verwendung: Ein Rechteck schreibst du so: rect(<x-Position>, <y-Position>, <Breite>, <Höhe>);. Beispiel: rect(90, 250, 180, 300);. Mit fill(<Rot>, <Grün>, <Blau>); legst du vorher seine Farbe fest. Beispiel: fill(255, 0, 0); erzeugt Rot.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(245); den Hintergrund hellgrau. Anschließend zeichnet das Programm nebeneinander ein rotes, ein grünes und ein blaues Rechteck.
Wichtige Tipps: Bei rect() bestimmen die ersten beiden Werte die x- und y-Position. Die letzten beiden Werte legen Breite und Höhe fest. fill() muss vor dem jeweiligen Rechteck stehen, damit es die gewünschte Farbe erhält. Unterschiedliche x-Positionen ordnen die Rechtecke nebeneinander an.
`,
  "1.2.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen und Methoden.
Verwendung: Eine Ellipse schreibst du so: ellipse(<x-Position>, <y-Position>, <Breite>, <Höhe>);. Beispiel: ellipse(200, 280, 200, 200);. Mit fill(<Rot>, <Grün>, <Blau>); legst du vorher ihre Farbe fest. Beispiel: fill(255, 255, 0); erzeugt Gelb.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(40); den Hintergrund dunkelgrau. Anschließend zeichnet das Programm sechs verschiedenfarbige, kreisförmige Ellipsen in zwei Reihen.
Wichtige Tipps: Bei ellipse() bestimmen die ersten beiden Werte die x- und y-Position. Die letzten beiden Werte legen Breite und Höhe fest. Sind Breite und Höhe gleich, entsteht ein Kreis. fill() muss vor der jeweiligen Ellipse stehen, damit sie die gewünschte Farbe erhält.
`,
  "1.2.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen und Methoden.
Verwendung: Ein Dreieck schreibst du so: triangle(<x1>, <y1>, <x2>, <y2>, <x3>, <y3>);. Beispiel: triangle(90, 560, 280, 260, 470, 560);. Die drei x- und y-Werte bestimmen die Eckpunkte. Rechtecke erstellst du mit rect(<x>, <y>, <Breite>, <Höhe>);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(20, 20, 40); den Hintergrund dunkelblau. Anschließend zeichnet das Programm eine grüne Bodenfläche, zwei verschiedenfarbige Berge sowie ein oranges Haus mit einer hellen Tür.
Wichtige Tipps: Bei triangle() bestimmst du die Form mit drei Eckpunkten. Jeder Eckpunkt besteht aus einer x- und einer y-Position. fill() muss vor der jeweiligen Form stehen, damit sie die gewünschte Farbe erhält. Die Methoden werden von oben nach unten ausgeführt, deshalb liegen später gezeichnete Formen vor den früher gezeichneten Formen.
`,
  "1.3.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen und Methoden.
Verwendung: Eine Ellipse schreibst du so: ellipse(<x-Position>, <y-Position>, <Breite>, <Höhe>);. Beispiel: ellipse(120, 120, 90, 90);. Ein Rechteck erstellst du mit rect(<x>, <y>, <Breite>, <Höhe>); und ein Dreieck mit triangle(<x1>, <y1>, <x2>, <y2>, <x3>, <y3>);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(230, 245, 255); den Hintergrund hellblau. Anschließend zeichnet das Programm eine gelbe Sonne, zwei weiße Wolken, eine grüne Bodenfläche sowie ein rotes Haus mit braunem Dach.
Wichtige Tipps: Bei ellipse() bestimmen die ersten beiden Werte die x- und y-Position und die letzten beiden Werte Breite und Höhe. Bei triangle() legst du drei Eckpunkte fest. fill() muss vor der jeweiligen Form stehen. Später gezeichnete Formen liegen vor den früher gezeichneten Formen.
`,
  "1.3.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen und Methoden.
Verwendung: Ein Rechteck schreibst du so: rect(<x-Position>, <y-Position>, <Breite>, <Höhe>);. Beispiel: rect(280, 370, 260, 220);. Eine Ellipse erstellst du mit ellipse(<x>, <y>, <Breite>, <Höhe>); und ein Dreieck mit triangle(<x1>, <y1>, <x2>, <y2>, <x3>, <y3>);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(180, 225, 255); den Hintergrund hellblau. Anschließend zeichnet das Programm eine grüne Bodenfläche, eine gelbe Sonne sowie ein rotes Haus mit braunem Dach, Tür und zwei hellblauen Fenstern.
Wichtige Tipps: Bei rect() bestimmen die ersten beiden Werte die x- und y-Position und die letzten beiden Werte Breite und Höhe. fill() muss vor der jeweiligen Form stehen. Gleiche Größen und passende x-Positionen sorgen dafür, dass die Fenster gleichmäßig angeordnet sind. Später gezeichnete Formen liegen vor den früher gezeichneten Formen.
`,
  "1.3.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen und Methoden.
Verwendung: Ein Rechteck schreibst du so: rect(<x-Position>, <y-Position>, <Breite>, <Höhe>);. Beispiel: rect(260, 390, 300, 200);. Eine Ellipse erstellst du mit ellipse(<x>, <y>, <Breite>, <Höhe>); und ein Dreieck mit triangle(<x1>, <y1>, <x2>, <y2>, <x3>, <y3>);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(165, 220, 255); den Hintergrund hellblau. Anschließend zeichnet das Programm eine grüne Bodenfläche, eine gelbe Sonne, zwei weiße Wolken sowie ein großes rotes und ein kleines gelbes Haus mit Dächern, Türen und Fenstern.
Wichtige Tipps: Bei rect() bestimmen die ersten beiden Werte die x- und y-Position und die letzten beiden Werte Breite und Höhe. Bei ellipse() geben die ersten beiden Werte den Mittelpunkt an. fill() muss vor der jeweiligen Form stehen. Später gezeichnete Formen liegen vor den früher gezeichneten Formen.
`,
  "1.4.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen und Methoden.
Verwendung: Eine Variable schreibst du so: let <Variablenname> = <Wert der Variable>;. Beispiel: let x = 300;. Eine Ellipse schreibst du mit ellipse(<x-Position>, <y-Position>, <Breite>, <Höhe>);. Mit x - 20 und x + 20 kannst du Positionen relativ zur Variable verändern.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(40, 60, 110); den Hintergrund dunkelblau. Anschließend zeichnet das Programm eine helle Bodenfläche und aus drei weißen Ellipsen einen Schneemann. Die Variable x bestimmt seine horizontale Position. Danach werden Augen und eine orange Nase relativ zu x gezeichnet.
Wichtige Tipps: Die Variable x speichert hier die horizontale Position des Schneemanns. Bei ellipse() geben die ersten beiden Werte den Mittelpunkt und die letzten beiden Werte Breite und Höhe an. Mit x - 20 und x + 20 verschiebst du Formen relativ zur Grundposition nach links oder rechts. Ändert sich x, bewegen sich alle davon abhängigen Teile gemeinsam.
`,
  "1.4.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen und Methoden.
Verwendung: Eine Variable schreibst du so: let <Variablenname> = <Wert der Variable>;. Beispiele: let x = 400; und let y = 520;. Mit x - 20, x + 20 oder y - 160 kannst du Positionen relativ zu diesen Variablen verändern.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(40, 60, 110); den Hintergrund dunkelblau. Anschließend zeichnet das Programm Mond und Bodenfläche sowie einen Schneemann. Die Variablen x und y bestimmen seine Grundposition. Kopf, Körper, Augen, Knöpfe, Hut und Nase werden relativ zu diesen beiden Variablen positioniert.
Wichtige Tipps: Die Variable x bestimmt die horizontale und y die vertikale Grundposition des Schneemanns. Bei ellipse() geben die ersten beiden Werte den Mittelpunkt und die letzten beiden Werte Breite und Höhe an. Mit Ausdrücken wie x - 20, x + 20 oder y - 295 verschiebst du einzelne Teile relativ zur Grundposition. Änderst du x oder y, verschieben sich alle davon abhängigen Teile gemeinsam
`,
  "1.4.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen und Methoden.
Verwendung: Eine Variable schreibst du so: let <Variablenname> = <Wert der Variable>;. Beispiele: let x = 400;, let y = 540; und let groesse = 200;. Mit Ausdrücken wie groesse * 0.75 oder y - groesse * 1.3 kannst du Größe und Position relativ zur Variable berechnen.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(40, 60, 110); den Hintergrund dunkelblau. Anschließend zeichnet das Programm Mond und Bodenfläche sowie einen Schneemann. Die Variablen x und y bestimmen seine Grundposition, während groesse die Größe und die Abstände seiner einzelnen Teile beeinflusst.
Wichtige Tipps: Die Variablen x und y bestimmen die Grundposition und groesse dient als gemeinsamer Größenwert. Bei ellipse() geben die ersten beiden Werte den Mittelpunkt und die letzten beiden Werte Breite und Höhe an. Mit Berechnungen wie groesse * 0.75 werden Teile proportional zur Grundgröße verkleinert. Änderst du groesse, verändern sich dadurch auch die davon abhängigen Größen und Positionen gemeinsam.
`,
  "1.5.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen und Methoden.
Verwendung: Mit noStroke(); entfernst du die Umrandung der danach gezeichneten Formen. Eine Ellipse schreibst du so: ellipse(<x-Position>, <y-Position>, <Breite>, <Höhe>);. Beispiel: ellipse(400, 400, 420, 420);. Mit fill(<Rot>, <Grün>, <Blau>); legst du vorher die Füllfarbe fest.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(255, 230, 150); den Hintergrund hellgelb. Anschließend zeichnet das Programm ein Gesicht, zwei weiße Augen, zwei blaue Irisflächen und zwei schwarze Pupillen.
Wichtige Tipps: Bei ellipse() bestimmen die ersten beiden Werte den Mittelpunkt und die letzten beiden Werte Breite und Höhe. fill() muss vor der jeweiligen Ellipse stehen, damit sie die gewünschte Farbe erhält. noStroke() entfernt die Konturen. Später gezeichnete Ellipsen liegen vor den früher gezeichneten Ellipsen.
`,
  "1.5.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen und Methoden.
Verwendung: Mit noStroke(); entfernst du die Umrandung der Formen. Eine Ellipse schreibst du so: ellipse(<x-Position>, <y-Position>, <Breite>, <Höhe>);. Beispiel: ellipse(400, 400, 420, 420);. Ein Dreieck erstellst du mit triangle(<x1>, <y1>, <x2>, <y2>, <x3>, <y3>);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(255, 230, 150); den Hintergrund hellgelb. Anschließend zeichnet das Programm Ohren und Gesicht, danach Augen, Irisflächen, Pupillen, Wangen, Nase und Mund.
Wichtige Tipps: Bei ellipse() bestimmen die ersten beiden Werte den Mittelpunkt und die letzten beiden Werte Breite und Höhe. Bei triangle() legst du drei Eckpunkte fest. fill() muss vor der jeweiligen Form stehen. Später gezeichnete Formen liegen vor den früher gezeichneten Formen, deshalb werden die Ohren vor dem Gesicht gezeichnet.
`,
  "1.5.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen und Methoden.
Verwendung: Eine Variable schreibst du so: let <Variablenname> = <Wert der Variable>;. Beispiele: let x = 400; und let y = 430;. Mit Ausdrücken wie x - 80, x + 80 oder y - 50 positionierst du Formen relativ zu diesen Variablen.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(120, 200, 255); den Hintergrund hellblau. Anschließend zeichnet das Programm eine grüne Bodenfläche sowie ein Gesicht mit Haaren, Ohren, Augen, Wangen, Nase, Mund und Partyhut. Die Variablen x und y bestimmen die Grundposition des Gesichts.
Wichtige Tipps: Die Variable x bestimmt die horizontale und y die vertikale Grundposition. Bei ellipse() geben die ersten beiden Werte den Mittelpunkt und die letzten beiden Werte Breite und Höhe an. Mit Berechnungen wie x - 200 oder y - 370 verschiebst du einzelne Teile relativ zur Grundposition. Änderst du x oder y, verschieben sich alle davon abhängigen Gesichtsteile gemeinsam.
`,
  "2.1.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Variable und Methoden.
Verwendung: Eine Variable schreibst du so: let <Variablenname> = <Wert der Variable>;. Beispiel: let x = 120;. Mit x = x + 2; erhöhst du den gespeicherten Wert bei jedem Durchlauf um 2.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst zeichnet das Programm einen hellblauen Hintergrund und eine grüne Bodenfläche. Anschließend wird der gelbe Kreis an der x-Position der Variable x gezeichnet. Danach erhöht x = x + 2; die Position, sodass sich der Kreis nach rechts bewegt.
Wichtige Tipps: Die Variable x bestimmt die horizontale Position des Kreises. Bei ellipse() geben die ersten beiden Werte den Mittelpunkt und die letzten beiden Werte Breite und Höhe an. Weil draw() ständig wiederholt wird, verändert x = x + 2; die Position fortlaufend. Ein größerer addierter Wert lässt den Kreis schneller nach rechts laufen.
`,
  "2.1.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen und Methoden.
Verwendung: Eine Variable schreibst du so: let <Variablenname> = <Wert der Variable>;. Beispiele: let cloudX = 0; und let speed = 3;. Mit cloudX = cloudX + speed; erhöhst du die x-Position der Wolke bei jedem Durchlauf um den Wert der Geschwindigkeit.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt background(165, 220, 255); den Hintergrund hellblau. Anschließend zeichnet das Programm aus drei weißen Ellipsen eine Wolke und darunter eine grüne Bodenfläche. Danach verändert cloudX = cloudX + speed; die Position, sodass sich die Wolke nach rechts bewegt.
Wichtige Tipps: Die Variable cloudX bestimmt die horizontale Position der Wolke und speed ihre Geschwindigkeit. Die Ausdrücke cloudX + 55 und cloudX + 110 halten die drei Ellipsen in einem festen Abstand zueinander. Weil draw() ständig wiederholt wird, bewegt sich die gesamte Wolke gemeinsam. Ein größerer Wert für speed lässt sie schneller nach rechts laufen.
`,
  "2.1.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen und Methoden.
Verwendung: Eine Variable schreibst du so: let <Variablenname> = <Wert der Variable>;. Beispiele: let balloonY = 800; und let speedY = 2.5;. Mit balloonY = balloonY - speedY; verringerst du die y-Position des Ballons bei jedem Durchlauf um den Wert der Geschwindigkeit.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst zeichnet das Programm einen hellblauen Hintergrund und eine grüne Bodenfläche. Anschließend entstehen der Ballon, die Schnur und der Korb. Danach verändert balloonY = balloonY - speedY; die Position, sodass der gesamte Ballon nach oben steigt.
Wichtige Tipps: Die Variable balloonY bestimmt die vertikale Position und speedY die Geschwindigkeit. Kleinere y-Werte liegen weiter oben auf der Zeichenfläche. Die Ausdrücke balloonY + 55 und balloonY + 95 halten Schnur und Korb relativ zum Ballon. stroke(80); schaltet die Kontur für die Schnur ein, während noStroke(); sie für die Formen wieder entfernt.
`,
  "2.2.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale Variablen, Methoden und Zufallswerte.
Verwendung: Eine lokale Variable schreibst du innerhalb einer Funktion, zum Beispiel let rot = random(0, 255);. Mit random(<Minimum>, <Maximum>); erzeugst du bei jedem Durchlauf einen zufälligen Wert. Beispiel: random(10, 40) liefert eine zufällige Größe zwischen 10 und 40.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche, färbt den Hintergrund dunkel und entfernt die Konturen. Danach wird draw() fortlaufend wiederholt. Bei jedem Durchlauf entstehen neue Zufallswerte für Rot, Grün und Blau. Anschließend zeichnet das Programm an einer zufälligen Position eine zufällig große und gefärbte Ellipse.
Wichtige Tipps: Die Variablen rot, gruen und blau gelten nur innerhalb von draw(), weil sie dort erstellt werden. random(800) erzeugt eine zufällige Position zwischen 0 und 800. Da background() nur in setup() steht, wird die Zeichenfläche nicht bei jedem Durchlauf gelöscht und die Ellipsen bleiben sichtbar.
`,
  "2.2.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Methoden und Zufallswerte.
Verwendung: Eine Variable ohne Startwert schreibst du zum Beispiel so: let x1;. Später weist du ihr mit x1 = random(100, 700); einen zufälligen Wert zu. Mit Befehlen wie x1 = x1 + 3; oder x2 = x2 - 3; veränderst du ihre Position bei jedem Durchlauf.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche und legt für alle drei Punkte zufällige x- und y-Positionen fest. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet einen roten, einen grünen und einen blauen Punkt. Anschließend verändern sich ihre Positionen, sodass sich die Punkte diagonal in unterschiedliche Richtungen bewegen.
Wichtige Tipps: Die Variablen x1, y1, x2, y2, x3 und y3 speichern die Positionen der drei Punkte. Ein Pluswert bewegt einen Punkt nach rechts oder unten, ein Minuswert nach links oder oben. Weil background() nur in setup() steht, wird die Zeichenfläche nicht gelöscht und die bewegten Punkte hinterlassen sichtbare Spuren.
`,
  "2.2.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale Variablen, Methoden, Mauspositionen und Zufallswerte.
Verwendung: Die aktuelle Mausposition verwendest du mit mouseX und mouseY. Mit mouseX + random(-30, 30) und mouseY + random(-30, 30) verteilst du die Ellipsen zufällig rund um den Mauszeiger. random(10, 50) erzeugt eine zufällige Breite und Höhe zwischen 10 und 50.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche, färbt den Hintergrund weiß und entfernt die Konturen. Danach wird draw() fortlaufend wiederholt. Bei jedem Durchlauf entstehen neue Zufallswerte für Rot, Grün und Blau. Anschließend zeichnet das Programm eine zufällig gefärbte und große Ellipse in der Nähe des Mauszeigers.
Wichtige Tipps: mouseX bestimmt die horizontale und mouseY die vertikale Mausposition. Zufallswerte zwischen −30 und 30 verschieben jede Ellipse etwas um den Mauszeiger. Da background() nur in setup() steht, wird die Zeichenfläche nicht bei jedem Durchlauf gelöscht und die Ellipsen bilden beim Bewegen der Maus eine farbige Spur.
`,
  "2.3.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Variable und Methoden.
Verwendung: Eine Variable schreibst du so: let <Variablenname> = <Wert der Variable>;. Beispiel: let x = 0;. Mit x = x + 3; erhöhst du den gespeicherten Wert bei jedem Durchlauf um 3. Ein Dreieck erstellst du mit triangle(<x1>, <y1>, <x2>, <y2>, <x3>, <y3>);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst zeichnet das Programm einen blauen Himmel und eine dunklere Wasserfläche. Anschließend entstehen eine orange Ellipse und ein Dreieck, die zusammen ein Boot bilden. Danach erhöht x = x + 3; die Position, sodass sich das Boot nach rechts bewegt.
Wichtige Tipps: Die Variable x bestimmt die horizontale Position des gesamten Boots. Die Ausdrücke x - 55 und x - 105 positionieren das Dreieck relativ zur Ellipse. Änderst du x, bewegen sich beide Formen gemeinsam. Weil background() in draw() steht, wird die Zeichenfläche bei jedem Durchlauf neu gezeichnet und es entstehen keine Spuren.
`,
  "2.3.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Methoden und Zufallswerte.
Verwendung: Die Positionen der Fische speicherst du mit let fish1X = 0; und let fish2X = 800;. Mit fish1X = fish1X + 3; bewegst du den ersten Fisch nach rechts und mit fish2X = fish2X - 2; den zweiten Fisch nach links. Eine zufällige Blasengröße erzeugst du mit let blase = random(5, 20);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche und entfernt die Konturen. Danach wird draw() fortlaufend wiederholt. Zuerst zeichnet das Programm Wasser und Meeresboden. Anschließend entstehen zwei Fische mit Augen, die sich in entgegengesetzte Richtungen bewegen. Bei jedem Durchlauf wird außerdem eine zufällig große Luftblase an einer zufälligen Position gezeichnet.
Wichtige Tipps: fish1X und fish2X bestimmen die horizontalen Positionen der beiden Fische. Ausdrücke wie fish1X - 55 oder fish2X + 55 halten Schwanz und Auge relativ zum jeweiligen Körper. Ein Pluswert bewegt nach rechts, ein Minuswert nach links. Weil background() in draw() steht, wird die Zeichenfläche ständig neu gezeichnet und es entstehen keine Spuren.
`,
  "2.3.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Methoden und Zufallswerte.
Verwendung: Variablen ohne Startwert schreibst du zum Beispiel als let y1; oder let speed1;. In setup() weist du ihnen mit y1 = random(100, 550); und speed1 = random(1, 6); zufällige Werte zu. Die Farbe eines Fisches setzt du mit drei Farbvariablen ein, zum Beispiel fill(rot1, gruen1, blau1);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche und legt für jeden Fisch eine zufällige Höhe, Geschwindigkeit und Farbe fest. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet Wasser, Meeresboden, drei verschiedenfarbige Fische und eine zufällige Luftblase. Anschließend erhöhen speed1, speed2 und speed3 die jeweiligen x-Positionen, sodass die Fische unterschiedlich schnell nach rechts schwimmen.
Wichtige Tipps: x1, x2 und x3 speichern die horizontalen Positionen, während y1, y2 und y3 die Höhen bestimmen. Die Variablen speed1, speed2 und speed3 steuern die unterschiedlichen Geschwindigkeiten. Ausdrücke wie x1 - 55 und y1 - 35 halten den Schwanz relativ zum Körper. Die Zufallswerte werden nur einmal in setup() festgelegt und bleiben während der Bewegung gleich.
`,
  "2.4.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale Variablen, Methoden und Zufallswerte.
Verwendung: Mit frameRate(<Anzahl>); legst du fest, wie oft draw() pro Sekunde wiederholt wird. Beispiel: frameRate(10);. Zufällige Größen speicherst du mit lokalen Variablen, zum Beispiel let groesse1 = random(10, 70);. Mit groesse1 * 2 zeichnest du eine Form doppelt so groß wie den gespeicherten Wert.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche, entfernt die Konturen und stellt zehn Wiederholungen pro Sekunde ein. Danach wird draw() fortlaufend wiederholt. Zuerst zeichnet das Programm Himmel, Boden und drei Stiele. Anschließend entstehen drei farbige Blüten mit zufälligen Größen und jeweils einer gelben Mitte.
Wichtige Tipps: groesse1, groesse2 und groesse3 werden bei jedem Durchlauf neu zufällig bestimmt. Die äußeren Blüten haben mit groesse * 2 den doppelten Durchmesser der gelben Mitte. Dadurch bleiben beide Teile proportional zueinander. Weil background() in draw() steht, werden die vorherigen Größen gelöscht und die Blüten verändern ihre Größe sichtbar.
`,
  "2.4.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale Variablen, Methoden und Zufallswerte.
Verwendung: Eine zufällige Höhe speicherst du zum Beispiel mit let hoehe1 = random(10, 70);. Mit hoehe1 * 8 vergrößerst du den Zufallswert für die Balkenhöhe. Die y-Position berechnest du mit 650 - hoehe1 * 8, damit der Balken trotz unterschiedlicher Höhe auf derselben Grundlinie endet.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche, entfernt die Konturen und stellt zehn Wiederholungen pro Sekunde ein. Danach wird draw() fortlaufend wiederholt. Bei jedem Durchlauf erzeugt das Programm fünf neue Zufallshöhen und zeichnet fünf verschiedenfarbige Balken. Dadurch verändern sich ihre Höhen fortlaufend.
Wichtige Tipps: Bei rect() bestimmen die ersten beiden Werte die x- und y-Position und die letzten beiden Werte Breite und Höhe. Weil Rechtecke von oben nach unten gezeichnet werden, muss die y-Position kleiner werden, wenn die Höhe größer wird. Deshalb wird dieselbe berechnete Höhe in 650 - hoehe1 * 8 und hoehe1 * 8 verwendet. So bleiben alle Balken unten auf einer Linie.
`,
  "2.4.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine lokale Variable, Methoden und Zufallswerte.
Verwendung: Eine zufällige Wolkenposition speicherst du mit let wolkeX = random(80, 580);. Mit wolkeX + random(-60, 200) verteilst du Regentropfen rund um die Wolke. Ein Tropfen entsteht mit rect(<x-Position>, <y-Position>, 4, <Höhe>);, wobei random(10, 70) seine zufällige Länge bestimmt.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche, entfernt die Konturen und stellt fünf Wiederholungen pro Sekunde ein. Danach wird draw() fortlaufend wiederholt. Bei jedem Durchlauf erhält die Wolke eine neue zufällige x-Position. Anschließend zeichnet das Programm Himmel, Boden, fünf zufällig verteilte Regentropfen und eine Wolke aus drei Ellipsen.
Wichtige Tipps: wolkeX bestimmt die horizontale Grundposition der gesamten Wolke. Die Ausdrücke wolkeX + 70 und wolkeX + 140 halten die drei Ellipsen in festen Abständen zusammen. Bei rect() bestimmen die ersten beiden Werte Position und die letzten beiden Werte Breite und Höhe. Weil wolkeX in draw() neu berechnet wird, springt die Wolke bei jeder Wiederholung an eine andere Stelle.
`,
  "2.5.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Methoden und Zufallswerte.
Verwendung: Variablen ohne Startwert schreibst du zum Beispiel als let speedX; oder let rot;. In setup() weist du ihnen mit speedX = random(-3, 3); und rot = random(0, 255); zufällige Werte zu. Mit x = x + speedX; und y = y + speedY; veränderst du die Position bei jedem Durchlauf.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche und legt zufällige Geschwindigkeiten sowie eine zufällige Farbe fest. Danach wird draw() fortlaufend wiederholt. Zuerst färbt das Programm den Hintergrund dunkel und zeichnet eine farbige Ellipse an der Position x und y. Anschließend verändern speedX und speedY die Position, sodass sich die Ellipse in eine zufällige Richtung bewegt.
Wichtige Tipps: x bestimmt die horizontale und y die vertikale Position. Positive Werte für speedX bewegen die Ellipse nach rechts, negative nach links. Positive Werte für speedY bewegen sie nach unten, negative nach oben. Weil Geschwindigkeit und Farbe nur einmal in setup() festgelegt werden, bleiben sie während der Bewegung gleich.
`,
  "2.5.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Methoden und Zufallswerte.
Verwendung: Für jeden Punkt speicherst du eine x- und y-Position, zum Beispiel mit let x1 = 400; und let y1 = 400;. In setup() weist du den Geschwindigkeiten mit sx1 = random(-5, 5); und sy1 = random(-5, 5); zufällige Werte zu. Die Farbe setzt du mit drei Farbvariablen ein, zum Beispiel fill(rot1, gruen1, blau1);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche, zeichnet den dunklen Hintergrund und legt für jeden Punkt eine zufällige Geschwindigkeit und Farbe fest. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet drei farbige Punkte und verändert anschließend ihre x- und y-Positionen, sodass sie sich vom gleichen Startpunkt in unterschiedliche Richtungen bewegen.
Wichtige Tipps: x1, y1 bis x3, y3 speichern die Positionen der drei Punkte. sx verändert die horizontale und sy die vertikale Position. Positive Werte bewegen nach rechts oder unten, negative nach links oder oben. Weil background() nur in setup() steht, wird die Zeichenfläche nicht gelöscht und die Punkte hinterlassen farbige Spuren.
`,
  "2.5.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Methoden, Parameter, Mausereignisse und Zufallswerte.
Verwendung: Eine eigene Funktion mit Parametern schreibst du zum Beispiel als function neueKreise(startX, startY) { ... }. Mit neueKreise(400, 400); übergibst du feste Startwerte. In mousePressed() ruft neueKreise(mouseX, mouseY); die Funktion mit der aktuellen Mausposition auf.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche, zeigt einen Hinweistext und ruft neueKreise(400, 400); auf. Die Funktion legt für drei Kreise gemeinsame Startpositionen sowie zufällige Geschwindigkeiten, Farben und Größen fest. draw() zeichnet und bewegt die Kreise fortlaufend. Bei einem Mausklick startet mousePressed() drei neue Kreise an der angeklickten Position.
Wichtige Tipps: startX und startY sind Parameter und übernehmen beim Funktionsaufruf die übergebenen Werte. mouseX und mouseY liefern die aktuelle Mausposition. Die Variablen für Position, Geschwindigkeit, Farbe und Größe gehören jeweils zusammen. Weil background() nur in setup() steht, bleiben die bewegten Kreise und die kleinen zufälligen Punkte als Spuren sichtbar.
`,
  "3.1.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Methoden, eine Bedingung und die Mausposition.
Verwendung: Eine Bedingung schreibst du so: if (<Bedingung>) { <Befehle>; }. Beispiel: if (mouseX > 400) { fill(60, 120, 230); }. Der Operator > bedeutet „größer als“.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt das Programm den Hintergrund grau und legt Rot als Kreisfarbe fest. Wenn sich die Maus rechts von x = 400 befindet, ersetzt das if-Statement die Farbe durch Blau. Danach zeichnet circle() den Kreis in der Mitte.
Wichtige Tipps: mouseX enthält die horizontale Position der Maus. Die Bedingung ist nur erfüllt, wenn mouseX größer als 400 ist. fill() muss vor circle() stehen, damit die gewählte Farbe verwendet wird. Da es kein else gibt, bleibt der Kreis links von der Mitte rot.
`,
  "3.1.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Methoden, eine Bedingung und die Mausposition.
Verwendung: Eine Bedingung schreibst du so: if (<Bedingung>) { <Befehle>; }. Beispiel: if (mouseY > 400) { background(255, 235, 120); fill(40, 170, 80); }. Der Operator > bedeutet „größer als“.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt das Programm den Hintergrund hellgrau und legt Rot als Kreisfarbe fest. Wenn sich die Maus unterhalb von y = 400 befindet, ändert das if-Statement den Hintergrund zu Hellgelb und die Kreisfarbe zu Grün. Danach zeichnet circle() den Kreis in der Mitte.
Wichtige Tipps: mouseY enthält die vertikale Position der Maus. Die y-Werte werden von oben nach unten größer, deshalb liegt mouseY > 400 in der unteren Hälfte der Zeichenfläche. Die beiden Befehle innerhalb der geschweiften Klammern werden gemeinsam ausgeführt. Da es kein else gibt, bleiben Hintergrund und Kreis in der oberen Hälfte hellgrau und rot.
`,
  "3.1.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Methoden, eine if/else-Bedingung und die Mausposition.
Verwendung: Eine Auswahl zwischen zwei Fällen schreibst du so: if (<Bedingung>) { <Befehle>; } else { <andere Befehle>; }. Beispiel: if (mouseX > 400) { ... } else { ... }. Der erste Block gilt bei einer wahren Bedingung, der else-Block in allen anderen Fällen.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Befindet sich die Maus rechts von x = 400, zeichnet das Programm einen blauen Hintergrund, weiße Schrift und den Text „Rechte Seite“. Andernfalls entstehen ein orangefarbener Hintergrund, dunkle Schrift und der Text „Linke Seite“. Zum Schluss zeichnet circle() den Kreis mit der zuletzt festgelegten Füllfarbe.
Wichtige Tipps: mouseX enthält die horizontale Mausposition. Bei mouseX > 400 wird der if-Block ausgeführt, sonst der else-Block. Es wird immer nur einer der beiden Blöcke ausgeführt. Weil fill() vor text() und circle() steht, haben Text und Kreis in jedem Programmzweig dieselbe Farbe.
`,
  "3.2.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Methoden, eine if/else-Bedingung und den Mausklick.
Verwendung: Den Zustand der Maustaste prüfst du mit mouseIsPressed. Eine Auswahl zwischen zwei Fällen schreibst du so: if (mouseIsPressed) { <Befehle>; } else { <andere Befehle>; }. Ist die Maustaste gedrückt, gilt der if-Block, sonst der else-Block.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt das Programm den Hintergrund dunkel. Bei gedrückter Maustaste legt das if-Statement Gelb als Kreisfarbe fest. Ohne Mausklick wählt der else-Block Grau. Danach zeichnet circle() den Kreis in der Mitte.
Wichtige Tipps: mouseIsPressed ist wahr, solange eine Maustaste gedrückt wird, und sonst falsch. Es wird immer nur einer der beiden Blöcke ausgeführt. fill() muss vor circle() stehen, damit der Kreis die gewählte Farbe erhält. Beim Loslassen der Maustaste wechselt der Kreis wieder zu Grau.
`,
  "3.2.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Methoden, eine if/else-if/else-Bedingung und die Mausposition.
Verwendung: Mehrere Fälle schreibst du so: if (<Bedingung>) { ... } else if (<weitere Bedingung>) { ... } else { ... }. Beispiel: if (mouseX < 200) { ... } else if (mouseX < 400) { ... }. Der Operator < bedeutet „kleiner als“.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst färbt das Programm den Hintergrund dunkel. Anschließend prüft es die horizontale Mausposition und wählt je nach Bereich Rot, Gelb, Grün oder Blau. Danach zeichnet circle() den Kreis in der Mitte mit der gewählten Farbe.
Wichtige Tipps: Die Bedingungen werden von oben nach unten geprüft. Sobald eine Bedingung stimmt, werden die weiteren Bedingungen übersprungen. Dadurch gilt Rot für x-Werte unter 200, Gelb von 200 bis unter 400, Grün von 400 bis unter 600 und Blau ab 600. Die Grenzwerte müssen deshalb in aufsteigender Reihenfolge stehen.
`,
  "3.2.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Methoden, Bedingungen, Mausposition, Mausklick und einen logischen Operator.
Verwendung: Zwei Bedingungen verbindest du mit &&. Beispiel: if (mouseIsPressed && mouseX < 400) { ... }. Der Operator && bedeutet „und“: Die Maustaste muss gedrückt sein und die Maus muss sich links von x = 400 befinden.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm prüft Mausklick und Mausposition. Mit Mausklick wird der Kreis links gelb und rechts pink; ohne Mausklick wird er links blau und rechts grün. In den beiden Klick-Fällen ändert sich zusätzlich der Hintergrund.
Wichtige Tipps: Die Bedingungen werden von oben nach unten geprüft. Die genaueste Bedingung mit Mausklick und linker Seite muss zuerst stehen. Sobald eine Bedingung stimmt, werden die weiteren Bedingungen übersprungen. mouseIsPressed prüft den Mausklick und mouseX < 400 die linke Hälfte der Zeichenfläche.
`,
  "3.3.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale Variablen, Methoden und Zufallswerte.
Verwendung: Eine lokale Variable mit Zufallswert schreibst du zum Beispiel als let r = random(0, 255);. Mit random(<Minimum>, <Maximum>); erzeugst du einen zufälligen Wert. Die Variablen x, y und d speichern die zufällige Position und den Durchmesser des Kreises.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche und färbt den Hintergrund dunkel. Danach wird draw() fortlaufend wiederholt. Bei jedem Durchlauf entstehen neue Zufallswerte für Farbe, Position und Größe. Anschließend zeichnet circle(x, y, d); einen neuen Kreis auf die Zeichenfläche.
Wichtige Tipps: random(0, 255) erzeugt zufällige RGB-Farbwerte. random(0, 800) verteilt die Kreise über die gesamte Zeichenfläche. Die Variable d bestimmt den Durchmesser. Weil background() nur in setup() steht, wird die Zeichenfläche nicht bei jedem Durchlauf gelöscht und die Kreise bleiben sichtbar.
`,
  "3.3.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Methoden, ein Mausereignis, Zufallswerte und einen Rechenoperator.
Verwendung: Die Position und Farbe speicherst du mit let flowerX = 400;, let flowerY = 430; und let flowerColor = 0;. In mousePressed() erhält die Blume mit random() eine neue Position. Mit flowerColor = (flowerColor + 60) % 255; erhöhst du den Farbwert und hältst ihn im Bereich von 0 bis 254.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet Himmel, Boden, Stiel und eine Blume an der Position flowerX und flowerY. Bei einem Mausklick setzt mousePressed() die Blume an eine zufällige Stelle und verändert ihre Farbe.
Wichtige Tipps: flowerX bestimmt die horizontale und flowerY die vertikale Grundposition. Ausdrücke wie flowerX - 45 oder flowerY - 125 halten Blütenblätter und Stiel relativ zusammen. Der Operator % gibt den Rest einer Division zurück und verhindert hier, dass der Farbwert immer weiter wächst. Weil alle Blumenteile dieselben Grundvariablen verwenden, bewegen sie sich gemeinsam.
`,
  "3.3.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Methoden, Bedingungen, Mausereignisse und logische Operatoren.
Verwendung: Einen Wahrheitswert speicherst du zum Beispiel mit let sichtbar = true;. Den Abstand zwischen Mausklick und Blume berechnest du mit dist(mouseX, mouseY, flowerX, flowerY - 90);. Die Trefferbedingung if (sichtbar && abstand < 48) { ... } prüft, ob die Blume sichtbar ist und der Klick nah genug liegt. !sichtbar bedeutet „nicht sichtbar“.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach zeichnet draw() Himmel, Boden, Punktestand und – solange sichtbar wahr ist – die Blume. Bei einem Treffer erhöht mousePressed() die Punkte, blendet die Blume aus und startet die Pause. Während der Pause zählt pause herunter; danach erscheint die Blume an einer neuen zufälligen Position.
Wichtige Tipps: sichtbar steuert, ob die Blume gezeichnet wird. pause speichert die Wartezeit in Durchläufen von draw(). dist() gibt den Abstand zwischen zwei Punkten zurück. max(0, punkte - 1) zieht bei einem Fehlklick einen Punkt ab, verhindert aber einen negativen Punktestand. Die genauere Trefferbedingung muss vollständig erfüllt sein, bevor Punkte vergeben werden.
`,
  "3.4.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale Variablen, Methoden, die Mausposition und den Bildzähler.
Verwendung: Eine Wellenbewegung schreibst du so: sin(frameCount * <Tempo>) * <Ausschlag>. Beispiel: let zielX = 400 + sin(frameCount * 0.03) * 170;. Für die y-Position wird cos() verwendet. Den Abstand berechnest du mit dist(<x1>, <y1>, <x2>, <y2>), hier zwischen Maus und Ziel. nfc(abstand, 0) zeigt ihn ohne Nachkommastellen an.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet einen dunkelblauen Hintergrund und berechnet die neue Zielposition sowie den Abstand zur Maus. Anschließend zeigt es den Abstand als Text, das bewegte gelbe Ziel und einen kleinen hellblauen Kreis an der Mausposition.
Wichtige Tipps: frameCount zählt die gezeichneten Bilder. sin() und cos() liefern Werte zwischen −1 und 1. Die Faktoren 170 und 120 bestimmen den Ausschlag um die Mitte bei 400; 0.03 und 0.04 bestimmen das Bewegungstempo. Bei dist() gehören jeweils zwei Werte zu einem Punkt. "Abstand: " + nfc(abstand, 0) verbindet den Text mit der formatierten Zahl.
`,
  "3.4.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale Variablen, Methoden, eine if/else-Bedingung, die Mausposition und den Bildzähler.
Verwendung: Eine bewegte Zielposition schreibst du so: let zielX = <Mitte> + sin(frameCount * <Tempo>) * <Ausschlag>;. Beispiel: let zielX = 400 + sin(frameCount * 0.025) * 210;. Mit dist(mouseX, mouseY, zielX, zielY) berechnest du den Abstand. Die Auswahl schreibst du als if (<Bedingung>) { ... } else { ... }, hier mit abstand < 80.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet einen grünen Hintergrund und berechnet die bewegte Zielposition sowie den Abstand zur Maus. Liegt die Maus näher als 80 Pixel am Ziel, erscheinen ein brauner Hintergrund, ein größerer gelber Kreis und „Schatz gefunden!“. Sonst bleibt das Ziel kleiner. Zum Schluss zeichnet das Programm einen kleinen roten Kreis an der Mausposition.
Wichtige Tipps: frameCount zählt die gezeichneten Bilder; sin() und cos() erzeugen die Wellenbewegung. 210 und 140 bestimmen den Ausschlag, 0.025 und 0.03 das Tempo. Bei dist() geben jeweils zwei Werte einen Mittelpunkt an. abstand < 80 prüft die Nähe, keinen Mausklick. Bei genau 80 Pixeln gilt der else-Block. Die Treffergrenze ist unabhängig vom gezeichneten Kreisdurchmesser.
`,
  "3.4.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale Variablen, Methoden, eine if/else-if/else-Bedingung, die Mausposition und den Bildzähler.
Verwendung: Eine bewegte Position schreibst du so: let kernX = <Mitte> + sin(frameCount * <Tempo>) * <Ausschlag>;. Beispiel: let kernX = 400 + sin(frameCount * 0.02) * 170;. Mit dist(mouseX, mouseY, kernX, kernY) berechnest du den Abstand. Mehrere Bereiche prüfst du mit if (<Bedingung>) { ... } else if (<weitere Bedingung>) { ... } else { ... }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet einen dunklen Hintergrund und berechnet die bewegte Kernposition sowie den Abstand zur Maus. Unter 90 Pixeln erscheint ein großer roter Kreis mit „ZU NAH!“, von 90 bis unter 220 Pixeln ein gelber Kreis und ab 220 Pixeln ein kleiner blauer Kreis. Zum Schluss zeichnet es einen weißen Kreis an der Mausposition.
Wichtige Tipps: sin() und cos() erzeugen mit frameCount die Wellenbewegung. 170 und 130 bestimmen den Ausschlag, 0.02 und 0.018 das Tempo. Bei dist() geben jeweils zwei Werte die Position eines Punktes an. Die Bedingungen werden von oben nach unten geprüft; deshalb muss abstand < 90 vor abstand < 220 stehen. Es gilt nur der erste passende Block. Die Grenzen prüfen den Abstand zum Mittelpunkt, keinen Mausklick.
`,
  "3.5.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Methoden, Bedingungen, ein Mausereignis und einen logischen Operator.
Verwendung: Eine Variable schreibst du so: let <Variablenname> = <Wert der Variable>;. Beispiel: let speed = 4;. Mit zielX = zielX + speed; bewegst du das Ziel. Zwei Bedingungen verbindest du mit if (<Bedingung> || <weitere Bedingung>) { ... }, hier zielX > 760 || zielX < 40. speed = -speed; kehrt die Richtung um.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet den dunklen Hintergrund, verändert die Zielposition und prüft die seitlichen Grenzen. Anschließend zeigt es den orangefarbenen Kreis, den Punktestand und den Hinweistext. Bei einem Mausklick berechnet mousePressed() mit dist() den Abstand zum Ziel. Liegt er unter 45 Pixeln, werden zehn Punkte hinzugefügt.
Wichtige Tipps: || bedeutet „oder“: Eine der beiden Grenzbedingungen muss stimmen. Ein positives speed bewegt nach rechts, ein negatives nach links. Bei circle() geben die ersten beiden Werte den Mittelpunkt und der dritte den Durchmesser an. Der Durchmesser 90 ergibt einen Radius von 45; genau 45 Pixel zählen hier nicht als Treffer. nfc(punkte, 0) zeigt den Punktestand ohne Nachkommastellen. Die Grenzen 40 und 760 beziehen sich auf den Mittelpunkt, nicht den Kreisrand.
`,
  "3.5.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, globale und lokale Variablen, Methoden, eine Bedingung, ein Mausereignis und Zufallswerte.
Verwendung: Eine Variable schreibst du so: let <Variablenname> = <Wert der Variable>;. Beispiel: let punkte = 0;. Die bewegte Position berechnest du mit let drawX = zielX + sin(frameCount * 0.08) * 18; und entsprechend mit cos() für drawY. In function mousePressed() { ... } prüfst du einen Klick mit if (abstand < 40) { ... }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet den dunklen Hintergrund, das orangefarbene Ziel und den Punktestand. Das Ziel bewegt sich in einem kleinen Kreis um seine Grundposition. Bei einem Mausklick berechnet mousePressed() die aktuelle Zielposition und den Abstand zur Maus. Bei einem Treffer kommen zehn Punkte hinzu und das Ziel erhält eine neue zufällige Grundposition.
Wichtige Tipps: zielX und zielY speichern die Grundposition; drawX und drawY die bewegte Position. Die lokalen Variablen werden in beiden Funktionen getrennt erstellt, deshalb muss die Bewegungsformel übereinstimmen. Bei dist() gehören jeweils zwei Werte zu einem Punkt. Der Kreisdurchmesser 80 ergibt den Trefferradius 40; genau 40 Pixel zählen nicht. nfc(punkte, 0) zeigt die Punkte ohne Nachkommastellen. Fehlklicks verändern nichts.
`,
  "3.5.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Methoden, Bedingungen, ein Mausereignis, Zufallswerte und logische Operatoren.
Verwendung: Zwei Bedingungen verbindest du so: if (<Bedingung> || <weitere Bedingung>) { ... }. Beispiel: if (ziel1X > 765 || ziel1X < 35) { v1X = -v1X; }. Eine Trefferprüfung speicherst du mit let hit1 = dist(mouseX, mouseY, ziel1X, ziel1Y) < 35;. return; beendet den aktuellen Funktionsaufruf.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Es prüft zuerst Sieg und Niederlage, bewegt dann zwei Ziele, kehrt ihre Richtung an den Grenzen um und zeigt den Spielstand. Ein Treffer bringt zwölf Punkte und versetzt das getroffene Ziel zufällig. Ein Fehlklick zählt einen Fehlversuch und zieht sechs Punkte ab. Nach zwölf Treffern erscheint „GEWONNEN!“, nach acht Fehlklicks „GAME OVER“.
Wichtige Tipps: || bedeutet „oder“, >= „größer oder gleich“. v1X = -v1X kehrt die horizontale Richtung um; bei der y-Geschwindigkeit funktioniert es genauso. Durchmesser 70 ergibt Trefferradius 35; genau 35 Pixel zählen nicht. max(0, punkte - 6) verhindert negative Punkte, nfc(punkte, 0) zeigt sie ohne Nachkommastellen. return verhindert nach Spielende weitere Bewegung und Klickauswertung, beendet aber nicht die Wiederholung von draw(). Treffen beide Ziele gleichzeitig, zählt der Klick einmal und beide werden versetzt. Die zusätzlichen Zeichen nach der letzten Funktionsklammer gehören nicht zum eigenständigen Sketch und müssen dort entfernt werden.
`,
  "4.1.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Variable, Bedingungen und die Tastatur.
Verwendung: Eine gedrückte Taste prüfst du so: if (keyIsDown(<Taste>)) { ... }. Beispiel: if (keyIsDown(LEFT_ARROW)) { x = x - 5; }. Die Pfeiltasten heißen LEFT_ARROW, RIGHT_ARROW, UP_ARROW und DOWN_ARROW.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet einen dunklen Hintergrund, prüft die Pfeiltasten links und rechts und verändert x. Danach zeichnet es den gelben Kreis an der Stelle x und den Hinweistext.
Wichtige Tipps: keyIsDown() ist so lange wahr, wie die Taste gedrückt ist - darum fährt der Kreis weiter, solange du drückst. Mit einer größeren Zahl als 5 wird er schneller. Die Tasten wirken nur, wenn das Ergebnis-Fenster aktiv ist; nach Run passiert das automatisch, sonst klicke einmal hinein.
`,
  "4.1.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Bedingungen und die Tastatur.
Verwendung: Für hoch und runter schreibst du if (keyIsDown(UP_ARROW)) { y = y - 5; } und if (keyIsDown(DOWN_ARROW)) { y = y + 5; }. Eine Grenze setzt du so: if (x < 50) { x = 50; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm prüft alle vier Pfeiltasten und verändert x und y. Danach prüfen vier ifs, ob der Kreis über den Rand hinaus will, und setzen ihn zurück. Zum Schluss werden der blaue Kreis und der Text gezeichnet.
Wichtige Tipps: Nach oben heißt kleineres y, weil y = 0 der obere Rand ist. Der Kreis hat den Durchmesser 100, also den Radius 50 - darum liegen die Grenzen bei 50 und 750 und nicht bei 0 und 800. Mehrere ifs hintereinander werden alle geprüft, so kann der Kreis auch schräg fahren.
`,
  "4.1.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Bedingungen, die Tastatur und ein Tastaturereignis.
Verwendung: Einen einzelnen Tastendruck behandelst du in function keyPressed() { ... }. Welche Taste es war, steht in key: if (key == "r") { rot = 255; }. Weitere Tasten prüfst du mit else if (key == "g") { ... }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. setup() malt den Hintergrund nur einmal, darum bleibt alles Gezeichnete liegen. draw() bewegt den Pinsel mit den Pfeiltasten, malt eine Ellipse in der aktuellen Farbe und zeichnet zum Schluss die Hinweis-Leiste oben neu. Bei jedem Tastendruck läuft keyPressed(): r, g und b setzen feste Farben, z eine Zufallsfarbe, und die Leertaste malt den Hintergrund neu.
Wichtige Tipps: keyIsDown() ist für Tasten, die man festhält (Bewegung), keyPressed() für einzelne Drücke (Farbwechsel). Bei key kommt es auf Groß- und Kleinschreibung an: "R" ist nicht "r". Die Leertaste schreibst du als " ". Weil die Leiste in draw() steht, übermalt sie alles, was oben hinkommt - so bleibt der Hinweis immer lesbar.
`,
  "4.2.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, true/false-Werte, Bedingungen, Zufallswerte und ein Tastaturereignis.
Verwendung: Eine Ja/Nein-Variable schreibst du so: let gestartet = false;. In keyPressed() setzt du sie mit if (key == " ") { gestartet = true; } um. In draw() prüfst du if (gestartet) { ... }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet Weltraum und Startrampe. Ist gestartet wahr, wird raketeY kleiner und eine flackernde Flamme erscheint unter der Rakete. Dann wird die Rakete aus Rechteck und Dreiecken gezeichnet. Solange gestartet noch falsch ist, steht oben der Hinweis.
Wichtige Tipps: if (gestartet) bedeutet dasselbe wie if (gestartet == true). Die Flamme flackert, weil random() bei jedem Bild eine neue Höhe und ein neues Gelb-Orange liefert. Alle Teile der Rakete hängen an raketeY - darum fliegt die ganze Rakete mit.
`,
  "4.2.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, true/false-Werte, Bedingungen, die Tastatur und Zufallswerte.
Verwendung: Während des Flugs lenkst du mit if (keyIsDown(LEFT_ARROW)) { raketeX = raketeX - 6; }. Damit die Rakete wiederkommt, schreibst du if (raketeY < -100) { raketeY = 900; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet Weltraum und Sterne. Nach dem Start steigt die Rakete, die Pfeiltasten verändern raketeX, und die Flamme flackert. Ist die Rakete oben ganz verschwunden, springt sie nach unten unter den Rand und fliegt wieder herein.
Wichtige Tipps: Alle Formen der Rakete benutzen jetzt raketeX statt fester Zahlen - sonst würde nur ein Teil mitlenken. -100 und 900 liegen außerhalb des Bildes, so sieht man den Sprung nicht. Das Lenken steht im if (gestartet), damit man vor dem Start nicht lenken kann.
`,
  "4.2.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, true/false-Werte, Bedingungen mit else if, die Tastatur, Zufallswerte und Linien.
Verwendung: Den Turbo schreibst du so: if (keyIsDown(UP_ARROW) && tempo < 25) { tempo = tempo + 0.2; } else if (tempo > 3) { tempo = tempo - 0.1; }. Ein Planet zieht mit planet1Y = planet1Y + tempo; vorbei, ein Stern doppelt so schnell mit stern1Y = stern1Y + tempo * 2;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Die Rakete bleibt auf ihrer Höhe. Stattdessen ziehen zwei Planeten und drei Sterne nach unten, umso schneller, je größer tempo ist. Unten angekommen, starten sie oben an einer zufälligen Stelle neu. Über 12 werden die Sterne als lange Linien gezeichnet. Pfeil hoch erhöht tempo, sonst sinkt es langsam auf 3. Die Flamme wird mit tempo länger.
Wichtige Tipps: So funktionieren viele echte Spiele: Nicht der Spieler bewegt sich, sondern die Welt um ihn herum. Was weiter weg ist, bewegt sich langsamer - darum die Planeten mit tempo und die Sterne mit tempo * 2. Der Ring des großen Planeten ist eine flache Ellipse mit noFill() und stroke(). int(tempo) zeigt das Tempo ohne Nachkommastellen.
`,
  "4.3.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, viele Variablen, Bedingungen mit ||, Zufallswerte und ein Tastaturereignis.
Verwendung: In keyPressed() startest du alle drei Kreise: if (key == " ") { x1 = 400; speedX1 = random(-8, 8); ... }. Abprallen schreibst du so: if (x1 < 35 || x1 > 765) { speedX1 = -speedX1; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. draw() bewegt die drei Kreise um ihre Geschwindigkeit weiter, dreht die Richtung an den Rändern um und zeichnet sie in ihren Farben. Am Anfang stehen sie alle in der Mitte. Die Leertaste setzt alle drei zurück in die Mitte und gibt jedem eine zufällige Richtung und Farbe.
Wichtige Tipps: Jeder Kreis braucht eigene Variablen, sonst würden alle drei gleich fliegen. || bedeutet "oder": abprallen, wenn der Kreis links ODER rechts zu weit ist. speedX1 = -speedX1 macht aus 5 eine -5 und umgekehrt. Jeder Kreis hat eine zufällige Farbvariable, die anderen Farbwerte bleiben fest - so behält er seinen Farbton.
`,
  "4.3.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, viele Variablen, Bedingungen mit else if und ||, Text, Zufallswerte und ein Tastaturereignis.
Verwendung: Jede Taste startet ihren Kreis vom eigenen Startplatz: if (key == "a") { x1 = 200; y1 = 700; speedY1 = random(-12, -6); } else if (key == "s") { ... }. Einen Buchstaben in die Kreismitte schreibst du mit textAlign(CENTER, CENTER); text("A", x1, y1);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. draw() zeichnet drei Startplätze, bewegt die Kreise, lässt sie an den Rändern abprallen und schreibt auf jeden Kreis und Startplatz seinen Buchstaben. Am Anfang liegen die Kreise auf ihren Startplätzen. a, s und d schießen jeweils ihren Kreis nach oben ab, mit zufälliger Richtung und Farbe.
Wichtige Tipps: speedY ist negativ, damit der Kreis nach oben fliegt. Die untere Grenze ist 705 statt 765, damit die Kreise über den Startplätzen abprallen. Nach den Buchstaben setzt textAlign(LEFT, BASELINE) die Ausrichtung zurück, damit der Hinweistext wieder links oben beginnt.
`,
  "4.3.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale und globale Variablen, Bedingungen mit else if und &&, Zufallswerte, Formen und ein Tastaturereignis.
Verwendung: Einen halb durchsichtigen Hintergrund schreibst du so: background(20, 20, 35, 25);. Die Form wählst du mit if (form == 1) { ellipse(x, y, groesse, groesse); } else if (form == 2) { rect(x, y, groesse, groesse); } else { triangle(...); }. Chaos an und aus: if (key == " " && chaos == false) { chaos = true; } else if (key == " ") { chaos = false; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Bei jedem Bild legt draw() einen fast durchsichtigen Hintergrund über alles, würfelt Farbe, Stelle und Größe und malt die gewählte Form. Ist chaos wahr, kommen jedes Bild vier weitere Formen in neuen Zufallsfarben dazu. Zum Schluss wird die Hinweis-Leiste oben neu gezeichnet. Die Tasten 1, 2 und 3 setzen form, die Leertaste schaltet chaos um.
Wichtige Tipps: Die vierte Zahl bei background() ist die Durchsichtigkeit von 0 (unsichtbar) bis 255 (deckend). Mit 25 verschwindet eine Form erst nach vielen Bildern - so entsteht der Verblassen-Effekt. key ist Text: Die Taste 1 ist "1", nicht die Zahl 1. Die lokalen Variablen rot, gruen und blau dürfen in draw() mehrmals neu gewürfelt werden.
`,
  "4.4.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Bedingungen mit && und die Tastatur.
Verwendung: Eine Taste mit Tastencode prüfst du so: if (keyIsDown(<Tastencode>)) { ... }. Beispiel: if (keyIsDown(87) && y > 40) { y = y - 5; }. W ist 87, A ist 65, S ist 83 und D ist 68.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm prüft die Tasten W, A, S und D und bewegt den Kreis, solange er noch nicht am Rand ist. Danach zeichnet es den blauen Kreis und den Hinweis.
Wichtige Tipps: Der Tastencode eines Buchstabens ist immer der des Großbuchstabens - 87 gilt für w und W. W A S D liegen wie die Pfeiltasten: W oben, A links, S unten, D rechts. Viele Computerspiele benutzen genau diese Tasten. Der Kreis hat den Radius 40, darum liegen die Grenzen bei 40 und 760.
`,
  "4.4.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Bedingungen mit &&, Linien und die Tastatur.
Verwendung: Spieler 1 benutzt x1 und y1 mit if (keyIsDown(87) && y1 > 80) { y1 = y1 - 4; }, Spieler 2 benutzt x2 und y2 mit if (keyIsDown(UP_ARROW) && y2 > 80) { y2 = y2 - 4; }. Der Faden: line(x1, y1, x2, y2);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche und malt den Hintergrund. Danach wird draw() fortlaufend wiederholt. Das Programm bewegt zuerst beide Spieler, berechnet die Farbe aus ihren Positionen und zeichnet den Faden und die zwei Punkte. Zum Schluss malt es die Leiste oben neu, damit die Schrift lesbar bleibt. keyPressed() wischt bei der Leertaste alles weg.
Wichtige Tipps: Weil background() nicht in draw() steht, bleibt alles liegen, was einmal gezeichnet wurde. Die Grenze oben ist 80 statt 40, damit die Spieler nicht unter die Leiste fahren. Die Farbe ändert sich mit den Positionen: rot hängt an x1, gruen an y2, blau an y1.
`,
  "4.4.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Bedingungen mit &&, Abstände und die Tastatur.
Verwendung: Ob sich die Kreise berühren, prüfst du mit if (dist(x1, y1, x2, y2) < 80) { gefangen = gefangen + 1; }. Danach setzt du beide zurück, z. B. mit x1 = 150; und x2 = 650;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Der rote Fänger fährt mit W A S D und Tempo 6, der gelbe Läufer mit den Pfeiltasten und Tempo 5. Bei jedem Bild misst dist() den Abstand der Mittelpunkte. Ist er kleiner als 80, zählt gefangen hoch und beide springen an ihre Startplätze. Unten steht die Zahl der Fänge.
Wichtige Tipps: Beide Kreise haben den Radius 40 - sie berühren sich, wenn die Mittelpunkte weniger als 40 + 40 = 80 auseinander sind. Der Fänger ist etwas schneller, sonst könnte der Läufer immer entkommen. Wer es fairer möchte, ändert die Zahlen 6 und 5.
`,
  "4.5.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Bedingungen mit &&, Zufallswerte, Abstände und die Tastatur.
Verwendung: Fallen lässt du einen Asteroiden mit a1Y = a1Y + a1Speed;. Neu starten: if (a1Y > 850) { a1Y = -50; a1X = random(50, 750); }. Zusammenstoß: if (dist(raketeX, 690, a1X, a1Y) < 70) { zusammenstoesse = zusammenstoesse + 1; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm bewegt die Rakete mit den Pfeiltasten am unteren Rand. Die zwei Asteroiden fallen mit eigenem Tempo nach unten. Fallen sie unten aus dem Bild oder berühren sie die Rakete, starten sie oben an einer zufälligen Stelle neu. Danach werden Asteroiden, Rakete und Zähler gezeichnet.
Wichtige Tipps: Ein Startwert wie a2Y = -350 liegt über dem Bild - so kommt der zweite Asteroid später als der erste. 690 ist ungefähr die Mitte der Rakete. Nach einem Zusammenstoß muss der Asteroid sofort neu starten, sonst zählt der Zähler bei jedem Bild weiter.
`,
  "4.5.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, true/false-Werte, Bedingungen mit &&, Zufallswerte, Abstände, Linien und die Tastatur.
Verwendung: Den Schuss startest du in keyPressed(): if (key == " " && schussAktiv == false) { schussAktiv = true; schussX = raketeX; schussY = 570; }. Treffer: if (schussAktiv && dist(schussX, schussY, a1X, a1Y) < 45) { punkte = punkte + 1; schussAktiv = false; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Asteroiden und Rakete funktionieren wie in Level 1. Ist ein Schuss unterwegs, fliegt er 14 Pixel pro Bild nach oben. Oben aus dem Bild oder nach einem Treffer ist er weg (schussAktiv = false). Bei einem Treffer zählt punkte hoch und der Asteroid startet oben neu. Der Schuss ist eine kurze rote Linie.
Wichtige Tipps: keyPressed() wird nur einmal pro Tastendruck aufgerufen - Gedrückthalten feuert also nicht dauernd. Weil immer nur ein Schuss fliegt, musst du zielen statt wild zu drücken. Der Schuss startet bei raketeX - dort, wo die Rakete gerade ist.
`,
  "4.5.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, true/false-Werte, Bedingungen mit && und else, Zufallswerte, Abstände, Linien und die Tastatur.
Verwendung: Die Stufe berechnest du mit stufe = 1 + int(punkte / 5);. Schneller fallen: a1Y = a1Y + a1Speed + stufe;. Zusammenstoß: if (dist(raketeX, 690, a1X, a1Y) < 70) { punkte = punkte - 3; getroffen = 30; }. Nie unter null: if (punkte < 0) { punkte = 0; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Steuern, Schießen und Treffer funktionieren wie in Level 2. Aus den Punkten wird bei jedem Bild die Stufe berechnet, die Stufe kommt zum Tempo der Asteroiden dazu. Ein Treffer setzt explosion auf 12 - dann wird ein gelber Ring gezeichnet, der wächst, bis explosion bei 0 ist. Ein Zusammenstoß kostet 3 Punkte und setzt getroffen auf 30 - so lange ist die Rakete rot.
Wichtige Tipps: int() schneidet die Nachkommastellen ab: Bei 7 Punkten ist punkte / 5 = 1.4, int() macht daraus 1, also Stufe 2. Zähler wie explosion und getroffen zählen bei jedem Bild um 1 herunter - so zeigst du etwas für kurze Zeit. Es gibt kein Verlieren: Ziel ist, eine möglichst hohe Stufe zu schaffen.
`,
  "5.1.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, einen Knopf, Text und Zufallswerte.
Verwendung: Einen Knopf erstellst du in setup() mit knopf = createButton("Neue Farbe");. Mit knopf.position(340, 420); setzt du ihn auf die Zeichenfläche, mit knopf.mousePressed(neueFarbe); sagst du ihm, welche Funktion er bei einem Klick aufruft. Die Funktion schreibst du selbst: function neueFarbe() { ... }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() den Knopf. draw() malt den Hintergrund in den Farben rot, gruen und blau und schreibt den Hinweis. Bei jedem Klick auf den Knopf läuft neueFarbe(): Die drei Farbwerte werden neu gewürfelt.
Wichtige Tipps: Erstelle den Knopf nur in setup(): In draw() entstünde bei jedem Bild ein neuer Knopf. Bei mousePressed(neueFarbe) steht der Funktionsname ohne Klammern - der Knopf soll die Funktion erst beim Klick aufrufen, nicht sofort. Die Schrift hat mit stroke(0); einen schwarzen Rand, so ist sie auf jeder Farbe lesbar.
`,
  "5.1.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen mit Text, drei Knöpfe, ein Mausereignis, Bedingungen mit else if, Formen und Zufallswerte.
Verwendung: Eine Variable kann auch Text speichern: let form = "ellipse";. Jeder Knopf bekommt seine eigene Funktion, z. B. knopfRechteck.mousePressed(rechteckWaehlen);. Darin steht form = "rechteck". In draw() prüfst du if (form == "ellipse") { ... } else if (form == "rechteck") { ... } else { ... }. Den Klick auf die Zeichenfläche fängst du mit function mousePressed() { if (mouseY > 100) { formX = mouseX; formY = mouseY; } } ab.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() die drei Knöpfe nebeneinander. draw() malt den Hintergrund und prüft mit if, else if und else die Variable form. Je nach Text wird eine Ellipse, ein Rechteck oder ein Dreieck an der Stelle formX, formY gezeichnet. Ein Klick auf einen Knopf ruft seine Funktion auf: Sie setzt form neu und würfelt eine Farbe. Ein Klick auf die Zeichenfläche setzt die Form an die Maus.
Wichtige Tipps: Bei Text kommt es auf jeden Buchstaben an: "Rechteck" ist nicht "rechteck". Vergleichen geht mit ==, ein einzelnes = setzt den Wert. mousePressed() wird auch bei einem Klick auf einen Knopf aufgerufen, denn die Knöpfe liegen über der Zeichenfläche. Darum prüft if (mouseY > 100), ob der Klick unter der Knopfleiste war.
`,
  "5.1.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale und globale Variablen, drei Knöpfe, Bedingungen mit else if, Linien, Formen und Zufallswerte.
Verwendung: Jeder Knopf setzt die Stimmung: function traurig() { stimmung = "traurig"; }. In draw() prüfst du if (stimmung == "froh") { ... } else if (stimmung == "traurig") { ... } else { ... }. Augenbrauen sind dicke Linien: strokeWeight(12); line(x - 120, y - 120, x - 40, y - 130);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() die drei Knöpfe. draw() legt zuerst die Farbe fest: gelb, blau bei traurig oder rot bei wuetend. Beim wütenden Gesicht wird x jedes Bild ein wenig verschoben, so zittert der Kopf. Dann werden Kopf und Augen gezeichnet. Eine zweite Kette aus if und else if zeichnet Augenbrauen und Mund passend zur Stimmung, beim traurigen Gesicht auch die fallende Träne.
Wichtige Tipps: Der Mund ist ein Trick mit zwei Ellipsen: erst eine rote, dann eine in Gesichtsfarbe ein Stück darüber - übrig bleibt ein Lächeln. Liegt die zweite Ellipse darunter, sieht der Mund traurig aus. Darum speichern rot, gruen und blau die Gesichtsfarbe. Nach den Linien schaltet noStroke() den Rand wieder aus.
`,
  "5.2.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, einen Regler, Text und Formen.
Verwendung: Einen Regler erstellst du in setup() mit regler = createSlider(20, 600, 200);: kleinste Zahl, größte Zahl, Startwert. Die aktuelle Zahl liest du in draw() mit let groesse = regler.value();.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() den Regler unten. draw() liest bei jedem Bild die Zahl des Reglers, berechnet daraus einen Blauwert und zeichnet die Ellipse mit dieser Größe. Links neben dem Regler steht ein Hinweis.
Wichtige Tipps: value() muss in draw() stehen, sonst wird die Zahl nur einmal gelesen und der Regler bewirkt nichts. position() benutzt dieselben Zahlen wie die Zeichenfläche: 300 und 740 liegen unten in der Mitte. let blau = 255 - groesse / 3; macht große Kreise orange und kleine rosa.
`,
  "5.2.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale Variablen, drei Regler, Text und Formen.
Verwendung: Drei Regler von 0 bis 255: reglerRot = createSlider(0, 255, 255);. In draw() liest du die Werte mit let rot = reglerRot.value(); und mischst sie mit fill(rot, gruen, blau);. Den Namen schreibst du mit text("Rot", 20, 650); neben den Regler. Die Zahl rechts daneben schreibst du mit text(rot, 600, 650);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() die drei Regler untereinander. draw() liest bei jedem Bild alle drei Werte, malt den großen Kreis in der gemischten Farbe und daneben drei kleine Kreise, die nur Rot, nur Grün oder nur Blau zeigen. Links stehen die Namen der Regler, rechts ihre Zahlen.
Wichtige Tipps: Alle drei auf 255 ergibt Weiß, alle auf 0 Schwarz. Rot und Grün zusammen ergeben Gelb - Licht mischt sich anders als Malfarbe. Knöpfe und Regler werden nicht mitverkleinert: In einem kleinen Fenster bedecken sie mehr von der Zeichenfläche. Darum stehen die Namen links und die Regler rechts.
`,
  "5.2.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, true/false-Werte, zwei Regler, einen Knopf, Bedingungen und Zufallswerte.
Verwendung: Der Knopf startet die Rakete: knopf.mousePressed(starten); ruft function starten() { gestartet = true; } auf. Im Flug steigt die Rakete mit raketeY = raketeY - tempo;, die Flamme hat die Höhe flamme + random(-15, 15). Zurück auf die Rampe: if (raketeY < -150) { raketeY = 600; gestartet = false; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() zwei Regler und den Knopf Start. draw() liest bei jedem Bild tempo und flamme und zeichnet Sterne und Startrampe. Ist gestartet wahr, steigt die Rakete um tempo Pixel pro Bild, und unter ihr flackert eine Flamme in der eingestellten Länge. Ist sie oben raus, steht sie wieder auf der Rampe und wartet auf den nächsten Start.
Wichtige Tipps: Weil value() bei jedem Bild gelesen wird, kannst du die Regler auch während des Flugs ändern. Die Mitte der Flamme liegt bei raketeY + 50 + flamme / 2 - so beginnt sie immer direkt unter der Rakete, egal wie lang sie ist. Der Hinweis unten erscheint nur, solange gestartet == false ist.
`,
  "5.3.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, einen Farbwähler, eine Bedingung und Formen.
Verwendung: Einen Farbwähler erstellst du in setup() mit farbwaehler = createColorPicker("#ff8800");. In draw() holst du die gewählte Farbe mit let farbe = farbwaehler.color(); und malst mit fill(farbe);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche und den Farbwähler oben links. Danach wird draw() fortlaufend wiederholt. draw() malt Wasser und Sand. Der Fisch schwimmt drei Pixel pro Bild nach rechts und startet hinter dem rechten Rand wieder links. Zum Schluss wird der Fisch in der gewählten Farbe gezeichnet.
Wichtige Tipps: Der Farbwähler öffnet beim Klick ein Fenster, in dem du jede Farbe aussuchen kannst. "#ff8800" ist eine Farbe in Hex-Schreibweise: ff ist Rot, 88 Grün, 00 Blau. fill(farbe) muss vor ellipse() und triangle() stehen, sonst hat der Fisch noch die alte Farbe.
`,
  "5.3.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, zwei Schalter, Bedingungen mit || und else und Zufallswerte.
Verwendung: Einen Schalter erstellst du mit schalterSpuren = createCheckbox("Spuren", false);. Ob der Haken gesetzt ist, prüfst du mit if (schalterSpuren.checked()) { ... }. Ohne Haken: if (schalterSpuren.checked() == false) { background(20, 20, 40); }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem malt setup() einmal den Hintergrund und erstellt die zwei Schalter. draw() malt den Hintergrund nur, wenn bei Spuren kein Haken ist. Dann bewegt es den Kreis und lässt ihn mit || an allen Rändern abprallen. Mit Haken bei Bunt bekommt er jedes Bild eine Zufallsfarbe, sonst ist er gelb. Zum Schluss wird die helle Leiste für die Schalter gezeichnet.
Wichtige Tipps: Die Beschriftung eines Schalters ist schwarz, darum liegt er auf einer hellen Leiste. Weil die Leiste jedes Bild neu gezeichnet wird, malt die Spur nie über die Schalter. Mit Spuren und Bunt zusammen entsteht eine Regenbogen-Schlange. Entfernst du den Haken bei Spuren, ist das Bild sofort wieder leer.
`,
  "5.3.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, eine Auswahlliste, einen Farbwähler, die Maus, Bedingungen mit else if und Zufallswerte.
Verwendung: Die Liste erstellst du mit auswahl = createSelect(); und füllst sie mit auswahl.option("Abprallen");. In draw() liest du die gewählte Zeile mit let art = auswahl.value(); und prüfst if (art == "Abprallen") { ... } else if (art == "Zittern") { ... } else { ... }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() die Auswahlliste mit drei Zeilen und den Farbwähler. draw() malt einen halb durchsichtigen Hintergrund, so zieht der Kreis eine kurze Spur. Je nach gewählter Zeile fliegt der Kreis geradeaus, zittert mit random() oder fliegt zur Maus. Vier ifs halten ihn im Bild. Dann wird der Kreis in der Farbe des Farbwählers gezeichnet, zum Schluss die helle Leiste.
Wichtige Tipps: value() liefert genau den Text der Zeile - "Zur Maus" muss im if genauso geschrieben sein wie bei option(). x = x + (mouseX - x) / 10 legt jedes Bild ein Zehntel des restlichen Wegs zurück: Weit weg ist der Kreis schnell, kurz vor der Maus langsam. Am Rand setzt x = 750 den Kreis zurück ins Bild, so bleibt er auch beim Zittern nicht hängen.
`,
  "5.4.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale Variablen, einen Regler, die Maus, Bedingungen mit && und Formen.
Verwendung: Malen, solange die Maus gedrückt ist: if (mouseIsPressed && mouseY > 100) { ellipse(mouseX, mouseY, groesse, groesse); }. Die Pinselgröße kommt vom Regler: let groesse = regler.value();.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem malt setup() den Hintergrund nur einmal und erstellt den Regler. draw() liest die Pinselgröße. Ist die Maus gedrückt und unterhalb der Leiste, malt es eine Ellipse, deren Farbe von mouseX und mouseY abhängt. Zum Schluss wird die Leiste oben mit Text und Pinsel-Vorschau neu gezeichnet.
Wichtige Tipps: Ohne mouseY > 100 würde auch das Ziehen am Regler malen - der Regler liegt ja auf der Zeichenfläche. Weil background() nicht in draw() steht, bleibt jeder Punkt liegen. Bewegst du die Maus schnell, entstehen einzelne Punkte statt einer Linie: draw() malt nur einmal pro Bild.
`,
  "5.4.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen mit Text, drei Knöpfe, einen Regler, ein Mausereignis, Bedingungen mit && und else if, Linien und Zufallswerte.
Verwendung: Der Stempel landet in mousePressed(): if (stempel == "blume" && mouseY > 140) { ... } else if (stempel == "haus" && mouseY > 140) { ... }. Die Größe holst du mit let g = regler.value();, die Farbe mit let rot = random(0, 255);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem malt setup() den Hintergrund nur einmal und erstellt drei Knöpfe und den Regler. draw() zeichnet nur die Leiste oben neu. Die Knöpfe setzen stempel auf "blume", "haus" oder "ballon". Bei einem Klick läuft mousePressed(): Es würfelt eine Farbe und zeichnet den gewählten Stempel an der Maus, wenn der Klick unter der Leiste war.
Wichtige Tipps: Man kann auch in mousePressed() zeichnen - was dort gemalt wird, bleibt liegen wie beim Pinsel. Das Dach benutzt fill(blau, rot, gruen) mit vertauschten Werten und bekommt so eine andere Farbe als das Haus. mouseY > 140 sorgt dafür, dass ein Klick auf einen Knopf keinen Stempel setzt.
`,
  "5.4.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale und globale Variablen, true/false-Werte, zwei Knöpfe, einen Regler, die Maus, Bedingungen mit && und Linien.
Verwendung: Das Spiegelbild malst du mit ellipse(800 - mouseX, mouseY, groesse, groesse);. Für die Farbe über die Zeit zählt farbe hoch: farbe = farbe + 1; und if (farbe > 255) { farbe = 0; }. Den Vierfach-Modus schaltest du mit if (vierfach) { vierfach = false; } else { vierfach = true; } um.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem malt setup() den dunklen Hintergrund einmal und erstellt Regler und Knöpfe. draw() zählt farbe hoch und berechnet daraus eine Farbe, die sich langsam ändert. Bei gedrückter Maus malt es zwei Ellipsen: an der Maus und gespiegelt auf der anderen Seite. Ist vierfach wahr, kommen zwei Spiegelbilder unten dazu. Dann werden die Mittellinie und die Leiste gezeichnet.
Wichtige Tipps: 800 - mouseX ist vom rechten Rand so weit weg wie mouseX vom linken: Aus 100 wird 700. Die Malfläche geht von 120 bis 800, ihre Mitte ist 460 - darum spiegelt 920 - mouseY oben und unten. rot ist farbe und geht von 0 bis 255, gruen gleichzeitig von 255 nach unten - so wechselt die Farbe von Blau-Grün nach Lila. Nach 255 springt farbe auf 0.
`,
  "5.5.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, zwei Regler, einen Knopf, Bedingungen und Formen.
Verwendung: Die Tempos holst du mit let speedX = reglerX.value(); und let speedY = reglerY.value();. Bewegen: x = x + richtungX * speedX;. Am rechten Rand zurück: if (x > 760) { richtungX = -1; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem malt setup() einmal den Hintergrund und erstellt zwei Regler und den Knopf Neu. draw() liest beide Tempos, bewegt den Ball und dreht an den Rändern die Richtung um. Die Farbe hängt von x und y ab. Weil kein Hintergrund gemalt wird, bleibt die Spur liegen. Nur die Leiste unten wird jedes Bild neu gezeichnet. Neu übermalt alles und setzt den Ball in die Mitte.
Wichtige Tipps: Steht Tempo Y auf 0, fliegt der Ball nur waagerecht hin und her, steht Tempo X auf 0, nur senkrecht. Sind beide gleich, fliegt er schräg im 45-Grad-Winkel. richtung ist immer 1 oder -1, das Tempo kommt nur vom Regler - so kann der Ball am Rand nicht hängen bleiben.
`,
  "5.5.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, viele Variablen, true/false-Werte, einen Knopf, einen Regler, Bedingungen mit && und else, einen Zähler und Zufallswerte.
Verwendung: Umschalten in der Knopf-Funktion: if (party) { party = false; } else { party = true; }. Neuer Hintergrund alle 20 Bilder: zaehler = zaehler + 1; und if (party && zaehler > 20) { hintergrundRot = random(0, 255); ... zaehler = 0; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() den Regler und den Knopf Party. draw() zählt zaehler bei jedem Bild hoch. Ist party wahr und zaehler größer als 20, würfelt draw() eine neue Hintergrundfarbe und setzt zaehler auf 0. Die Kreise bekommen im Party-Modus jedes Bild neue Farben, sonst bleiben alle Farben fest. Die Kreise bewegen sich mit Richtung mal Tempo wie der Ball in Level 1. Jeder Klick auf Party schaltet zwischen an und aus um.
Wichtige Tipps: Der Hintergrund wechselt nur etwa alle 20 Bilder, also dreimal pro Sekunde - ein Flackern bei jedem Bild wäre unangenehm für die Augen. Die Hintergrundfarbe muss darum in globalen Variablen gespeichert werden, sonst wäre sie im nächsten Bild weg. Die Kreise dürfen jedes Bild neu gewürfelt werden, dafür reichen lokale Variablen.
`,
  "5.5.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, viele Variablen, true/false-Werte, zwei Regler, einen Knopf, die Tastatur, Bedingungen mit && und else if, einen Zähler und Zufallswerte.
Verwendung: Die Ränder hängen von der Größe ab: let radius = groesse / 2; und if (x1 > 800 - radius) { richtungX1 = random(-1.5, -0.5); }. Neue Richtungen mit der Leertaste: if (key == " ") { richtungX1 = random(-1.5, 1.5); ... }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() zwei Regler und den Knopf Party. draw() liest tempo und groesse und würfelt eine Farbe. Ohne Party wird jedes Bild der dunkle Hintergrund gemalt, mit Party nur alle 20 Bilder ein bunter - dazwischen ziehen die Kreise Spuren. Am Rand bekommt ein Kreis eine zufällige Richtung zurück ins Bild. Die Leertaste gibt beiden Kreisen in keyPressed() neue Zufallsrichtungen.
Wichtige Tipps: Die Richtung am rechten Rand ist immer negativ, am linken immer positiv - so kann kein Kreis hängen bleiben, auch nicht, wenn du ihn mit dem Regler plötzlich größer machst. fill(blau, rot, gruen) mit vertauschten Werten gibt dem zweiten Kreis eine andere Farbe, ohne neu zu würfeln. Es gibt kein Ziel und kein Verlieren: Baue die verrückteste Party.
`,
  "6.1.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen und Text.
Verwendung: Eine Schleife schreibst du so: for (let i = 0; i < 10; i = i + 1) { ... }. Im ersten Teil startet der Zähler i bei 0, der zweite Teil i < 10 ist die Bedingung, und der dritte Teil i = i + 1 zählt nach jedem Durchgang weiter. In den geschweiften Klammern rechnest du mit i, zum Beispiel let x = 40 + i * 80;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet den Hintergrund. Dann läuft die Schleife 10 Mal: Bei jedem Durchgang wird x aus i berechnet, ein gelber Kreis gezeichnet und der Wert von i darunter geschrieben.
Wichtige Tipps: i zählt von 0 bis 9 - das sind 10 Durchgänge, denn bei i = 10 ist i < 10 falsch und die Schleife hört auf. Die Variable i gibt es nur innerhalb der Schleife. Mit text(i, x - 7, 470); siehst du, welchen Wert i bei jedem Kreis hat.
`,
  "6.1.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, eine Bedingung und den Rest-Operator %.
Verwendung: Den Farbverlauf rechnest du mit let blau = 30 + i * 25; aus. Für das Lauflicht schreibst du let aktiv = int(zeit / 10) % 10; und in der Schleife if (i == aktiv) { groesse = 78; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm zählt zeit hoch und berechnet daraus aktiv. In der Schleife bekommt jeder Kreis Farbe und Größe aus i. Ist i gleich aktiv, werden Größe und Farbe überschrieben: Der Kreis wird groß und gelb. Alle Kreise bekommen einen weißen Rand, damit man auch den dunkelsten sieht.
Wichtige Tipps: % gibt den Rest beim Teilen: 23 % 10 ist 3. int() schneidet die Nachkommastellen ab: zeit / 10 wächst so nur alle 10 Bilder um 1. % 10 ergibt immer 0 bis 9 - genau die Werte von i. Mit / 5 statt / 10 läuft das Licht doppelt so schnell. Achte auf == im Vergleich, ein einzelnes = würde i verändern.
`,
  "6.1.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Linien, Text und den Rest-Operator %.
Verwendung: Einen Zähler baust du mit let zeit = 0; ganz oben und zeit = zeit + 1; in draw(). In der Schleife rechnest du let tempo = 1 + i * 0.5; und let x = (zeit * tempo) % 900 - 50; aus.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Bei jedem Bild zählt zeit um 1 hoch. Die Schleife läuft 10 Mal: Für jede Bahn rechnet sie y, tempo und x aus i aus, zeichnet die weiße Bahnlinie, den orangen Kreis und die Startnummer i auf den Kreis.
Wichtige Tipps: % gibt den Rest beim Teilen: 905 % 900 ist 5. Darum fängt x nach 900 wieder vorne an. Mit - 50 startet der Kreis links außerhalb des Bildes, so taucht er sanft auf. Kreis 9 hat tempo 5.5 und überholt alle anderen.
`,
  "6.2.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Bedingungen, Linien und Formen.
Verwendung: Die Verschiebung: verschiebung = verschiebung - 2; und if (verschiebung < -160) { verschiebung = verschiebung + 160; }. Jede Perle: let x = i * 80 + verschiebung;. Oben oder unten: if (i % 2 == 1) { y = 460; naechstesY = 340; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm macht verschiebung kleiner und setzt sie nach zwei Abständen zurück. Die Schleife zeichnet 13 Perlen. Für jede Perle legt sie fest, ob sie oben oder unten liegt, berechnet die Farbe aus x und zeichnet eine Linie zur nächsten Perle, dann die Perle mit einem weißen Glanzpunkt.
Wichtige Tipps: i % 2 ist der Rest beim Teilen durch 2: bei geraden Zahlen 0, bei ungeraden 1. Die Kette springt um 160 statt 80 zurück, weil sich das Muster erst nach zwei Perlen wiederholt. Mit 300 und 500 statt 340 und 460 wird der Zickzack höher.
`,
  "6.2.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Bedingungen und Linien.
Verwendung: Zwei eigene Variablen: let kette1X = 0; und let kette2X = 0;. In der Schleife: let x1 = i * 80 + kette1X; und let x2 = i * 80 + kette2X;. Die Farbe wechselt mit if (i % 2 == 0) { ... } else { ... }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm macht kette1X kleiner und kette2X größer und setzt beide nach zwei Abständen zurück. Dann zeichnet es zwei Schnüre. In jedem der 13 Durchgänge zeichnet die Schleife einen Kreis in Kette 1 und einen in Kette 2, jeweils in der Farbe für gerade oder ungerade i.
Wichtige Tipps: Mit abwechselnden Farben sehen nur Kreise mit zwei Plätzen Abstand gleich aus - darum ist der Sprung jetzt 160 statt 80. kette2X wird zurückgesetzt, sobald es größer als 0 ist. Die Ketten können verschiedene Tempos haben, hier 2 und 3.
`,
  "6.2.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Bedingungen, Abstände, Linien und die Maus.
Verwendung: Das Tempo aus der Maus: let tempo = (mouseX - 400) / 40;. Die Höhe: let y1 = 100 + mouseY * 0.75; und let y2 = 800 - y1;. Die Lupe: let abstand1 = dist(x1, y1, mouseX, mouseY); und if (abstand1 < 150) { groesse1 = 60 + (150 - abstand1) / 2; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm rechnet tempo aus mouseX aus. Kette 1 bewegt sich um tempo, Kette 2 um -tempo. Vier ifs setzen beide Ketten zurück, egal in welche Richtung sie fahren. Aus mouseY werden die Höhen der Ketten. In der Schleife misst dist() für jeden Kreis den Abstand zur Maus und macht nahe Kreise größer. Ein Klick wählt in mousePressed() neue Farben.
Wichtige Tipps: Steht die Maus genau in der Mitte, ist tempo 0 und die Ketten stehen still. Weil die Ketten jetzt in beide Richtungen fahren können, braucht jede zwei ifs zum Zurücksetzen. y2 = 800 - y1 spiegelt die zweite Kette: Geht die eine hoch, geht die andere runter.
`,
  "6.3.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Bedingungen mit || und Umrisse.
Verwendung: Die Größe rechnest du mit let groesse = 360 - i * 36; aus. Alle Kreise haben dieselbe Mitte: ellipse(x, y, groesse, groesse);. Die Farbe kommt aus let gruen = i * 25;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm bewegt x und y und lässt die Zielscheibe an den Rändern abprallen. Dann zeichnet die Schleife 10 Kreise von groß nach klein um x und y, jeden etwas gelber als den davor. Weil jeder kleinere Kreis auf dem größeren liegt, sieht man Ringe.
Wichtige Tipps: Was später gezeichnet wird, liegt oben. Darum muss der größte Kreis zuerst kommen. Der größte Kreis hat den Radius 180 - darum prallt die Scheibe schon bei 180 und 620 ab. Der dunkle Rand mit stroke() trennt die Ringe sichtbar voneinander.
`,
  "6.3.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, verschachtelte Bedingungen, den Rest-Operator % und die Maus.
Verwendung: Gedrückt halten prüfst du mit if (mouseIsPressed && abstand < 90) { abstand = abstand + 3; }. Die Größe: let groesse = (10 - i) * abstand;. Die wandernde Farbe: let rot = (zeit * 8 + i * 25) % 255;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Die Zielscheibe fliegt wie in Level 1. Ist die Maus gedrückt, wächst abstand bis 90, sonst schrumpft er zurück auf 36. In der Schleife bekommt jeder Ring seine Größe aus i und abstand. Bei gedrückter Maus färbt ein if mit i % 2 die Ringe abwechselnd in zwei wandernden Farben, sonst rot und weiß.
Wichtige Tipps: mouseIsPressed ist wahr, solange die Taste unten ist - anders als mousePressed(), das nur einmal pro Klick läuft. Weil abstand in kleinen Schritten wächst und schrumpft, gehen die Ringe weich auseinander und zusammen. Ein if in einem if ist erlaubt: Erst wird die Maus geprüft, dann gerade oder ungerade.
`,
  "6.3.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Bedingungen, die Maus und ein Tastaturereignis.
Verwendung: Das Wachsen: wachsen = wachsen + tempo; und if (wachsen > 140) { wachsen = wachsen - 140; }. Die Größe: let groesse = 700 - i * 70 + wachsen;. Die Mitte jedes Rings: let x = 400 + (mouseX - 400) * (1 - groesse / 800);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm setzt tempo auf 2, bei gedrückter Maus auf 7, und lässt wachsen um tempo wachsen. Die Schleife zeichnet 11 Ringe, abwechselnd farbig und weiß. Jeder Ring rechnet aus seiner Größe aus, wie weit er zur Maus rutscht. Zum Schluss kommt der Hinweistext mit dunklem Rand. Die Leertaste wählt in keyPressed() eine neue Farbe.
Wichtige Tipps: 140 ist genau zwei Ringbreiten: Beim Sprung liegt jeder Ring dort, wo vorher ein Ring mit derselben Farbe war. 1 - groesse / 800 ist bei kleinen Ringen fast 1 - sie sitzen fast bei der Maus. Bei großen Ringen ist es fast 0 - sie bleiben in der Mitte.
`,
  "6.4.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Bedingungen mit || und Linien.
Verwendung: Eine Linie zeichnest du mit line(x1, y1, x2, y2);. Im Fächer wandert nur der Start: line(startX, 760, x, 40); mit let x = i * 40;. Den Start bewegst du mit startX = startX + tempo; und drehst ihn am Rand um: tempo = -tempo;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm bewegt startX und dreht die Richtung um, wenn startX kleiner als 100 oder größer als 700 ist. Dann läuft die Schleife 21 Mal: Sie rechnet das Ende x und die Farbe aus i aus und zeichnet eine Linie von startX unten nach oben.
Wichtige Tipps: Linien bekommen ihre Farbe mit stroke(), nicht mit fill(). 21 Linien brauchst du, damit die letzte genau bei x = 800 endet: 20 * 40 = 800. startX steht in allen Linien - darum bewegen sich alle zusammen.
`,
  "6.4.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Linien und die Maus.
Verwendung: Das Ende jeder Linie ist die Maus: line(x, 0, mouseX, mouseY); für oben, line(0, x, mouseX, mouseY); für links. Die Farbe aus der Maus: let rot = mouseX * 0.3;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst berechnet das Programm rot und blau aus der Position der Maus. In jedem der 21 Durchgänge zeichnet die Schleife vier Linien: von oben und unten in der einen Farbe, von links und rechts in der anderen. Danach kommt ein gelber Punkt an die Stelle der Maus.
Wichtige Tipps: Bevor du die Maus bewegst, sind mouseX und mouseY 0 - dann zeigen alle Linien in die Ecke oben links. Bei line(0, x, ...) ist x eigentlich die Höhe am linken Rand: dieselbe Zahl kann x oder y sein. 0.3 sorgt dafür, dass die Farbe bei 800 Pixeln nur bis 240 geht.
`,
  "6.4.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Linien, die Maus und ein Tastaturereignis.
Verwendung: Der Schritt von 0 bis 1 ist let t = i / anzahl;. Ein Punkt von der Ecke oben links zur Maus: let links = mouseX * t; und let oben = mouseY * t;. Ein Punkt von der Maus zur Ecke oben rechts: let rechts2 = mouseX + (800 - mouseX) * t; und let oben2 = mouseY - mouseY * t;. Die Linie dazwischen: line(links, oben, rechts2, oben2);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Die Schleife läuft anzahl + 1 Mal. Bei jedem Durchgang rechnet sie aus t acht Zahlen aus: vier Punkte auf dem Weg von den Ecken zur Maus und vier auf dem Weg von der Maus zur nächsten Ecke. Dann zeichnet sie vier Linien, zwei in der einen und zwei in der Gegenfarbe. Bei jedem Tastendruck läuft keyPressed(): m und w ändern anzahl, f wählt neue Farben.
Wichtige Tipps: Keine Linie ist krumm - die Kurve entsteht nur dadurch, wie die geraden Linien übereinanderliegen. Bei t = 0 liegt der erste Punkt in der Ecke, bei t = 1 bei der Maus. 255 - rot ergibt die Gegenfarbe. anzahl bleibt zwischen 5 und 60, damit es nicht zu wenige oder zu viele Fäden werden.
`,
  "6.5.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei verschachtelte Schleifen, Variablen, Text und die Maus.
Verwendung: Eine Schleife in einer Schleife schreibst du so: for (let x = 80; x < 800; x = x + 80) { for (let y = 80; y < 800; y = y + 80) { ... } }. Die Farbe kommt aus let rot = x / 3; und let gruen = y / 3;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm rechnet aus mouseX die Größe aus. Die äußere Schleife setzt x nacheinander auf 80, 160, ... 720. Für jedes x läuft die innere Schleife ganz durch und zeichnet die Kreise bei y = 80, 160, ... 720. So entsteht Spalte für Spalte ein Gitter aus 81 Kreisen.
Wichtige Tipps: Die Schleifen zählen hier direkt mit x und y statt mit i - so sieht man sofort, wo der Kreis hinkommt. Die innere Schleife läuft 9 Mal für jeden der 9 Schritte der äußeren: 9 * 9 = 81. Achte auf die geschweiften Klammern: Die innere Schleife muss ganz in der äußeren stehen.
`,
  "6.5.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei verschachtelte Schleifen, Variablen, Zufallswerte und Umrisse.
Verwendung: Die Schleifen: for (let x = 0; x < 830; x = x + 30) und innen dasselbe mit y. Jeder Ring: let rot = random(0, 255); und so weiter, dann stroke(rot, gruen, blau, 120); und ellipse(x, y, 50, 50);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. setup() malt den Hintergrund nur einmal. In draw() laufen die beiden Schleifen über das ganze Bild: Für jede Stelle wählt das Programm drei Zufallszahlen und zeichnet einen halb durchsichtigen Ring ohne Füllung. Bei jedem Bild kommen neue Ringe über die alten.
Wichtige Tipps: 830 statt 800, damit auch am rechten und unteren Rand Ringe sitzen. Die Ringe sind größer als der Abstand, darum überlappen sie. Die vierte Zahl in stroke() geht von 0 (unsichtbar) bis 255 (ganz deckend) - mit 255 flackert das Bild sehr stark.
`,
  "6.5.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei verschachtelte Schleifen, Variablen, true/false-Werte, Bedingungen mit &&, Zufallswerte, Abstände, die Maus und die Tastatur.
Verwendung: Der Abstand jedes Rings zur Maus: let abstand = dist(x, y, mouseX, mouseY);. Die Farbe daraus: let rot = 255 - abstand / 3; und let blau = abstand / 3;. Glitzer nur in der Nähe: if (glitzer && abstand < 200) { rot = random(0, 255); }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Die beiden Schleifen laufen in Schritten von raster über das Bild. Für jeden Ring misst das Programm den Abstand zur Maus. Ist er kleiner als 200, wird der Ring größer. Die Farbe geht von rot nahe der Maus nach blau weit weg. Ist glitzer an, bekommen nahe Ringe Zufallsfarben. Ein Klick schaltet glitzer um, die Tasten 1, 2 und 3 setzen raster auf 20, 30 oder 50.
Wichtige Tipps: Mit raster 20 zeichnet das Programm über 1700 Ringe pro Bild - Schleifen schaffen das mühelos. (200 - abstand) / 3 ist bei der Maus am größten und bei 200 genau 0, darum wachsen die Ringe weich an. abstand / 3 kann über 255 gehen, das ist kein Problem: Farben über 255 bleiben einfach 255.
`,
  "7.1.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei Schleifen ineinander, Variablen, Dreiecke und den Rest-Operator %.
Verwendung: Die Kacheln: for (let x = 0; x < 800; x = x + 80) { for (let y = 0; y < 800; y = y + 80) { ... } }. Das erste Dreieck: triangle(x, y, x + 80, y, x, y + 80);. Das zweite Dreieck: triangle(x + 80, y, x + 80, y + 80, x, y + 80);. Die Farbe aus der Position: let rot = 30 + x * 0.3;. Der wandernde Streifen: let gruen2 = (zeit + x + y) % 255;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Bei jedem Bild wird zeit um 2 größer. Die äußere Schleife geht die Spalten durch, die innere bei jeder Spalte alle Zeilen - zusammen 10 × 10 = 100 Kacheln. Für jede Kachel werden die Farben aus x und y berechnet und zwei Dreiecke gezeichnet, die zusammen das Quadrat füllen.
Wichtige Tipps: triangle() braucht drei Punkte, also sechs Zahlen. Die beiden Dreiecke teilen sich die Diagonale von (x + 80, y) nach (x, y + 80). rot bleibt unter 255, weil x höchstens 720 ist. % 255 lässt gruen2 nach 254 wieder bei 0 anfangen - darum hat der grüne Streifen eine scharfe Kante.
`,
  "7.1.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei Schleifen ineinander, Variablen, Bedingungen, Zufallswerte mit festem Startwert, Linien und die Maus.
Verwendung: Der feste Startwert: randomSeed(muster);. Der Münzwurf für jede Kachel: if (random(0, 1) < 0.5) { line(x, y, x + 40, y + 40); } else { line(x + 40, y, x, y + 40); }. Ein neues Labyrinth: function mousePressed() { muster = random(0, 1000); }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Am Anfang jedes Bildes setzt randomSeed(muster) den Zufall auf den gleichen Startwert. Die beiden Schleifen gehen alle 20 × 20 Kacheln durch, wählen eine Farbe aus der Position und zeichnen per Zufall die eine oder die andere Diagonale. Bei jedem Klick läuft mousePressed() und ändert muster.
Wichtige Tipps: Ohne randomSeed() würde random() in jedem Bild neue Zahlen liefern - das Labyrinth würde wild flackern. random(0, 1) < 0.5 ist in der Hälfte der Fälle wahr, wie ein Münzwurf. strokeWeight(8) macht die Linien dick genug, damit Gänge entstehen. Die Diagonalen enden genau an den Ecken der Kacheln, darum passen sie aneinander.
`,
  "7.1.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei Schleifen ineinander, Variablen, Bedingungen, Zufallswerte mit festem Startwert, Abstände, die Maus und die Tastatur.
Verwendung: Die Zufallszahl jeder Kachel: let richtung = random(0, 1);. Die Mitte der Kachel: let mitteX = x + groesse / 2;. Umdrehen nahe der Maus: if (dist(mitteX, mitteY, mouseX, mouseY) < 120) { richtung = 1 - richtung; }. Die Diagonale wählen: if (richtung < 0.5) { line(x, y, x + groesse, y + groesse); }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. randomSeed(muster) hält den Zufall fest. Die Schleifen laufen in Schritten von groesse über das Bild. Jede Kachel zieht eine Zufallszahl. Ist die Kachel nah an der Maus, wird die Zahl umgedreht, die Linie gelb und dicker. Dann wird die passende Diagonale gezeichnet. Ein Klick ändert muster, die Tasten 1, 2 und 3 ändern groesse.
Wichtige Tipps: random() muss für jede Kachel genau einmal aufgerufen werden, auch bei der Maus - sonst verrutschen alle folgenden Zufallszahlen und das ganze Labyrinth wechselt. 1 - richtung macht aus einer kleinen Zahl eine große: aus 0.2 wird 0.8. strokeWeight(groesse / 5) passt die Linien an die Kachelgröße an.
`,
  "7.2.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei Schleifen ineinander, Variablen, Linien, durchsichtige Farben und den Rest-Operator %.
Verwendung: Die Punkte oben: for (let obenX = 0; obenX <= 800; obenX = obenX + 80). Darin die Punkte unten: for (let untenX = 0; untenX <= 800; untenX = untenX + 80). Der Faden: line(obenX, 100, untenX, 700);. Die Farbe: let rot = obenX * 0.3; und let gruen = (zeit + obenX + untenX) % 255;. Durchsichtig: stroke(rot, gruen, blau, 180);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Bei jedem Bild wird zeit um 3 größer. Die äußere Schleife wählt einen Punkt oben, die innere geht dann alle Punkte unten durch und zieht zu jedem einen Faden. Danach ist der nächste Punkt oben dran - so ist am Ende jeder mit jedem verbunden.
Wichtige Tipps: Die innere Schleife läuft bei jedem Durchgang der äußeren komplett durch: 11 Punkte oben mal 11 Punkte unten ergibt 121 Fäden. <= 800 statt < 800 sorgt dafür, dass auch der Punkt ganz rechts dabei ist. Die vierte Zahl bei stroke() geht von 0 (unsichtbar) bis 255 (ganz deckend).
`,
  "7.2.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei Schleifen ineinander, Variablen, Linien, durchsichtige Farben und die Maus.
Verwendung: Der Punkt unten hängt an der Maus: let punktX = mouseX + (untenX - 400) * 0.5; und let punktY = 300 + mouseY / 2;. Der Faden: line(obenX, 100, punktX, punktY);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Die beiden Schleifen gehen wieder alle Paare aus einem Punkt oben und einem Punkt unten durch. Der obere Punkt bleibt fest, der untere wird bei jedem Bild aus der Mausposition neu berechnet. Darum folgt das ganze Netz der Maus.
Wichtige Tipps: untenX - 400 ist für den mittleren Punkt 0, links davon negativ, rechts davon positiv - so liegt die Reihe um die Maus herum. * 0.5 macht die Reihe halb so breit. mouseY / 2 ist höchstens 400, darum bleibt punktY zwischen 300 und 700.
`,
  "7.2.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei Schleifen ineinander, Variablen, Bedingungen, Abstände, Linien, die Maus und die Tastatur.
Verwendung: Wie weit die Maus im Netz ist: let t = (mouseY - 100) / 600;. Wo der Faden auf der Höhe der Maus ist: let fadenX = obenX + (untenX - obenX) * t;. Leuchten: if (dist(fadenX, mouseY, mouseX, mouseY) < 30) { rot = 255; strokeWeight(3); }. Der Punktabstand: let abstand = 800 / anzahl;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Aus anzahl wird zuerst abstand berechnet. Dann gehen die Schleifen alle Fäden durch. Jeder Faden ist erst dunkel und dünn. Läuft er nah an der Maus vorbei, wird er hell, bunt und dick. Bei jedem Tastendruck läuft keyPressed(): m und w ändern anzahl.
Wichtige Tipps: Bei t = 0 ist fadenX genau obenX, bei t = 1 genau untenX - dazwischen wandert der Punkt am Faden entlang. obenX < 801 statt <= 800 hilft, wenn abstand eine Kommazahl ist und sich kleine Rechenfehler einschleichen. anzahl bleibt zwischen 4 und 30, sonst werden es zu viele Fäden.
`,
  "7.3.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Bedingungen und den Rest-Operator %.
Verwendung: Die Welle für jeden Kreis: let hoehe = (zeit + i * 10) % 100;. Die zweite Hälfte umdrehen: if (hoehe > 50) { hoehe = 100 - hoehe; }. Die Höhe auf dem Bild: let y = 560 - hoehe * 6;. Der Schatten: ellipse(x, 590, 34 - hoehe / 3, 10);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Bei jedem Bild wird zeit um 2 größer. Die Schleife zeichnet 20 Kreise. Für jeden rechnet sie hoehe aus, dreht Werte über 50 um und zeichnet erst den Schatten am Boden und dann den Kreis in der passenden Höhe.
Wichtige Tipps: % 100 allein würde nur hochzählen und dann springen - erst das Umdrehen mit 100 - hoehe macht ein Hoch und Runter daraus. Weil i * 10 bei 10 Kreisen 100 ergibt, haben Kreis 0 und Kreis 10 die gleiche Höhe: Es passen zwei Wellen in die Reihe. Minus bei y bedeutet: größere hoehe = weiter oben.
`,
  "7.3.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Bedingungen und den Rest-Operator %.
Verwendung: Die Welle: let hoehe = (zeit + i * 5) % 100; mit if (hoehe > 50) { hoehe = 100 - hoehe; }. Größe aus der Welle: let groesse = 20 + hoehe;. Farbe aus der Welle: let rot = 255 - hoehe * 4; und let gruen = hoehe * 5;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Bei jedem Bild wird zeit um 2 größer. Die Schleife rechnet für jeden der 20 Kreise die Welle aus. Aus dieser einen Zahl entstehen y, groesse, rot, gruen und blau. Dann wird der Kreis gezeichnet.
Wichtige Tipps: Eine einzige Zahl kann viele Dinge gleichzeitig steuern - darum passen Höhe, Größe und Farbe immer zusammen. hoehe geht von 0 bis 50, also groesse von 20 bis 70 und gruen von 0 bis 250. Je kleiner die Zahl bei i * 5, desto länger wird die Welle.
`,
  "7.3.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei Schleifen ineinander, Variablen, true/false-Werte, Bedingungen, Abstände, den Rest-Operator % und die Maus.
Verwendung: Das Tempo: let tempo = 1 + mouseX / 100; und zeit = zeit + tempo;. Der Versatz: let versatz = (x + y) / 4;, bei Ringen versatz = dist(x, y, mouseX, mouseY) / 4;. Die Welle: let welle = (zeit + versatz) % 100; mit if (welle > 50) { welle = 100 - welle; }. Die Größe: let groesse = 6 + welle * 0.75;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst wird zeit um tempo größer - je weiter rechts die Maus, desto mehr. Dann gehen die beiden Schleifen alle 400 Kreise durch. Jeder Kreis bekommt seinen Versatz, rechnet daraus die Welle und bekommt so Größe und Farbe. Bei jedem Klick läuft mousePressed() und schaltet ringe um.
Wichtige Tipps: Kreise mit gleichem versatz sind immer gleich groß - bei x + y liegen sie auf einer Schräge, bei dist() auf einem Kreis um die Maus. Das + 1 bei tempo sorgt dafür, dass sich auch ganz links noch etwas bewegt. zeit darf eine Kommazahl sein, % funktioniert trotzdem.
`,
  "7.4.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei verschachtelte Schleifen, Variablen, einen Zähler, verschachtelte if-Abfragen und verschiedene Formen.
Verwendung: Die äußere Abfrage ist if (x < 400) { ... } else { ... }. In beiden Zweigen steht eine zweite Abfrage: if (y < 400) { ... } else { ... }. Oben links zeichnet ellipse(x, y, 30 + puls, 30 + puls); rote Kreise, unten links zeichnet rect(x, y, 60 - puls, 60 - puls); gelbe Quadrate, oben rechts entstehen mit triangle() blaue Dreiecke und unten rechts mit zwei line()-Befehlen grüne Kreuze. Damit puls nicht springt, zählt es ab 30 wieder herunter: if (puls > 30) { puls = 60 - puls; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Bei jedem Bild zählt zeit eins hoch, und daraus wird puls berechnet. Dann laufen die zwei Schleifen über alle 100 Felder. Für jedes Feld entscheidet zuerst das äußere if (links oder rechts) und dann das innere if (oben oder unten), welcher der vier Zweige ausgeführt wird. Nur dieser eine Zweig zeichnet etwas. hell = y / 8 macht die Formen nach unten hin heller.
Wichtige Tipps: Rücke jede Ebene der ifs weiter ein und prüfe, ob jede geöffnete Klammer { wieder geschlossen wird - so behältst du den Überblick. Die Felder liegen bei 40, 120, ... 760, deshalb trifft x < 400 genau die linke Hälfte. rectMode(CENTER) sorgt dafür, dass rect() wie ellipse() von der Mitte aus gezeichnet wird. Wenn die Kreise wachsen, schrumpfen die Quadrate, weil dort 60 - puls steht.
`,
  "7.4.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei verschachtelte Schleifen, Variablen, den Abstand mit dist(), if mit else if, ein verschachteltes if, Zufall und die Maus.
Verwendung: Der Abstand zur Maus: let abstand = dist(x, y, mouseX, mouseY);. Zuerst bekommt jeder Punkt Standardwerte: let groesse = 8; und let rot = 60 + x / 5;. Innerer Ring: if (abstand < 100) { groesse = 38; ... }. Äußerer Ring: else if (abstand < 200) { groesse = 22; ... }. Funkeln im inneren Ring: if (mouseIsPressed) { rot = random(100, 255); ... }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Bei jedem Bild laufen die zwei Schleifen über alle 400 Punkte. Für jeden Punkt wird der Abstand zur Maus gemessen. Dann prüft das Programm von innen nach außen: Ist der Punkt näher als 100, gilt der innere Ring, sonst wird geprüft, ob er näher als 200 ist. Trifft nichts zu, bleiben die Standardwerte. Erst am Ende zeichnet ellipse() den Punkt mit der gewählten Größe und Farbe.
Wichtige Tipps: Die Reihenfolge ist wichtig: Die kleinere Zahl (100) muss zuerst geprüft werden, sonst würde jeder nahe Punkt schon bei abstand < 200 hängen bleiben. Bei else if wird höchstens ein Zweig ausgeführt. Die Standardwerte vor den ifs sind der Fall „weit weg“ - dafür brauchst du kein eigenes else. Die Schrift bekommt mit stroke() einen dunklen Rand, damit sie auch auf hellen Punkten lesbar bleibt.
`,
  "7.4.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei verschachtelte Schleifen, Variablen, verschachtelte if-Abfragen, Rest mit %, dist(), die Maus und Tastatur- und Mausereignisse.
Verwendung: Der Schalter: let anders = false;. Streifen: if (muster == 1) { if (x % 80 == 20) { anders = true; } }. Schachbrett: if ((x + y) % 80 == 0). Ringe: let mitte = dist(x, y, 400, 400); und if (int(mitte / 80) % 2 == 0). Die Gegenfarbe: rot = 255 - rot1;. Neue Farben beim Klick: rot1 = random(0, 255); in mousePressed().
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Für jedes der 400 Felder setzt das Programm zuerst anders auf false. Dann prüft es, welches muster gerade gewählt ist, und darin, ob das Feld zum Muster gehört. Danach bekommt das Feld die erste Farbe oder - wenn anders true ist - die Gegenfarbe. Zum Schluss machen die Maus-Zonen nahe Felder groß und hell. Bei einem Tastendruck läuft keyPressed() und ändert muster, bei einem Klick läuft mousePressed() und würfelt rot1, gruen1 und blau1 neu.
Wichtige Tipps: Die Felder liegen bei 20, 60, 100, ...: x % 80 ist deshalb abwechselnd 20 und 60 - so wird jede zweite Spalte anders. Bei x + y wechselt die Summe von Feld zu Feld zwischen „durch 80 teilbar“ und „nicht teilbar“, nach rechts und nach unten - das ist das Schachbrett. int(mitte / 80) zählt, im wievielten Ring ein Feld liegt, und % 2 macht daraus abwechselnd 0 und 1. Die Gegenfarbe 255 - rot1 sorgt dafür, dass sich die beiden Farben meistens deutlich unterscheiden.
`,
  "7.5.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei verschachtelte Schleifen, Variablen, einen Zähler, Zufall mit random() und randomSeed() und Rechtecke.
Verwendung: Der Takt: let takt = int(zeit / 20);. Gleiche Zufallszahlen für den ganzen Takt: randomSeed(takt);. Das Pulsieren: let groesse = 76 - (zeit % 20) / 2;. In der Schleife bekommt jedes Feld seine Farbe mit let rot = random(0, 255); und so weiter und wird mit rect(x, y, groesse, groesse, 8); gezeichnet.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Bei jedem Bild zählt zeit eins hoch. Daraus berechnet das Programm takt und setzt mit randomSeed(takt) den Zufall auf einen festen Anfang. Dann laufen die zwei Schleifen über alle Felder und holen sich nacheinander je drei Zufallszahlen für rot, gruen und blau. Weil der Zufall bei jedem Bild desselben Takts gleich beginnt, bekommt jedes Feld wieder dieselbe Farbe. Erst wenn takt eins weiterspringt, ändern sich alle Farben auf einmal.
Wichtige Tipps: randomSeed() muss vor der Schleife stehen und nicht darin - sonst bekäme jedes Feld dieselbe Farbe. Ohne randomSeed() würden die Farben 60 Mal pro Sekunde flackern. int() schneidet die Nachkommastellen ab: int(39 / 20) ist 1, int(40 / 20) ist 2. Die fünfte Zahl in rect() rundet die Ecken ab.
`,
  "7.5.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei verschachtelte Schleifen, Variablen, einen Zähler, Zufall mit randomSeed(), dist(), if und else, die Maus und durchsichtige Farben.
Verwendung: Der Abstand: let abstand = dist(x, y, mouseX, mouseY);. Im Licht: if (abstand < radius) { rot = rot + 60; ... }. Im Dunkeln: else { rot = rot * 0.25; ... }. Der Lichtfleck: fill(255, 255, 200, 25); und ellipse(mouseX, mouseY, radius * 2, radius * 2); und dazu ein zweiter, halb so großer Kreis.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Wie im letzten Level sorgen takt und randomSeed() für Farben, die bis zum nächsten Takt stehen bleiben. Neu ist: Nachdem ein Feld seine Zufallsfarbe bekommen hat, prüft das if, ob es im Lichtkegel liegt, und macht die Farbe heller oder dunkler. Erst danach wird das Feld gezeichnet. Ganz am Ende kommen die zwei durchsichtigen Kreise und die Schrift über die Felder.
Wichtige Tipps: Mal 0.25 heißt: nur noch ein Viertel der Farbe - das Feld wird dunkel, behält aber seinen Farbton. Werte über 255 sind kein Problem, p5.js macht daraus einfach 255. Die vierte Zahl in fill() ist die Durchsichtigkeit: 25 ist fast unsichtbar, zwei Kreise übereinander ergeben einen weichen Rand. Der Durchmesser ist radius * 2, weil ellipse() die ganze Breite erwartet.
`,
  "7.5.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei verschachtelte Schleifen, Variablen, Zähler, Zufall mit randomSeed(), if mit else if, dist(), die Maus, durchsichtige Farben und Tastatur- und Mausereignisse.
Verwendung: Farbschema warm: if (schema == "w") { rot = random(200, 255); gruen = random(40, 180); blau = random(0, 60); }, kalt mit else if (schema == "k") und bunt im else. Der Blitz: if (blitz > 0) { fill(255, 255, 255, blitz); rect(400, 400, 800, 800); blitz = blitz - 10; }. Das Tempo: let takt = int(zeit / tempo);. Die Tasten: if (key == "w" || key == "k" || key == "b") { schema = key; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Bei jedem Bild zählt zeit hoch, und takt mit randomSeed() hält die Farben bis zum nächsten Takt fest. In der Schleife entscheidet zuerst das Farbschema über die Zufallsfarbe und dann der Lichtkegel, ob das Feld hell oder dunkel wird. Danach kommen der Lichtfleck, der Blitz (nur solange blitz größer als 0 ist) und die Leiste mit der Schrift. keyPressed() ändert schema oder startet den Blitz, mousePressed() wechselt das tempo.
Wichtige Tipps: Die Zufallsbereiche bestimmen die Stimmung: Bei warm ist rot immer groß und blau klein, bei kalt ist es umgekehrt. Der Blitz wird nach den Feldern gemalt, damit er über allem liegt - nach 26 Bildern ist er verschwunden. Die dunkle Leiste mit fill(0, 0, 0, 170) hält die Schrift auf jeder Farbe lesbar. Baue eine Taste nach der anderen ein und teste sie, bevor du die nächste anfängst.
`
};

// Englische IT-Hilfe (Sprache "English" in den Einstellungen)
const technicalExplanationEn = {
  "1.1.1": `
Tools: In this task we use functions and methods.
Usage: You create a canvas like this: createCanvas(<width>, <height>);. Example: createCanvas(800, 800);. With background(<red>, <green>, <blue>); you color the background. Example: background(250, 0, 0); makes red.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. Each time, background(250, 0, 0); colors the whole canvas red.
Important tips: setup() runs only once at the start, draw() runs again and again. Every command ends with a semicolon. The three values in background() stand for red, green and blue, and each one goes from 0 to 255. Make sure that every opening bracket { is closed again with }.
`,
  "1.1.2": `
Tools: In this task we use functions and methods.
Usage: With only one value in background(<brightness>); you color the background gray. Example: background(80); makes dark gray. You write an ellipse like this: ellipse(<x-position>, <y-position>, <width>, <height>);. Example: ellipse(400, 400, 250, 250);. With fill(<red>, <green>, <blue>); you set its color first.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(80); colors the background dark gray. Then fill(255, 220, 0); sets the color to yellow and ellipse(400, 400, 250, 250); draws a yellow circle in the middle.
Important tips: With only one value in background(), 0 is black and 255 is white. The middle of the canvas is at x = 400 and y = 400. fill() must come before the ellipse so that it gets the color you want. If the width and height are the same, you get a circle.
`,
  "1.1.3": `
Tools: In this task we use functions and methods.
Usage: You write a circle like this: circle(<x-position>, <y-position>, <diameter>);. You create a rectangle with rect(<x>, <y>, <width>, <height>);. You write text with text("<text>", <x>, <y>); and you set the font size first with textSize(<size>);. Example: textSize(64);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(180, 220, 255); colors the background light blue. Then the program draws a yellow sun, an orange ground and the dark text "Hallo, p5!" ("Hello, p5!").
Important tips: In rect() the first two values give the top left corner. In text() the text must be in quotation marks. textSize() must come before text(). fill() also sets the color of the text, so there is a dark fill(40, 40, 60); before the text.
`,
  "1.2.1": `
Tools: In this task we use functions and methods.
Usage: You write a rectangle like this: rect(<x-position>, <y-position>, <width>, <height>);. Example: rect(90, 250, 180, 300);. With fill(<red>, <green>, <blue>); you set its color first. Example: fill(255, 0, 0); makes red.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(245); colors the background light gray. Then the program draws a red, a green and a blue rectangle next to each other.
Important tips: In rect() the first two values set the x- and y-position. The last two values set the width and height. fill() must come before each rectangle so that it gets the color you want. Different x-positions place the rectangles next to each other.
`,
  "1.2.2": `
Tools: In this task we use functions and methods.
Usage: You write an ellipse like this: ellipse(<x-position>, <y-position>, <width>, <height>);. Example: ellipse(200, 280, 200, 200);. With fill(<red>, <green>, <blue>); you set its color first. Example: fill(255, 255, 0); makes yellow.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(40); colors the background dark gray. Then the program draws six round ellipses in different colors in two rows.
Important tips: In ellipse() the first two values set the x- and y-position. The last two values set the width and height. If the width and height are the same, you get a circle. fill() must come before each ellipse so that it gets the color you want.
`,
  "1.2.3": `
Tools: In this task we use functions and methods.
Usage: You write a triangle like this: triangle(<x1>, <y1>, <x2>, <y2>, <x3>, <y3>);. Example: triangle(90, 560, 280, 260, 470, 560);. The three x- and y-values set the corner points. You create rectangles with rect(<x>, <y>, <width>, <height>);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(20, 20, 40); colors the background dark blue. Then the program draws a green ground, two mountains in different colors and an orange house with a light door.
Important tips: In triangle() you set the shape with three corner points. Each corner point has an x- and a y-position. fill() must come before each shape so that it gets the color you want. The methods run from top to bottom, so shapes drawn later appear in front of shapes drawn earlier.
`,
  "1.3.1": `
Tools: In this task we use functions and methods.
Usage: You write an ellipse like this: ellipse(<x-position>, <y-position>, <width>, <height>);. Example: ellipse(120, 120, 90, 90);. You create a rectangle with rect(<x>, <y>, <width>, <height>); and a triangle with triangle(<x1>, <y1>, <x2>, <y2>, <x3>, <y3>);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(230, 245, 255); colors the background light blue. Then the program draws a yellow sun, two white clouds, a green ground and a red house with a brown roof.
Important tips: In ellipse() the first two values set the x- and y-position and the last two values set the width and height. In triangle() you set three corner points. fill() must come before each shape. Shapes drawn later appear in front of shapes drawn earlier.
`,
  "1.3.2": `
Tools: In this task we use functions and methods.
Usage: You write a rectangle like this: rect(<x-position>, <y-position>, <width>, <height>);. Example: rect(280, 370, 260, 220);. You create an ellipse with ellipse(<x>, <y>, <width>, <height>); and a triangle with triangle(<x1>, <y1>, <x2>, <y2>, <x3>, <y3>);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(180, 225, 255); colors the background light blue. Then the program draws a green ground, a yellow sun and a red house with a brown roof, a door and two light blue windows.
Important tips: In rect() the first two values set the x- and y-position and the last two values set the width and height. fill() must come before each shape. Equal sizes and matching x-positions make sure that the windows are evenly spaced. Shapes drawn later appear in front of shapes drawn earlier.
`,
  "1.3.3": `
Tools: In this task we use functions and methods.
Usage: You write a rectangle like this: rect(<x-position>, <y-position>, <width>, <height>);. Example: rect(260, 390, 300, 200);. You create an ellipse with ellipse(<x>, <y>, <width>, <height>); and a triangle with triangle(<x1>, <y1>, <x2>, <y2>, <x3>, <y3>);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(165, 220, 255); colors the background light blue. Then the program draws a green ground, a yellow sun, two white clouds, a big red house and a small yellow house with roofs, doors and windows.
Important tips: In rect() the first two values set the x- and y-position and the last two values set the width and height. In ellipse() the first two values give the center. fill() must come before each shape. Shapes drawn later appear in front of shapes drawn earlier.
`,
  "1.4.1": `
Tools: In this task we use functions, variables and methods.
Usage: You write a variable like this: let <variable name> = <value of the variable>;. Example: let x = 300;. You write an ellipse with ellipse(<x-position>, <y-position>, <width>, <height>);. With x - 20 and x + 20 you can change positions relative to the variable.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(40, 60, 110); colors the background dark blue. Then the program draws a light ground and a snowman made of three white ellipses. The variable x sets his horizontal position. After that, the eyes and an orange nose are drawn relative to x.
Important tips: Here the variable x stores the horizontal position of the snowman. In ellipse() the first two values give the center and the last two values give the width and height. With x - 20 and x + 20 you move shapes to the left or right of the base position. If x changes, all parts that depend on it move together.
`,
  "1.4.2": `
Tools: In this task we use functions, variables and methods.
Usage: You write a variable like this: let <variable name> = <value of the variable>;. Examples: let x = 400; and let y = 520;. With x - 20, x + 20 or y - 160 you can change positions relative to these variables.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(40, 60, 110); colors the background dark blue. Then the program draws the moon, the ground and a snowman. The variables x and y set his base position. Head, body, eyes, buttons, hat and nose are placed relative to these two variables.
Important tips: The variable x sets the horizontal and y the vertical base position of the snowman. In ellipse() the first two values give the center and the last two values give the width and height. With expressions like x - 20, x + 20 or y - 295 you move single parts relative to the base position. If you change x or y, all parts that depend on them move together.
`,
  "1.4.3": `
Tools: In this task we use functions, variables and methods.
Usage: You write a variable like this: let <variable name> = <value of the variable>;. Examples: let x = 400;, let y = 540; and let groesse = 200;. With expressions like groesse * 0.75 or y - groesse * 1.3 you can calculate size and position relative to the variable.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(40, 60, 110); colors the background dark blue. Then the program draws the moon, the ground and a snowman. The variables x and y set his base position, while groesse controls the size of his parts and the space between them.
Important tips: The variables x and y set the base position and groesse ("groesse" is German for "size") is used as a shared size value. In ellipse() the first two values give the center and the last two values give the width and height. With calculations like groesse * 0.75, parts get smaller in proportion to the base size. If you change groesse, all sizes and positions that depend on it change together.
`,
  "1.5.1": `
Tools: In this task we use functions and methods.
Usage: With noStroke(); you remove the outline of the shapes drawn after it. You write an ellipse like this: ellipse(<x-position>, <y-position>, <width>, <height>);. Example: ellipse(400, 400, 420, 420);. With fill(<red>, <green>, <blue>); you set the fill color first.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(255, 230, 150); colors the background light yellow. Then the program draws a face, two white eyes, two blue irises and two black pupils.
Important tips: In ellipse() the first two values set the center and the last two values set the width and height. fill() must come before each ellipse so that it gets the color you want. noStroke() removes the outlines. Ellipses drawn later appear in front of ellipses drawn earlier.
`,
  "1.5.2": `
Tools: In this task we use functions and methods.
Usage: With noStroke(); you remove the outline of the shapes. You write an ellipse like this: ellipse(<x-position>, <y-position>, <width>, <height>);. Example: ellipse(400, 400, 420, 420);. You create a triangle with triangle(<x1>, <y1>, <x2>, <y2>, <x3>, <y3>);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(255, 230, 150); colors the background light yellow. Then the program draws the ears and the face, and after that the eyes, irises, pupils, cheeks, nose and mouth.
Important tips: In ellipse() the first two values set the center and the last two values set the width and height. In triangle() you set three corner points. fill() must come before each shape. Shapes drawn later appear in front of shapes drawn earlier, so the ears are drawn before the face.
`,
  "1.5.3": `
Tools: In this task we use functions, variables and methods.
Usage: You write a variable like this: let <variable name> = <value of the variable>;. Examples: let x = 400; and let y = 430;. With expressions like x - 80, x + 80 or y - 50 you place shapes relative to these variables.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(120, 200, 255); colors the background light blue. Then the program draws a green ground and a face with hair, ears, eyes, cheeks, nose, mouth and a party hat. The variables x and y set the base position of the face.
Important tips: The variable x sets the horizontal and y the vertical base position. In ellipse() the first two values give the center and the last two values give the width and height. With calculations like x - 200 or y - 370 you move single parts relative to the base position. If you change x or y, all face parts that depend on them move together.
`,
  "2.1.1": `
Tools: In this task we use functions, a variable and methods.
Usage: You write a variable like this: let <variable name> = <value of the variable>;. Example: let x = 120;. With x = x + 2; you increase the stored value by 2 in every round.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, the program draws a light blue background and a green ground. Then the yellow circle is drawn at the x-position stored in the variable x. After that, x = x + 2; increases the position, so the circle moves to the right.
Important tips: The variable x sets the horizontal position of the circle. In ellipse() the first two values give the center and the last two values give the width and height. Because draw() is repeated all the time, x = x + 2; keeps changing the position. A bigger added value makes the circle move to the right faster.
`,
  "2.1.2": `
Tools: In this task we use functions, variables and methods.
Usage: You write a variable like this: let <variable name> = <value of the variable>;. Examples: let cloudX = 0; and let speed = 3;. With cloudX = cloudX + speed; you increase the x-position of the cloud by the value of the speed in every round.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, background(165, 220, 255); colors the background light blue. Then the program draws a cloud made of three white ellipses and a green ground below it. After that, cloudX = cloudX + speed; changes the position, so the cloud moves to the right.
Important tips: The variable cloudX sets the horizontal position of the cloud and speed sets how fast it moves. The expressions cloudX + 55 and cloudX + 110 keep the three ellipses at a fixed distance from each other. Because draw() is repeated all the time, the whole cloud moves together. A bigger value for speed makes it move to the right faster.
`,
  "2.1.3": `
Tools: In this task we use functions, variables and methods.
Usage: You write a variable like this: let <variable name> = <value of the variable>;. Examples: let balloonY = 800; and let speedY = 2.5;. With balloonY = balloonY - speedY; you decrease the y-position of the balloon by the value of the speed in every round.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, the program draws a light blue background and a green ground. Then the balloon, the string and the basket are drawn. After that, balloonY = balloonY - speedY; changes the position, so the whole balloon rises up.
Important tips: The variable balloonY sets the vertical position and speedY sets the speed. Smaller y-values are higher up on the canvas. The expressions balloonY + 55 and balloonY + 95 keep the string and the basket in place relative to the balloon. stroke(80); turns on the outline for the string, while noStroke(); removes it again for the shapes.
`,
  "2.2.1": `
Tools: In this task we use functions, local variables, methods and random values.
Usage: You write a local variable inside a function, for example let rot = random(0, 255);. With random(<minimum>, <maximum>); you create a random value in every round. Example: random(10, 40) gives a random size between 10 and 40.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once, colors the background dark and removes the outlines. After that, draw() is repeated over and over. In every round, new random values for red, green and blue are created. Then the program draws an ellipse with a random size and color at a random position.
Important tips: The variables rot, gruen and blau (German for red, green and blue) only work inside draw(), because they are created there. random(800) creates a random position between 0 and 800. Because background() is only in setup(), the canvas is not cleared in every round and the ellipses stay visible.
`,
  "2.2.2": `
Tools: In this task we use functions, variables, methods and random values.
Usage: You write a variable without a starting value like this, for example: let x1;. Later you give it a random value with x1 = random(100, 700);. With commands like x1 = x1 + 3; or x2 = x2 - 3; you change its position in every round.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once and sets random x- and y-positions for all three dots. After that, draw() is repeated over and over. The program draws a red, a green and a blue dot. Then their positions change, so the dots move diagonally in different directions.
Important tips: The variables x1, y1, x2, y2, x3 and y3 store the positions of the three dots. A plus value moves a dot to the right or down, a minus value moves it to the left or up. Because background() is only in setup(), the canvas is not cleared and the moving dots leave visible trails.
`,
  "2.2.3": `
Tools: In this task we use functions, local variables, methods, mouse positions and random values.
Usage: You use the current mouse position with mouseX and mouseY. With mouseX + random(-30, 30) and mouseY + random(-30, 30) you spread the ellipses randomly around the mouse pointer. random(10, 50) creates a random width and height between 10 and 50.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once, colors the background white and removes the outlines. After that, draw() is repeated over and over. In every round, new random values for red, green and blue are created. Then the program draws an ellipse with a random color and size near the mouse pointer.
Important tips: mouseX gives the horizontal and mouseY the vertical mouse position. Random values between −30 and 30 move each ellipse a little bit around the mouse pointer. Because background() is only in setup(), the canvas is not cleared in every round and the ellipses form a colorful trail when you move the mouse.
`,
  "2.3.1": `
Tools: In this task we use functions, a variable and methods.
Usage: You write a variable like this: let <variable name> = <value of the variable>;. Example: let x = 0;. With x = x + 3; you increase the stored value by 3 in every round. You create a triangle with triangle(<x1>, <y1>, <x2>, <y2>, <x3>, <y3>);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, the program draws a blue sky and darker water. Then an orange ellipse and a triangle appear, which together form a boat. After that, x = x + 3; increases the position, so the boat moves to the right.
Important tips: The variable x sets the horizontal position of the whole boat. The expressions x - 55 and x - 105 place the triangle relative to the ellipse. If you change x, both shapes move together. Because background() is in draw(), the canvas is drawn again in every round and no trails appear.
`,
  "2.3.2": `
Tools: In this task we use functions, variables, methods and random values.
Usage: You store the positions of the fish with let fish1X = 0; and let fish2X = 800;. With fish1X = fish1X + 3; you move the first fish to the right and with fish2X = fish2X - 2; the second fish to the left. You create a random bubble size with let blase = random(5, 20); ("blase" is German for "bubble").
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once and removes the outlines. After that, draw() is repeated over and over. First, the program draws the water and the sea floor. Then two fish with eyes appear, which move in opposite directions. In every round, a bubble with a random size is also drawn at a random position.
Important tips: fish1X and fish2X set the horizontal positions of the two fish. Expressions like fish1X - 55 or fish2X + 55 keep the tail and the eye in place relative to each body. A plus value moves to the right, a minus value to the left. Because background() is in draw(), the canvas is drawn again all the time and no trails appear.
`,
  "2.3.3": `
Tools: In this task we use functions, variables, methods and random values.
Usage: You write variables without a starting value, for example as let y1; or let speed1;. In setup() you give them random values with y1 = random(100, 550); and speed1 = random(1, 6);. You set the color of a fish with three color variables, for example fill(rot1, gruen1, blau1);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once and sets a random height, speed and color for each fish. After that, draw() is repeated over and over. The program draws the water, the sea floor, three fish in different colors and a random bubble. Then speed1, speed2 and speed3 increase the x-positions, so the fish swim to the right at different speeds.
Important tips: x1, x2 and x3 store the horizontal positions, while y1, y2 and y3 set the heights. The variables speed1, speed2 and speed3 control the different speeds. Expressions like x1 - 55 and y1 - 35 keep the tail in place relative to the body. The random values are set only once in setup() and stay the same while the fish move.
`,
  "2.4.1": `
Tools: In this task we use functions, local variables, methods and random values.
Usage: With frameRate(<number>); you set how often draw() is repeated per second. Example: frameRate(10);. You store random sizes in local variables, for example let groesse1 = random(10, 70);. With groesse1 * 2 you draw a shape twice as big as the stored value.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once, removes the outlines and sets ten repetitions per second. After that, draw() is repeated over and over. First, the program draws the sky, the ground and three stems. Then three colorful blossoms appear, each with a random size and a yellow center.
Important tips: groesse1, groesse2 and groesse3 ("groesse" is German for "size") get new random values in every round. With groesse * 2 the outer blossoms are twice as wide as the yellow center. This keeps both parts in proportion to each other. Because background() is in draw(), the old sizes are cleared and you can see the blossoms change their size.
`,
  "2.4.2": `
Tools: In this task we use functions, local variables, methods and random values.
Usage: You store a random height, for example, with let hoehe1 = random(10, 70); ("hoehe" is German for "height"). With hoehe1 * 8 you make the random value bigger for the height of the bar. You calculate the y-position with 650 - hoehe1 * 8, so that every bar ends on the same base line, even if the heights are different.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once, removes the outlines and sets ten repetitions per second. After that, draw() is repeated over and over. In every round, the program creates five new random heights and draws five bars in different colors. This way, their heights keep changing.
Important tips: In rect() the first two values set the x- and y-position and the last two values set the width and height. Because rectangles are drawn from top to bottom, the y-position must get smaller when the height gets bigger. That is why the same calculated height is used in 650 - hoehe1 * 8 and hoehe1 * 8. This keeps all bars on one line at the bottom.
`,
  "2.4.3": `
Tools: In this task we use functions, a local variable, methods and random values.
Usage: You store a random cloud position with let wolkeX = random(80, 580); ("wolke" is German for "cloud"). With wolkeX + random(-60, 200) you spread raindrops around the cloud. A drop is made with rect(<x-position>, <y-position>, 4, <height>);, where random(10, 70) sets its random length.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once, removes the outlines and sets five repetitions per second. After that, draw() is repeated over and over. In every round, the cloud gets a new random x-position. Then the program draws the sky, the ground, five randomly placed raindrops and a cloud made of three ellipses.
Important tips: wolkeX sets the horizontal base position of the whole cloud. The expressions wolkeX + 70 and wolkeX + 140 keep the three ellipses together at fixed distances. In rect() the first two values set the position and the last two values set the width and height. Because wolkeX is calculated again in draw(), the cloud jumps to a different place in every round.
`,
  "2.5.1": `
Tools: In this task we use functions, variables, methods and random values.
Usage: You write variables without a starting value, for example as let speedX; or let rot;. In setup() you give them random values with speedX = random(-3, 3); and rot = random(0, 255);. With x = x + speedX; and y = y + speedY; you change the position in every round.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once and sets random speeds and a random color. After that, draw() is repeated over and over. First, the program colors the background dark and draws a colorful ellipse at the position x and y. Then speedX and speedY change the position, so the ellipse moves in a random direction.
Important tips: x sets the horizontal and y the vertical position. Positive values for speedX move the ellipse to the right, negative values to the left. Positive values for speedY move it down, negative values up. Because the speed and the color are set only once in setup(), they stay the same while the ellipse moves.
`,
  "2.5.2": `
Tools: In this task we use functions, variables, methods and random values.
Usage: For each dot you store an x- and a y-position, for example with let x1 = 400; and let y1 = 400;. In setup() you give the speeds random values with sx1 = random(-5, 5); and sy1 = random(-5, 5);. You set the color with three color variables, for example fill(rot1, gruen1, blau1);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once, draws the dark background and sets a random speed and color for each dot. After that, draw() is repeated over and over. The program draws three colorful dots and then changes their x- and y-positions, so they move from the same starting point in different directions.
Important tips: x1, y1 to x3, y3 store the positions of the three dots. sx changes the horizontal and sy the vertical position. Positive values move to the right or down, negative values to the left or up. Because background() is only in setup(), the canvas is not cleared and the dots leave colorful trails.
`,
  "2.5.3": `
Tools: In this task we use functions, variables, methods, parameters, mouse events and random values.
Usage: You write your own function with parameters, for example as function neueKreise(startX, startY) { ... } ("neueKreise" is German for "new circles"). With neueKreise(400, 400); you pass fixed starting values. In mousePressed(), neueKreise(mouseX, mouseY); calls the function with the current mouse position.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once, shows a hint text and calls neueKreise(400, 400);. The function sets shared starting positions and random speeds, colors and sizes for three circles. draw() keeps drawing and moving the circles. When you click the mouse, mousePressed() starts three new circles at the position you clicked.
Important tips: startX and startY are parameters and take the values that are passed in when the function is called. mouseX and mouseY give the current mouse position. The variables for position, speed, color and size belong together. Because background() is only in setup(), the moving circles and the small random dots stay visible as trails.
`,
  "3.1.1": `
Tools: In this task we use functions, methods, a condition and the mouse position.
Usage: You write a condition like this: if (<condition>) { <commands>; }. Example: if (mouseX > 400) { fill(60, 120, 230); }. The operator > means "greater than".
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, the program colors the background gray and sets red as the circle color. If the mouse is to the right of x = 400, the if statement changes the color to blue. After that, circle() draws the circle in the middle.
Important tips: mouseX holds the horizontal position of the mouse. The condition is only true if mouseX is greater than 400. fill() must come before circle() so that the chosen color is used. Because there is no else, the circle stays red on the left side of the middle.
`,
  "3.1.2": `
Tools: In this task we use functions, methods, a condition and the mouse position.
Usage: You write a condition like this: if (<condition>) { <commands>; }. Example: if (mouseY > 400) { background(255, 235, 120); fill(40, 170, 80); }. The operator > means "greater than".
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, the program colors the background light gray and sets red as the circle color. If the mouse is below y = 400, the if statement changes the background to light yellow and the circle color to green. After that, circle() draws the circle in the middle.
Important tips: mouseY holds the vertical position of the mouse. The y-values get bigger from top to bottom, so mouseY > 400 is in the lower half of the canvas. The two commands inside the curly brackets run together. Because there is no else, the background and the circle stay light gray and red in the upper half.
`,
  "3.1.3": `
Tools: In this task we use functions, methods, an if/else condition and the mouse position.
Usage: You write a choice between two cases like this: if (<condition>) { <commands>; } else { <other commands>; }. Example: if (mouseX > 400) { ... } else { ... }. The first block runs when the condition is true, the else block runs in all other cases.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. If the mouse is to the right of x = 400, the program draws a blue background, white letters and the text "Rechte Seite" ("Right side"). Otherwise, it draws an orange background, dark letters and the text "Linke Seite" ("Left side"). At the end, circle() draws the circle with the fill color that was set last.
Important tips: mouseX holds the horizontal mouse position. If mouseX > 400, the if block runs, otherwise the else block runs. Only one of the two blocks runs at a time. Because fill() comes before text() and circle(), the text and the circle have the same color in each branch of the program.
`,
  "3.2.1": `
Tools: In this task we use functions, methods, an if/else condition and the mouse click.
Usage: You check the state of the mouse button with mouseIsPressed. You write a choice between two cases like this: if (mouseIsPressed) { <commands>; } else { <other commands>; }. If the mouse button is pressed, the if block runs, otherwise the else block runs.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, the program colors the background dark. While the mouse button is pressed, the if statement sets yellow as the circle color. Without a mouse click, the else block chooses gray. After that, circle() draws the circle in the middle.
Important tips: mouseIsPressed is true as long as a mouse button is pressed, and false otherwise. Only one of the two blocks runs at a time. fill() must come before circle() so that the circle gets the chosen color. When you let go of the mouse button, the circle turns gray again.
`,
  "3.2.2": `
Tools: In this task we use functions, methods, an if/else-if/else condition and the mouse position.
Usage: You write several cases like this: if (<condition>) { ... } else if (<another condition>) { ... } else { ... }. Example: if (mouseX < 200) { ... } else if (mouseX < 400) { ... }. The operator < means "less than".
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, the program colors the background dark. Then it checks the horizontal mouse position and chooses red, yellow, green or blue depending on the area. After that, circle() draws the circle in the middle with the chosen color.
Important tips: The conditions are checked from top to bottom. As soon as one condition is true, the other conditions are skipped. So red is used for x-values below 200, yellow from 200 to below 400, green from 400 to below 600 and blue from 600 on. That is why the limits must be in increasing order.
`,
  "3.2.3": `
Tools: In this task we use functions, methods, conditions, the mouse position, the mouse click and a logical operator.
Usage: You connect two conditions with &&. Example: if (mouseIsPressed && mouseX < 400) { ... }. The operator && means "and": the mouse button must be pressed and the mouse must be to the left of x = 400.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program checks the mouse click and the mouse position. With a mouse click, the circle turns yellow on the left and pink on the right; without a mouse click, it turns blue on the left and green on the right. In the two click cases, the background changes too.
Important tips: The conditions are checked from top to bottom. The most exact condition, with mouse click and left side, must come first. As soon as one condition is true, the other conditions are skipped. mouseIsPressed checks the mouse click and mouseX < 400 checks the left half of the canvas.
`,
  "3.3.1": `
Tools: In this task we use functions, local variables, methods and random values.
Usage: You write a local variable with a random value, for example as let r = random(0, 255);. With random(<minimum>, <maximum>); you create a random value. The variables x, y and d store the random position and the diameter of the circle.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once and colors the background dark. After that, draw() is repeated over and over. In every round, new random values for color, position and size are created. Then circle(x, y, d); draws a new circle on the canvas.
Important tips: random(0, 255) creates random RGB color values. random(0, 800) spreads the circles over the whole canvas. The variable d sets the diameter. Because background() is only in setup(), the canvas is not cleared in every round and the circles stay visible.
`,
  "3.3.2": `
Tools: In this task we use functions, variables, methods, a mouse event, random values and a math operator.
Usage: You store the position and the color with let flowerX = 400;, let flowerY = 430; and let flowerColor = 0;. In mousePressed(), the flower gets a new position with random(). With flowerColor = (flowerColor + 60) % 255; you increase the color value and keep it between 0 and 254.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program draws the sky, the ground, the stem and a flower at the position flowerX and flowerY. When you click the mouse, mousePressed() puts the flower at a random place and changes its color.
Important tips: flowerX sets the horizontal and flowerY the vertical base position. Expressions like flowerX - 45 or flowerY - 125 keep the petals and the stem together. The operator % gives back the remainder of a division and here it stops the color value from growing bigger and bigger. Because all parts of the flower use the same base variables, they move together.
`,
  "3.3.3": `
Tools: In this task we use functions, variables, methods, conditions, mouse events and logical operators.
Usage: You store a true/false value, for example with let sichtbar = true; ("sichtbar" is German for "visible"). You calculate the distance between the mouse click and the flower with dist(mouseX, mouseY, flowerX, flowerY - 90);. The hit condition if (sichtbar && abstand < 48) { ... } checks if the flower is visible and the click is close enough ("abstand" is German for "distance"). !sichtbar means "not visible".
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() draws the sky, the ground, the score and – as long as sichtbar is true – the flower. When you hit the flower, mousePressed() adds points, hides the flower and starts the pause. During the pause, pause counts down; after that, the flower appears at a new random position.
Important tips: sichtbar controls whether the flower is drawn. pause stores the waiting time as a number of rounds of draw(). dist() gives back the distance between two points. max(0, punkte - 1) takes away one point ("punkte" is German for "points") when you miss, but it stops the score from going below zero. The more exact hit condition must be completely true before points are given.
`,
  "3.4.1": `
Tools: In this task we use functions, local variables, methods, the mouse position and the frame counter.
Usage: You write a wave movement like this: sin(frameCount * <speed>) * <swing>. Example: let zielX = 400 + sin(frameCount * 0.03) * 170;. For the y-position, cos() is used. You calculate the distance with dist(<x1>, <y1>, <x2>, <y2>), here between the mouse and the target. nfc(abstand, 0) shows it without decimal places.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program draws a dark blue background and calculates the new target position and the distance to the mouse. Then it shows the distance as text, the moving yellow target and a small light blue circle at the mouse position.
Important tips: frameCount counts the frames that have been drawn. sin() and cos() give values between −1 and 1. The numbers 170 and 120 set how far the target swings around the center at 400; 0.03 and 0.04 set how fast it moves. In dist(), each pair of values belongs to one point. "Abstand: " + nfc(abstand, 0) joins the text with the formatted number ("Abstand" is German for "distance").
`,
  "3.4.2": `
Tools: In this task we use functions, local variables, methods, an if/else condition, the mouse position and the frame counter.
Usage: You write a moving target position like this: let zielX = <center> + sin(frameCount * <speed>) * <swing>;. Example: let zielX = 400 + sin(frameCount * 0.025) * 210;. With dist(mouseX, mouseY, zielX, zielY) you calculate the distance. You write the choice as if (<condition>) { ... } else { ... }, here with abstand < 80 ("ziel" is German for "target", "abstand" for "distance").
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program draws a green background and calculates the moving target position and the distance to the mouse. If the mouse is closer than 80 pixels to the target, a brown background, a bigger yellow circle and "Schatz gefunden!" ("Treasure found!") appear. Otherwise, the target stays smaller. At the end, the program draws a small red circle at the mouse position.
Important tips: frameCount counts the frames that have been drawn; sin() and cos() create the wave movement. 210 and 140 set how far it swings, 0.025 and 0.03 set how fast it moves. In dist(), each pair of values gives one center point. abstand < 80 checks how close the mouse is, not a mouse click. At exactly 80 pixels, the else block runs. The hit limit does not depend on the size of the drawn circle.
`,
  "3.4.3": `
Tools: In this task we use functions, local variables, methods, an if/else-if/else condition, the mouse position and the frame counter.
Usage: You write a moving position like this: let kernX = <center> + sin(frameCount * <speed>) * <swing>;. Example: let kernX = 400 + sin(frameCount * 0.02) * 170;. With dist(mouseX, mouseY, kernX, kernY) you calculate the distance. You check several areas with if (<condition>) { ... } else if (<another condition>) { ... } else { ... }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program draws a dark background and calculates the moving core position ("kern" is German for "core") and the distance to the mouse. Below 90 pixels, a big red circle with "ZU NAH!" ("TOO CLOSE!") appears, from 90 to below 220 pixels a yellow circle, and from 220 pixels on a small blue circle. At the end, it draws a white circle at the mouse position.
Important tips: sin() and cos() create the wave movement together with frameCount. 170 and 130 set how far it swings, 0.02 and 0.018 set how fast it moves. In dist(), each pair of values gives the position of one point. The conditions are checked from top to bottom; that is why abstand < 90 must come before abstand < 220. Only the first matching block runs. The limits check the distance to the center, not a mouse click.
`,
  "3.5.1": `
Tools: In this task we use functions, variables, methods, conditions, a mouse event and a logical operator.
Usage: You write a variable like this: let <variable name> = <value of the variable>;. Example: let speed = 4;. With zielX = zielX + speed; you move the target. You connect two conditions with if (<condition> || <another condition>) { ... }, here zielX > 760 || zielX < 40. speed = -speed; turns the direction around.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program draws the dark background, changes the target position and checks the limits on the left and right. Then it shows the orange circle, the score and the hint text. When you click the mouse, mousePressed() uses dist() to calculate the distance to the target. If it is less than 45 pixels, ten points are added.
Important tips: || means "or": one of the two limit conditions must be true. A positive speed moves to the right, a negative one to the left. In circle() the first two values give the center and the third value gives the diameter. The diameter 90 gives a radius of 45; exactly 45 pixels does not count as a hit here. nfc(punkte, 0) shows the score without decimal places. The limits 40 and 760 are for the center, not the edge of the circle.
`,
  "3.5.2": `
Tools: In this task we use functions, global and local variables, methods, a condition, a mouse event and random values.
Usage: You write a variable like this: let <variable name> = <value of the variable>;. Example: let punkte = 0;. You calculate the moving position with let drawX = zielX + sin(frameCount * 0.08) * 18; and in the same way with cos() for drawY. In function mousePressed() { ... } you check a click with if (abstand < 40) { ... }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program draws the dark background, the orange target and the score. The target moves in a small circle around its base position. When you click the mouse, mousePressed() calculates the current target position and the distance to the mouse. If you hit the target, ten points are added and the target gets a new random base position.
Important tips: zielX and zielY store the base position; drawX and drawY store the moving position. The local variables are created separately in both functions, so the movement formula must be the same in both. In dist(), each pair of values belongs to one point. The circle diameter 80 gives a hit radius of 40; exactly 40 pixels does not count. nfc(punkte, 0) shows the points without decimal places. Missed clicks change nothing.
`,
  "3.5.3": `
Tools: In this task we use functions, variables, methods, conditions, a mouse event, random values and logical operators.
Usage: You connect two conditions like this: if (<condition> || <another condition>) { ... }. Example: if (ziel1X > 765 || ziel1X < 35) { v1X = -v1X; }. You store a hit check with let hit1 = dist(mouseX, mouseY, ziel1X, ziel1Y) < 35;. return; ends the current function call.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First, it checks for a win or a loss, then it moves two targets, turns their direction around at the limits and shows the score. A hit gives twelve points and moves the target that was hit to a random place. A missed click counts as a failed try and takes away six points. After twelve hits, "GEWONNEN!" ("YOU WON!") appears, after eight missed clicks "GAME OVER".
Important tips: || means "or", >= means "greater than or equal to". v1X = -v1X turns the horizontal direction around; it works the same way for the y-speed. Diameter 70 gives a hit radius of 35; exactly 35 pixels does not count. max(0, punkte - 6) prevents negative points, nfc(punkte, 0) shows them without decimal places. After the game is over, return stops more movement and click checks, but it does not stop draw() from repeating. If a click hits both targets at the same time, it counts once and both targets are moved. The extra characters after the last closing bracket of the function do not belong to a standalone sketch and must be removed there.
`,
  "4.1.1": `
Tools: In this task we use functions, a variable, conditions and the keyboard.
Usage: You check a pressed key like this: if (keyIsDown(<key>)) { ... }. Example: if (keyIsDown(LEFT_ARROW)) { x = x - 5; }. The arrow keys are called LEFT_ARROW, RIGHT_ARROW, UP_ARROW and DOWN_ARROW.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program draws a dark background, checks the left and right arrow keys and changes x. Then it draws the yellow circle at position x and the hint text.
Important tips: keyIsDown() is true as long as the key is held down - that is why the circle keeps moving while you press it. With a bigger number than 5, it gets faster. The keys only work when the result window is active; after Run this happens automatically, otherwise click into it once.
`,
  "4.1.2": `
Tools: In this task we use functions, variables, conditions and the keyboard.
Usage: For up and down you write if (keyIsDown(UP_ARROW)) { y = y - 5; } and if (keyIsDown(DOWN_ARROW)) { y = y + 5; }. You set a limit like this: if (x < 50) { x = 50; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program checks all four arrow keys and changes x and y. Then four ifs check whether the circle wants to go past the edge and put it back. At the end, the blue circle and the text are drawn.
Important tips: Up means a smaller y, because y = 0 is the top edge. The circle has a diameter of 100, so its radius is 50 - that is why the limits are at 50 and 750 and not at 0 and 800. Several ifs one after the other are all checked, so the circle can also move diagonally.
`,
  "4.1.3": `
Tools: In this task we use functions, variables, conditions, the keyboard and a keyboard event.
Usage: You handle a single key press in function keyPressed() { ... }. Which key it was is stored in key; for example, if (key == "r") { rot = 255; } sets the variable rot ("red") to 255. You check more keys with else if (key == "g") { ... }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() paints the background only once, so everything that is drawn stays on the canvas. draw() moves the brush with the arrow keys, paints an ellipse in the current color and finally draws the hint bar at the top again. With every key press, keyPressed() runs: r, g and b set fixed colors, z a random color, and the space bar paints the background again.
Important tips: keyIsDown() is for keys you hold down, like for movement, keyPressed() is for single presses, like for changing the color. For key, upper and lower case matter: "R" is not "r". You write the space bar as " ". Because the bar is in draw(), it paints over everything that ends up at the top - so the hint always stays readable.
`,
  "4.2.1": `
Tools: In this task we use functions, variables, true/false values, conditions, random values and a keyboard event.
Usage: You write a yes/no variable such as gestartet ("started") like this: let gestartet = false;. In keyPressed() you switch it with if (key == " ") { gestartet = true; }. In draw() you check if (gestartet) { ... }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program draws space and the launch pad. If gestartet is true, raketeY ("rocket y") gets smaller and a flickering flame appears below the rocket. Then the rocket is drawn from a rectangle and triangles. As long as gestartet is still false, the hint is shown at the top.
Important tips: if (gestartet) means the same as if (gestartet == true). The flame flickers because random() gives a new height and a new yellow-orange in every frame. All parts of the rocket depend on raketeY - that is why the whole rocket flies along.
`,
  "4.2.2": `
Tools: In this task we use functions, variables, true/false values, conditions, the keyboard and random values.
Usage: During the flight you steer raketeX ("rocket x") with if (keyIsDown(LEFT_ARROW)) { raketeX = raketeX - 6; }. So that the rocket comes back, you write if (raketeY < -100) { raketeY = 900; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program draws space and stars. After the start, the rocket rises, the arrow keys change raketeX, and the flame flickers. When the rocket has completely disappeared at the top, it jumps down below the edge and flies in again.
Important tips: All shapes of the rocket now use raketeX instead of fixed numbers - otherwise only a part of it would steer along. -100 and 900 are outside the picture, so you do not see the jump. The steering is inside if (gestartet) ("started"), so you cannot steer before the start.
`,
  "4.2.3": `
Tools: In this task we use functions, variables, true/false values, conditions with else if, the keyboard, random values and lines.
Usage: You write the turbo like this: if (keyIsDown(UP_ARROW) && tempo < 25) { tempo = tempo + 0.2; } else if (tempo > 3) { tempo = tempo - 0.1; }. A planet moves past with planet1Y = planet1Y + tempo;, a star twice as fast with stern1Y = stern1Y + tempo * 2; (stern = "star").
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The rocket stays at its height. Instead, two planets and three stars move down, and the bigger tempo ("speed") is, the faster they move. When they reach the bottom, they start again at the top at a random place. Above 12, the stars are drawn as long lines. Arrow up increases tempo, otherwise it slowly sinks back to 3. The flame gets longer with tempo.
Important tips: Many real games work like this: the player does not move, but the world around them does. Things that are farther away move more slowly - that is why the planets use tempo and the stars tempo * 2. The ring of the big planet is a flat ellipse with noFill() and stroke(). int(tempo) shows the speed without decimal places.
`,
  "4.3.1": `
Tools: In this task we use functions, many variables, conditions with ||, random values and a keyboard event.
Usage: In keyPressed() you launch all three circles: if (key == " ") { x1 = 400; speedX1 = random(-8, 8); ... }. You write bouncing like this: if (x1 < 35 || x1 > 765) { speedX1 = -speedX1; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. draw() moves the three circles on by their speed, turns their direction around at the edges and draws them in their colors. At the start, they all sit in the middle. The space bar puts all three back in the middle and gives each one a random direction and color.
Important tips: Each circle needs its own variables, otherwise all three would fly the same way. || means "or": bounce when the circle is too far left OR too far right. speedX1 = -speedX1 turns 5 into -5 and the other way round. Each circle has one random color variable, the other color values stay fixed - so it keeps its shade.
`,
  "4.3.2": `
Tools: In this task we use functions, many variables, conditions with else if and ||, text, random values and a keyboard event.
Usage: Each key launches its circle from its own launch pad: if (key == "a") { x1 = 200; y1 = 700; speedY1 = random(-12, -6); } else if (key == "s") { ... }. You write a letter in the middle of the circle with textAlign(CENTER, CENTER); text("A", x1, y1);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. draw() draws three launch pads, moves the circles, lets them bounce off the edges and writes its letter on every circle and launch pad. At the start, the circles sit on their launch pads. a, s and d each shoot their circle upwards with a random direction and color.
Important tips: speedY is negative so that the circle flies upwards. The lower limit is 705 instead of 765 so that the circles bounce above the launch pads. After the letters, textAlign(LEFT, BASELINE) resets the alignment so that the hint text starts at the top left again.
`,
  "4.3.3": `
Tools: In this task we use functions, local and global variables, conditions with else if and &&, random values, shapes and a keyboard event.
Usage: You write a half-transparent background like this: background(20, 20, 35, 25);. You choose the shape with if (form == 1) { ellipse(x, y, groesse, groesse); } else if (form == 2) { rect(x, y, groesse, groesse); } else { triangle(...); } (groesse = "size"). Chaos on and off: if (key == " " && chaos == false) { chaos = true; } else if (key == " ") { chaos = false; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. In every frame, draw() puts an almost transparent background over everything, picks a random color, place and size and paints the chosen shape. If chaos is true, four more shapes in new random colors are added in every frame. At the end, the hint bar at the top is drawn again. The keys 1, 2 and 3 set form ("shape"), the space bar switches chaos.
Important tips: The fourth number in background() is the transparency from 0 (invisible) to 255 (solid). With 25 a shape only disappears after many frames - that creates the fading effect. key is text: the key 1 is "1", not the number 1. The local variables rot, gruen and blau ("red", "green", "blue") may be picked again several times in draw().
`,
  "4.4.1": `
Tools: In this task we use functions, variables, conditions with && and the keyboard.
Usage: You check a key by its key code like this: if (keyIsDown(<key code>)) { ... }. Example: if (keyIsDown(87) && y > 40) { y = y - 5; }. W is 87, A is 65, S is 83 and D is 68.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program checks the keys W, A, S and D and moves the circle as long as it is not at the edge yet. Then it draws the blue circle and the hint.
Important tips: The key code of a letter is always that of the capital letter - 87 works for w and W. W A S D are arranged like the arrow keys: W at the top, A on the left, S at the bottom, D on the right. Many computer games use exactly these keys. The circle has a radius of 40, which is why the limits are 40 and 760.
`,
  "4.4.2": `
Tools: In this task we use functions, variables, conditions with &&, lines and the keyboard.
Usage: Player 1 uses x1 and y1 with if (keyIsDown(87) && y1 > 80) { y1 = y1 - 4; }, player 2 uses x2 and y2 with if (keyIsDown(UP_ARROW) && y2 > 80) { y2 = y2 - 4; }. The thread: line(x1, y1, x2, y2);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once and paints the background. After that, draw() is repeated over and over. The program first moves both players, calculates the color from their positions and draws the thread and the two dots. At the end, it repaints the bar at the top so the text stays readable. keyPressed() wipes everything away when you press the space bar.
Important tips: Because background() is not in draw(), everything that was drawn once stays. The top limit is 80 instead of 40 so the players do not drive under the bar. The color changes with the positions: rot ("red") depends on x1, gruen ("green") on y2, blau ("blue") on y1.
`,
  "4.4.3": `
Tools: In this task we use functions, variables, conditions with &&, distances and the keyboard.
Usage: You check whether the circles touch with if (dist(x1, y1, x2, y2) < 80) { gefangen = gefangen + 1; } (gefangen = "caught"). Then you reset both, for example with x1 = 150; and x2 = 650;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The red catcher moves with W A S D at speed 6, the yellow runner with the arrow keys at speed 5. In every frame, dist() measures the distance between the centers. If it is less than 80, gefangen counts up and both jump back to their starting places. The number of catches is shown at the bottom.
Important tips: Both circles have a radius of 40 - they touch when their centers are less than 40 + 40 = 80 apart. The catcher is a bit faster, otherwise the runner could always escape. If you want it fairer, change the numbers 6 and 5.
`,
  "4.5.1": `
Tools: In this task we use functions, variables, conditions with &&, random values, distances and the keyboard.
Usage: You make an asteroid fall with a1Y = a1Y + a1Speed;. Restart: if (a1Y > 850) { a1Y = -50; a1X = random(50, 750); }. Collision: if (dist(raketeX, 690, a1X, a1Y) < 70) { zusammenstoesse = zusammenstoesse + 1; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program moves the rocket along the bottom edge with the arrow keys. The two asteroids fall down, each at its own speed. When they fall out of the bottom or touch the rocket, they start again at a random place at the top. Then the asteroids, the rocket and the counter are drawn.
Important tips: A start value like a2Y = -350 is above the canvas - so the second asteroid comes later than the first. 690 is roughly the middle of the rocket. After a collision the asteroid has to restart right away, otherwise the counter keeps counting in every frame.
`,
  "4.5.2": `
Tools: In this task we use functions, variables, true/false values, conditions with &&, random values, distances, lines and the keyboard.
Usage: You start the shot in keyPressed(): if (key == " " && schussAktiv == false) { schussAktiv = true; schussX = raketeX; schussY = 570; }. Hit: if (schussAktiv && dist(schussX, schussY, a1X, a1Y) < 45) { punkte = punkte + 1; schussAktiv = false; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The asteroids and the rocket work like in level 1. When a shot is on its way, it flies up 14 pixels per frame. Out of the top or after a hit it is gone (schussAktiv = false). On a hit, punkte ("points") counts up and the asteroid starts again at the top. The shot is a short red line.
Important tips: keyPressed() is only called once per key press - so holding the key does not fire all the time. Because only one shot flies at a time, you have to aim instead of pressing wildly. The shot starts at raketeX - where the rocket is right now.
`,
  "4.5.3": `
Tools: In this task we use functions, variables, true/false values, conditions with && and else, random values, distances, lines and the keyboard.
Usage: You calculate the level with stufe = 1 + int(punkte / 5);. Falling faster: a1Y = a1Y + a1Speed + stufe;. Collision: if (dist(raketeX, 690, a1X, a1Y) < 70) { punkte = punkte - 3; getroffen = 30; }. Never below zero: if (punkte < 0) { punkte = 0; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. Steering, shooting and hits work like in level 2. In every frame the level is calculated from the points, and the level is added to the speed of the asteroids. A hit sets explosion to 12 - then a yellow ring is drawn that grows until explosion is 0. A collision costs 3 points and sets getroffen ("hit") to 30 - that is how long the rocket stays red.
Important tips: int() cuts off the decimals: with 7 points, punkte / 5 = 1.4 and int() turns it into 1, so level 2. Counters like explosion and getroffen count down by 1 in every frame - that is how you show something for a short time. There is no losing: the goal is to reach the highest level you can.
`,
  "5.1.1": `
Tools: In this task we use functions, variables, a button, text and random values.
Usage: You create a button in setup() with knopf = createButton("Neue Farbe"); (knopf = "button"). With knopf.position(340, 420); you place it on the canvas, with knopf.mousePressed(neueFarbe); you tell it which function to call on a click. You write the function yourself: function neueFarbe() { ... }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates the button. draw() paints the background in the colors rot, gruen and blau and writes the hint. With every click on the button, neueFarbe() runs: the three color values are picked again.
Important tips: Only create the button in setup(): in draw() a new button would appear in every frame. In mousePressed(neueFarbe) the function name has no brackets - the button should call the function only when it is clicked, not right away. The text has a black outline thanks to stroke(0);, so it is readable on every color.
`,
  "5.1.2": `
Tools: In this task we use functions, variables with text, three buttons, a mouse event, conditions with else if, shapes and random values.
Usage: A variable can also store text: let form = "ellipse"; (form = "shape"). Each button gets its own function, for example knopfRechteck.mousePressed(rechteckWaehlen);. Inside it is form = "rechteck". In draw() you check if (form == "ellipse") { ... } else if (form == "rechteck") { ... } else { ... }. You catch the click on the canvas with function mousePressed() { if (mouseY > 100) { formX = mouseX; formY = mouseY; } }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates the three buttons next to each other. draw() paints the background and checks the variable form with if, else if and else. Depending on the text, an ellipse, a rectangle or a triangle is drawn at the place formX, formY. A click on a button calls its function: it sets form again and picks a color. A click on the canvas puts the shape at the mouse.
Important tips: With text every letter matters: "Rechteck" is not "rechteck". You compare with ==, a single = sets the value. mousePressed() is also called when you click a button, because the buttons lie on top of the canvas. That is why if (mouseY > 100) checks whether the click was below the button bar.
`,
  "5.1.3": `
Tools: In this task we use functions, local and global variables, three buttons, conditions with else if, lines, shapes and random values.
Usage: Each button sets the mood: function traurig() { stimmung = "traurig"; } (stimmung = "mood"). In draw() you check if (stimmung == "froh") { ... } else if (stimmung == "traurig") { ... } else { ... }. Eyebrows are thick lines: strokeWeight(12); line(x - 120, y - 120, x - 40, y - 130);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates the three buttons. draw() first chooses the color: yellow, blue when sad or red when angry. For the angry face, x is moved a little in every frame, so the head shakes. Then the head and the eyes are drawn. A second chain of if and else if draws the eyebrows and the mouth to match the mood, and for the sad face also the falling tear.
Important tips: The mouth is a trick with two ellipses: first a red one, then one in the face color a bit above it - what is left is a smile. If the second ellipse is below it, the mouth looks sad. That is why rot, gruen and blau store the face color. After the lines, noStroke() turns the outline off again.
`,
  "5.2.1": `
Tools: In this task we use functions, variables, a slider, text and shapes.
Usage: You create a slider in setup() with regler = createSlider(20, 600, 200);: smallest number, biggest number, start value. You read the current number in draw() with let groesse = regler.value(); (groesse = "size").
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates the slider at the bottom. In every frame, draw() reads the number of the slider, calculates a blue value from it and draws the ellipse with this size. A hint is shown to the left of the slider.
Important tips: value() has to be in draw(), otherwise the number is only read once and the slider does nothing. position() uses the same numbers as the canvas: 300 and 740 are at the bottom in the middle. let blau = 255 - groesse / 3; makes big circles orange and small ones pink.
`,
  "5.2.2": `
Tools: In this task we use functions, local variables, three sliders, text and shapes.
Usage: Three sliders from 0 to 255: reglerRot = createSlider(0, 255, 255);. In draw() you read the values with let rot = reglerRot.value(); and mix them with fill(rot, gruen, blau);. You write the name next to the slider with text("Rot", 20, 650);. You write the number on the right with text(rot, 600, 650);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates the three sliders one below the other. In every frame, draw() reads all three values, paints the big circle in the mixed color and next to them three small circles that only show red, only green or only blue. The names of the sliders are on the left, their numbers on the right.
Important tips: All three at 255 gives white, all at 0 gives black. Red and green together give yellow - light mixes differently from paint. Buttons and sliders are not scaled down: in a small window they cover more of the canvas. That is why the names are on the left and the sliders on the right.
`,
  "5.2.3": `
Tools: In this task we use functions, variables, true/false values, two sliders, a button, conditions and random values.
Usage: The button launches the rocket: knopf.mousePressed(starten); calls function starten() { gestartet = true; } (starten = "start"). During the flight the rocket rises with raketeY = raketeY - tempo;, the flame has the height flamme + random(-15, 15). Back to the launch pad: if (raketeY < -150) { raketeY = 600; gestartet = false; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates two sliders and the Start button. In every frame, draw() reads tempo and flamme ("speed", "flame") and draws the stars and the launch pad. If gestartet is true, the rocket rises by tempo pixels per frame, and a flame of the chosen length flickers below it. When it is out at the top, it stands on the pad again and waits for the next start.
Important tips: Because value() is read in every frame, you can also change the sliders during the flight. The middle of the flame is at raketeY + 50 + flamme / 2 - so it always starts right below the rocket, no matter how long it is. The hint at the bottom only appears as long as gestartet == false.
`,
  "5.3.1": `
Tools: In this task we use functions, variables, a color picker, a condition and shapes.
Usage: You create a color picker in setup() with farbwaehler = createColorPicker("#ff8800"); (farbwaehler = "color picker"). In draw() you get the chosen color with let farbe = farbwaehler.color(); and paint with fill(farbe);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once and the color picker at the top left. After that, draw() is repeated over and over. draw() paints the water and the sand. The fish swims three pixels per frame to the right and starts again on the left after the right edge. At the end, the fish is drawn in the chosen color.
Important tips: The color picker opens a window when you click it, where you can choose any color. "#ff8800" is a color in hex notation: ff is red, 88 green, 00 blue. fill(farbe) must come before ellipse() and triangle(), otherwise the fish still has the old color.
`,
  "5.3.2": `
Tools: In this task we use functions, variables, two checkboxes, conditions with || and else and random values.
Usage: You create a checkbox with schalterSpuren = createCheckbox("Spuren", false); (schalter = "switch"). You check whether it is ticked with if (schalterSpuren.checked()) { ... }. Without a tick: if (schalterSpuren.checked() == false) { background(20, 20, 40); }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also paints the background once and creates the two checkboxes. draw() only paints the background when Spuren is not ticked. Then it moves the circle and lets it bounce off all edges with ||. If Bunt is ticked, the circle gets a random color in every frame, otherwise it is yellow. At the end, the light bar for the checkboxes is drawn.
Important tips: The label of a checkbox is black, which is why it sits on a light bar. Because the bar is drawn again in every frame, the trail never paints over the checkboxes. With Spuren and Bunt together you get a rainbow snake. When you untick Spuren, the picture is empty again right away.
`,
  "5.3.3": `
Tools: In this task we use functions, variables, a dropdown list, a color picker, the mouse, conditions with else if and random values.
Usage: You create the list with auswahl = createSelect(); and fill it with auswahl.option("Abprallen"); (auswahl = "selection"). In draw() you read the chosen line with let art = auswahl.value(); and check if (art == "Abprallen") { ... } else if (art == "Zittern") { ... } else { ... }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates the dropdown list with three lines and the color picker. draw() paints a half-transparent background, so the circle leaves a short trail. Depending on the chosen line, the circle flies straight, shakes with random() or flies to the mouse. Four ifs keep it on the canvas. Then the circle is drawn in the color of the color picker, and at the end the light bar.
Important tips: value() gives exactly the text of the line - "Zur Maus" in the if has to be written exactly like in option(). x = x + (mouseX - x) / 10 covers a tenth of the remaining way in every frame: far away the circle is fast, close to the mouse it is slow. At the edge, x = 750 puts the circle back on the canvas, so it does not get stuck when shaking either.
`,
  "5.4.1": `
Tools: In this task we use functions, local variables, a slider, the mouse, conditions with && and shapes.
Usage: Painting as long as the mouse is pressed: if (mouseIsPressed && mouseY > 100) { ellipse(mouseX, mouseY, groesse, groesse); }. The brush size comes from the slider: let groesse = regler.value(); (groesse = "size").
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also paints the background only once and creates the slider. draw() reads the brush size. If the mouse is pressed and below the bar, it paints an ellipse whose color depends on mouseX and mouseY. At the end, the bar at the top is drawn again with the text and a preview of the brush.
Important tips: Without mouseY > 100, dragging the slider would also paint - the slider sits on the canvas, after all. Because background() is not in draw(), every dot stays. If you move the mouse quickly, you get single dots instead of a line: draw() only paints once per frame.
`,
  "5.4.2": `
Tools: In this task we use functions, variables with text, three buttons, a slider, a mouse event, conditions with && and else if, lines and random values.
Usage: The stamp is placed in mousePressed(): if (stempel == "blume" && mouseY > 140) { ... } else if (stempel == "haus" && mouseY > 140) { ... } (stempel = "stamp"). You get the size with let g = regler.value(); and the color with let rot = random(0, 255);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also paints the background only once and creates three buttons and the slider. draw() only draws the bar at the top again. The buttons set stempel to "blume", "haus" or "ballon". On a click, mousePressed() runs: it picks a color and draws the chosen stamp at the mouse if the click was below the bar.
Important tips: You can also draw in mousePressed() - whatever is painted there stays, just like with the brush. The roof uses fill(blau, rot, gruen) with swapped values and so gets a different color from the house. mouseY > 140 makes sure that a click on a button does not set a stamp.
`,
  "5.4.3": `
Tools: In this task we use functions, local and global variables, true/false values, two buttons, a slider, the mouse, conditions with && and lines.
Usage: You paint the mirror image with ellipse(800 - mouseX, mouseY, groesse, groesse);. For the color over time, farbe counts up: farbe = farbe + 1; and if (farbe > 255) { farbe = 0; }. You switch the four-times mode with if (vierfach) { vierfach = false; } else { vierfach = true; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also paints the dark background once and creates the slider and the buttons. draw() counts farbe up and calculates a color from it that changes slowly. When the mouse is pressed, it paints two ellipses: at the mouse and mirrored on the other side. If vierfach ("four times") is true, two mirror images at the bottom are added. Then the middle line and the bar are drawn.
Important tips: 800 - mouseX is as far from the right edge as mouseX is from the left one: 100 becomes 700. The painting area goes from 120 to 800, its middle is 460 - that is why 920 - mouseY mirrors top and bottom. rot is farbe and goes from 0 to 255, while gruen goes down from 255 at the same time - so the color changes from blue-green to purple. After 255, farbe jumps to 0.
`,
  "5.5.1": `
Tools: In this task we use functions, variables, two sliders, a button, conditions and shapes.
Usage: You get the speeds with let speedX = reglerX.value(); and let speedY = reglerY.value();. Moving: x = x + richtungX * speedX; (richtung = "direction"). Back at the right edge: if (x > 760) { richtungX = -1; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also paints the background once and creates two sliders and the Neu button. draw() reads both speeds, moves the ball and turns its direction around at the edges. The color depends on x and y. Because no background is painted, the trail stays. Only the bar at the bottom is drawn again in every frame. Neu paints over everything and puts the ball in the middle.
Important tips: If Tempo Y is at 0, the ball only flies horizontally back and forth, if Tempo X is at 0, only vertically. If both are the same, it flies diagonally at a 45 degree angle. richtung is always 1 or -1, the speed only comes from the slider - so the ball cannot get stuck at the edge.
`,
  "5.5.2": `
Tools: In this task we use functions, many variables, true/false values, a button, a slider, conditions with && and else, a counter and random values.
Usage: Switching in the button function: if (party) { party = false; } else { party = true; }. A new background every 20 frames: zaehler = zaehler + 1; and if (party && zaehler > 20) { hintergrundRot = random(0, 255); ... zaehler = 0; } (zaehler = "counter", hintergrund = "background").
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates the slider and the Party button. draw() counts zaehler up in every frame. If party is true and zaehler is bigger than 20, draw() picks a new background color and sets zaehler to 0. In party mode the circles get new colors in every frame, otherwise all colors stay fixed. The circles move with direction times speed like the ball in level 1. Every click on Party switches between on and off.
Important tips: The background only changes about every 20 frames, so three times per second - flickering in every frame would be unpleasant for the eyes. That is why the background color has to be stored in global variables, otherwise it would be gone in the next frame. The circles may be picked again in every frame, local variables are enough for that.
`,
  "5.5.3": `
Tools: In this task we use functions, many variables, true/false values, two sliders, a button, the keyboard, conditions with && and else if, a counter and random values.
Usage: The edges depend on the size: let radius = groesse / 2; and if (x1 > 800 - radius) { richtungX1 = random(-1.5, -0.5); }. New directions with the space bar: if (key == " ") { richtungX1 = random(-1.5, 1.5); ... }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates two sliders and the Party button. draw() reads tempo and groesse and picks a random color. Without party, the dark background is painted in every frame, with party only every 20 frames a colorful one - in between the circles leave trails. At the edge, a circle gets a random direction back into the canvas. The space bar gives both circles new random directions in keyPressed().
Important tips: The direction at the right edge is always negative, at the left edge always positive - so no circle can get stuck, not even when you suddenly make it bigger with the slider. fill(blau, rot, gruen) with swapped values gives the second circle a different color without picking a new one. There is no goal and no losing: build the craziest party.
`,
  "6.1.1": `
Tools: In this task we use functions, a loop, variables and text.
Usage: You write a loop like this: for (let i = 0; i < 10; i = i + 1) { ... }. In the first part the counter i starts at 0, the second part i < 10 is the condition, and the third part i = i + 1 counts up after every round. Inside the curly brackets you calculate with i, for example let x = 40 + i * 80;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program draws the background. Then the loop runs 10 times: in every round x is calculated from i, a yellow circle is drawn and the value of i is written below it.
Important tips: i counts from 0 to 9 - that is 10 rounds, because at i = 10 the condition i < 10 is false and the loop stops. The variable i only exists inside the loop. With text(i, x - 7, 470); you can see which value i has at each circle.
`,
  "6.1.2": `
Tools: In this task we use functions, a loop, variables, a condition and the remainder operator %.
Usage: You calculate the color gradient with let blau = 30 + i * 25;. For the running light you write let aktiv = int(zeit / 10) % 10; and inside the loop if (i == aktiv) { groesse = 78; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program counts zeit up and calculates aktiv from it. In the loop every circle gets its color and size from i. If i is equal to aktiv, size and color are overwritten: the circle becomes big and yellow. All circles get a white outline so that you can see even the darkest one.
Important tips: % gives the remainder of a division: 23 % 10 is 3. int() cuts off the decimals: that way zeit / 10 only grows by 1 every 10 frames. % 10 always gives 0 to 9 - exactly the values of i. With / 5 instead of / 10 the light runs twice as fast. Use == for comparing, a single = would change i.
`,
  "6.1.3": `
Tools: In this task we use functions, a loop, variables, lines, text and the remainder operator %.
Usage: You build a counter with let zeit = 0; at the very top and zeit = zeit + 1; in draw(). Inside the loop you calculate let tempo = 1 + i * 0.5; and let x = (zeit * tempo) % 900 - 50;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. In every frame zeit counts up by 1. The loop runs 10 times: for every lane it calculates y, tempo and x from i, draws the white lane line, the orange circle and the start number i on the circle.
Important tips: % gives the remainder of a division: 905 % 900 is 5. That is why x starts over after 900. With - 50 the circle starts outside the picture on the left, so it appears smoothly. Circle 9 has tempo 5.5 and overtakes all the others.
`,
  "6.2.1": `
Tools: In this task we use functions, a loop, variables, conditions, lines and shapes.
Usage: The shift: verschiebung = verschiebung - 2; and if (verschiebung < -160) { verschiebung = verschiebung + 160; }. Every pearl: let x = i * 80 + verschiebung;. Top or bottom: if (i % 2 == 1) { y = 460; naechstesY = 340; } (naechstesY = "next y").
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program makes verschiebung smaller and resets it after two gaps. The loop draws 13 pearls. For every pearl it decides whether it sits at the top or the bottom, calculates the color from x and draws a line to the next pearl, then the pearl with a white highlight.
Important tips: i % 2 is the remainder when dividing by 2: 0 for even numbers, 1 for odd ones. The chain jumps back by 160 instead of 80 because the pattern only repeats after two pearls. With 300 and 500 instead of 340 and 460 the zigzag gets taller.
`,
  "6.2.2": `
Tools: In this task we use functions, a loop, variables, conditions and lines.
Usage: Two variables of their own: let kette1X = 0; and let kette2X = 0;. Inside the loop: let x1 = i * 80 + kette1X; and let x2 = i * 80 + kette2X;. The color switches with if (i % 2 == 0) { ... } else { ... }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program makes kette1X smaller and kette2X bigger and resets both after two gaps. Then it draws two strings. In each of the 13 rounds the loop draws one circle in chain 1 and one in chain 2, each in the color for even or odd i.
Important tips: With alternating colors only circles two places apart look the same - that is why the jump is now 160 instead of 80. kette2X is reset as soon as it is bigger than 0. The chains can have different speeds, here 2 and 3.
`,
  "6.2.3": `
Tools: In this task we use functions, a loop, variables, conditions, distances, lines and the mouse.
Usage: The speed from the mouse: let tempo = (mouseX - 400) / 40;. The height: let y1 = 100 + mouseY * 0.75; and let y2 = 800 - y1;. The magnifying glass: let abstand1 = dist(x1, y1, mouseX, mouseY); and if (abstand1 < 150) { groesse1 = 60 + (150 - abstand1) / 2; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program calculates tempo from mouseX. Chain 1 moves by tempo, chain 2 by -tempo. Four ifs reset both chains, no matter which direction they move in. The heights of the chains come from mouseY. In the loop dist() measures the distance to the mouse for every circle and makes close circles bigger. A click picks new colors in mousePressed().
Important tips: When the mouse is exactly in the middle, tempo is 0 and the chains stand still. Because the chains can now move in both directions, each one needs two ifs for resetting. y2 = 800 - y1 mirrors the second chain: when one goes up, the other goes down.
`,
  "6.3.1": `
Tools: In this task we use functions, a loop, variables, conditions with || and outlines.
Usage: You calculate the size with let groesse = 360 - i * 36;. All circles have the same center: ellipse(x, y, groesse, groesse);. The color comes from let gruen = i * 25;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program moves x and y and lets the target bounce off the edges. Then the loop draws 10 circles from big to small around x and y, each one a bit more yellow than the one before. Because every smaller circle lies on top of the bigger one, you see rings.
Important tips: What is drawn later lies on top. That is why the biggest circle has to come first. The biggest circle has a radius of 180 - that is why the target already bounces at 180 and 620. The dark outline from stroke() visibly separates the rings.
`,
  "6.3.2": `
Tools: In this task we use functions, a loop, variables, nested conditions, the remainder operator % and the mouse.
Usage: You check holding the button with if (mouseIsPressed && abstand < 90) { abstand = abstand + 3; }. The size: let groesse = (10 - i) * abstand;. The moving color: let rot = (zeit * 8 + i * 25) % 255;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The target flies like in level 1. When the mouse is pressed, abstand grows up to 90, otherwise it shrinks back to 36. In the loop every ring gets its size from i and abstand. While the mouse is pressed, an if with i % 2 colors the rings alternately in two moving colors, otherwise red and white.
Important tips: mouseIsPressed is true as long as the button is down - unlike mousePressed(), which only runs once per click. Because abstand grows and shrinks in small steps, the rings move apart and together smoothly. An if inside an if is allowed: first the mouse is checked, then even or odd.
`,
  "6.3.3": `
Tools: In this task we use functions, a loop, variables, conditions, the mouse and a keyboard event.
Usage: The growing: wachsen = wachsen + tempo; and if (wachsen > 140) { wachsen = wachsen - 140; }. The size: let groesse = 700 - i * 70 + wachsen;. The center of every ring: let x = 400 + (mouseX - 400) * (1 - groesse / 800);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program sets tempo to 2, or to 7 while the mouse is pressed, and lets wachsen grow by tempo. The loop draws 11 rings, alternating between colored and white. Every ring calculates from its size how far it slides towards the mouse. At the end the hint text with a dark outline is drawn. The space bar picks a new color in keyPressed().
Important tips: 140 is exactly two ring widths: at the jump every ring lies where a ring with the same color was before. 1 - groesse / 800 is almost 1 for small rings - they sit almost at the mouse. For big rings it is almost 0 - they stay in the middle.
`,
  "6.4.1": `
Tools: In this task we use functions, a loop, variables, conditions with || and lines.
Usage: You draw a line with line(x1, y1, x2, y2);. In the fan only the start moves: line(startX, 760, x, 40); with let x = i * 40;. You move the start with startX = startX + tempo; and turn it around at the edge: tempo = -tempo;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program moves startX and turns the direction around when startX is smaller than 100 or bigger than 700. Then the loop runs 21 times: it calculates the end x and the color from i and draws a line from startX at the bottom to the top.
Important tips: Lines get their color with stroke(), not with fill(). You need 21 lines so that the last one ends exactly at x = 800: 20 * 40 = 800. startX is used in all lines - that is why they all move together.
`,
  "6.4.2": `
Tools: In this task we use functions, a loop, variables, lines and the mouse.
Usage: The end of every line is the mouse: line(x, 0, mouseX, mouseY); for the top, line(0, x, mouseX, mouseY); for the left. The color from the mouse: let rot = mouseX * 0.3; (rot = "red").
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First the program calculates rot and blau from the position of the mouse. In each of the 21 rounds the loop draws four lines: from the top and bottom in one color, from the left and right in the other. Then a yellow dot is drawn where the mouse is.
Important tips: Before you move the mouse, mouseX and mouseY are 0 - then all lines point to the top left corner. In line(0, x, ...) x is really the height at the left edge: the same number can be x or y. 0.3 makes sure the color only goes up to 240 at 800 pixels.
`,
  "6.4.3": `
Tools: In this task we use functions, a loop, variables, lines, the mouse and a keyboard event.
Usage: The step from 0 to 1 is let t = i / anzahl;. A point from the top left corner to the mouse: let links = mouseX * t; and let oben = mouseY * t;. A point from the mouse to the top right corner: let rechts2 = mouseX + (800 - mouseX) * t; and let oben2 = mouseY - mouseY * t;. The line between them: line(links, oben, rechts2, oben2);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The loop runs anzahl + 1 times. In every round it calculates eight numbers from t: four points on the way from the corners to the mouse and four on the way from the mouse to the next corner. Then it draws four lines, two in one color and two in the opposite color. With every key press keyPressed() runs: m and w change anzahl, f picks new colors.
Important tips: No line is bent - the curve only appears because of the way the straight lines lie on top of each other. At t = 0 the first point is in the corner, at t = 1 it is at the mouse. 255 - rot gives the opposite color. anzahl stays between 5 and 60 so that there are not too few or too many threads.
`,
  "6.5.1": `
Tools: In this task we use functions, two nested loops, variables, text and the mouse.
Usage: You write a loop inside a loop like this: for (let x = 80; x < 800; x = x + 80) { for (let y = 80; y < 800; y = y + 80) { ... } }. The color comes from let rot = x / 3; and let gruen = y / 3;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program calculates the size from mouseX. The outer loop sets x to 80, 160, ... 720 one after the other. For every x the inner loop runs all the way through and draws the circles at y = 80, 160, ... 720. That way a grid of 81 circles is built column by column.
Important tips: Here the loops count directly with x and y instead of i - so you see right away where the circle goes. The inner loop runs 9 times for each of the 9 steps of the outer one: 9 * 9 = 81. Watch the curly brackets: the inner loop has to be completely inside the outer one.
`,
  "6.5.2": `
Tools: In this task we use functions, two nested loops, variables, random values and outlines.
Usage: The loops: for (let x = 0; x < 830; x = x + 30) and the same with y inside. Every ring: let rot = random(0, 255); and so on, then stroke(rot, gruen, blau, 120); and ellipse(x, y, 50, 50);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() paints the background only once. In draw() the two loops run over the whole picture: for every place the program picks three random numbers and draws a half transparent ring without fill. In every frame new rings are drawn over the old ones.
Important tips: 830 instead of 800 so that there are rings at the right and bottom edges too. The rings are bigger than the gap, so they overlap. The fourth number in stroke() goes from 0 (invisible) to 255 (fully opaque) - with 255 the picture flickers very strongly.
`,
  "6.5.3": `
Tools: In this task we use functions, two nested loops, variables, true/false values, conditions with &&, random values, distances, the mouse and the keyboard.
Usage: The distance of every ring to the mouse: let abstand = dist(x, y, mouseX, mouseY);. The color from it: let rot = 255 - abstand / 3; and let blau = abstand / 3;. Sparkle only nearby: if (glitzer && abstand < 200) { rot = random(0, 255); }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The two loops run over the picture in steps of raster. For every ring the program measures the distance to the mouse. If it is smaller than 200, the ring gets bigger. The color goes from red near the mouse to blue far away. If glitzer is on, close rings get random colors. A click switches glitzer, and the keys 1, 2 and 3 set raster to 20, 30 or 50.
Important tips: With raster 20 the program draws more than 1700 rings per frame - loops handle that easily. (200 - abstand) / 3 is biggest at the mouse and exactly 0 at 200, so the rings grow smoothly. abstand / 3 can go above 255, that is not a problem: colors above 255 simply stay 255.
`,
  "7.1.1": `
Tools: In this task we use functions, two loops inside each other, variables, triangles and the remainder operator %.
Usage: The tiles: for (let x = 0; x < 800; x = x + 80) { for (let y = 0; y < 800; y = y + 80) { ... } }. The first triangle: triangle(x, y, x + 80, y, x, y + 80);. The second triangle: triangle(x + 80, y, x + 80, y + 80, x, y + 80);. The color from the position: let rot = 30 + x * 0.3;. The moving stripe: let gruen2 = (zeit + x + y) % 255;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. In every frame zeit grows by 2. The outer loop goes through the columns, the inner loop goes through all rows for every column - together 10 × 10 = 100 tiles. For every tile the colors are calculated from x and y, and two triangles are drawn that fill the square together.
Important tips: triangle() needs three points, so six numbers. The two triangles share the diagonal from (x + 80, y) to (x, y + 80). rot stays below 255 because x is at most 720. % 255 makes gruen2 start again at 0 after 254 - that is why the green stripe has a sharp edge.
`,
  "7.1.2": `
Tools: In this task we use functions, two loops inside each other, variables, conditions, random values with a fixed starting value, lines and the mouse.
Usage: The fixed starting value: randomSeed(muster);. The coin flip for every tile: if (random(0, 1) < 0.5) { line(x, y, x + 40, y + 40); } else { line(x + 40, y, x, y + 40); }. A new maze: function mousePressed() { muster = random(0, 1000); }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. At the start of every frame randomSeed(muster) sets the random numbers back to the same starting value. The two loops go through all 20 × 20 tiles, pick a color from the position and randomly draw one diagonal or the other. With every click mousePressed() runs and changes muster.
Important tips: Without randomSeed() random() would give new numbers in every frame - the maze would flicker wildly. random(0, 1) < 0.5 is true in half of the cases, like a coin flip. strokeWeight(8) makes the lines thick enough to form paths. The diagonals end exactly at the corners of the tiles, so they fit together.
`,
  "7.1.3": `
Tools: In this task we use functions, two loops inside each other, variables, conditions, random values with a fixed starting value, distances, the mouse and the keyboard.
Usage: The random number of every tile: let richtung = random(0, 1);. The middle of the tile: let mitteX = x + groesse / 2;. Flipping near the mouse: if (dist(mitteX, mitteY, mouseX, mouseY) < 120) { richtung = 1 - richtung; }. Choosing the diagonal: if (richtung < 0.5) { line(x, y, x + groesse, y + groesse); }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. randomSeed(muster) keeps the random numbers fixed. The loops run over the picture in steps of groesse. Every tile draws a random number. If the tile is close to the mouse, the number is flipped and the line becomes yellow and thicker. Then the matching diagonal is drawn. A click changes muster, the keys 1, 2 and 3 change groesse.
Important tips: random() has to be called exactly once for every tile, also near the mouse - otherwise all following random numbers shift and the whole maze changes. 1 - richtung turns a small number into a big one: 0.2 becomes 0.8. strokeWeight(groesse / 5) fits the lines to the tile size.
`,
  "7.2.1": `
Tools: In this task we use functions, two loops inside each other, variables, lines, see-through colors and the remainder operator %.
Usage: The points at the top: for (let obenX = 0; obenX <= 800; obenX = obenX + 80). Inside it the points at the bottom: for (let untenX = 0; untenX <= 800; untenX = untenX + 80). The thread: line(obenX, 100, untenX, 700);. The color: let rot = obenX * 0.3; and let gruen = (zeit + obenX + untenX) % 255;. See-through: stroke(rot, gruen, blau, 180);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. In every frame zeit grows by 3. The outer loop picks a point at the top, then the inner loop goes through all points at the bottom and draws a thread to each of them. After that it is the next top point's turn - so in the end every point is connected to every point.
Important tips: The inner loop runs completely for every round of the outer loop: 11 points at the top times 11 points at the bottom makes 121 threads. <= 800 instead of < 800 makes sure the point on the far right is included too. The fourth number in stroke() goes from 0 (invisible) to 255 (fully solid).
`,
  "7.2.2": `
Tools: In this task we use functions, two loops inside each other, variables, lines, see-through colors and the mouse.
Usage: The bottom point hangs on the mouse: let punktX = mouseX + (untenX - 400) * 0.5; and let punktY = 300 + mouseY / 2;. The thread: line(obenX, 100, punktX, punktY);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The two loops again go through all pairs of one point at the top and one point at the bottom. The top point stays fixed, the bottom point is calculated again from the mouse position in every frame. That is why the whole net follows the mouse.
Important tips: untenX - 400 is 0 for the middle point, negative to the left of it and positive to the right - so the row lies around the mouse. * 0.5 makes the row half as wide. mouseY / 2 is at most 400, so punktY stays between 300 and 700.
`,
  "7.2.3": `
Tools: In this task we use functions, two loops inside each other, variables, conditions, distances, lines, the mouse and the keyboard.
Usage: How far the mouse is inside the net: let t = (mouseY - 100) / 600;. Where the thread is at the height of the mouse: let fadenX = obenX + (untenX - obenX) * t;. Glowing: if (dist(fadenX, mouseY, mouseX, mouseY) < 30) { rot = 255; strokeWeight(3); }. The distance between points: let abstand = 800 / anzahl;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First abstand is calculated from anzahl. Then the loops go through all threads. Every thread starts dark and thin. If it passes close to the mouse, it becomes bright, colorful and thick. With every key press keyPressed() runs: m and w change anzahl.
Important tips: At t = 0 fadenX is exactly obenX, at t = 1 exactly untenX - in between the point moves along the thread. obenX < 801 instead of <= 800 helps when abstand is a decimal number and small rounding errors sneak in. anzahl stays between 4 and 30, otherwise there would be too many threads.
`,
  "7.3.1": `
Tools: In this task we use functions, a loop, variables, conditions and the remainder operator %.
Usage: The wave for every circle: let hoehe = (zeit + i * 10) % 100;. Turning the second half around: if (hoehe > 50) { hoehe = 100 - hoehe; }. The height on the picture: let y = 560 - hoehe * 6;. The shadow: ellipse(x, 590, 34 - hoehe / 3, 10);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. In every frame zeit grows by 2. The loop draws 20 circles. For each one it calculates hoehe, turns values above 50 around and draws first the shadow on the ground and then the circle at the right height.
Important tips: % 100 alone would only count up and then jump - only turning it around with 100 - hoehe makes it go up and down. Because i * 10 gives 100 after 10 circles, circle 0 and circle 10 have the same height: two waves fit into the row. The minus in y means: bigger hoehe = higher up.
`,
  "7.3.2": `
Tools: In this task we use functions, a loop, variables, conditions and the remainder operator %.
Usage: The wave: let hoehe = (zeit + i * 5) % 100; with if (hoehe > 50) { hoehe = 100 - hoehe; }. Size from the wave: let groesse = 20 + hoehe;. Color from the wave: let rot = 255 - hoehe * 4; and let gruen = hoehe * 5;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. In every frame zeit grows by 2. The loop calculates the wave for each of the 20 circles. From this one number come y, groesse, rot, gruen and blau. Then the circle is drawn.
Important tips: A single number can control many things at once - that is why height, size and color always match. hoehe goes from 0 to 50, so groesse goes from 20 to 70 and gruen from 0 to 250. The smaller the number in i * 5, the longer the wave.
`,
  "7.3.3": `
Tools: In this task we use functions, two loops inside each other, variables, true/false values, conditions, distances, the remainder operator % and the mouse.
Usage: The speed: let tempo = 1 + mouseX / 100; and zeit = zeit + tempo;. The offset: let versatz = (x + y) / 4;, with rings versatz = dist(x, y, mouseX, mouseY) / 4;. The wave: let welle = (zeit + versatz) % 100; with if (welle > 50) { welle = 100 - welle; }. The size: let groesse = 6 + welle * 0.75;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First zeit grows by tempo - the further right the mouse, the more. Then the two loops go through all 400 circles. Every circle gets its offset, calculates the wave from it and so gets its size and color. With every click mousePressed() runs and switches ringe.
Important tips: Circles with the same versatz always have the same size - with x + y they lie on a diagonal, with dist() on a circle around the mouse. The + 1 in tempo makes sure something still moves when the mouse is on the far left. zeit may be a decimal number, % still works.
`,
  "7.4.1": `
Tools: In this task we use functions, two nested loops, variables, a counter, nested if statements and different shapes.
Usage: The outer check is if (x < 400) { ... } else { ... }. Both branches contain a second check: if (y < 400) { ... } else { ... }. Top left, ellipse(x, y, 30 + puls, 30 + puls); draws red circles, bottom left, rect(x, y, 60 - puls, 60 - puls); draws yellow squares, top right triangle() makes blue triangles and bottom right two line() commands make green crosses. So that puls does not jump, it counts back down after 30: if (puls > 30) { puls = 60 - puls; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. Every frame zeit goes up by one, and puls is calculated from it. Then the two loops run over all 100 fields. For every field, first the outer if (left or right) and then the inner if (top or bottom) decide which of the four branches runs. Only that one branch draws something. hell = y / 8 (hell = "bright") makes the shapes brighter towards the bottom.
Important tips: Indent every level of the ifs a bit further and check that every opened bracket { is closed again - that way you keep track. The fields are at 40, 120, ... 760, so x < 400 hits exactly the left half. rectMode(CENTER) makes rect() draw from the middle, just like ellipse(). When the circles grow, the squares shrink, because they use 60 - puls.
`,
  "7.4.2": `
Tools: In this task we use functions, two nested loops, variables, the distance with dist(), if with else if, a nested if, randomness and the mouse.
Usage: The distance to the mouse: let abstand = dist(x, y, mouseX, mouseY);. First every dot gets default values: let groesse = 8; (groesse = "size") and let rot = 60 + x / 5; (rot = "red"). Inner ring: if (abstand < 100) { groesse = 38; ... }. Outer ring: else if (abstand < 200) { groesse = 22; ... }. Sparkling in the inner ring: if (mouseIsPressed) { rot = random(100, 255); ... }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. Every frame the two loops run over all 400 dots. For every dot the distance to the mouse is measured. Then the program checks from the inside out: if the dot is closer than 100, the inner ring applies, otherwise it checks whether it is closer than 200. If nothing applies, the default values stay. Only at the end does ellipse() draw the dot with the chosen size and color.
Important tips: The order matters: the smaller number (100) has to be checked first, otherwise every close dot would already get stuck at abstand < 200. With else if, at most one branch runs. The default values before the ifs are the "far away" case - you do not need an extra else for it. The text gets a dark outline with stroke() so it stays readable on bright dots too.
`,
  "7.4.3": `
Tools: In this task we use functions, two nested loops, variables, nested if statements, the remainder with %, dist(), the mouse and keyboard and mouse events.
Usage: The switch: let anders = false;. Stripes: if (muster == 1) { if (x % 80 == 20) { anders = true; } }. Chessboard: if ((x + y) % 80 == 0). Rings: let mitte = dist(x, y, 400, 400); and if (int(mitte / 80) % 2 == 0). The opposite color: rot = 255 - rot1;. New colors on a click: rot1 = random(0, 255); in mousePressed().
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. For each of the 400 fields the program first sets anders to false. Then it checks which muster is selected right now and, inside that, whether the field belongs to the pattern. After that the field gets the first color or - if anders is true - the opposite color. Finally the mouse zones make nearby fields big and bright. With a key press keyPressed() runs and changes muster, with a click mousePressed() runs and rolls new values for rot1, gruen1 and blau1 (red, green, blue).
Important tips: The fields are at 20, 60, 100, ...: so x % 80 is 20 and 60 by turns - that makes every second column different. With x + y the sum switches from field to field between "divisible by 80" and "not divisible", both to the right and downwards - that is the chessboard. int(mitte / 80) counts which ring a field is in, and % 2 turns that into 0 and 1 by turns. The opposite color 255 - rot1 makes sure the two colors usually look clearly different.
`,
  "7.5.1": `
Tools: In this task we use functions, two nested loops, variables, a counter, randomness with random() and randomSeed() and rectangles.
Usage: The beat: let takt = int(zeit / 20);. The same random numbers for the whole beat: randomSeed(takt);. The pulsing: let groesse = 76 - (zeit % 20) / 2;. In the loop every field gets its color with let rot = random(0, 255); and so on (rot, gruen, blau = red, green, blue) and is drawn with rect(x, y, groesse, groesse, 8);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. Every frame zeit goes up by one. From it the program calculates takt and uses randomSeed(takt) to give the randomness a fixed start. Then the two loops run over all fields and take three random numbers each for rot, gruen and blau, one after the other. Because the randomness starts the same way in every frame of the same beat, every field gets the same color again. Only when takt moves on by one do all colors change at once.
Important tips: randomSeed() has to be before the loop, not inside it - otherwise every field would get the same color. Without randomSeed() the colors would flicker 60 times per second. int() cuts off the decimals: int(39 / 20) is 1, int(40 / 20) is 2. The fifth number in rect() rounds the corners.
`,
  "7.5.2": `
Tools: In this task we use functions, two nested loops, variables, a counter, randomness with randomSeed(), dist(), if and else, the mouse and see-through colors.
Usage: The distance: let abstand = dist(x, y, mouseX, mouseY);. In the light: if (abstand < radius) { rot = rot + 60; ... }. In the dark: else { rot = rot * 0.25; ... }. The light spot: fill(255, 255, 200, 25); and ellipse(mouseX, mouseY, radius * 2, radius * 2); plus a second circle half as big.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. As in the last level, takt and randomSeed() keep the colors steady until the next beat. What is new: after a field has got its random color, the if checks whether it is inside the spotlight and makes the color brighter or darker. Only then is the field drawn. At the very end the two see-through circles and the text are drawn on top of the fields.
Important tips: Times 0.25 means: only a quarter of the color is left - the field gets dark but keeps its hue. Values above 255 are no problem, p5.js simply turns them into 255. The fourth number in fill() is the transparency: 25 is almost invisible, and two circles on top of each other make a soft edge. The diameter is radius * 2 because ellipse() expects the whole width.
`,
  "7.5.3": `
Tools: In this task we use functions, two nested loops, variables, counters, randomness with randomSeed(), if with else if, dist(), the mouse, see-through colors and keyboard and mouse events.
Usage: Warm color scheme: if (schema == "w") { rot = random(200, 255); gruen = random(40, 180); blau = random(0, 60); }, cold with else if (schema == "k") and colorful in the else. The flash: if (blitz > 0) { fill(255, 255, 255, blitz); rect(400, 400, 800, 800); blitz = blitz - 10; }. The speed: let takt = int(zeit / tempo);. The keys: if (key == "w" || key == "k" || key == "b") { schema = key; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. Every frame zeit goes up, and takt with randomSeed() keeps the colors steady until the next beat. In the loop the color scheme first decides the random color, then the spotlight decides whether the field is bright or dark. After that come the light spot, the flash (only while blitz is greater than 0) and the bar with the text. keyPressed() changes schema or starts the flash, mousePressed() switches the tempo.
Important tips: The random ranges set the mood: with warm, rot (red) is always high and blau (blue) low, with cold it is the other way round. The flash is drawn after the fields so that it lies on top of everything - after 26 frames it is gone. The dark bar with fill(0, 0, 0, 170) keeps the text readable on every color. Add one key after the other and test it before you start the next one.
`
};
