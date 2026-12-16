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
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, Bedingungen mit && und die Tastatur.
Verwendung: Jeder Spieler bekommt eigene Variablen: Spieler 1 benutzt x1 und y1 mit if (keyIsDown(87) && y1 > 40) { y1 = y1 - 5; }, Spieler 2 benutzt x2 und y2 mit if (keyIsDown(UP_ARROW) && y2 > 40) { y2 = y2 - 5; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm prüft zuerst die vier Tasten von Spieler 1 und bewegt den blauen Kreis, dann die vier Pfeiltasten von Spieler 2 und bewegt den orangen Kreis. Zum Schluss zeichnet es beide Kreise und oben die Tasten der Spieler.
Wichtige Tipps: keyIsDown() fragt bei jedem Bild jede Taste einzeln ab - darum können zwei Spieler gleichzeitig drücken. Fährt ein Spieler nicht, sind oft die Variablen vertauscht: x1 und y1 gehören nur zu W A S D, x2 und y2 nur zu den Pfeiltasten. Manche Tastaturen erkennen sehr viele gleichzeitige Tasten nicht - dann kurz loslassen.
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
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() den Knopf. draw() malt den Hintergrund in den Farben rot, gruen und blau und schreibt den Text und die Zahl der Klicks. Bei jedem Klick auf den Knopf läuft neueFarbe(): Die drei Farbwerte werden neu gewürfelt und klicks zählt hoch.
Wichtige Tipps: Erstelle den Knopf nur in setup(): In draw() entstünde bei jedem Bild ein neuer Knopf. Bei mousePressed(neueFarbe) steht der Funktionsname ohne Klammern - der Knopf soll die Funktion erst beim Klick aufrufen, nicht sofort. Die Schrift hat mit stroke(0); einen schwarzen Rand, so ist sie auf jeder Farbe lesbar.
`,
  "5.1.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen mit Text, drei Knöpfe, Bedingungen mit else if, Formen und Zufallswerte.
Verwendung: Eine Variable kann auch Text speichern: let form = "ellipse";. Jeder Knopf bekommt seine eigene Funktion, z. B. knopfRechteck.mousePressed(rechteckWaehlen);. Darin steht form = "rechteck". In draw() prüfst du if (form == "ellipse") { ... } else if (form == "rechteck") { ... } else { ... }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() die drei Knöpfe nebeneinander. draw() malt den Hintergrund und prüft mit if, else if und else die Variable form. Je nach Text wird eine Ellipse, ein Rechteck oder ein Dreieck an der Maus gezeichnet. Ein Klick auf einen Knopf ruft seine Funktion auf: Sie setzt form neu und würfelt eine Farbe.
Wichtige Tipps: Bei Text kommt es auf jeden Buchstaben an: "Rechteck" ist nicht "rechteck". Vergleichen geht mit ==, ein einzelnes = setzt den Wert. Das Rechteck beginnt bei mouseX - 80, damit seine Mitte an der Maus ist. Das else am Ende fängt alles andere ab - hier das Dreieck.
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
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() den Regler unten. draw() liest bei jedem Bild die Zahl des Reglers, berechnet daraus einen Blauwert und zeichnet die Ellipse mit dieser Größe. Oben steht die aktuelle Zahl.
Wichtige Tipps: value() muss in draw() stehen, sonst wird die Zahl nur einmal gelesen und der Regler bewirkt nichts. position() benutzt dieselben Zahlen wie die Zeichenfläche: 300 und 740 liegen unten in der Mitte. let blau = 255 - groesse / 3; macht große Kreise orange und kleine rosa.
`,
  "5.2.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale Variablen, drei Regler, Text und Formen.
Verwendung: Drei Regler von 0 bis 255: reglerRot = createSlider(0, 255, 255);. In draw() liest du die Werte mit let rot = reglerRot.value(); und mischst sie mit fill(rot, gruen, blau);. Den Wert zeigst du mit text("Rot: " + rot, 20, 650);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() die drei Regler untereinander. draw() liest bei jedem Bild alle drei Werte, malt den großen Kreis in der gemischten Farbe und daneben drei kleine Kreise, die nur Rot, nur Grün oder nur Blau zeigen. Links stehen die Zahlen.
Wichtige Tipps: Alle drei auf 255 ergibt Weiß, alle auf 0 Schwarz. Rot und Grün zusammen ergeben Gelb - Licht mischt sich anders als Malfarbe. Knöpfe und Regler werden nicht mitverkleinert: In einem kleinen Fenster bedecken sie mehr von der Zeichenfläche. Darum stehen die Zahlen links und die Regler rechts.
`,
  "5.2.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, true/false-Werte, zwei Regler, einen Knopf, Bedingungen und Zufallswerte.
Verwendung: Der Knopf startet die Rakete: knopf.mousePressed(starten); ruft function starten() { gestartet = true; } auf. Im Flug steigt die Rakete mit raketeY = raketeY - tempo;, die Flamme hat die Höhe flamme + random(-15, 15). Zurück auf die Rampe: if (raketeY < -150) { raketeY = 600; gestartet = false; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() zwei Regler und den Knopf Start. draw() liest bei jedem Bild tempo und flamme und zeichnet Sterne und Startrampe. Ist gestartet wahr, steigt die Rakete um tempo Pixel pro Bild, und unter ihr flackert eine Flamme in der eingestellten Länge. Ist sie oben raus, steht sie wieder auf der Rampe und wartet auf den nächsten Start.
Wichtige Tipps: Weil value() bei jedem Bild gelesen wird, kannst du die Regler auch während des Flugs ändern. Die Mitte der Flamme liegt bei raketeY + 50 + flamme / 2 - so beginnt sie immer direkt unter der Rakete, egal wie lang sie ist. Der Hinweis unten erscheint nur, solange gestartet == false ist.
`,
  "5.3.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine lokale Variable, Bedingungen, den Bildzähler frameCount, den Rest-Operator % und Text.
Verwendung: Den Rest beim Teilen berechnest du mit %: let rest = frameCount % 60;. Blinken: if (rest < 30) { fill(255, 220, 0); } else { fill(80, 70, 20); }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Bei jedem Bild wird frameCount um 1 größer. draw() berechnet daraus rest, zeichnet das Gehäuse und wählt für das gelbe Licht eine helle oder dunkle Farbe. Ist es an, kommt ein großer Schein dazu. Das rote Licht prüft frameCount % 20 und blinkt darum dreimal so schnell. Oben stehen frameCount und rest.
Wichtige Tipps: Rest-Beispiele: 7 % 3 ist 1, 60 % 60 ist 0, 61 % 60 ist 1. Darum zählt frameCount % 60 bis 59 und fängt wieder bei 0 an. Mit < 30 ist die erste Hälfte an. Für schnelleres Blinken nimmst du kleinere Zahlen, z. B. % 20 und < 10.
`,
  "5.3.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen mit Zahlen und Text, Bedingungen mit else if und ||, frameCount, den Rest-Operator % und Zufallswerte.
Verwendung: Die Ampel-Uhr: let zeit = frameCount % 300;. Die Phasen: if (zeit < 120) { licht = "rot"; } else if (zeit < 150) { licht = "gelb"; } else if ... Das Auto: if (licht == "gruen" || autoX < 200 || autoX > 260) { autoX = autoX + 4; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. draw() berechnet zeit und daraus mit else if die Farbe der Ampel: 120 Bilder rot, 30 gelb, 120 grün und 30 gelb. Alle drei Lichter werden dunkel gezeichnet, das aktuelle danach hell darüber. Das Auto fährt, außer es steht bei Rot oder Gelb direkt vor der Haltelinie. Fährt es rechts hinaus, startet es links neu und bekommt eine Zufallsfarbe.
Wichtige Tipps: 300 Bilder sind bei 60 Bildern pro Sekunde 5 Sekunden - so lange dauert eine Runde. Das Auto hält zwischen 200 und 260: Dort ist seine Vorderseite kurz vor der weißen Linie. Ist es schon über die Linie gefahren, fährt es weiter. Mit || reicht es, wenn eine der drei Bedingungen wahr ist.
`,
  "5.3.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, einen Knopf, Bedingungen mit && und else, frameCount, den Rest-Operator %, Text und Zufallswerte.
Verwendung: Jede Sekunde eins weniger: if (frameCount % 60 == 0 && zahl > 0) { zahl = zahl - 1; }. Start bei 0: if (zahl == 0) { raketeY = raketeY - 6; }. Eine Zahl groß in die Mitte schreibst du mit textAlign(CENTER, CENTER); textSize(160); text(zahl, 400, 250);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() den Knopf Neustart. Alle 60 Bilder wird zahl kleiner und bekommt eine neue Zufallsfarbe, bis sie 0 ist. Die Sterne wechseln alle 20 Bilder zwischen hell und dunkel. draw() schreibt die Zahl groß in die Mitte, bei 0 das Wort Abflug. Ist zahl 0, steigt die Rakete mit flackernder Flamme. Neustart setzt zahl auf 10 und die Rakete zurück auf die Rampe.
Wichtige Tipps: && zahl > 0 verhindert, dass der Countdown unter 0 weiterzählt. Der Text wird vor der Rakete gezeichnet, darum fliegt die Rakete vor dem Wort Abflug vorbei. Nach dem Text setzt textAlign(LEFT, BASELINE); die Ausrichtung zurück. Nach einem Neustart kann die erste Sekunde etwas kürzer sein, weil frameCount einfach weiterläuft.
`,
  "5.4.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale Variablen, einen Regler, die Maus, Bedingungen mit && und Formen.
Verwendung: Malen, solange die Maus gedrückt ist: if (mouseIsPressed && mouseY > 100) { ellipse(mouseX, mouseY, groesse, groesse); }. Die Pinselgröße kommt vom Regler: let groesse = regler.value();.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem malt setup() den Hintergrund nur einmal und erstellt den Regler. draw() liest die Pinselgröße. Ist die Maus gedrückt und unterhalb der Leiste, malt es eine Ellipse, deren Farbe von mouseX und mouseY abhängt. Zum Schluss wird die Leiste oben mit Text und Pinsel-Vorschau neu gezeichnet.
Wichtige Tipps: Ohne mouseY > 100 würde auch das Ziehen am Regler malen - der Regler liegt ja auf der Zeichenfläche. Weil background() nicht in draw() steht, bleibt jeder Punkt liegen. Bewegst du die Maus schnell, entstehen einzelne Punkte statt einer Linie: draw() malt nur einmal pro Bild.
`,
  "5.4.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Variablen, fünf Knöpfe, einen Regler, die Maus, Bedingungen mit && und Zufallswerte.
Verwendung: Jeder Farbknopf ruft eine eigene Funktion auf, z. B. function gelbWaehlen() { rot = 255; gruen = 210; blau = 0; }. Löschen heißt einfach Hintergrund neu malen: function loeschen() { background(255, 250, 235); }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem malt setup() den Hintergrund einmal und erstellt den Regler und fünf Knöpfe. draw() malt bei gedrückter Maus unterhalb der Leiste eine Ellipse in der aktuellen Farbe. Die Leiste zeigt die Pinselgröße und eine Vorschau in Farbe und Größe. Die Knöpfe Rot, Gelb und Blau setzen feste Farben, Zufall eine zufällige, Loeschen malt den Hintergrund neu.
Wichtige Tipps: rot, gruen und blau sind globale Variablen, damit die Knopf-Funktionen und draw() dieselbe Farbe benutzen. Die Leiste wird nach dem Malen gezeichnet - so bleibt sie auch nach dem Löschen sichtbar. Ein Klick auf einen Knopf malt nicht mit, weil die Knöpfe oben in der Leiste liegen.
`,
  "5.4.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, lokale und globale Variablen, true/false-Werte, zwei Knöpfe, einen Regler, die Maus, Bedingungen mit &&, Linien und frameCount mit %.
Verwendung: Das Spiegelbild malst du mit ellipse(800 - mouseX, mouseY, groesse, groesse);. Für die Farbe über die Zeit: let rot = frameCount % 255;. Den Vierfach-Modus schaltest du mit if (vierfach) { vierfach = false; } else { vierfach = true; } um.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem malt setup() den dunklen Hintergrund einmal und erstellt Regler und Knöpfe. draw() berechnet aus frameCount eine Farbe, die sich langsam ändert. Bei gedrückter Maus malt es zwei Ellipsen: an der Maus und gespiegelt auf der anderen Seite. Ist vierfach wahr, kommen zwei Spiegelbilder unten dazu. Dann werden die Mittellinie und die Leiste gezeichnet.
Wichtige Tipps: 800 - mouseX ist vom rechten Rand so weit weg wie mouseX vom linken: Aus 100 wird 700. Die Malfläche geht von 120 bis 800, ihre Mitte ist 460 - darum spiegelt 920 - mouseY oben und unten. rot geht von 0 bis 254, gruen gleichzeitig von 255 nach unten - so wechselt die Farbe von Blau-Grün nach Lila.
`,
  "5.5.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, viele Variablen, einen Regler, Bedingungen und Formen.
Verwendung: Bewegung mit Richtung und Tempo: x1 = x1 + richtungX1 * tempo;. Am rechten Rand zurück: if (x1 > 740) { richtungX1 = -1; }, am linken: if (x1 < 60) { richtungX1 = 1; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() den Regler unten. draw() liest tempo und bewegt beide Kreise um Richtung mal Tempo weiter. Acht ifs prüfen die Ränder und setzen die Richtung so, dass sie wieder ins Bild zeigt. Dann werden die Kreise und die Leiste mit dem Tempo gezeichnet.
Wichtige Tipps: Warum nicht richtungX1 = -richtungX1? Schiebst du den Regler schnell kleiner, während ein Kreis gerade über den Rand hinaus ist, würde er hin und her zappeln und hängen bleiben. Mit festen Zahlen zeigt die Richtung am Rand immer ins Bild. Die untere Grenze ist 640: Dort berührt der Kreis mit Radius 60 die Leiste bei 700.
`,
  "5.5.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, viele Variablen, true/false-Werte, einen Knopf, einen Regler, Bedingungen mit && und else, frameCount mit % und Zufallswerte.
Verwendung: Umschalten in der Knopf-Funktion: if (party) { party = false; } else { party = true; }. Neuer Hintergrund alle 20 Bilder: if (party && frameCount % 20 == 0) { hintergrundRot = random(0, 255); ... }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() den Regler und den Knopf Party. Ist party wahr, würfelt draw() alle 20 Bilder eine neue Hintergrundfarbe und jedes Bild neue Farben für die Kreise. Sonst bleiben Hintergrund und Kreise in ihren festen Farben. Bewegung und Ränder funktionieren wie in Level 1. Jeder Klick auf Party schaltet zwischen an und aus um.
Wichtige Tipps: Der Hintergrund wechselt nur alle 20 Bilder, also dreimal pro Sekunde - ein Flackern bei jedem Bild wäre unangenehm für die Augen. Die Hintergrundfarbe muss darum in globalen Variablen gespeichert werden, sonst wäre sie im nächsten Bild weg. Die Kreise dürfen jedes Bild neu gewürfelt werden, dafür reichen lokale Variablen.
`,
  "5.5.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, viele Variablen, true/false-Werte, zwei Regler, einen Knopf, die Tastatur, Bedingungen mit && und else if, frameCount mit % und Zufallswerte.
Verwendung: Die Ränder hängen von der Größe ab: let radius = groesse / 2; und if (x1 > 800 - radius) { richtungX1 = random(-1.5, -0.5); }. Neue Richtungen mit der Leertaste: if (key == " ") { richtungX1 = random(-1.5, 1.5); ... }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Außerdem erstellt setup() zwei Regler und den Knopf Party. draw() liest tempo und groesse und würfelt eine Farbe. Ohne Party wird jedes Bild der dunkle Hintergrund gemalt, mit Party nur alle 20 Bilder ein bunter - dazwischen ziehen die Kreise Spuren. Am Rand bekommt ein Kreis eine zufällige Richtung zurück ins Bild. Die Leertaste gibt beiden Kreisen in keyPressed() neue Zufallsrichtungen.
Wichtige Tipps: Die Richtung am rechten Rand ist immer negativ, am linken immer positiv - so kann kein Kreis hängen bleiben, auch nicht, wenn du ihn mit dem Regler plötzlich größer machst. fill(blau, rot, gruen) mit vertauschten Werten gibt dem zweiten Kreis eine andere Farbe, ohne neu zu würfeln. Es gibt kein Ziel und kein Verlieren: Baue die verrückteste Party.
`,
  "6.1.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen und Text.
Verwendung: Eine Schleife schreibst du so: for (let i = 0; i < 10; i = i + 1) { ... }. Im ersten Teil startet der Zähler i bei 0, der zweite Teil i < 10 ist die Bedingung, und der dritte Teil i = i + 1 zählt nach jedem Durchgang weiter. In den geschweiften Klammern rechnest du mit i, zum Beispiel let x = 40 + i * 80;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet den Hintergrund. Dann läuft die Schleife 10 Mal: Bei jedem Durchgang wird x aus i berechnet, ein gelber Kreis gezeichnet und der Wert von i darunter geschrieben. Zum Schluss kommt der Text oben links.
Wichtige Tipps: i zählt von 0 bis 9 - das sind 10 Durchgänge, denn bei i = 10 ist i < 10 falsch und die Schleife hört auf. Die Variable i gibt es nur innerhalb der Schleife. Mit text(i, x - 7, 470); siehst du, welchen Wert i bei jedem Kreis hat.
`,
  "6.1.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen und Text.
Verwendung: Mit i rechnest du in der Schleife mehrere Werte aus: let groesse = 20 + i * 6; und let y = 600 - i * 45;. Danach benutzt du sie in ellipse(x, y, groesse, groesse);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet den Hintergrund. In jedem der 10 Durchgänge rechnet die Schleife x, groesse und y aus i aus und zeichnet einen orangen Kreis. Die Zahl darunter steht bei y + groesse / 2 + 35, also immer knapp unter dem Kreis.
Wichtige Tipps: Bei i = 0 ist groesse = 20, bei i = 9 ist groesse = 20 + 9 * 6 = 74. Ein Minus vor i * 45 lässt y kleiner werden - die Kreise steigen nach oben. Mit einer kleinen Tabelle für i = 0, 1 und 2 kannst du vorher ausrechnen, wo die Kreise landen.
`,
  "6.1.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, eine Bedingung, frameCount und den Rest-Operator %.
Verwendung: Den Farbverlauf rechnest du mit let blau = 30 + i * 25; aus. Für das Lauflicht schreibst du let aktiv = int(frameCount / 10) % 10; und in der Schleife if (i == aktiv) { groesse = 78; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm berechnet zuerst aktiv. In der Schleife bekommt jeder Kreis Farbe und Größe aus i. Ist i gleich aktiv, werden Größe und Farbe überschrieben: Der Kreis wird groß und gelb. Alle Kreise bekommen einen weißen Rand, damit man auch den dunkelsten sieht.
Wichtige Tipps: int() schneidet die Nachkommastellen ab: frameCount / 10 wächst so nur alle 10 Bilder um 1. % 10 ergibt immer 0 bis 9 - genau die Werte von i. Mit / 5 statt / 10 läuft das Licht doppelt so schnell. Achte auf == im Vergleich, ein einzelnes = würde i verändern.
`,
  "6.2.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen und Umrisse.
Verwendung: Die Größe rechnest du mit let groesse = 700 - i * 70; aus. Alle Kreise haben dieselbe Mitte: ellipse(400, 400, groesse, groesse);. Die Farbe kommt aus let gruen = i * 25;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm zeichnet den Hintergrund und stellt einen dunklen Rand ein. Die Schleife zeichnet 10 Kreise von groß nach klein in die Mitte, jeden etwas gelber als den davor. Weil jeder kleinere Kreis auf dem größeren liegt, sieht man Ringe.
Wichtige Tipps: Was später gezeichnet wird, liegt oben. Darum muss der größte Kreis zuerst kommen. Bei i = 9 ist groesse = 700 - 630 = 70 - das ist der Kreis in der Mitte. Der dunkle Rand mit stroke() trennt die Ringe sichtbar voneinander.
`,
  "6.2.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Bedingungen, Zufallswerte und ein Mausereignis.
Verwendung: Gerade oder ungerade prüfst du mit if (i % 2 == 0) { ... } else { ... }. Eine neue Farbe bei jedem Klick bekommst du mit function mousePressed() { rot = random(0, 255); }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Die Schleife zeichnet 10 Kreise von groß nach klein. Bei geraden i wird mit den Farbvariablen rot, gruen und blau gemalt, bei ungeraden mit Weiß. Bei jedem Mausklick läuft mousePressed() und wählt drei neue Zufallszahlen für die Farbe.
Wichtige Tipps: % gibt den Rest beim Teilen: 4 % 2 ist 0, 5 % 2 ist 1. rot, gruen und blau stehen ganz oben im Programm, damit sie die neue Farbe behalten. Mit i % 3 == 0 bekommt nur jeder dritte Ring die Farbe.
`,
  "6.2.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Bedingungen, frameCount, den Rest-Operator % und ein Mausereignis.
Verwendung: Das Wachsen rechnest du einmal pro Bild aus: let wachsen = frameCount * 2 % 140;. In der Schleife kommt es dazu: let groesse = 700 - i * 70 + wachsen;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst wird wachsen berechnet. Die Schleife zeichnet 11 Ringe, alle um wachsen größer, abwechselnd farbig und weiß. Hat wachsen 140 erreicht, springt es auf 0 zurück. Zum Schluss kommen der gelbe Punkt in der Mitte und der Text mit dunklem Rand.
Wichtige Tipps: 140 ist genau zwei Ringbreiten: Beim Sprung liegt jeder Ring dort, wo vorher ein Ring mit derselben Farbe war - darum sieht die Bewegung endlos aus. Mit % 70 würden die Farben bei jedem Sprung wechseln. Der äußere Ring darf über den Rand hinausgehen, das ist kein Fehler.
`,
  "6.3.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen und Zufallswerte.
Verwendung: Feste Zufallszahlen bekommst du mit randomSeed(42); am Anfang von draw(). In der Schleife schreibst du let x = random(0, 800); und let y = random(0, 800);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Bei jedem Bild malt das Programm den Himmel neu und setzt den Startwert für random(). Dann läuft die Schleife 100 Mal: Jeder Stern bekommt eine zufällige Stelle, ein zufälliges Gelb und eine Größe aus i.
Wichtige Tipps: Ohne randomSeed() bekommt jeder Stern bei jedem Bild eine neue Stelle und der Himmel flimmert. Gleicher Startwert heißt: gleiche Zufallszahlen in derselben Reihenfolge. Eine andere Zahl als 42 ergibt einen anderen Himmel, der aber auch stehen bleibt.
`,
  "6.3.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Zufallswerte, eine Bedingung und frameCount.
Verwendung: Die Grundgröße ist zufällig: let groesse = random(2, 6);. Den Zeitpunkt zum Funkeln rechnest du so: let funkeln = (frameCount + i * 7) % 60;. Dann folgt if (funkeln < 8) { groesse = groesse + 10; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. randomSeed() sorgt dafür, dass Stelle und Grundgröße jedes Sterns gleich bleiben. In der Schleife wird für jeden Stern funkeln berechnet. Ist der Wert kleiner als 8, wird der Stern für 8 Bilder größer und gelber.
Wichtige Tipps: Ein zufälliges Funkeln mit random() geht hier nicht, weil randomSeed() bei jedem Bild dieselben Zahlen liefert. Darum hilft frameCount: Es ändert sich bei jedem Bild. i * 7 verschiebt den Zeitpunkt für jeden Stern, so funkeln nicht alle gleichzeitig.
`,
  "6.3.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Zufallswerte, Bedingungen mit &&, frameCount und die Tastatur.
Verwendung: Das Tempo kommt aus i: let tempo = 1 + i % 3;. Die Sterne ziehen nach unten mit let y = (random(0, 800) + frameCount * tempo) % 800;. Die Rakete steuerst du wie in Modul 4: if (keyIsDown(LEFT_ARROW) && raketeX > 50) { raketeX = raketeX - 6; }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Die Schleife zeichnet 100 Sterne. Jeder Stern rutscht pro Bild um sein tempo nach unten und kommt nach dem unteren Rand oben wieder herein. Danach bewegen die Pfeiltasten die Rakete, und die Rakete wird mit flackernder Flamme über den Sternen gezeichnet.
Wichtige Tipps: % 800 ist ein Trick für Endlos-Bewegung: 810 % 800 ist 10, der Stern ist also wieder oben. Die Flamme flackert mit frameCount % 4 statt mit random(), denn random() liefert wegen randomSeed() jedes Mal dieselbe Zahl. Die Rakete wird nach den Sternen gezeichnet, damit sie vorne liegt.
`,
  "6.4.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen und Linien.
Verwendung: Eine Linie zeichnest du mit line(x1, y1, x2, y2);. Im Fächer ist der Start immer gleich und nur das Ende wandert: line(400, 760, x, 80); mit let x = i * 40;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm stellt die Liniendicke ein. Die Schleife läuft 21 Mal: Sie rechnet das Ende x und die Farbe aus i aus und zeichnet eine Linie von unten in der Mitte nach oben. Zum Schluss kommt der Text.
Wichtige Tipps: Linien bekommen ihre Farbe mit stroke(), nicht mit fill(). 21 Linien brauchst du, damit die letzte genau bei x = 800 endet: 20 * 40 = 800. Mit i * 20 und 41 Linien wird der Fächer doppelt so dicht.
`,
  "6.4.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Linien und die Maus.
Verwendung: Das Ende jeder Linie ist die Maus: line(x, 0, mouseX, mouseY); und line(x, 800, mouseX, mouseY);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. In jedem der 21 Durchgänge zeichnet die Schleife zwei Linien: eine vom oberen Rand zur Maus und eine vom unteren Rand zur Maus, beide mit eigener Farbe. Danach kommt ein gelber Punkt an die Stelle der Maus.
Wichtige Tipps: Bevor du die Maus bewegst, sind mouseX und mouseY 0 - dann zeigen alle Linien in die Ecke oben links. In einer Schleife dürfen mehrere Befehle stehen, hier zwei line(). Mit zwei weiteren Linien von den Seiten zeigen Linien von allen vier Rändern zur Maus.
`,
  "6.4.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Linien, frameCount und den Rest-Operator %.
Verwendung: Für einen Bogen im Fadenbild zeichnest du eine Linie pro Durchgang: line(0, a, a, 800); mit let a = i * 40;. Die wandernde Farbe: let rot = (i * 12 + frameCount * 2) % 255;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Die Schleife läuft 21 Mal und zeichnet jedes Mal vier Linien, eine für jede Ecke. Bei jeder Linie rutscht ein Ende an einem Rand entlang und das andere Ende am nächsten Rand. Zusammen bilden die geraden Linien vier Kurven, und in der Mitte bleibt Platz für den Text.
Wichtige Tipps: Keine einzige Linie ist krumm - die Kurve entsteht nur dadurch, wie die Linien übereinanderliegen. 800 - a läuft rückwärts von 800 nach 0. Mit % 255 bleibt rot immer zwischen 0 und 254, darum fangen die Farben immer wieder von vorne an.
`,
  "6.5.1": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, eine Schleife, Variablen, Zufallswerte und Rechtecke.
Verwendung: Ein Haus pro Durchgang: let x = 5 + i * 100; und let hoehe = random(200, 420);. Das Haus steht auf der Straße, wenn es bei let y = 680 - hoehe; beginnt: rect(x, y, 90, hoehe);.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Das Programm malt den Himmel, setzt mit randomSeed() einen festen Startwert und zeichnet die Straße. Die Schleife baut 8 Häuser mit zufälliger Höhe und Farbe. Die vier Fenster hängen an x und y, darum sitzen sie in jedem Haus oben.
Wichtige Tipps: rect() zeichnet von der oberen linken Ecke aus. Darum ziehst du die Höhe von 680 ab. Jedes Haus ist 90 Pixel breit, der Abstand ist 100 - so bleibt eine Lücke von 10 Pixeln. randomSeed() mit einer anderen Zahl baut eine ganz andere Stadt.
`,
  "6.5.2": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, zwei Schleifen, Variablen, Zufallswerte, Bedingungen und frameCount.
Verwendung: Zwei Schleifen stehen nacheinander, erst die Sterne, dann die Häuser. Vor jede kommt ein eigener Startwert: randomSeed(3); und randomSeed(7);. Das Licht: let licht = int(frameCount / 60); und if ((i + licht) % 3 == 0) { ... }.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. Zuerst zeichnet eine Schleife 80 Sterne, dann kommen Mond und Straße. Die zweite Schleife baut die Häuser wie in Level 1. Bei jedem Haus prüft ein if, ob (i + licht) % 3 gleich 0 ist - dann sind die Fenster dunkel, sonst gelb.
Wichtige Tipps: Der Mond ist ein Trick: Ein zweiter Kreis in Himmelfarbe verdeckt einen Teil des gelben Kreises. Ohne das zweite randomSeed() würden die Sterne die Zufallszahlen der Häuser verbrauchen und die Stadt sähe anders aus. Weil licht nur jede Sekunde wächst, wechseln die Lichter langsam.
`,
  "6.5.3": `
Werkzeuge: In diesem Auftrag verwenden wir Funktionen, Schleifen, Variablen, Zufallswerte, Bedingungen mit else if, frameCount, den Rest-Operator % und einen Regler.
Verwendung: Den Regler baust du in setup(): regler = createSlider(0, 255, 30);. In draw() liest du ihn mit let hell = regler.value(); aus. Ein Auto pro Durchgang: let x = (frameCount * 3 + i * 250) % 1000 - 100;.
Zusammenspiel: Beim Start erstellt setup() einmal eine 800 × 800 Pixel große Zeichenfläche. Danach wird draw() fortlaufend wiederholt. setup() baut außerdem den Regler. In draw() bestimmt hell die Himmelsfarbe. Ist hell kleiner als 120, zeichnet das Programm Sterne und Mond, sonst die Sonne. Dann baut randomSeed(7) die Häuser, die Fenster sind bei Tag hellblau und bei Nacht gelb oder dunkel. Zum Schluss kommen die Straße und vier Autos, die bei Nacht Scheinwerfer haben.
Wichtige Tipps: % 1000 lässt jedes Auto immer wieder von vorne fahren, - 100 startet es links außerhalb des Bildes. i * 250 verteilt die Autos, so fährt jedes an einer anderen Stelle. Die Autos brauchen keine eigenen Variablen: Ihre Position wird bei jedem Bild aus i und frameCount neu berechnet.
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
Tools: In this task we use functions, variables, conditions with && and the keyboard.
Usage: Each player gets their own variables: player 1 uses x1 and y1 with if (keyIsDown(87) && y1 > 40) { y1 = y1 - 5; }, player 2 uses x2 and y2 with if (keyIsDown(UP_ARROW) && y2 > 40) { y2 = y2 - 5; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program first checks the four keys of player 1 and moves the blue circle, then the four arrow keys of player 2 and moves the orange circle. At the end, it draws both circles and the players' keys at the top.
Important tips: keyIsDown() checks every key separately in every frame - that is why two players can press at the same time. If a player does not move, the variables are often mixed up: x1 and y1 only belong to W A S D, x2 and y2 only to the arrow keys. Some keyboards cannot detect very many keys at once - then let go for a moment.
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
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates the button. draw() paints the background in the colors rot, gruen and blau and writes the text and the number of clicks. With every click on the button, neueFarbe() runs: the three color values are picked again and klicks counts up.
Important tips: Only create the button in setup(): in draw() a new button would appear in every frame. In mousePressed(neueFarbe) the function name has no brackets - the button should call the function only when it is clicked, not right away. The text has a black outline thanks to stroke(0);, so it is readable on every color.
`,
  "5.1.2": `
Tools: In this task we use functions, variables with text, three buttons, conditions with else if, shapes and random values.
Usage: A variable can also store text: let form = "ellipse"; (form = "shape"). Each button gets its own function, for example knopfRechteck.mousePressed(rechteckWaehlen);. Inside it is form = "rechteck". In draw() you check if (form == "ellipse") { ... } else if (form == "rechteck") { ... } else { ... }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates the three buttons next to each other. draw() paints the background and checks the variable form with if, else if and else. Depending on the text, an ellipse, a rectangle or a triangle is drawn at the mouse. A click on a button calls its function: it sets form again and picks a color.
Important tips: With text every letter matters: "Rechteck" is not "rechteck". You compare with ==, a single = sets the value. The rectangle starts at mouseX - 80 so that its center is at the mouse. The else at the end catches everything else - here the triangle.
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
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates the slider at the bottom. In every frame, draw() reads the number of the slider, calculates a blue value from it and draws the ellipse with this size. The current number is shown at the top.
Important tips: value() has to be in draw(), otherwise the number is only read once and the slider does nothing. position() uses the same numbers as the canvas: 300 and 740 are at the bottom in the middle. let blau = 255 - groesse / 3; makes big circles orange and small ones pink.
`,
  "5.2.2": `
Tools: In this task we use functions, local variables, three sliders, text and shapes.
Usage: Three sliders from 0 to 255: reglerRot = createSlider(0, 255, 255);. In draw() you read the values with let rot = reglerRot.value(); and mix them with fill(rot, gruen, blau);. You show the value with text("Rot: " + rot, 20, 650);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates the three sliders one below the other. In every frame, draw() reads all three values, paints the big circle in the mixed color and next to them three small circles that only show red, only green or only blue. The numbers are on the left.
Important tips: All three at 255 gives white, all at 0 gives black. Red and green together give yellow - light mixes differently from paint. Buttons and sliders are not scaled down: in a small window they cover more of the canvas. That is why the numbers are on the left and the sliders on the right.
`,
  "5.2.3": `
Tools: In this task we use functions, variables, true/false values, two sliders, a button, conditions and random values.
Usage: The button launches the rocket: knopf.mousePressed(starten); calls function starten() { gestartet = true; } (starten = "start"). During the flight the rocket rises with raketeY = raketeY - tempo;, the flame has the height flamme + random(-15, 15). Back to the launch pad: if (raketeY < -150) { raketeY = 600; gestartet = false; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates two sliders and the Start button. In every frame, draw() reads tempo and flamme ("speed", "flame") and draws the stars and the launch pad. If gestartet is true, the rocket rises by tempo pixels per frame, and a flame of the chosen length flickers below it. When it is out at the top, it stands on the pad again and waits for the next start.
Important tips: Because value() is read in every frame, you can also change the sliders during the flight. The middle of the flame is at raketeY + 50 + flamme / 2 - so it always starts right below the rocket, no matter how long it is. The hint at the bottom only appears as long as gestartet == false.
`,
  "5.3.1": `
Tools: In this task we use functions, a local variable, conditions, the frame counter frameCount, the remainder operator % and text.
Usage: You calculate the remainder of a division with %: let rest = frameCount % 60; (rest = "remainder"). Blinking: if (rest < 30) { fill(255, 220, 0); } else { fill(80, 70, 20); }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. With every frame, frameCount gets 1 bigger. draw() calculates rest from it, draws the housing and chooses a bright or a dark color for the yellow light. When it is on, a big glow is added. The red light checks frameCount % 20 and therefore blinks three times as fast. frameCount and rest are shown at the top.
Important tips: Remainder examples: 7 % 3 is 1, 60 % 60 is 0, 61 % 60 is 1. That is why frameCount % 60 counts up to 59 and starts at 0 again. With < 30 the first half is on. For faster blinking you use smaller numbers, for example % 20 and < 10.
`,
  "5.3.2": `
Tools: In this task we use functions, variables with numbers and text, conditions with else if and ||, frameCount, the remainder operator % and random values.
Usage: The traffic light clock: let zeit = frameCount % 300; (zeit = "time"). The phases: if (zeit < 120) { licht = "rot"; } else if (zeit < 150) { licht = "gelb"; } else if ... The car: if (licht == "gruen" || autoX < 200 || autoX > 260) { autoX = autoX + 4; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. draw() calculates zeit and uses else if to get the color of the traffic light from it: 120 frames red, 30 yellow, 120 green and 30 yellow. All three lights are drawn dark, then the current one is drawn bright on top. The car drives, unless it is right in front of the stop line at red or yellow. When it leaves on the right, it starts again on the left with a random color.
Important tips: At 60 frames per second, 300 frames are 5 seconds - that is how long one round takes. The car stops between 200 and 260: there its front is just before the white line. If it has already crossed the line, it keeps driving. With || it is enough if one of the three conditions is true.
`,
  "5.3.3": `
Tools: In this task we use functions, variables, a button, conditions with && and else, frameCount, the remainder operator %, text and random values.
Usage: One less every second: if (frameCount % 60 == 0 && zahl > 0) { zahl = zahl - 1; } (zahl = "number"). Launch at 0: if (zahl == 0) { raketeY = raketeY - 6; }. You write a number big in the middle with textAlign(CENTER, CENTER); textSize(160); text(zahl, 400, 250);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates the Neustart button ("restart"). Every 60 frames zahl gets smaller and gets a new random color, until it is 0. The stars switch between bright and dark every 20 frames. draw() writes the number big in the middle, at 0 the word Abflug ("lift-off"). When zahl is 0, the rocket rises with a flickering flame. Neustart puts zahl back to 10 and the rocket back on the pad.
Important tips: && zahl > 0 stops the countdown from counting below 0. The text is drawn before the rocket, so the rocket flies past in front of the word Abflug. After the text, textAlign(LEFT, BASELINE); resets the alignment. After a restart the first second can be a bit shorter, because frameCount simply keeps running.
`,
  "5.4.1": `
Tools: In this task we use functions, local variables, a slider, the mouse, conditions with && and shapes.
Usage: Painting as long as the mouse is pressed: if (mouseIsPressed && mouseY > 100) { ellipse(mouseX, mouseY, groesse, groesse); }. The brush size comes from the slider: let groesse = regler.value(); (groesse = "size").
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also paints the background only once and creates the slider. draw() reads the brush size. If the mouse is pressed and below the bar, it paints an ellipse whose color depends on mouseX and mouseY. At the end, the bar at the top is drawn again with the text and a preview of the brush.
Important tips: Without mouseY > 100, dragging the slider would also paint - the slider sits on the canvas, after all. Because background() is not in draw(), every dot stays. If you move the mouse quickly, you get single dots instead of a line: draw() only paints once per frame.
`,
  "5.4.2": `
Tools: In this task we use functions, variables, five buttons, a slider, the mouse, conditions with && and random values.
Usage: Each color button calls its own function, for example function gelbWaehlen() { rot = 255; gruen = 210; blau = 0; } (gelb = "yellow"). Clearing simply means painting the background again: function loeschen() { background(255, 250, 235); }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also paints the background once and creates the slider and five buttons. When the mouse is pressed below the bar, draw() paints an ellipse in the current color. The bar shows the brush size and a preview in color and size. The buttons Rot, Gelb and Blau set fixed colors, Zufall a random one, and Loeschen paints the background again.
Important tips: rot, gruen and blau are global variables so that the button functions and draw() use the same color. The bar is drawn after painting - so it stays visible even after clearing. A click on a button does not paint, because the buttons are in the bar at the top.
`,
  "5.4.3": `
Tools: In this task we use functions, local and global variables, true/false values, two buttons, a slider, the mouse, conditions with &&, lines and frameCount with %.
Usage: You paint the mirror image with ellipse(800 - mouseX, mouseY, groesse, groesse);. For the color over time: let rot = frameCount % 255;. You switch the four-times mode with if (vierfach) { vierfach = false; } else { vierfach = true; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also paints the dark background once and creates the slider and the buttons. draw() calculates a color from frameCount that changes slowly. When the mouse is pressed, it paints two ellipses: at the mouse and mirrored on the other side. If vierfach ("four times") is true, two mirror images at the bottom are added. Then the middle line and the bar are drawn.
Important tips: 800 - mouseX is as far from the right edge as mouseX is from the left one: 100 becomes 700. The painting area goes from 120 to 800, its middle is 460 - that is why 920 - mouseY mirrors top and bottom. rot goes from 0 to 254 while gruen goes down from 255 at the same time - so the color changes from blue-green to purple.
`,
  "5.5.1": `
Tools: In this task we use functions, many variables, a slider, conditions and shapes.
Usage: Movement with direction and speed: x1 = x1 + richtungX1 * tempo; (richtung = "direction"). Back at the right edge: if (x1 > 740) { richtungX1 = -1; }, at the left one: if (x1 < 60) { richtungX1 = 1; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates the slider at the bottom. draw() reads tempo and moves both circles on by direction times speed. Eight ifs check the edges and set the direction so that it points back into the canvas. Then the circles and the bar with the speed are drawn.
Important tips: Why not richtungX1 = -richtungX1? If you quickly move the slider down while a circle is just past the edge, it would wiggle back and forth and get stuck. With fixed numbers the direction at the edge always points into the canvas. The lower limit is 640: there the circle with radius 60 touches the bar at 700.
`,
  "5.5.2": `
Tools: In this task we use functions, many variables, true/false values, a button, a slider, conditions with && and else, frameCount with % and random values.
Usage: Switching in the button function: if (party) { party = false; } else { party = true; }. A new background every 20 frames: if (party && frameCount % 20 == 0) { hintergrundRot = random(0, 255); ... } (hintergrund = "background").
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates the slider and the Party button. If party is true, draw() picks a new background color every 20 frames and new colors for the circles in every frame. Otherwise the background and the circles keep their fixed colors. Movement and edges work like in level 1. Every click on Party switches between on and off.
Important tips: The background only changes every 20 frames, so three times per second - flickering in every frame would be unpleasant for the eyes. That is why the background color has to be stored in global variables, otherwise it would be gone in the next frame. The circles may be picked again in every frame, local variables are enough for that.
`,
  "5.5.3": `
Tools: In this task we use functions, many variables, true/false values, two sliders, a button, the keyboard, conditions with && and else if, frameCount with % and random values.
Usage: The edges depend on the size: let radius = groesse / 2; and if (x1 > 800 - radius) { richtungX1 = random(-1.5, -0.5); }. New directions with the space bar: if (key == " ") { richtungX1 = random(-1.5, 1.5); ... }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also creates two sliders and the Party button. draw() reads tempo and groesse and picks a random color. Without party, the dark background is painted in every frame, with party only every 20 frames a colorful one - in between the circles leave trails. At the edge, a circle gets a random direction back into the canvas. The space bar gives both circles new random directions in keyPressed().
Important tips: The direction at the right edge is always negative, at the left edge always positive - so no circle can get stuck, not even when you suddenly make it bigger with the slider. fill(blau, rot, gruen) with swapped values gives the second circle a different color without picking a new one. There is no goal and no losing: build the craziest party.
`,
  "6.1.1": `
Tools: In this task we use functions, a loop, variables and text.
Usage: You write a loop like this: for (let i = 0; i < 10; i = i + 1) { ... }. In the first part the counter i starts at 0, the second part i < 10 is the condition, and the third part i = i + 1 counts up after every round. Inside the curly brackets you calculate with i, for example let x = 40 + i * 80;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program draws the background. Then the loop runs 10 times: in every round x is calculated from i, a yellow circle is drawn and the value of i is written below it. At the end the text at the top left is drawn.
Important tips: i counts from 0 to 9 - that is 10 rounds, because at i = 10 the condition i < 10 is false and the loop stops. The variable i only exists inside the loop. With text(i, x - 7, 470); you can see which value i has at each circle.
`,
  "6.1.2": `
Tools: In this task we use functions, a loop, variables and text.
Usage: Inside the loop you calculate several values from i: let groesse = 20 + i * 6; and let y = 600 - i * 45;. Then you use them in ellipse(x, y, groesse, groesse);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program draws the background. In each of the 10 rounds the loop calculates x, groesse and y from i and draws an orange circle. The number below it is at y + groesse / 2 + 35, so always just below the circle.
Important tips: At i = 0 groesse is 20, at i = 9 groesse is 20 + 9 * 6 = 74. A minus in front of i * 45 makes y smaller - the circles climb up. With a small table for i = 0, 1 and 2 you can work out beforehand where the circles end up.
`,
  "6.1.3": `
Tools: In this task we use functions, a loop, variables, a condition, frameCount and the remainder operator %.
Usage: You calculate the color gradient with let blau = 30 + i * 25;. For the running light you write let aktiv = int(frameCount / 10) % 10; and inside the loop if (i == aktiv) { groesse = 78; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program calculates aktiv first. In the loop every circle gets its color and size from i. If i is equal to aktiv, size and color are overwritten: the circle becomes big and yellow. All circles get a white outline so that you can see even the darkest one.
Important tips: int() cuts off the decimals: that way frameCount / 10 only grows by 1 every 10 frames. % 10 always gives 0 to 9 - exactly the values of i. With / 5 instead of / 10 the light runs twice as fast. Use == for comparing, a single = would change i.
`,
  "6.2.1": `
Tools: In this task we use functions, a loop, variables and outlines.
Usage: You calculate the size with let groesse = 700 - i * 70;. All circles have the same center: ellipse(400, 400, groesse, groesse);. The color comes from let gruen = i * 25;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program draws the background and sets a dark outline. The loop draws 10 circles from big to small in the middle, each one a bit more yellow than the one before. Because every smaller circle lies on top of the bigger one, you see rings.
Important tips: What is drawn later lies on top. That is why the biggest circle has to come first. At i = 9 groesse is 700 - 630 = 70 - that is the circle in the middle. The dark outline from stroke() visibly separates the rings.
`,
  "6.2.2": `
Tools: In this task we use functions, a loop, variables, conditions, random values and a mouse event.
Usage: You check even or odd with if (i % 2 == 0) { ... } else { ... }. You get a new color with every click with function mousePressed() { rot = random(0, 255); }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The loop draws 10 circles from big to small. For even i it paints with the color variables rot, gruen and blau, for odd i with white. With every mouse click mousePressed() runs and picks three new random numbers for the color.
Important tips: % gives the remainder of a division: 4 % 2 is 0, 5 % 2 is 1. rot, gruen and blau are at the very top of the program so that they keep the new color. With i % 3 == 0 only every third ring gets the color.
`,
  "6.2.3": `
Tools: In this task we use functions, a loop, variables, conditions, frameCount, the remainder operator % and a mouse event.
Usage: You calculate the growing once per frame: let wachsen = frameCount * 2 % 140;. In the loop it is added: let groesse = 700 - i * 70 + wachsen;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First wachsen is calculated. The loop draws 11 rings, all bigger by wachsen, alternating between colored and white. When wachsen reaches 140, it jumps back to 0. At the end the yellow dot in the middle and the text with a dark outline are drawn.
Important tips: 140 is exactly two ring widths: at the jump every ring lies where a ring with the same color was before - that is why the movement looks endless. With % 70 the colors would switch at every jump. The outer ring may go past the edge, that is not a mistake.
`,
  "6.3.1": `
Tools: In this task we use functions, a loop, variables and random values.
Usage: You get fixed random numbers with randomSeed(42); at the beginning of draw(). Inside the loop you write let x = random(0, 800); and let y = random(0, 800);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. In every frame the program paints the sky again and sets the start value for random(). Then the loop runs 100 times: every star gets a random place, a random yellow and a size from i.
Important tips: Without randomSeed() every star gets a new place in every frame and the sky flickers. The same start value means: the same random numbers in the same order. A different number than 42 gives a different sky, which also stays still.
`,
  "6.3.2": `
Tools: In this task we use functions, a loop, variables, random values, a condition and frameCount.
Usage: The basic size is random: let groesse = random(2, 6);. You calculate the moment to twinkle like this: let funkeln = (frameCount + i * 7) % 60;. Then comes if (funkeln < 8) { groesse = groesse + 10; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. randomSeed() makes sure that the place and basic size of every star stay the same. In the loop funkeln is calculated for every star. If the value is smaller than 8, the star becomes bigger and more yellow for 8 frames.
Important tips: Random twinkling with random() does not work here, because randomSeed() gives the same numbers in every frame. That is where frameCount helps: it changes in every frame. i * 7 shifts the moment for every star, so they do not all twinkle at the same time.
`,
  "6.3.3": `
Tools: In this task we use functions, a loop, variables, random values, conditions with &&, frameCount and the keyboard.
Usage: The speed comes from i: let tempo = 1 + i % 3;. The stars move down with let y = (random(0, 800) + frameCount * tempo) % 800;. You steer the rocket like in module 4: if (keyIsDown(LEFT_ARROW) && raketeX > 50) { raketeX = raketeX - 6; }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The loop draws 100 stars. Every star slides down by its tempo in every frame and comes back in at the top after the bottom edge. Then the arrow keys move the rocket, and the rocket is drawn with a flickering flame on top of the stars.
Important tips: % 800 is a trick for endless movement: 810 % 800 is 10, so the star is back at the top. The flame flickers with frameCount % 4 instead of random(), because random() gives the same number every time because of randomSeed(). The rocket is drawn after the stars so that it is in front.
`,
  "6.4.1": `
Tools: In this task we use functions, a loop, variables and lines.
Usage: You draw a line with line(x1, y1, x2, y2);. In the fan the start is always the same and only the end moves: line(400, 760, x, 80); with let x = i * 40;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program sets the line thickness. The loop runs 21 times: it calculates the end x and the color from i and draws a line from the bottom middle to the top. At the end the text is drawn.
Important tips: Lines get their color with stroke(), not with fill(). You need 21 lines so that the last one ends exactly at x = 800: 20 * 40 = 800. With i * 20 and 41 lines the fan becomes twice as dense.
`,
  "6.4.2": `
Tools: In this task we use functions, a loop, variables, lines and the mouse.
Usage: The end of every line is the mouse: line(x, 0, mouseX, mouseY); and line(x, 800, mouseX, mouseY);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. In each of the 21 rounds the loop draws two lines: one from the top edge to the mouse and one from the bottom edge to the mouse, each with its own color. Then a yellow dot is drawn where the mouse is.
Important tips: Before you move the mouse, mouseX and mouseY are 0 - then all lines point to the top left corner. A loop can contain several commands, here two line(). With two more lines from the sides, lines from all four edges point to the mouse.
`,
  "6.4.3": `
Tools: In this task we use functions, a loop, variables, lines, frameCount and the remainder operator %.
Usage: For one curve of the string art you draw one line per round: line(0, a, a, 800); with let a = i * 40;. The moving color: let rot = (i * 12 + frameCount * 2) % 255;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The loop runs 21 times and draws four lines each time, one for every corner. For every line one end slides along one edge and the other end along the next edge. Together the straight lines form four curves, and there is room for the text in the middle.
Important tips: Not a single line is bent - the curve only appears because of the way the lines lie on top of each other. 800 - a runs backwards from 800 to 0. With % 255 rot always stays between 0 and 254, so the colors start over again and again.
`,
  "6.5.1": `
Tools: In this task we use functions, a loop, variables, random values and rectangles.
Usage: One house per round: let x = 5 + i * 100; and let hoehe = random(200, 420);. The house stands on the street if it starts at let y = 680 - hoehe;: rect(x, y, 90, hoehe);.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. The program paints the sky, sets a fixed start value with randomSeed() and draws the street. The loop builds 8 houses with random height and color. The four windows depend on x and y, so they sit at the top of every house.
Important tips: rect() draws from the top left corner. That is why you subtract the height from 680. Every house is 90 pixels wide and the distance is 100 - so there is a gap of 10 pixels. randomSeed() with a different number builds a completely different city.
`,
  "6.5.2": `
Tools: In this task we use functions, two loops, variables, random values, conditions and frameCount.
Usage: Two loops come one after the other, first the stars, then the houses. Each one gets its own start value: randomSeed(3); and randomSeed(7);. The light: let licht = int(frameCount / 60); and if ((i + licht) % 3 == 0) { ... }.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. First a loop draws 80 stars, then the moon and the street are drawn. The second loop builds the houses like in level 1. For every house an if checks whether (i + licht) % 3 is equal to 0 - then the windows are dark, otherwise yellow.
Important tips: The moon is a trick: a second circle in the sky color covers part of the yellow circle. Without the second randomSeed() the stars would use up the random numbers of the houses and the city would look different. Because licht only grows every second, the lights change slowly.
`,
  "6.5.3": `
Tools: In this task we use functions, loops, variables, random values, conditions with else if, frameCount, the remainder operator % and a slider.
Usage: You build the slider in setup(): regler = createSlider(0, 255, 30); (regler = "slider"). In draw() you read it with let hell = regler.value();. One car per round: let x = (frameCount * 3 + i * 250) % 1000 - 100;.
How it works together: At the start, setup() creates an 800 × 800 pixel canvas once. After that, draw() is repeated over and over. setup() also builds the slider. In draw() hell ("bright") sets the sky color. If hell is smaller than 120, the program draws stars and moon, otherwise the sun. Then randomSeed(7) builds the houses, and the windows are light blue by day and yellow or dark at night. At the end the street and four cars are drawn, which have headlights at night.
Important tips: % 1000 makes every car start over again and again, and - 100 starts it outside the picture on the left. i * 250 spreads out the cars, so each one drives at a different place. The cars do not need their own variables: their position is calculated again in every frame from i and frameCount.
`
};
