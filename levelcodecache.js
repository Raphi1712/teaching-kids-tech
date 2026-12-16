let levelCodeCache = {
  "m1t1_1": ` 
  =============================================
  Modul:          1
  Thema:          1 - Erste Schritte
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Du lernst, wie man eine Zeichenflaeche anlegt
                  und einen Hintergrund setzt.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Keines - das ist der Start!
  =============================================
 
`,
  "m1t1_2": ` 
  =============================================
  Modul:          1
  Thema:          1 - Erste Schritte
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Du lernst, die Helligkeit des Hintergrunds zu veraendern.
                  Zahlen von 0 bis 255 steuern die Helligkeit.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m1t1_1 (createCanvas, background)
  =============================================
 
`,
  "m1t1_3": ` 
  =============================================
  Modul:          1
  Thema:          1 - Erste Schritte
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Du lernst fill() kennen - damit gibst du Formen eine Farbe.
                  Danach zeichnest du mit ellipse() deine erste Ellipse!
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m1t1_1, m1t1_2 (createCanvas, background)
  =============================================
 
`,
  "m1t2_1": ` 
  =============================================
  Modul:          1
  Thema:          2 - Farben: RGB-Grundfarben
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Du lernst das RGB-Farbsystem kennen.
                  R = Rot, G = Gruen, B = Blau
                  Jeder Wert geht von 0 (aus) bis 255 (voll an).
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m1t1 (createCanvas, background, fill, rect)
  =============================================
 
`,
  "m1t2_2": ` 
  =============================================
  Modul:          1
  Thema:          2 - Farben: Mischfarben
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Du lernst Farben zu mischen!
                  Rot + Gruen = Gelb, Rot + Blau = Lila, Gruen + Blau = Tuerkis.
                  Alle drei voll an = Weiss.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m1t2_1 (RGB-Grundfarben, ellipse)
  =============================================
 
`,
  "m1t2_3": ` 
  =============================================
  Modul:          1
  Thema:          2 - Farben: RGB-Werte pruefen
  Level:          3
  Boss-Level:     Nein
  Lernziel:       RGB-Werte muessen IMMER zwischen 0 und 255 liegen!
                  fill(300, 500, 100) ist falsch - 300 und 500 sind zu gross.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m1t2_1, m1t2_2 (RGB, Mischfarben)
  =============================================
 
`,
  "m1t3_1": ` 
  =============================================
  Modul:          1
  Thema:          3 - Haeuser: das erste Haus
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Du baust ein Haus aus einfachen Formen:
                  rect() fuer die Wand, triangle() fuer das Dach.
                  triangle(x1, y1, x2, y2, x3, y3) braucht drei Eckpunkte.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m1t2 (RGB-Farben, rect, ellipse)
  =============================================
 
`,
  "m1t3_2": ` 
  =============================================
  Modul:          1
  Thema:          3 - Haeuser: Tuer und Fenster
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Die Reihenfolge zaehlt: Was spaeter gezeichnet wird, liegt oben.
                  Tuer und Fenster kommen deshalb NACH der Wand.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m1t3_1 (rect, triangle)
  =============================================
 
`,
  "m1t3_3": ` 
  =============================================
  Modul:          1
  Thema:          3 - Haeuser: zwei Haeuser
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Eine ganze Szene bauen: zwei Haeuser, Sonne und Wolke.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m1t3_1, m1t3_2 (Haus, Tuer, Fenster)
  =============================================
 
`,
  "m1t4_1": ` 
  =============================================
  Modul:          1
  Thema:          4 - Variablen: erste Variable
  Level:          1
  Boss-Level:     Nein
  Lernziel:       let x = 400; bedeutet: "Nenne die Zahl 400 ab jetzt x."
                  Dann kannst du x ueberall verwenden.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Thema 1-3 (fill mit RGB, ellipse, rect)
  =============================================
 
`,
  "m1t4_2": ` 
  =============================================
  Modul:          1
  Thema:          4 - Variablen: x und y
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Du lernst zwei Variablen gleichzeitig zu benutzen.
                  Aendere x oder y - der ganze Schneemann wandert mit!
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m1t4_1 (erste Variable)
  =============================================
 
`,
  "m1t4_3": ` 
  =============================================
  Modul:          1
  Thema:          4 - Variablen: Position und Groesse
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Variablen auch fuer die Groesse benutzen: groesse * 0.5 ist halb so gross.
                  Aendere groesse - der ganze Schneemann waechst oder schrumpft!
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m1t4_1, m1t4_2 (Variablen)
  =============================================
 
`,
  "m1t5_1": ` 
  =============================================
  Modul:          1
  Thema:          5 - Gesicht (Boss-Vorstufe 1)
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Mehrere Formen kombinieren: Kopf, Augen, Pupillen.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Alle Level aus Thema 1-4
  =============================================
 
`,
  "m1t5_2": ` 
  =============================================
  Modul:          1
  Thema:          5 - Gesicht (Boss-Vorstufe 2)
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Gesicht erweitern: Ohren, Nase, Mund und Wangen hinzufuegen.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m1t5_1 (Kopf + Augen)
  =============================================
 
`,
  "m1t5_3": ` 
  =============================================
  Modul:          1
  Thema:          5 - Gesicht
  Level:          3 - BOSS-LEVEL
  Boss-Level:     JA
  Lernziel:       Alles aus Modul 1 kombinieren: fill(), RGB, ellipse(),
                  triangle(), Variablen. Das ganze Gesicht haengt an x und y!
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Alles aus Modul 1
  =============================================
 
`,
  "m2t1_1": ` 
  =============================================
  Modul:          2
  Thema:          1 - Bewegung: x = x + 2
  Level:          1
  Boss-Level:     Nein
  Lernziel:       x = x + 2 bedeutet: "Addiere 2 zu x dazu."
                  draw() laeuft immer wieder - deshalb bewegt sich die Sonne!
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Alles aus Modul 1
  =============================================
 
`,
  "m2t1_2": ` 
  =============================================
  Modul:          2
  Thema:          1 - Bewegung: Geschwindigkeit als Variable
  Level:          2
  Boss-Level:     Nein
  Lernziel:       speed speichert, wie schnell sich etwas bewegt.
                  cloudX = cloudX + speed; - aendere speed und schau was passiert!
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m2t1_1 (Bewegung)
  =============================================
 
`,
  "m2t1_3": ` 
  =============================================
  Modul:          2
  Thema:          1 - Bewegung: nach oben
  Level:          3
  Boss-Level:     Nein
  Lernziel:       y wird nach unten groesser. Mit y = y - speed bewegt sich
                  der Ballon nach OBEN.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m2t1_1, m2t1_2 (Bewegung, speed)
  =============================================
 
`,
  "m2t2_1": ` 
  =============================================
  Modul:          2
  Thema:          2 - Zufall: random()
  Level:          1
  Boss-Level:     Nein
  Lernziel:       random(800) gibt jedes Mal eine andere Zahl zwischen 0 und 800.
                  rot = random(0, 255) - so bekommt jedes Konfetti eine neue Farbe!
                  background() steht in setup(), damit die Punkte liegen bleiben.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Thema 1 (Bewegung)
  =============================================
 
`,
  "m2t2_2": ` 
  =============================================
  Modul:          2
  Thema:          2 - Zufall: diagonale Bewegung
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Jeder Punkt startet an einer zufaelligen Stelle (in setup()).
                  x und y gleichzeitig aendern = diagonale Bewegung.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m2t2_1 (random)
  =============================================
 
`,
  "m2t2_3": ` 
  =============================================
  Modul:          2
  Thema:          2 - Zufall: malen mit mouseX und mouseY
  Level:          3
  Boss-Level:     Nein
  Lernziel:       mouseX und mouseY sind die Position der Maus.
                  Mit random() dazu wird daraus eine bunte Spruehdose!
  Arbeitsauftrag:  Bewege die Maus ueber die Zeichenflaeche. Rekreire, was du in der Vorschau siehst, und probiere danach eigene Farben und Groessen aus.
  Benoetiges Vorwissen: Level m2t2_1, m2t2_2 (random)
  =============================================
 
`,
  "m2t3_1": ` 
  =============================================
  Modul:          2
  Thema:          3 - Fische: ein Fisch schwimmt
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Alle Teile des Fisches haengen an x.
                  x = x + 3 - und der ganze Fisch schwimmt los!
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Thema 1 und 2 (Bewegung, random)
  =============================================
 
`,
  "m2t3_2": ` 
  =============================================
  Modul:          2
  Thema:          3 - Fische: hin und her
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Plus = nach rechts, Minus = nach links.
                  Zwei Fische schwimmen aneinander vorbei, dazu zufaellige Blasen.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m2t3_1 (Fisch)
  =============================================
 
`,
  "m2t3_3": ` 
  =============================================
  Modul:          2
  Thema:          3 - Fische: Zufalls-Schwarm
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Hoehe, Geschwindigkeit und Farbe jedes Fisches sind zufaellig.
                  rot1, gruen1, blau1 speichern die Farbe vom ersten Fisch.
                  Jedes Mal Run druecken = ein neuer Schwarm!
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m2t3_1, m2t3_2 (Fische)
  =============================================
 
`,
  "m2t4_1": ` 
  =============================================
  Modul:          2
  Thema:          4 - Zufalls-Groessen: pulsierende Blumen
  Level:          1
  Boss-Level:     Nein
  Lernziel:       random(10, 70) gibt eine Zahl zwischen 10 und 70.
                  Als Groesse benutzt, wackeln die Blumen wild hin und her.
                  frameRate(10) macht draw() langsamer: 10 Bilder pro Sekunde.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Thema 2 (random)
  =============================================
 
`,
  "m2t4_2": ` 
  =============================================
  Modul:          2
  Thema:          4 - Zufalls-Groessen: Musik-Balken
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Jeder Balken bekommt eine zufaellige Hoehe (10 bis 70, mal 8).
                  So huepfen die Balken wie bei einer Musik-Anzeige!
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m2t4_1 (random(10, 70), frameRate)
  =============================================
 
`,
  "m2t4_3": ` 
  =============================================
  Modul:          2
  Thema:          4 - Zufalls-Groessen: Regenwolke
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Die Wolke springt zu zufaelligen x-Stellen und bleibt oben.
                  Die Regentropfen darunter sind zufaellig
                  verteilt und zufaellig lang (10 bis 70).
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m2t4_1, m2t4_2 (random, frameRate)
  =============================================
 
`,
  "m2t5_1": ` 
  =============================================
  Modul:          2
  Thema:          5 - Kreis-Chaos (Boss-Vorstufe 1)
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Ein Kreis bekommt in setup() eine zufaellige Richtung
                  (speedX, speedY) und eine zufaellige Farbe - und fliegt los.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Thema 1-4
  =============================================
 
`,
  "m2t5_2": ` 
  =============================================
  Modul:          2
  Thema:          5 - Kreis-Chaos (Boss-Vorstufe 2)
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Drei Kreise fliegen in zufaellige Richtungen.
                  Ohne background() in draw() malen sie bunte Spuren.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m2t5_1 (ein Kreis-Chaos)
  =============================================
 
`,
  "m2t5_3": ` 
  =============================================
  Modul:          2
  Thema:          5 - Kreis-Chaos
  Level:          3 - BOSS-LEVEL
  Boss-Level:     JA
  Lernziel:       Alles aus Modul 2 kombinieren: Bewegung, random(), Farb-Variablen,
                  mouseX und mouseY. mousePressed() wird bei jedem Klick
                  aufgerufen - dort starten neue Kreise an der Maus.
  Arbeitsauftrag:  Klicke auf die Zeichenflaeche. Rekreire, was du in der Vorschau siehst, und mach daraus dein eigenes Chaos-Bild.
  Benoetiges Vorwissen: Alles aus Modul 2
  =============================================
 
`,
  "m3t1_1": ` 
  =============================================
  Modul:          3
  Thema:          1 - if mit der Maus: mouseX
  Level:          1
  Boss-Level:     Nein
  Lernziel:       if (Bedingung) { ... } - der Code in den Klammern laeuft nur,
                  wenn die Bedingung stimmt. mouseX > 400 = Maus ist rechts.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Bewege die Maus nach links und rechts und beobachte, was passiert.
  Benoetiges Vorwissen: Alles aus Modul 1 und 2
  =============================================
 
`,
  "m3t1_2": ` 
  =============================================
  Modul:          3
  Thema:          1 - if mit der Maus: mouseY
  Level:          2
  Boss-Level:     Nein
  Lernziel:       mouseY ist die Hoehe der Maus (0 = oben, 800 = unten).
                  In einem if koennen mehrere Befehle stehen: Hintergrund UND Farbe.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Bewege die Maus nach oben und unten und beobachte, was passiert.
  Benoetiges Vorwissen: Level m3t1_1 (if, mouseX)
  =============================================
 
`,
  "m3t1_3": ` 
  =============================================
  Modul:          3
  Thema:          1 - if / else: linke und rechte Seite
  Level:          3
  Boss-Level:     Nein
  Lernziel:       else bedeutet: "Wenn die Bedingung NICHT stimmt, mache das hier."
                  Es wird immer genau einer der beiden Wege genommen.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Bewege die Maus von links nach rechts.
  Benoetiges Vorwissen: Level m3t1_1, m3t1_2 (if, mouseX, mouseY)
  =============================================
 
`,
  "m3t2_1": ` 
  =============================================
  Modul:          3
  Thema:          2 - Klick: mouseIsPressed
  Level:          1
  Boss-Level:     Nein
  Lernziel:       mouseIsPressed ist true, solange die Maustaste gedrueckt ist.
                  if (mouseIsPressed) { ... } else { ... }
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Halte die Maustaste gedrueckt und lass sie wieder los.
  Benoetiges Vorwissen: Thema 1 (if, else)
  =============================================
 
`,
  "m3t2_2": ` 
  =============================================
  Modul:          3
  Thema:          2 - else if: vier Zonen
  Level:          2
  Boss-Level:     Nein
  Lernziel:       else if prueft mehr als zwei Moeglichkeiten.
                  Nur der ERSTE Block, der stimmt, wird ausgefuehrt!
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Fahre mit der Maus langsam von links nach rechts durch alle vier Zonen.
  Benoetiges Vorwissen: Level m3t2_1 (mouseIsPressed, else)
  =============================================
 
`,
  "m3t2_3": ` 
  =============================================
  Modul:          3
  Thema:          2 - && (UND): Klick und Seite kombiniert
  Level:          3
  Boss-Level:     Nein
  Lernziel:       A && B stimmt nur, wenn BEIDE Bedingungen stimmen.
                  mouseIsPressed && mouseX < 400 = Klick auf der linken Seite.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Probiere alle vier Faelle aus: links/rechts, mit und ohne Klick.
  Benoetiges Vorwissen: Level m3t2_1, m3t2_2 (mouseIsPressed, else if)
  =============================================
 
`,
  "m3t3_1": ` 
  =============================================
  Modul:          3
  Thema:          3 - Zufall: bunte Kreise
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Position, Groesse und Farbe kommen aus random().
                  background() steht in setup(), damit die Kreise liegen bleiben.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit den Zahlen in random() herum.
  Benoetiges Vorwissen: Thema 1 und 2, random() aus Modul 2
  =============================================
 
`,
  "m3t3_2": ` 
  =============================================
  Modul:          3
  Thema:          3 - Klick: die Blume springt
  Level:          2
  Boss-Level:     Nein
  Lernziel:       mousePressed() wird bei jedem Klick EINMAL aufgerufen.
                  Dort bekommt die Blume eine neue zufaellige Position.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Klicke auf die Zeichenflaeche.
  Benoetiges Vorwissen: Level m3t3_1 (random)
  =============================================
 
`,
  "m3t3_3": ` 
  =============================================
  Modul:          3
  Thema:          3 - Treffer: Blumen fangen
  Level:          3
  Boss-Level:     Nein
  Lernziel:       dist() misst den Abstand zwischen Maus und Blume.
                  Ist er klein genug, gibt es einen Punkt - sonst einen Punkt Abzug.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Klicke die Blume so oft wie moeglich an.
  Benoetiges Vorwissen: Level m3t3_1, m3t3_2 (random, mousePressed)
  =============================================
 
`,
  "m3t4_1": ` 
  =============================================
  Modul:          3
  Thema:          4 - dist() kennenlernen
  Level:          1
  Boss-Level:     Nein
  Lernziel:       dist(x1, y1, x2, y2) berechnet den Abstand zwischen zwei Punkten.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m3t3 (random, mousePressed, dist)
  =============================================
 
`,
  "m3t4_2": ` 
  =============================================
  Modul:          3
  Thema:          4 - dist() mit if: Schatzsuche
  Level:          2
  Boss-Level:     Nein
  Lernziel:       dist() mit if kombinieren: Ist die Maus nah genug am Schatz?
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m3t4_1 (dist)
  =============================================
 
`,
  "m3t4_3": ` 
  =============================================
  Modul:          3
  Thema:          4 - dist() mit mehreren Stufen
  Level:          3
  Boss-Level:     Nein
  Lernziel:       dist() mit else if: verschiedene Reaktionen je nach Abstand.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m3t4_1, m3t4_2 (dist, Schatzsuche)
  =============================================
 
`,
  "m3t5_1": ` 
  =============================================
  Modul:          3
  Thema:          5 - Spiel (Boss-Vorstufe 1)
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Grundlage eines Spiels: Zielscheibe + Punktestand.
                  dist() erkennt ob du getroffen hast.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m3t4 (dist)
  =============================================
 
`,
  "m3t5_2": `
  =============================================
  Modul:          3
  Thema:          5 - Spiel (Boss-Vorstufe 2)
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Spiel erweitern: Ziel springt nach jedem Treffer!
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Level m3t5_1 (Zielscheibe + Punktestand)
  =============================================

`,
  "m3t5_3": ` 
  =============================================
  Modul:          3
  Thema:          5
  Level:          3 - BOSS-LEVEL
  Boss-Level:     JA
  Lernziel:       Alles aus Modul 3 kombinieren: if, else if, &&, mousePressed(),
                  random() und dist(). Ergebnis: ein vollstaendiges Klickspiel!
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spiele danach mit Zahlen, Farben oder Formen herum und beobachte, was passiert, wenn du etwas veränderst.
  Benoetiges Vorwissen: Alles aus Modul 3
  =============================================
 
`,
  "m4t1_1": ` 
  =============================================
  Modul:          4
  Thema:          1 - Pfeiltasten: links und rechts
  Level:          1
  Boss-Level:     Nein
  Lernziel:       keyIsDown(LEFT_ARROW) ist wahr, solange die Pfeiltaste nach links gedrückt ist. Mit if veränderst du dann x - so steuerst du den Kreis mit der Tastatur.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Drücke danach die Pfeiltasten links und rechts.
  Benoetiges Vorwissen: Alles aus Modul 1 bis 3 (Variablen, if)
  =============================================
 
`,
  "m4t1_2": ` 
  =============================================
  Modul:          4
  Thema:          1 - Pfeiltasten: alle Richtungen
  Level:          2
  Boss-Level:     Nein
  Lernziel:       UP_ARROW und DOWN_ARROW verändern y. Vier weitere ifs halten den Kreis im Bild: Ist x kleiner als 50, wird x wieder 50.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Steuere den Kreis in alle Richtungen und fahre gegen die Ränder.
  Benoetiges Vorwissen: Level m4t1_1 (keyIsDown)
  =============================================
 
`,
  "m4t1_3": ` 
  =============================================
  Modul:          4
  Thema:          1 - Mit Tasten malen
  Level:          3
  Boss-Level:     Nein
  Lernziel:       keyPressed() wird bei jedem Tastendruck einmal aufgerufen. key ist die gedrückte Taste: if (key == "r") { ... }. Weil background() nur in setup() steht, bleibt jede Ellipse liegen - du malst. Die Hinweis-Leiste oben wird in draw() jedes Mal neu gezeichnet, darum bleibt sie auch nach dem Löschen sichtbar.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Male mit den Pfeiltasten und wechsle die Farbe mit r, g, b und z. Die Leertaste löscht das Bild.
  Benoetiges Vorwissen: Level m4t1_1, m4t1_2 (keyIsDown, Ränder)
  =============================================
 
`,
  "m4t2_1": ` 
  =============================================
  Modul:          4
  Thema:          2 - Raketenstart: Zündung
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Eine Variable kann true (wahr) oder false (falsch) sein. gestartet ist am Anfang false. Die Leertaste (key == " ") setzt sie in keyPressed() auf true - erst dann steigt die Rakete und die Flamme flackert.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Drücke die Leertaste und schau der Rakete beim Start zu.
  Benoetiges Vorwissen: Thema 1 (keyIsDown, keyPressed, key)
  =============================================
 
`,
  "m4t2_2": ` 
  =============================================
  Modul:          4
  Thema:          2 - Raketenstart: Lenken
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Während des Flugs lenkst du mit keyIsDown(LEFT_ARROW) und keyIsDown(RIGHT_ARROW). Fliegt die Rakete oben aus dem Bild (raketeY < -100), setzt raketeY = 900 sie wieder unten hin.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Starte die Rakete und lenke sie nach links und rechts.
  Benoetiges Vorwissen: Level m4t2_1 (true / false, Zündung)
  =============================================
 
`,
  "m4t2_3": ` 
  =============================================
  Modul:          4
  Thema:          2 - Raketenstart: Turbo
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Ein Trick wie in echten Spielen: Die Rakete bleibt stehen und die Welt zieht vorbei. Planeten ziehen langsamer vorbei als Sterne, weil sie weiter weg sind. Pfeil hoch erhöht tempo, beim Loslassen bremst die Rakete langsam ab. Ab tempo 12 werden die Sterne zu Strichen.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Starte mit der Leertaste und halte Pfeil hoch gedrückt.
  Benoetiges Vorwissen: Level m4t2_1, m4t2_2 (Zündung, Lenken)
  =============================================
 
`,
  "m4t3_1": ` 
  =============================================
  Modul:          4
  Thema:          3 - Fliegende Kreise: Abschuss
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Die Leertaste schießt drei Kreise gleichzeitig aus der Mitte ab. Jeder Kreis hat eigene Variablen (x1, y1, speedX1, speedY1, ...) und bekommt mit random() eine eigene Richtung und Farbe. Mit || prallen die Kreise an allen Rändern ab.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Drücke mehrmals die Leertaste.
  Benoetiges Vorwissen: Thema 1 (keyPressed, key), Modul 2 und 3 (speed, ||)
  =============================================
 
`,
  "m4t3_2": ` 
  =============================================
  Modul:          4
  Thema:          3 - Fliegende Kreise: eigene Startplätze
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Jede Taste hat ihren eigenen Kreis und Startplatz: a schießt den linken Kreis ab, s den mittleren und d den rechten (else if). Die Buchstaben auf den Kreisen und Startplätzen zeigen, welche Taste was macht. textAlign(CENTER, CENTER) setzt einen Buchstaben genau in die Mitte des Kreises.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Drücke a, s und d.
  Benoetiges Vorwissen: Level m4t3_1 (Abschuss)
  =============================================
 
`,
  "m4t3_3": ` 
  =============================================
  Modul:          4
  Thema:          3 - Chaos-Maschine
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Jedes Bild malt eine neue Form in Zufallsfarbe an eine zufällige Stelle. Die Tasten 1, 2 und 3 wählen die Form (form = 1, 2 oder 3). Die Leertaste schaltet das Chaos an und aus (chaos = true / false): Dann kommen viele große Formen dazu. background() mit einer vierten Zahl ist halb durchsichtig - alte Formen verblassen langsam.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Wechsle mit 1, 2 und 3 die Form und schalte mit der Leertaste das Chaos an.
  Benoetiges Vorwissen: Level m4t3_1, m4t3_2 (Abschuss, Startplätze)
  =============================================
 
`,
  "m4t4_1": ` 
  =============================================
  Modul:          4
  Thema:          4 - Zwei Spieler: W A S D
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Nicht nur die Pfeiltasten: Jede Taste hat einen Tastencode. keyIsDown(87) ist W, 65 ist A, 83 ist S und 68 ist D. Mit && bleibt der Kreis im Bild: keyIsDown(87) && y > 40.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Steuere den Kreis mit W, A, S und D.
  Benoetiges Vorwissen: Thema 1 (keyIsDown, Ränder)
  =============================================
 
`,
  "m4t4_2": ` 
  =============================================
  Modul:          4
  Thema:          4 - Zwei Spieler an einer Tastatur
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Zwei Spieler mit eigenen Variablen: Spieler 1 steuert mit W A S D (x1, y1), Spieler 2 mit den Pfeiltasten (x2, y2). keyIsDown() erkennt mehrere Tasten gleichzeitig, darum können beide zugleich fahren. Zwischen den Spielern spannt sich ein Faden. Weil background() nur in setup() steht, bleibt jeder Faden liegen und es entsteht ein Bild.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Malt zu zweit ein Fadenbild und wischt es mit der Leertaste weg.
  Benoetiges Vorwissen: Level m4t4_1 (W A S D), Thema 1 (keyPressed, key)
  =============================================
 
`,
  "m4t4_3": ` 
  =============================================
  Modul:          4
  Thema:          4 - Zwei Spieler: Fangen
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Ein Fangspiel: Der Fänger (W A S D) ist etwas schneller als der Läufer (Pfeiltasten). dist(x1, y1, x2, y2) < 80 bedeutet, dass sich die Kreise berühren - dann zählt gefangen hoch und beide starten wieder an ihrem Platz.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spielt zu zweit Fangen und tauscht danach die Rollen.
  Benoetiges Vorwissen: Level m4t4_1, m4t4_2, Modul 3 (dist)
  =============================================
 
`,
  "m4t5_1": ` 
  =============================================
  Modul:          4
  Thema:          5 - Weltraum-Flug (Boss-Vorstufe 1)
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Zwei Asteroiden fallen von oben. Unten raus starten sie oben an einer zufälligen Stelle neu (a1X = random(50, 750)). Mit dist(raketeX, 690, a1X, a1Y) < 70 prüfst du, ob ein Asteroid die Rakete berührt - dann zählt zusammenstoesse hoch.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Weiche den Asteroiden mit den Pfeiltasten aus.
  Benoetiges Vorwissen: Thema 1 und 2 (Pfeiltasten, Rakete), Modul 3 (dist)
  =============================================
 
`,
  "m4t5_2": ` 
  =============================================
  Modul:          4
  Thema:          5 - Weltraum-Flug (Boss-Vorstufe 2)
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Ein Druck auf die Leertaste feuert einen Laserschuss. Es fliegt immer nur ein Schuss: Ein neuer startet nur, wenn schussAktiv == false ist. Trifft der Schuss einen Asteroiden (dist(...) < 45), gibt es einen Punkt und der Asteroid startet oben neu.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Ziele gut und schieße die Asteroiden ab.
  Benoetiges Vorwissen: Level m4t5_1 (Asteroiden)
  =============================================
 
`,
  "m4t5_3": ` 
  =============================================
  Modul:          4
  Thema:          5 - Weltraum-Flug
  Level:          3 - BOSS-LEVEL
  Boss-Level:     JA
  Lernziel:       Alles aus Modul 4: steuern, schießen, Treffer zählen. Alle 5 Punkte steigt die stufe und die Asteroiden fallen schneller (stufe = 1 + int(punkte / 5)). Ein Zusammenstoß kostet 3 Punkte, die Rakete leuchtet kurz rot. Treffer zeigen einen kurzen Ring.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Welche Stufe schaffst du?
  Benoetiges Vorwissen: Alles aus Modul 4
  =============================================
 
`,
  "m5t1_1": ` 
  =============================================
  Modul:          5
  Thema:          1 - Knöpfe: Farbknopf
  Level:          1
  Boss-Level:     Nein
  Lernziel:       createButton("Neue Farbe") erstellt einen Knopf, knopf.position(340, 420) setzt ihn auf die Zeichenfläche. Mit knopf.mousePressed(neueFarbe) ruft der Knopf bei jedem Klick deine eigene Funktion neueFarbe() auf - sie würfelt rot, gruen und blau neu.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Klicke danach mehrmals auf den Knopf.
  Benoetiges Vorwissen: Alles aus Modul 1 bis 4 (Variablen, random(), mousePressed())
  =============================================
 
`,
  "m5t1_2": ` 
  =============================================
  Modul:          5
  Thema:          1 - Knöpfe: Formwahl
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Drei Knöpfe, drei eigene Funktionen: Jede setzt die Variable form auf einen Text, z. B. form = "rechteck", und würfelt eine neue Farbe. In draw() entscheidet eine Kette aus if, else if und else, welche Form gezeichnet wird. Ein Klick auf die Zeichenfläche ruft mousePressed() auf und setzt formX und formY auf die Maus - aber nur, wenn mouseY > 100 ist, damit ein Klick auf einen Knopf die Form nicht verschiebt.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Wähle mit den Knöpfen eine Form und klicke auf die Zeichenfläche.
  Benoetiges Vorwissen: Level m5t1_1 (createButton, mousePressed), Modul 3 (else if)
  =============================================
 
`,
  "m5t1_3": ` 
  =============================================
  Modul:          5
  Thema:          1 - Knöpfe: Stimmungen
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Die Knöpfe Froh, Traurig und Wuetend setzen die Variable stimmung. Sie bestimmt Farbe, Mund und Augenbrauen des Gesichts. Der lachende Mund ist ein Trick: eine rote Ellipse, darüber eine Ellipse in Gesichtsfarbe. Beim wütenden Gesicht zittert der Kopf (x = 400 + random(-6, 6)), beim traurigen läuft eine Träne.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Probiere alle drei Stimmungen aus.
  Benoetiges Vorwissen: Level m5t1_1, m5t1_2 (Knöpfe, else if), Modul 1 (Gesicht)
  =============================================
 
`,
  "m5t2_1": ` 
  =============================================
  Modul:          5
  Thema:          2 - Regler: Größe
  Level:          1
  Boss-Level:     Nein
  Lernziel:       createSlider(20, 600, 200) erstellt einen Regler von 20 bis 600, der am Anfang auf 200 steht. regler.value() liest bei jedem Bild die aktuelle Zahl - damit wird die Ellipse größer oder kleiner.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Schiebe den Regler hin und her.
  Benoetiges Vorwissen: Thema 1 (createButton, position)
  =============================================
 
`,
  "m5t2_2": ` 
  =============================================
  Modul:          5
  Thema:          2 - Regler: Farbmischer
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Drei Regler von 0 bis 255 liefern rot, gruen und blau. fill(rot, gruen, blau) mischt daraus die Farbe des großen Kreises. Neben jedem Regler steht sein Name, ein kleiner Kreis zeigt den einzelnen Farbanteil, und rechts steht die Zahl, die der Regler gerade liefert.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Mische Gelb, Lila und Weiß.
  Benoetiges Vorwissen: Level m5t2_1 (createSlider, value), Modul 1 (RGB-Farben)
  =============================================
 
`,
  "m5t2_3": ` 
  =============================================
  Modul:          5
  Thema:          2 - Regler: Raketen-Tuning
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Zwei Regler stellen tempo und flamme ein, der Knopf Start setzt gestartet = true. Dann steigt die Rakete mit raketeY = raketeY - tempo und die Flamme ist so lang, wie der Regler sagt. Ist die Rakete oben raus (raketeY < -150), steht sie wieder auf der Startrampe.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Stelle die Regler ein und klicke auf Start. Ändere die Regler auch während des Flugs.
  Benoetiges Vorwissen: Level m5t2_1, m5t2_2 (Regler), Modul 4 (Raketenstart, true / false)
  =============================================
 
`,
  "m5t3_1": ` 
  =============================================
  Modul:          5
  Thema:          3 - Neue Elemente: Farbwähler
  Level:          1
  Boss-Level:     Nein
  Lernziel:       createColorPicker("#ff8800") erstellt einen Farbwähler mit Orange als Startfarbe. farbwaehler.color() liefert die gewählte Farbe, damit malt fill() den Fisch. Der Fisch schwimmt nach rechts und kommt links wieder herein.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Wähle danach eine Farbe für den Fisch.
  Benoetiges Vorwissen: Thema 1 und 2 (Knöpfe, Regler), Modul 2 (Bewegung)
  =============================================
 
`,
  "m5t3_2": ` 
  =============================================
  Modul:          5
  Thema:          3 - Neue Elemente: Schalter
  Level:          2
  Boss-Level:     Nein
  Lernziel:       createCheckbox("Spuren", false) erstellt einen Schalter mit Kästchen, am Anfang ohne Haken. schalterSpuren.checked() ist true, wenn der Haken gesetzt ist. Ohne Haken malt draw() jedes Bild den Hintergrund, mit Haken nicht - der Kreis zieht eine Spur. Der zweite Schalter Bunt gibt dem Kreis jedes Bild eine Zufallsfarbe.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Setze und entferne die Haken bei Spuren und Bunt.
  Benoetiges Vorwissen: Level m5t3_1 (Farbwähler), Modul 4 (Fliegende Kreise, ||)
  =============================================
 
`,
  "m5t3_3": ` 
  =============================================
  Modul:          5
  Thema:          3 - Neue Elemente: Auswahlliste
  Level:          3
  Boss-Level:     Nein
  Lernziel:       createSelect() erstellt eine Auswahlliste, auswahl.option("Zittern") fügt eine Zeile hinzu. auswahl.value() ist der Text der gewählten Zeile - eine Kette aus if, else if und else wählt damit die Bewegung: abprallen, zittern oder zur Maus fliegen. Der Farbwähler aus Level 1 färbt den Kreis.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Probiere alle drei Bewegungen aus und ändere die Farbe.
  Benoetiges Vorwissen: Level m5t3_1, m5t3_2 (Farbwähler, Schalter), Modul 3 (else if)
  =============================================
 
`,
  "m5t4_1": ` 
  =============================================
  Modul:          5
  Thema:          4 - Mal-Werkstatt: Pinsel
  Level:          1
  Boss-Level:     Nein
  Lernziel:       background() steht nur in setup(), darum bleibt alles Gemalte liegen. Solange die Maus gedrückt ist (mouseIsPressed), malt draw() eine Ellipse an der Maus. Der Regler stellt die Pinselgröße ein. Die Farbe hängt von mouseX und mouseY ab.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Male mit gedrückter Maus und ändere die Pinselgröße.
  Benoetiges Vorwissen: Thema 2 (Regler), Modul 3 (mouseIsPressed), Modul 4 (Mit Tasten malen)
  =============================================
 
`,
  "m5t4_2": ` 
  =============================================
  Modul:          5
  Thema:          4 - Mal-Werkstatt: Stempel
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Drei Knöpfe wählen den Stempel: Blume, Haus oder Ballon. Ein Klick unter der Leiste ruft mousePressed() auf und setzt einen Stempel an die Maus, jedes Mal in einer neuen Zufallsfarbe. Der Regler stellt die Größe g ein - alle Teile des Stempels rechnen mit g, z. B. ellipse(mouseX - g / 4, mouseY, g / 2, g / 2). Weil background() nur in setup() steht, bleiben alle Stempel liegen.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Wähle einen Stempel, stelle die Größe ein und klicke auf die Zeichenfläche.
  Benoetiges Vorwissen: Level m5t4_1 (Pinsel), Thema 1 (Knöpfe), Modul 3 (mousePressed())
  =============================================
 
`,
  "m5t4_3": ` 
  =============================================
  Modul:          5
  Thema:          4 - Mal-Werkstatt: Spiegel-Malen
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Jeder Punkt wird zweimal gemalt: bei mouseX und bei 800 - mouseX - so weit vom rechten Rand weg wie die Maus vom linken. Der Knopf Vierfach an/aus schaltet zwei weitere Spiegelbilder unten dazu (920 - mouseY). Die Farbe wechselt mit der Zeit: farbe zählt bei jedem Bild um 1 hoch und springt nach 255 wieder auf 0.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Male auf einer Seite und schalte Vierfach an.
  Benoetiges Vorwissen: Level m5t4_1, m5t4_2 (Pinsel, Stempel), Thema 1 (Knöpfe)
  =============================================
 
`,
  "m5t5_1": ` 
  =============================================
  Modul:          5
  Thema:          5 - Party-Maschine (Boss-Vorstufe 1)
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Zwei Regler, zwei Richtungen: reglerX liefert speedX, reglerY liefert speedY. Der Ball bewegt sich mit x = x + richtungX * speedX und prallt an den Rändern ab. Weil draw() keinen Hintergrund malt, bleibt seine bunte Spur liegen - so siehst du genau, was jeder Regler macht. Der Knopf Neu malt alles zu und setzt den Ball in die Mitte.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Stelle einen Regler auf 0 und beobachte die Spur. Klicke dann auf Neu und probiere andere Werte.
  Benoetiges Vorwissen: Thema 2 (Regler), Thema 4 (Malen ohne Hintergrund), Modul 4 (Fliegende Kreise)
  =============================================
 
`,
  "m5t5_2": ` 
  =============================================
  Modul:          5
  Thema:          5 - Party-Maschine (Boss-Vorstufe 2)
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Der Knopf Party schaltet party um: Ist sie true, wird sie false, sonst true (if und else). Im Party-Modus bekommen die Kreise jedes Bild neue Zufallsfarben. Für den Hintergrund zählt zaehler die Bilder: Ist zaehler größer als 20, gibt es eine neue Farbe und zaehler beginnt wieder bei 0.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Schalte die Party an und aus und ändere das Tempo.
  Benoetiges Vorwissen: Level m5t5_1 (Bewegung mit Richtung und Tempo), Thema 1 (Knöpfe)
  =============================================
 
`,
  "m5t5_3": ` 
  =============================================
  Modul:          5
  Thema:          5 - Party-Maschine
  Level:          3 - BOSS-LEVEL
  Boss-Level:     JA
  Lernziel:       Alles aus Modul 5: Zwei Regler stellen tempo und groesse ein, der Knopf schaltet die Party an. Im Party-Modus kommt der Hintergrund nur alle 20 Bilder - dazwischen ziehen die Kreise bunte Spuren. Die Leertaste gibt allen Kreisen neue Zufallsrichtungen, am Rand prallen sie in eine zufällige Richtung ab.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Baue mit Reglern, Party-Knopf und Leertaste deine eigene Party.
  Benoetiges Vorwissen: Alles aus Modul 5
  =============================================
 
`,
  "m6t1_1": ` 
  =============================================
  Modul:          6
  Thema:          1 - Kreisreihe: zehn Kreise
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Eine for-Schleife wiederholt Code. for (let i = 0; i < 10; i = i + 1) { ... } hat drei Teile: let i = 0 setzt den Zähler i auf 0. i < 10 bedeutet: wiederhole, solange i kleiner als 10 ist. i = i + 1 zählt nach jedem Durchgang eins weiter. So läuft der Code in den geschweiften Klammern 10 Mal, und mit x = 40 + i * 80 steht jeder Kreis an einer anderen Stelle.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Ändere danach die 10 in i < 10 und die 80 in x = 40 + i * 80.
  Benoetiges Vorwissen: Alles aus Modul 1 bis 5 (Variablen, ellipse, text)
  =============================================
 
`,
  "m6t1_2": ` 
  =============================================
  Modul:          6
  Thema:          1 - Kreisreihe: Lauflicht
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Farbverlauf: blau = 30 + i * 25 macht die Kreise von links nach rechts heller. Neu ist ein Zähler: zeit = zeit + 1 zählt bei jedem Bild eins hoch. Neu ist auch %, der Rest beim Teilen: aktiv = int(zeit / 10) % 10 zählt alle 10 Bilder eins weiter und beginnt nach 9 wieder bei 0. Ein if in der Schleife prüft i == aktiv - nur dieser Kreis wird groß und gelb.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Mach das Lauflicht danach schneller oder langsamer.
  Benoetiges Vorwissen: Level m6t1_1 (for-Schleife, Rechnen mit i)
  =============================================
 
`,
  "m6t1_3": ` 
  =============================================
  Modul:          6
  Thema:          1 - Kreisreihe: Wettrennen
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Zehn Kreise fahren ein Rennen. zeit zählt wie beim Lauflicht bei jedem Bild eins hoch. tempo = 1 + i * 0.5 gibt jedem Kreis ein eigenes Tempo: Kreis 0 fährt langsam, Kreis 9 schnell. (zeit * tempo) % 900 wächst bis kurz vor 900 und fängt dann wieder bei 0 an - so kommt jeder Kreis links wieder herein.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Welcher Kreis ist am schnellsten? Ändere danach die 0.5 in tempo = 1 + i * 0.5.
  Benoetiges Vorwissen: Level m6t1_1, m6t1_2 (Schleife, zeit, %)
  =============================================
 
`,
  "m6t2_1": ` 
  =============================================
  Modul:          6
  Thema:          2 - Kettenmuster: Zickzack
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Eine Perlenkette rutscht nach links: x = i * 80 + verschiebung, und verschiebung wird bei jedem Bild kleiner. Mit i % 2 == 1 erkennst du ungerade i: Diese Perlen liegen unten, die geraden oben, dazwischen spannt sich eine Linie. Die Farbe hängt von x ab, darum wird jede Perle auf ihrem Weg von blau zu pink.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Mach den Zickzack danach höher oder flacher.
  Benoetiges Vorwissen: Thema 1 (for-Schleife, Rechnen mit i)
  =============================================
 
`,
  "m6t2_2": ` 
  =============================================
  Modul:          6
  Thema:          2 - Kettenmuster: zwei Richtungen
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Jede Kette hat ihre eigene Variable: kette1X wird kleiner (nach links), kette2X wird größer (nach rechts). Mit i % 2 wechseln sich in jeder Kette zwei Farben ab. Darum springen die Ketten jetzt um zwei Abstände (160) zurück - sonst würden die Farben beim Sprung tauschen.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Füge danach eine dritte Kette hinzu.
  Benoetiges Vorwissen: Level m6t2_1 (Kette, i % 2)
  =============================================
 
`,
  "m6t2_3": ` 
  =============================================
  Modul:          6
  Thema:          2 - Kettenmuster: Steuerung
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Die Maus steuert die Ketten: tempo = (mouseX - 400) / 40 ist links von der Mitte negativ und rechts positiv. Kette 1 fährt mit tempo, Kette 2 andersherum. mouseY bestimmt, wie weit die Ketten auseinander sind. dist() misst für jeden Kreis den Abstand zur Maus: Nahe Kreise werden größer wie unter einer Lupe. Ein Klick wählt neue Farben.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Fahre mit der Maus über das Bild und klicke.
  Benoetiges Vorwissen: Level m6t2_1, m6t2_2 (Ketten), Modul 3 (dist, mousePressed)
  =============================================
 
`,
  "m6t3_1": ` 
  =============================================
  Modul:          6
  Thema:          3 - Zielscheibe: fliegende Ringe
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Die Schleife zeichnet 10 Kreise übereinander: groesse = 360 - i * 36 macht jeden Kreis 36 Pixel kleiner. Der größte Kreis muss zuerst kommen, sonst verdeckt er alle kleinen. gruen = i * 25 färbt die Ringe von Rot nach Gelb. Alle Kreise haben die Mitte x, y - darum fliegt die ganze Zielscheibe mit und prallt an den Rändern ab.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Was passiert, wenn du groesse = 36 + i * 36 schreibst?
  Benoetiges Vorwissen: Thema 1 und 2 (for-Schleife, Rechnen mit i), Modul 2 und 3 (abprallen)
  =============================================
 
`,
  "m6t3_2": ` 
  =============================================
  Modul:          6
  Thema:          3 - Zielscheibe: Maus gedrückt
  Level:          2
  Boss-Level:     Nein
  Lernziel:       mouseIsPressed ist wahr, solange eine Maustaste gedrückt ist. Dann wird abstand größer und die Ringe rücken auseinander, beim Loslassen wieder zusammen. i % 2 ist 0 bei geraden i und 1 bei ungeraden - so wechseln sich zwei Farben ab. Beim Drücken wandern die Farben durch die Ringe, weil zeit und i in die Farbe eingerechnet werden.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Halte die Maustaste gedrückt und lass wieder los.
  Benoetiges Vorwissen: Level m6t3_1 (Ringe), Thema 1 (zeit, %), Thema 2 (i % 2)
  =============================================
 
`,
  "m6t3_3": ` 
  =============================================
  Modul:          6
  Thema:          3 - Zielscheibe: Tunnel
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Die Ringe wandern nach außen: wachsen wird bei jedem Bild um tempo größer und springt nach 140 wieder zurück. 140 sind genau zwei Ringe, darum sieht man den Sprung nicht. Kleine Ringe rutschen zur Maus, große bleiben in der Mitte - so schaust du in einen Tunnel. Mit gedrückter Maus wird tempo größer, die Leertaste wählt eine neue Farbe.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Bewege die Maus, halte sie gedrückt und drücke die Leertaste.
  Benoetiges Vorwissen: Level m6t3_1, m6t3_2 (Ringe, mouseIsPressed)
  =============================================
 
`,
  "m6t4_1": ` 
  =============================================
  Modul:          6
  Thema:          4 - Linien-Kunst: Fächer
  Level:          1
  Boss-Level:     Nein
  Lernziel:       line(x1, y1, x2, y2) zeichnet eine Linie von Punkt 1 nach Punkt 2. Alle 21 Linien enden oben bei x = i * 40, also bei 0, 40, 80, ... 800. Sie starten alle unten bei startX - und startX fährt hin und her wie ein Ball, der an den Rändern abprallt. So schwingt der ganze Fächer.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Ändere danach das Tempo und die Farben.
  Benoetiges Vorwissen: Thema 1 bis 3 (for-Schleife, Rechnen mit i), Modul 2 und 3 (abprallen mit ||)
  =============================================
 
`,
  "m6t4_2": ` 
  =============================================
  Modul:          6
  Thema:          4 - Linien-Kunst: zur Maus
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Jede Linie benutzt mouseX und mouseY als Ende. In einem Durchgang der Schleife entstehen vier Linien, von jedem Rand eine. Auch die Farben hängen an der Maus: rot = mouseX * 0.3 und blau = mouseY * 0.3. Bewegst du die Maus, drehen sich alle 84 Linien mit und wechseln die Farbe.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Bewege die Maus in alle Ecken.
  Benoetiges Vorwissen: Level m6t4_1 (Fächer), Modul 3 (mouseX, mouseY)
  =============================================
 
`,
  "m6t4_3": ` 
  =============================================
  Modul:          6
  Thema:          4 - Linien-Kunst: Fadenbild
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Ein Fadenbild aus geraden Linien, das du mit der Maus biegst. t = i / anzahl wächst in kleinen Schritten von 0 bis 1. Damit wandert ein Punkt von jeder Ecke zur Maus (links = mouseX * t) und ein zweiter Punkt von der Maus zur nächsten Ecke. Jede Linie verbindet zwei solche Punkte - zusammen bilden die geraden Linien vier Kurven. m und w ändern anzahl, f wählt neue Farben.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Biege die Kurven mit der Maus und drücke m, w und f.
  Benoetiges Vorwissen: Level m6t4_1, m6t4_2 (Linien mit i), Modul 4 (keyPressed, key)
  =============================================
 
`,
  "m6t5_1": ` 
  =============================================
  Modul:          6
  Thema:          5 - Gitter (Boss-Vorstufe 1)
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Neu: eine Schleife in einer Schleife. Die äußere Schleife geht mit x von Spalte zu Spalte. Für jeden Schritt von x läuft die innere Schleife einmal ganz durch und zeichnet mit y alle Kreise dieser Spalte von oben nach unten. So entstehen 9 mal 9 = 81 Kreise. Die Farbe kommt aus x und y, die Größe aus mouseX.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Bewege die Maus nach links und rechts. Ändere danach die 80 in beiden Schleifen.
  Benoetiges Vorwissen: Thema 1 bis 4 (for-Schleifen)
  =============================================
 
`,
  "m6t5_2": ` 
  =============================================
  Modul:          6
  Thema:          5 - Gitter (Boss-Vorstufe 2)
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Ein Ringgitter: x und y laufen in 30er-Schritten bis 830, die Ringe sind aber 50 Pixel groß - darum überlappen sie und bilden ein Muster. Jeder Ring bekommt bei jedem Bild drei neue Zufallszahlen als Farbe. background() steht nur in setup(), und die vierte Zahl in stroke() macht die Farbe halb durchsichtig: Die Farben mischen sich, und das Bild flimmert ruhig.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Ändere danach die 30 und die 50 und schau, wie sich das Muster verändert.
  Benoetiges Vorwissen: Level m6t5_1 (Schleife in Schleife), Modul 2 (random)
  =============================================
 
`,
  "m6t5_3": ` 
  =============================================
  Modul:          6
  Thema:          5 - Gitter
  Level:          3 - BOSS-LEVEL
  Boss-Level:     JA
  Lernziel:       Alles aus Modul 6: Zwei Schleifen bauen das Ringgitter. Für jeden Ring misst dist(x, y, mouseX, mouseY) den Abstand zur Maus. Nahe Ringe werden größer, und die Farbe hängt vom Abstand ab: nah rot, weit weg blau. Ein Klick schaltet glitzer an und aus - dann bekommen die Ringe nahe der Maus bei jedem Bild Zufallsfarben. Die Tasten 1, 2 und 3 ändern raster, den Abstand der Ringe.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Bewege die Maus über das Gitter, klicke und drücke 1, 2 und 3.
  Benoetiges Vorwissen: Alles aus Modul 6
  =============================================
 
`,
  "m7t1_1": ` 
  =============================================
  Modul:          7
  Thema:          1 - Kacheln: Dreiecke
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Ein Bild aus vielen 80 × 80 Kacheln. Zwei Schleifen ineinander gehen alle Positionen durch: x von links nach rechts, y von oben nach unten. Jede Kachel besteht aus zwei Dreiecken, triangle(x, y, x + 80, y, x, y + 80) ist die Hälfte oben links. Die Farbe kommt aus der Position (rot = 30 + x * 0.3, blau = 30 + y * 0.3) - so entsteht ein Farbverlauf über das ganze Bild. Beim zweiten Dreieck zählt gruen2 = (zeit + x + y) % 255 mit, dadurch wandert ein grüner Streifen schräg durchs Bild.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Mach die Kacheln 40 × 40 groß - denk daran, jede 80 zu ändern.
  Benoetiges Vorwissen: Modul 6 (for-Schleife, Schleife in Schleife, zeit und %)
  =============================================
 
`,
  "m7t1_2": ` 
  =============================================
  Modul:          7
  Thema:          1 - Kacheln: Labyrinth
  Level:          2
  Boss-Level:     Nein
  Lernziel:       In jeder Kachel liegt zufällig eine von zwei Diagonalen: richtung = random(0, 1), und if (richtung < 0.5) zeichnet die eine, sonst kommt die andere. Zusammen sieht das aus wie ein Labyrinth. Damit das Bild nicht flackert, steht randomSeed(7) am Anfang von draw(): Mit dem gleichen Startwert liefert random() in jedem Bild die gleichen Zahlen. Liegt eine Kachel nah an der Maus (dist(x + 20, y + 20, mouseX, mouseY) < 120), dreht richtung = 1 - richtung ihre Diagonale um, und die Linie leuchtet gelb.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Fahre mit der Maus über das Labyrinth und ändere danach die 7 in randomSeed(7).
  Benoetiges Vorwissen: Level m7t1_1 (Kacheln), Modul 3 (dist)
  =============================================
 
`,
  "m7t1_3": ` 
  =============================================
  Modul:          7
  Thema:          1 - Kacheln: neue Labyrinthe
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Jetzt bestimmst du selbst, welches Labyrinth kommt. Statt randomSeed(7) steht randomSeed(muster) am Anfang von draw(), und ein Klick setzt muster = random(0, 1000) - neuer Startwert, neue Zufallszahlen, neues Labyrinth. Die Tasten 1, 2 und 3 setzen groesse auf 40, 80 oder 100, darum rechnen Schleifen, Linien und Mitte jetzt mit groesse statt mit 40. Die Maus baut das Labyrinth wie vorher um.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Klicke, drücke 1, 2 und 3 und ändere danach 120 auf 250.
  Benoetiges Vorwissen: Level m7t1_1, m7t1_2 (Kacheln, Labyrinth), Modul 3 (mousePressed), Modul 4 (keyPressed, key)
  =============================================
 
`,
  "m7t2_1": ` 
  =============================================
  Modul:          7
  Thema:          2 - Disco-Tanzfläche: Takt
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Eine Tanzfläche aus 100 Feldern, die im Takt die Farben wechselt. takt = int(zeit / 20) springt nur alle 20 Bilder eins weiter. randomSeed(takt) sorgt dafür, dass random() bei gleichem takt immer dieselben Zahlen liefert - so bleiben die Farben bis zum nächsten Takt stehen, obwohl draw() sie jedes Bild neu zeichnet. Mit groesse = 76 - (zeit % 20) / 2 springen die Felder bei jedem Takt groß auf und schrumpfen dann.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Ändere danach die 20 bei takt und groesse, damit die Tanzfläche schneller oder langsamer wird.
  Benoetiges Vorwissen: Modul 6 (Schleife in Schleife, zeit und %), Modul 2 (random)
  =============================================
 
`,
  "m7t2_2": ` 
  =============================================
  Modul:          7
  Thema:          2 - Disco-Tanzfläche: Lichtkegel
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Ein Lichtkegel folgt der Maus über die Tanzfläche. Für jedes Feld misst dist(x, y, mouseX, mouseY) den Abstand zur Maus. if (abstand < radius) macht das Feld mit rot = rot + 60 heller, sonst wird es mit rot = rot * 0.25 auf ein Viertel abgedunkelt. Zwei durchsichtige Kreise mit fill(255, 255, 200, 25) zeichnen darüber einen weichen Lichtfleck.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Ändere danach radius und den Faktor 0.25 und schau, wie sich das Licht verändert.
  Benoetiges Vorwissen: Level m7t2_1 (Takt mit randomSeed), Modul 3 (dist)
  =============================================
 
`,
  "m7t2_3": ` 
  =============================================
  Modul:          7
  Thema:          2 - Disco-Tanzfläche: Disco-Pult
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Dein Disco-Pult: Tanzfläche und Lichtkegel bekommen Regler. Mit w, k und b wählst du das Farbschema - ein if mit else if entscheidet in der Schleife, aus welchem Bereich die Zufallsfarben kommen, zum Beispiel rot = random(200, 255) für warm. Die Leertaste setzt blitz = 255, und eine weiße Fläche wird dann mit blitz = blitz - 10 jedes Bild durchsichtiger. Ein Klick wechselt tempo zwischen 20 und 10 Bildern pro Takt.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Erfinde danach ein eigenes Farbschema für eine neue Taste, zum Beispiel g für grün.
  Benoetiges Vorwissen: Level m7t2_1, m7t2_2 (Takt, Lichtkegel), Modul 4 (keyPressed, key)
  =============================================
 
`,
  "m7t3_1": ` 
  =============================================
  Modul:          7
  Thema:          3 - Wellen ohne sin: hüpfende Reihe
  Level:          1
  Boss-Level:     Nein
  Lernziel:       20 Kreise hüpfen nacheinander - ganz ohne sin. hoehe = (zeit + i * 10) % 100 zählt von 0 bis 99 und springt dann auf 0 zurück. if (hoehe > 50) { hoehe = 100 - hoehe; } dreht die zweite Hälfte um: Aus 60 wird 40, aus 90 wird 10. So zählt hoehe bis 50 hoch und wieder runter. i * 10 sorgt dafür, dass jeder Kreis etwas weiter ist als sein Nachbar - so entsteht eine Welle.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Ändere i * 10 auf i * 3 - wie sieht die Welle jetzt aus?
  Benoetiges Vorwissen: Modul 6 (for-Schleife, zeit und %)
  =============================================
 
`,
  "m7t3_2": ` 
  =============================================
  Modul:          7
  Thema:          3 - Wellen ohne sin: Farbwelle
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Die gleiche Welle steuert jetzt nicht nur die Höhe, sondern auch Größe und Farbe: groesse = 20 + hoehe, rot = 255 - hoehe * 4, gruen = hoehe * 5. Oben sind die Kreise groß und türkis, unten klein und pink. Mit i * 5 statt i * 10 ist der Unterschied zwischen Nachbarn kleiner, darum passt genau eine Welle in die Reihe.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Tausche die Rechnungen von rot und gruen - welche Farbe haben jetzt die großen Kreise?
  Benoetiges Vorwissen: Level m7t3_1 (Welle mit %)
  =============================================
 
`,
  "m7t3_3": ` 
  =============================================
  Modul:          7
  Thema:          3 - Wellen ohne sin: Wellen-Gitter
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Eine Welle für das ganze Gitter. Zwei Schleifen setzen 20 × 20 Kreise. versatz = (x + y) / 4 ist auf jeder schrägen Linie von links unten nach rechts oben gleich, darum laufen die Wellen schräg durch das Bild. welle = (zeit + versatz) % 100 mit dem Umdrehen über 50 steuert Größe und Farbe. tempo = 1 + mouseX / 100 macht die Wellen schneller, je weiter rechts die Maus ist. Ein Klick schaltet ringe um: Dann ist versatz = dist(x, y, mouseX, mouseY) / 4, und die Wellen laufen als Ringe zur Maus.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Ändere (x + y) / 4 in x / 4 - wie laufen die Wellen jetzt?
  Benoetiges Vorwissen: Level m7t3_1, m7t3_2 (Welle), Modul 6 (Schleife in Schleife), Modul 3 (dist, mousePressed)
  =============================================
 
`,
  "m7t4_1": ` 
  =============================================
  Modul:          7
  Thema:          4 - Muster mit if: vier Viertel
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Ein Raster, in dem jedes Viertel anders aussieht. Neu ist das verschachtelte if: Zuerst fragt if (x < 400), ob das Feld links liegt, und darin fragt if (y < 400), ob es oben liegt. So landet jedes Feld in genau einem von vier Zweigen und bekommt dort seine eigene Form und Farbe. Der Zähler zeit lässt mit puls = zeit % 60 alle Formen pulsieren.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Tausche danach die Formen von zwei Vierteln aus.
  Benoetiges Vorwissen: Modul 6 (Schleife in Schleife, zeit und %), Modul 2 und 3 (if, else)
  =============================================
 
`,
  "m7t4_2": ` 
  =============================================
  Modul:          7
  Thema:          4 - Muster mit if: Maus-Zonen
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Rund um die Maus entstehen Ringe. dist(x, y, mouseX, mouseY) misst für jeden Punkt den Abstand zur Maus. Mit if (abstand < 100) ... else if (abstand < 200) ... werden Punkte im inneren Ring groß und gelb, im äußeren Ring mittelgroß und heller, alle anderen bleiben kleine Punkte. Im inneren Ring steckt noch ein if: Bei gedrückter Maus (if (mouseIsPressed)) funkeln die Punkte in Zufallsfarben.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Füge danach einen dritten Ring hinzu, zum Beispiel mit else if (abstand < 300).
  Benoetiges Vorwissen: Level m7t4_1 (verschachteltes if), Modul 6 (Schleife in Schleife, dist zur Maus)
  =============================================
 
`,
  "m7t4_3": ` 
  =============================================
  Modul:          7
  Thema:          4 - Muster mit if: Musterwechsel
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Mit den Tasten 1, 2 und 3 wechselst du zwischen Streifen (x % 80 == 20), Schachbrett ((x + y) % 80 == 0) und Ringen um die Mitte (int(mitte / 80) % 2 == 0). Ein verschachteltes if entscheidet erst, welches Muster gilt, und dann, ob das Feld die zweite Farbe bekommt - das merkt sich die Variable anders (true oder false). Die Maus-Zonen aus dem letzten Level wirken in jedem Muster, und ein Klick würfelt neue Farben.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Erfinde danach ein viertes Muster für die Taste 4, zum Beispiel waagrechte Streifen mit y.
  Benoetiges Vorwissen: Level m7t4_1, m7t4_2 (verschachteltes if, Maus-Zonen), Modul 3 (mousePressed), Modul 4 (keyPressed)
  =============================================
 
`,
  "m7t5_1": ` 
  =============================================
  Modul:          7
  Thema:          5 - Fadenkunst (Boss-Vorstufe 1)
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Fadenkunst mit zwei Schleifen: Die äußere Schleife geht jeden Punkt oben durch (obenX), die innere jeden Punkt unten (untenX). line(obenX, 100, untenX, 700) verbindet so jeden Punkt oben mit jedem Punkt unten - 11 × 11 = 121 Fäden. Wo sich die Fäden kreuzen, entstehen Rauten. Die Farbe kommt aus beiden Punkten, und gruen = (zeit + obenX + untenX) % 255 lässt einen Lichtstreifen durch das Netz wandern. Die vierte Zahl in stroke(rot, gruen, blau, 180) macht die Fäden leicht durchsichtig.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Ändere den Schritt der inneren Schleife von 80 auf 40 - was passiert mit dem Netz?
  Benoetiges Vorwissen: Modul 6 (Schleife in Schleife, Linien-Kunst, zeit und %)
  =============================================
 
`,
  "m7t5_2": ` 
  =============================================
  Modul:          7
  Thema:          5 - Fadenkunst (Boss-Vorstufe 2)
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Das Netz tanzt. versatz fährt mit tempo zwischen -200 und 200 hin und her und prallt an den Grenzen ab wie ein Ball. Oben wird versatz dazugezählt (x1 = obenX + versatz), unten abgezogen (x2 = untenX - versatz). Darum rutschen die Punkte oben nach rechts und unten nach links, und das ganze Netz dreht sich hin und her. Auch gruen hängt an versatz, so wechselt die Farbe mit.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Ändere danach die 200 und das tempo.
  Benoetiges Vorwissen: Level m7t5_1 (Fadennetz), Modul 2 und 3 (abprallen mit ||)
  =============================================
 
`,
  "m7t5_3": ` 
  =============================================
  Modul:          7
  Thema:          5 - Fadenkunst
  Level:          3 - BOSS-LEVEL
  Boss-Level:     JA
  Lernziel:       Das tanzende Netz leuchtet, wo die Maus ist. t = (mouseY - 100) / 600 sagt, wie weit die Maus von der oberen Reihe (0) zur unteren Reihe (1) ist. fadenX = x1 + (x2 - x1) * t ist die Stelle, an der ein Faden auf der Höhe der Maus vorbeiläuft. Ein verschachteltes if prüft den Abstand: unter 40 leuchtet der Faden in der Leuchtfarbe, unter 10 sogar weiß. m und w ändern anzahl, die Leertaste schaltet das Tanzen an und aus, ein Klick würfelt eine neue Leuchtfarbe.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Fahre mit der Maus durch das Netz, drücke m, w und die Leertaste und klicke.
  Benoetiges Vorwissen: Alles aus Modul 7
  =============================================
 
`
};

// Englische Arbeitsauftraege (Sprache "English" in den Einstellungen)
const levelTaskEn = {
  "m1t1_1": `Module: 1
Topic: 1 - First steps
Level: 1
Boss level: No
Learning goal: You learn how to create a canvas and set a background.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: None - this is the start!`,
  "m1t1_2": `Module: 1
Topic: 1 - First steps
Level: 2
Boss level: No
Learning goal: You learn how to change the brightness of the background. Numbers from 0 to 255 control the brightness.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m1t1_1 (createCanvas, background)`,
  "m1t1_3": `Module: 1
Topic: 1 - First steps
Level: 3
Boss level: No
Learning goal: You get to know fill() - it gives shapes a color. Then you draw your first ellipse with ellipse()!
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Levels m1t1_1, m1t1_2 (createCanvas, background)`,
  "m1t2_1": `Module: 1
Topic: 2 - Colors: RGB primary colors
Level: 1
Boss level: No
Learning goal: You get to know the RGB color system. R = Red, G = Green, B = Blue. Each value goes from 0 (off) to 255 (fully on).
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m1t1 (createCanvas, background, fill, rect)`,
  "m1t2_2": `Module: 1
Topic: 2 - Colors: mixing colors
Level: 2
Boss level: No
Learning goal: You learn how to mix colors! Red + Green = Yellow, Red + Blue = Purple, Green + Blue = Turquoise. All three fully on = White.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m1t2_1 (RGB primary colors, ellipse)`,
  "m1t2_3": `Module: 1
Topic: 2 - Colors: checking RGB values
Level: 3
Boss level: No
Learning goal: RGB values must ALWAYS be between 0 and 255! fill(300, 500, 100) is wrong - 300 and 500 are too big.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Levels m1t2_1, m1t2_2 (RGB, mixing colors)`,
  "m1t3_1": `Module: 1
Topic: 3 - Houses: the first house
Level: 1
Boss level: No
Learning goal: You build a house out of simple shapes: rect() for the wall, triangle() for the roof. triangle(x1, y1, x2, y2, x3, y3) needs three corner points.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m1t2 (RGB colors, rect, ellipse)`,
  "m1t3_2": `Module: 1
Topic: 3 - Houses: door and windows
Level: 2
Boss level: No
Learning goal: The order matters: whatever is drawn later ends up on top. That is why the door and windows come AFTER the wall.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m1t3_1 (rect, triangle)`,
  "m1t3_3": `Module: 1
Topic: 3 - Houses: two houses
Level: 3
Boss level: No
Learning goal: Build a whole scene: two houses, a sun and a cloud.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Levels m1t3_1, m1t3_2 (house, door, windows)`,
  "m1t4_1": `Module: 1
Topic: 4 - Variables: your first variable
Level: 1
Boss level: No
Learning goal: let x = 400; means: "From now on, call the number 400 x." Then you can use x everywhere.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Topics 1-3 (fill with RGB, ellipse, rect)`,
  "m1t4_2": `Module: 1
Topic: 4 - Variables: x and y
Level: 2
Boss level: No
Learning goal: You learn how to use two variables at the same time. Change x or y - the whole snowman moves with it!
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m1t4_1 (first variable)`,
  "m1t4_3": `Module: 1
Topic: 4 - Variables: position and size
Level: 3
Boss level: No
Learning goal: Use variables for the size too: groesse * 0.5 is half as big. Change groesse - the whole snowman grows or shrinks!
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Levels m1t4_1, m1t4_2 (variables)`,
  "m1t5_1": `Module: 1
Topic: 5 - Face (boss warm-up 1)
Level: 1
Boss level: No
Learning goal: Combine several shapes: head, eyes, pupils.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: All levels from topics 1-4`,
  "m1t5_2": `Module: 1
Topic: 5 - Face (boss warm-up 2)
Level: 2
Boss level: No
Learning goal: Expand the face: add ears, a nose, a mouth and cheeks.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m1t5_1 (head + eyes)`,
  "m1t5_3": `Module: 1
Topic: 5 - Face
Level: 3 - BOSS LEVEL
Boss level: YES
Learning goal: Combine everything from module 1: fill(), RGB, ellipse(), triangle(), variables. The whole face depends on x and y!
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Everything from module 1`,
  "m2t1_1": `Module: 2
Topic: 1 - Movement: x = x + 2
Level: 1
Boss level: No
Learning goal: x = x + 2 means: "Add 2 to x." draw() runs again and again - that is why the sun moves!
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Everything from module 1`,
  "m2t1_2": `Module: 2
Topic: 1 - Movement: speed as a variable
Level: 2
Boss level: No
Learning goal: speed stores how fast something moves. cloudX = cloudX + speed; - change speed and see what happens!
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m2t1_1 (movement)`,
  "m2t1_3": `Module: 2
Topic: 1 - Movement: going up
Level: 3
Boss level: No
Learning goal: y gets bigger the further down you go. With y = y - speed the balloon moves UP.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Levels m2t1_1, m2t1_2 (movement, speed)`,
  "m2t2_1": `Module: 2
Topic: 2 - Randomness: random()
Level: 1
Boss level: No
Learning goal: random(800) gives you a different number between 0 and 800 every time. rot = random(0, 255) - this way every piece of confetti gets a new color! background() is in setup() so the dots stay on the canvas.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Topic 1 (movement)`,
  "m2t2_2": `Module: 2
Topic: 2 - Randomness: diagonal movement
Level: 2
Boss level: No
Learning goal: Each dot starts at a random spot (in setup()). Changing x and y at the same time = diagonal movement.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m2t2_1 (random)`,
  "m2t2_3": `Module: 2
Topic: 2 - Randomness: painting with mouseX and mouseY
Level: 3
Boss level: No
Learning goal: mouseX and mouseY are the position of the mouse. Add random() and it turns into a colorful spray can!
Task: Move the mouse over the canvas. Recreate what you see in the preview, then try out your own colors and sizes.
Prior knowledge: Levels m2t2_1, m2t2_2 (random)`,
  "m2t3_1": `Module: 2
Topic: 3 - Fish: a fish swims
Level: 1
Boss level: No
Learning goal: All parts of the fish depend on x. x = x + 3 - and the whole fish starts swimming!
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Topics 1 and 2 (movement, random)`,
  "m2t3_2": `Module: 2
Topic: 3 - Fish: back and forth
Level: 2
Boss level: No
Learning goal: Plus = to the right, minus = to the left. Two fish swim past each other, with random bubbles too.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m2t3_1 (fish)`,
  "m2t3_3": `Module: 2
Topic: 3 - Fish: random school of fish
Level: 3
Boss level: No
Learning goal: The height, speed and color of each fish are random. rot1, gruen1, blau1 store the color of the first fish. Every time you press Run = a new school of fish!
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Levels m2t3_1, m2t3_2 (fish)`,
  "m2t4_1": `Module: 2
Topic: 4 - Random sizes: pulsing flowers
Level: 1
Boss level: No
Learning goal: random(10, 70) gives you a number between 10 and 70. Used as a size, it makes the flowers wobble wildly. frameRate(10) makes draw() slower: 10 frames per second.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Topic 2 (random)`,
  "m2t4_2": `Module: 2
Topic: 4 - Random sizes: music bars
Level: 2
Boss level: No
Learning goal: Each bar gets a random height (10 to 70, times 8). That way the bars bounce like on a music display!
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m2t4_1 (random(10, 70), frameRate)`,
  "m2t4_3": `Module: 2
Topic: 4 - Random sizes: rain cloud
Level: 3
Boss level: No
Learning goal: The cloud jumps to random x positions and stays at the top. The raindrops below it are placed randomly and have random lengths (10 to 70).
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Levels m2t4_1, m2t4_2 (random, frameRate)`,
  "m2t5_1": `Module: 2
Topic: 5 - Circle chaos (boss warm-up 1)
Level: 1
Boss level: No
Learning goal: In setup(), a circle gets a random direction (speedX, speedY) and a random color - and off it flies.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Topics 1-4`,
  "m2t5_2": `Module: 2
Topic: 5 - Circle chaos (boss warm-up 2)
Level: 2
Boss level: No
Learning goal: Three circles fly in random directions. Without background() in draw(), they paint colorful trails.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m2t5_1 (circle chaos with one circle)`,
  "m2t5_3": `Module: 2
Topic: 5 - Circle chaos
Level: 3 - BOSS LEVEL
Boss level: YES
Learning goal: Combine everything from module 2: movement, random(), color variables, mouseX and mouseY. mousePressed() is called with every click - that is where new circles start at the mouse.
Task: Click on the canvas. Recreate what you see in the preview and turn it into your own chaos picture.
Prior knowledge: Everything from module 2`,
  "m3t1_1": `Module: 3
Topic: 1 - if with the mouse: mouseX
Level: 1
Boss level: No
Learning goal: if (condition) { ... } - the code inside the curly brackets only runs when the condition is true. mouseX > 400 = the mouse is on the right.
Task: Recreate what you see in the preview. Move the mouse left and right and watch what happens.
Prior knowledge: Everything from modules 1 and 2`,
  "m3t1_2": `Module: 3
Topic: 1 - if with the mouse: mouseY
Level: 2
Boss level: No
Learning goal: mouseY is the height of the mouse (0 = top, 800 = bottom). An if can contain several commands: background AND color.
Task: Recreate what you see in the preview. Move the mouse up and down and watch what happens.
Prior knowledge: Level m3t1_1 (if, mouseX)`,
  "m3t1_3": `Module: 3
Topic: 1 - if / else: left and right side
Level: 3
Boss level: No
Learning goal: else means: "If the condition is NOT true, do this instead." Exactly one of the two paths is always taken.
Task: Recreate what you see in the preview. Move the mouse from left to right.
Prior knowledge: Levels m3t1_1, m3t1_2 (if, mouseX, mouseY)`,
  "m3t2_1": `Module: 3
Topic: 2 - Click: mouseIsPressed
Level: 1
Boss level: No
Learning goal: mouseIsPressed is true as long as the mouse button is held down. if (mouseIsPressed) { ... } else { ... }
Task: Recreate what you see in the preview. Hold the mouse button down and then let go.
Prior knowledge: Topic 1 (if, else)`,
  "m3t2_2": `Module: 3
Topic: 2 - else if: four zones
Level: 2
Boss level: No
Learning goal: else if checks more than two possibilities. Only the FIRST block that is true gets run!
Task: Recreate what you see in the preview. Slowly move the mouse from left to right through all four zones.
Prior knowledge: Level m3t2_1 (mouseIsPressed, else)`,
  "m3t2_3": `Module: 3
Topic: 2 - && (AND): click and side combined
Level: 3
Boss level: No
Learning goal: A && B is only true when BOTH conditions are true. mouseIsPressed && mouseX < 400 = a click on the left side.
Task: Recreate what you see in the preview. Try out all four cases: left/right, with and without a click.
Prior knowledge: Levels m3t2_1, m3t2_2 (mouseIsPressed, else if)`,
  "m3t3_1": `Module: 3
Topic: 3 - Randomness: colorful circles
Level: 1
Boss level: No
Learning goal: Position, size and color come from random(). background() is in setup() so the circles stay on the canvas.
Task: Recreate what you see in the preview. Then play around with the numbers in random().
Prior knowledge: Topics 1 and 2, random() from module 2`,
  "m3t3_2": `Module: 3
Topic: 3 - Click: the flower jumps
Level: 2
Boss level: No
Learning goal: mousePressed() is called ONCE with every click. That is where the flower gets a new random position.
Task: Recreate what you see in the preview. Click on the canvas.
Prior knowledge: Level m3t3_1 (random)`,
  "m3t3_3": `Module: 3
Topic: 3 - Hits: catch the flowers
Level: 3
Boss level: No
Learning goal: dist() measures the distance between the mouse and the flower. If it is small enough, you get a point - otherwise you lose a point.
Task: Recreate what you see in the preview. Click the flower as often as you can.
Prior knowledge: Levels m3t3_1, m3t3_2 (random, mousePressed)`,
  "m3t4_1": `Module: 3
Topic: 4 - Getting to know dist()
Level: 1
Boss level: No
Learning goal: dist(x1, y1, x2, y2) calculates the distance between two points.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m3t3 (random, mousePressed, dist)`,
  "m3t4_2": `Module: 3
Topic: 4 - dist() with if: treasure hunt
Level: 2
Boss level: No
Learning goal: Combine dist() with if: is the mouse close enough to the treasure?
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m3t4_1 (dist)`,
  "m3t4_3": `Module: 3
Topic: 4 - dist() with several steps
Level: 3
Boss level: No
Learning goal: dist() with else if: different reactions depending on the distance.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Levels m3t4_1, m3t4_2 (dist, treasure hunt)`,
  "m3t5_1": `Module: 3
Topic: 5 - Game (boss warm-up 1)
Level: 1
Boss level: No
Learning goal: The basics of a game: a target + a score. dist() checks whether you hit the target.
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m3t4 (dist)`,
  "m3t5_2": `Module: 3
Topic: 5 - Game (boss warm-up 2)
Level: 2
Boss level: No
Learning goal: Expand the game: the target jumps after every hit!
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Level m3t5_1 (target + score)`,
  "m3t5_3": `Module: 3
Topic: 5
Level: 3 - BOSS LEVEL
Boss level: YES
Learning goal: Combine everything from module 3: if, else if, &&, mousePressed(), random() and dist(). The result: a complete click game!
Task: Recreate what you see in the preview. Then play around with numbers, colors or shapes and watch what happens when you change something.
Prior knowledge: Everything from module 3`,
  "m4t1_1": `Module: 4
Topic: 1 - Arrow keys: left and right
Level: 1
Boss level: No
Learning goal: keyIsDown(LEFT_ARROW) is true as long as the left arrow key is held down. With if you then change x - that is how you steer the circle with the keyboard.
Task: Recreate what you see in the preview. Then press the left and right arrow keys.
Prior knowledge: Everything from modules 1 to 3 (variables, if)`,
  "m4t1_2": `Module: 4
Topic: 1 - Arrow keys: all directions
Level: 2
Boss level: No
Learning goal: UP_ARROW and DOWN_ARROW change y. Four more ifs keep the circle on the canvas: if x is smaller than 50, x becomes 50 again.
Task: Recreate what you see in the preview. Steer the circle in all directions and drive into the edges.
Prior knowledge: Level m4t1_1 (keyIsDown)`,
  "m4t1_3": `Module: 4
Topic: 1 - Painting with keys
Level: 3
Boss level: No
Learning goal: keyPressed() is called once with every key press. key is the key that was pressed: if (key == "r") { ... }. Because background() is only in setup(), every ellipse stays on the canvas - you are painting. The hint bar at the top is drawn again in draw() every time, so it stays visible even after clearing.
Task: Recreate what you see in the preview. Paint with the arrow keys and change the color with r, g, b and z. The space bar clears the picture.
Prior knowledge: Levels m4t1_1, m4t1_2 (keyIsDown, edges)`,
  "m4t2_1": `Module: 4
Topic: 2 - Rocket launch: ignition
Level: 1
Boss level: No
Learning goal: A variable can be true or false. gestartet ("started") is false at the beginning. The space bar (key == " ") sets it to true in keyPressed() - only then does the rocket rise and the flame flicker.
Task: Recreate what you see in the preview. Press the space bar and watch the rocket take off.
Prior knowledge: Topic 1 (keyIsDown, keyPressed, key)`,
  "m4t2_2": `Module: 4
Topic: 2 - Rocket launch: steering
Level: 2
Boss level: No
Learning goal: During the flight you steer with keyIsDown(LEFT_ARROW) and keyIsDown(RIGHT_ARROW). When the rocket flies out of the top of the canvas (raketeY < -100), raketeY = 900 puts it back at the bottom (raketeY = "rocket y").
Task: Recreate what you see in the preview. Launch the rocket and steer it left and right.
Prior knowledge: Level m4t2_1 (true / false, ignition)`,
  "m4t2_3": `Module: 4
Topic: 2 - Rocket launch: turbo
Level: 3
Boss level: No
Learning goal: A trick like in real games: the rocket stays where it is and the world moves past. Planets move past more slowly than stars because they are farther away. The up arrow increases tempo ("speed"), and when you let go the rocket slowly slows down. From tempo 12 on the stars turn into lines.
Task: Recreate what you see in the preview. Launch with the space bar and hold the up arrow.
Prior knowledge: Levels m4t2_1, m4t2_2 (ignition, steering)`,
  "m4t3_1": `Module: 4
Topic: 3 - Flying circles: launch
Level: 1
Boss level: No
Learning goal: The space bar shoots three circles out of the middle at the same time. Each circle has its own variables (x1, y1, speedX1, speedY1, ...) and gets its own direction and color from random(). With || the circles bounce off all edges.
Task: Recreate what you see in the preview. Press the space bar several times.
Prior knowledge: Topic 1 (keyPressed, key), modules 2 and 3 (speed, ||)`,
  "m4t3_2": `Module: 4
Topic: 3 - Flying circles: own launch pads
Level: 2
Boss level: No
Learning goal: Each key has its own circle and launch pad: a shoots the left circle, s the middle one and d the right one (else if). The letters on the circles and launch pads show which key does what. textAlign(CENTER, CENTER) puts a letter exactly in the middle of the circle.
Task: Recreate what you see in the preview. Press a, s and d.
Prior knowledge: Level m4t3_1 (launch)`,
  "m4t3_3": `Module: 4
Topic: 3 - Chaos machine
Level: 3
Boss level: No
Learning goal: Every frame paints a new shape in a random color at a random place. The keys 1, 2 and 3 choose the shape (form = 1, 2 or 3). The space bar turns the chaos on and off (chaos = true / false): then many big shapes are added. background() with a fourth number is half transparent - old shapes slowly fade away.
Task: Recreate what you see in the preview. Change the shape with 1, 2 and 3 and turn on the chaos with the space bar.
Prior knowledge: Levels m4t3_1, m4t3_2 (launch, launch pads)`,
  "m4t4_1": `Module: 4
Topic: 4 - Two players: W A S D
Level: 1
Boss level: No
Learning goal: Not only the arrow keys: every key has a key code. keyIsDown(87) is W, 65 is A, 83 is S and 68 is D. With && the circle stays on the canvas: keyIsDown(87) && y > 40.
Task: Recreate what you see in the preview. Steer the circle with W, A, S and D.
Prior knowledge: Topic 1 (keyIsDown, edges)`,
  "m4t4_2": `Module: 4
Topic: 4 - Two players on one keyboard
Level: 2
Boss level: No
Learning goal: Two players with their own variables: player 1 steers with W A S D (x1, y1), player 2 with the arrow keys (x2, y2). keyIsDown() detects several keys at the same time, so both can move at once. A thread is stretched between the players. Because background() is only in setup(), every thread stays and a picture appears.
Task: Recreate what you see in the preview. Paint a thread picture together and wipe it away with the space bar.
Prior knowledge: Level m4t4_1 (W A S D), topic 1 (keyPressed, key)`,
  "m4t4_3": `Module: 4
Topic: 4 - Two players: tag
Level: 3
Boss level: No
Learning goal: A game of tag: the catcher (W A S D) is a bit faster than the runner (arrow keys). dist(x1, y1, x2, y2) < 80 means the circles touch - then gefangen ("caught") counts up and both start at their places again.
Task: Recreate what you see in the preview. Play tag together and then swap roles.
Prior knowledge: Levels m4t4_1, m4t4_2, module 3 (dist)`,
  "m4t5_1": `Module: 4
Topic: 5 - Space flight (boss warm-up 1)
Level: 1
Boss level: No
Learning goal: Two asteroids fall from the top. When they leave the bottom, they start again at a random place at the top (a1X = random(50, 750)). With dist(raketeX, 690, a1X, a1Y) < 70 you check whether an asteroid touches the rocket (raketeX = "rocket x") - then zusammenstoesse ("collisions") counts up.
Task: Recreate what you see in the preview. Dodge the asteroids with the arrow keys.
Prior knowledge: Topics 1 and 2 (arrow keys, rocket), module 3 (dist)`,
  "m4t5_2": `Module: 4
Topic: 5 - Space flight (boss warm-up 2)
Level: 2
Boss level: No
Learning goal: One press of the space bar fires a laser shot. Only one shot flies at a time: a new one only starts when schussAktiv == false ("shot active"). If the shot hits an asteroid (dist(...) < 45), you get a point and the asteroid starts again at the top.
Task: Recreate what you see in the preview. Aim well and shoot the asteroids.
Prior knowledge: Level m4t5_1 (asteroids)`,
  "m4t5_3": `Module: 4
Topic: 5 - Space flight
Level: 3 - BOSS LEVEL
Boss level: YES
Learning goal: Everything from module 4: steering, shooting, counting hits. Every 5 points the stufe ("level") goes up and the asteroids fall faster (stufe = 1 + int(punkte / 5), punkte = "points"). A collision costs 3 points and the rocket glows red for a moment. Hits show a short ring.
Task: Recreate what you see in the preview. Which level can you reach?
Prior knowledge: Everything from module 4`,
  "m5t1_1": `Module: 5
Topic: 1 - Buttons: color button
Level: 1
Boss level: No
Learning goal: createButton("Neue Farbe") creates a button ("Neue Farbe" = "new color"), knopf.position(340, 420) places it on the canvas. With knopf.mousePressed(neueFarbe) the button calls your own function neueFarbe() with every click - it picks new values for rot, gruen and blau ("red", "green", "blue").
Task: Recreate what you see in the preview. Then click the button several times.
Prior knowledge: Everything from modules 1 to 4 (variables, random(), mousePressed())`,
  "m5t1_2": `Module: 5
Topic: 1 - Buttons: choosing a shape
Level: 2
Boss level: No
Learning goal: Three buttons, three functions of your own: each one sets the variable form ("shape") to a text, for example form = "rechteck" ("rectangle"), and picks a new color. In draw() a chain of if, else if and else decides which shape is drawn. A click on the canvas calls mousePressed() and sets formX and formY to the mouse - but only if mouseY > 100, so that a click on a button does not move the shape.
Task: Recreate what you see in the preview. Choose a shape with the buttons and click on the canvas.
Prior knowledge: Level m5t1_1 (createButton, mousePressed), module 3 (else if)`,
  "m5t1_3": `Module: 5
Topic: 1 - Buttons: moods
Level: 3
Boss level: No
Learning goal: The buttons Froh, Traurig and Wuetend ("happy", "sad", "angry") set the variable stimmung ("mood"). It decides the color, mouth and eyebrows of the face. The smiling mouth is a trick: a red ellipse with an ellipse in the face color on top. The angry head shakes (x = 400 + random(-6, 6)), the sad face cries a tear.
Task: Recreate what you see in the preview. Try out all three moods.
Prior knowledge: Levels m5t1_1, m5t1_2 (buttons, else if), module 1 (face)`,
  "m5t2_1": `Module: 5
Topic: 2 - Sliders: size
Level: 1
Boss level: No
Learning goal: createSlider(20, 600, 200) creates a slider from 20 to 600 that starts at 200. regler.value() reads the current number in every frame (regler = "slider") - that makes the ellipse bigger or smaller.
Task: Recreate what you see in the preview. Move the slider back and forth.
Prior knowledge: Topic 1 (createButton, position)`,
  "m5t2_2": `Module: 5
Topic: 2 - Sliders: color mixer
Level: 2
Boss level: No
Learning goal: Three sliders from 0 to 255 give rot, gruen and blau ("red", "green", "blue"). fill(rot, gruen, blau) mixes the color of the big circle from them. Next to each slider its name is shown, a small circle shows that single part of the color, and on the right you see the number the slider gives right now.
Task: Recreate what you see in the preview. Mix yellow, purple and white.
Prior knowledge: Level m5t2_1 (createSlider, value), module 1 (RGB colors)`,
  "m5t2_3": `Module: 5
Topic: 2 - Sliders: rocket tuning
Level: 3
Boss level: No
Learning goal: Two sliders set tempo and flamme ("speed", "flame"), the Start button sets gestartet = true ("started"). Then the rocket rises with raketeY = raketeY - tempo and the flame is as long as the slider says. When the rocket is out at the top (raketeY < -150), it stands on the launch pad again.
Task: Recreate what you see in the preview. Set the sliders and click Start. Also change the sliders during the flight.
Prior knowledge: Levels m5t2_1, m5t2_2 (sliders), module 4 (rocket launch, true / false)`,
  "m5t3_1": `Module: 5
Topic: 3 - New elements: color picker
Level: 1
Boss level: No
Learning goal: createColorPicker("#ff8800") creates a color picker with orange as the start color. farbwaehler.color() gives the chosen color, and fill() paints the fish with it (farbwaehler = "color picker"). The fish swims to the right and comes back in on the left.
Task: Recreate what you see in the preview. Then choose a color for the fish.
Prior knowledge: Topics 1 and 2 (buttons, sliders), module 2 (movement)`,
  "m5t3_2": `Module: 5
Topic: 3 - New elements: checkboxes
Level: 2
Boss level: No
Learning goal: createCheckbox("Spuren", false) creates a checkbox ("Spuren" = "trails"), without a tick at the start. schalterSpuren.checked() is true when the box is ticked. Without a tick, draw() paints the background in every frame, with a tick it does not - the circle leaves a trail. The second checkbox Bunt ("colorful") gives the circle a random color in every frame.
Task: Recreate what you see in the preview. Tick and untick Spuren and Bunt.
Prior knowledge: Level m5t3_1 (color picker), module 4 (flying circles, ||)`,
  "m5t3_3": `Module: 5
Topic: 3 - New elements: dropdown list
Level: 3
Boss level: No
Learning goal: createSelect() creates a dropdown list, auswahl.option("Zittern") adds a line ("Zittern" = "shaking"). auswahl.value() is the text of the chosen line - a chain of if, else if and else uses it to choose the movement: bouncing, shaking or flying to the mouse. The color picker from level 1 colors the circle.
Task: Recreate what you see in the preview. Try out all three movements and change the color.
Prior knowledge: Levels m5t3_1, m5t3_2 (color picker, checkboxes), module 3 (else if)`,
  "m5t4_1": `Module: 5
Topic: 4 - Paint workshop: brush
Level: 1
Boss level: No
Learning goal: background() is only in setup(), so everything you paint stays on the canvas. As long as the mouse is pressed (mouseIsPressed), draw() paints an ellipse at the mouse. The slider sets the brush size. The color depends on mouseX and mouseY.
Task: Recreate what you see in the preview. Paint while holding the mouse button and change the brush size.
Prior knowledge: Topic 2 (sliders), module 3 (mouseIsPressed), module 4 (painting with keys)`,
  "m5t4_2": `Module: 5
Topic: 4 - Paint workshop: stamps
Level: 2
Boss level: No
Learning goal: Three buttons choose the stamp: Blume, Haus or Ballon ("flower", "house", "balloon"). A click below the bar calls mousePressed() and sets a stamp at the mouse, each time in a new random color. The slider sets the size g - all parts of the stamp are calculated with g, for example ellipse(mouseX - g / 4, mouseY, g / 2, g / 2). Because background() is only in setup(), all stamps stay on the canvas.
Task: Recreate what you see in the preview. Choose a stamp, set the size and click on the canvas.
Prior knowledge: Level m5t4_1 (brush), topic 1 (buttons), module 3 (mousePressed())`,
  "m5t4_3": `Module: 5
Topic: 4 - Paint workshop: mirror painting
Level: 3
Boss level: No
Learning goal: Every dot is painted twice: at mouseX and at 800 - mouseX - as far from the right edge as the mouse is from the left one. The button Vierfach an/aus ("four times on/off") adds two more mirror images at the bottom (920 - mouseY). The color changes over time: farbe ("color") counts up by 1 in every frame and jumps back to 0 after 255.
Task: Recreate what you see in the preview. Paint on one side and turn on Vierfach.
Prior knowledge: Levels m5t4_1, m5t4_2 (brush, stamps), topic 1 (buttons)`,
  "m5t5_1": `Module: 5
Topic: 5 - Party machine (boss warm-up 1)
Level: 1
Boss level: No
Learning goal: Two sliders, two directions: reglerX gives speedX, reglerY gives speedY. The ball moves with x = x + richtungX * speedX and bounces off the edges. Because draw() paints no background, its colorful trail stays on the canvas - so you see exactly what each slider does. The Neu button ("new") paints over everything and puts the ball back in the middle.
Task: Recreate what you see in the preview. Set one slider to 0 and watch the trail. Then click Neu and try other values.
Prior knowledge: Topic 2 (sliders), topic 4 (painting without a background), module 4 (flying circles)`,
  "m5t5_2": `Module: 5
Topic: 5 - Party machine (boss warm-up 2)
Level: 2
Boss level: No
Learning goal: The Party button switches party: if it is true, it becomes false, otherwise true (if and else). In party mode the circles get new random colors in every frame. For the background, zaehler ("counter") counts the frames: when zaehler is bigger than 20, there is a new color and zaehler starts at 0 again.
Task: Recreate what you see in the preview. Turn the party on and off and change the speed.
Prior knowledge: Level m5t5_1 (movement with direction and speed), topic 1 (buttons)`,
  "m5t5_3": `Module: 5
Topic: 5 - Party machine
Level: 3 - BOSS LEVEL
Boss level: YES
Learning goal: Everything from module 5: two sliders set tempo and groesse ("speed", "size"), the button turns on the party. In party mode the background only comes every 20 frames - in between the circles leave colorful trails. The space bar gives all circles new random directions, and at the edge they bounce off in a random direction.
Task: Recreate what you see in the preview. Build your own party with the sliders, the party button and the space bar.
Prior knowledge: Everything from module 5`,
  "m6t1_1": `Module: 6
Topic: 1 - Row of circles: ten circles
Level: 1
Boss level: No
Learning goal: A for loop repeats code. for (let i = 0; i < 10; i = i + 1) { ... } has three parts: let i = 0 sets the counter i to 0. i < 10 means: repeat as long as i is smaller than 10. i = i + 1 counts up by one after every round. So the code in the curly brackets runs 10 times, and with x = 40 + i * 80 every circle is at a different place.
Task: Recreate what you see in the preview. Then change the 10 in i < 10 and the 80 in x = 40 + i * 80.
Prior knowledge: Everything from modules 1 to 5 (variables, ellipse, text)`,
  "m6t1_2": `Module: 6
Topic: 1 - Row of circles: running light
Level: 2
Boss level: No
Learning goal: Color gradient: blau = 30 + i * 25 (blau = "blue") makes the circles lighter from left to right. New is a counter: zeit = zeit + 1 (zeit = "time") counts up by one in every frame. Also new is %, the remainder of a division: aktiv = int(zeit / 10) % 10 (aktiv = "active") counts up by one every 10 frames and starts at 0 again after 9. An if inside the loop checks i == aktiv - only this circle becomes big and yellow.
Task: Recreate what you see in the preview. Then make the running light faster or slower.
Prior knowledge: Level m6t1_1 (for loop, calculating with i)`,
  "m6t1_3": `Module: 6
Topic: 1 - Row of circles: race
Level: 3
Boss level: No
Learning goal: Ten circles run a race. Like in the running light, zeit counts up by one in every frame. tempo = 1 + i * 0.5 (tempo = "speed") gives every circle its own speed: circle 0 is slow, circle 9 is fast. (zeit * tempo) % 900 grows to just below 900 and then starts at 0 again - so every circle comes back in on the left.
Task: Recreate what you see in the preview. Which circle is the fastest? Then change the 0.5 in tempo = 1 + i * 0.5.
Prior knowledge: Levels m6t1_1, m6t1_2 (loop, zeit, %)`,
  "m6t2_1": `Module: 6
Topic: 2 - Chain patterns: zigzag
Level: 1
Boss level: No
Learning goal: A pearl necklace slides to the left: x = i * 80 + verschiebung (verschiebung = "shift"), and verschiebung gets smaller in every frame. With i % 2 == 1 you find the odd i: these pearls sit at the bottom, the even ones at the top, with a line between them. The color depends on x, so every pearl turns from blue to pink on its way.
Task: Recreate what you see in the preview. Then make the zigzag taller or flatter.
Prior knowledge: Topic 1 (for loop, calculating with i)`,
  "m6t2_2": `Module: 6
Topic: 2 - Chain patterns: two directions
Level: 2
Boss level: No
Learning goal: Every chain has its own variable: kette1X ("chain 1 x") gets smaller (to the left), kette2X gets bigger (to the right). With i % 2 two colors take turns in every chain. That is why the chains now jump back by two gaps (160) - otherwise the colors would swap at the jump.
Task: Recreate what you see in the preview. Then add a third chain.
Prior knowledge: Level m6t2_1 (chain, i % 2)`,
  "m6t2_3": `Module: 6
Topic: 2 - Chain patterns: control
Level: 3
Boss level: No
Learning goal: The mouse controls the chains: tempo = (mouseX - 400) / 40 is negative left of the middle and positive on the right. Chain 1 moves with tempo, chain 2 the other way. mouseY decides how far apart the chains are. dist() measures the distance to the mouse for every circle: circles close to it get bigger, like under a magnifying glass. A click picks new colors.
Task: Recreate what you see in the preview. Move the mouse over the picture and click.
Prior knowledge: Levels m6t2_1, m6t2_2 (chains), module 3 (dist, mousePressed)`,
  "m6t3_1": `Module: 6
Topic: 3 - Target: flying rings
Level: 1
Boss level: No
Learning goal: The loop draws 10 circles on top of each other: groesse = 360 - i * 36 (groesse = "size") makes every circle 36 pixels smaller. The biggest circle has to come first, otherwise it covers all the small ones. gruen = i * 25 (gruen = "green") colors the rings from red to yellow. All circles have the center x, y - that is why the whole target flies along and bounces off the edges.
Task: Recreate what you see in the preview. What happens if you write groesse = 36 + i * 36?
Prior knowledge: Topics 1 and 2 (for loop, calculating with i), modules 2 and 3 (bouncing)`,
  "m6t3_2": `Module: 6
Topic: 3 - Target: mouse pressed
Level: 2
Boss level: No
Learning goal: mouseIsPressed is true as long as a mouse button is held down. Then abstand ("distance") gets bigger and the rings move apart, and when you let go they move together again. i % 2 is 0 for even i and 1 for odd i - so two colors take turns. While you press, the colors move through the rings, because zeit and i are part of the color calculation.
Task: Recreate what you see in the preview. Hold the mouse button down and let go again.
Prior knowledge: Level m6t3_1 (rings), topic 1 (zeit, %), topic 2 (i % 2)`,
  "m6t3_3": `Module: 6
Topic: 3 - Target: tunnel
Level: 3
Boss level: No
Learning goal: The rings move outwards: wachsen ("grow") gets bigger by tempo in every frame and jumps back after 140. 140 is exactly two rings, so you do not see the jump. Small rings slide towards the mouse, big ones stay in the middle - so you look into a tunnel. With the mouse pressed tempo gets bigger, and the space bar picks a new color.
Task: Recreate what you see in the preview. Move the mouse, hold it down and press the space bar.
Prior knowledge: Levels m6t3_1, m6t3_2 (rings, mouseIsPressed)`,
  "m6t4_1": `Module: 6
Topic: 4 - Line art: fan
Level: 1
Boss level: No
Learning goal: line(x1, y1, x2, y2) draws a line from point 1 to point 2. All 21 lines end at the top at x = i * 40, so at 0, 40, 80, ... 800. They all start at the bottom at startX - and startX moves back and forth like a ball that bounces off the edges. That is how the whole fan swings.
Task: Recreate what you see in the preview. Then change the speed and the colors.
Prior knowledge: Topics 1 to 3 (for loop, calculating with i), modules 2 and 3 (bouncing with ||)`,
  "m6t4_2": `Module: 6
Topic: 4 - Line art: to the mouse
Level: 2
Boss level: No
Learning goal: Every line uses mouseX and mouseY as its end. In one round of the loop four lines are drawn, one from each edge. The colors depend on the mouse too: rot = mouseX * 0.3 and blau = mouseY * 0.3 (rot = "red", blau = "blue"). When you move the mouse, all 84 lines turn with it and change color.
Task: Recreate what you see in the preview. Move the mouse into every corner.
Prior knowledge: Level m6t4_1 (fan), module 3 (mouseX, mouseY)`,
  "m6t4_3": `Module: 6
Topic: 4 - Line art: string art
Level: 3
Boss level: No
Learning goal: String art made of straight lines that you bend with the mouse. t = i / anzahl (anzahl = "number") grows in small steps from 0 to 1. With it, one point moves from every corner to the mouse (links = mouseX * t, links = "left") and a second point moves from the mouse to the next corner. Every line connects two of these points - together the straight lines form four curves. m and w change anzahl, f picks new colors.
Task: Recreate what you see in the preview. Bend the curves with the mouse and press m, w and f.
Prior knowledge: Levels m6t4_1, m6t4_2 (lines with i), module 4 (keyPressed, key)`,
  "m6t5_1": `Module: 6
Topic: 5 - Grid (boss warm-up 1)
Level: 1
Boss level: No
Learning goal: New: a loop inside a loop. The outer loop goes from column to column with x. For every step of x the inner loop runs all the way through and draws all circles of this column from top to bottom with y. That makes 9 times 9 = 81 circles. The color comes from x and y, the size from mouseX.
Task: Recreate what you see in the preview. Move the mouse left and right. Then change the 80 in both loops.
Prior knowledge: Topics 1 to 4 (for loops)`,
  "m6t5_2": `Module: 6
Topic: 5 - Grid (boss warm-up 2)
Level: 2
Boss level: No
Learning goal: A grid of rings: x and y go up to 830 in steps of 30, but the rings are 50 pixels big - so they overlap and form a pattern. Every ring gets three new random numbers as its color in every frame. background() is only in setup(), and the fourth number in stroke() makes the color half transparent: the colors mix, and the picture flickers calmly.
Task: Recreate what you see in the preview. Then change the 30 and the 50 and watch how the pattern changes.
Prior knowledge: Level m6t5_1 (loop inside a loop), module 2 (random)`,
  "m6t5_3": `Module: 6
Topic: 5 - Grid
Level: 3 - BOSS LEVEL
Boss level: YES
Learning goal: Everything from module 6: two loops build the grid of rings. For every ring dist(x, y, mouseX, mouseY) measures the distance to the mouse. Close rings get bigger, and the color depends on the distance: red when close, blue when far away. A click turns glitzer ("sparkle") on and off - then the rings near the mouse get random colors in every frame. The keys 1, 2 and 3 change raster ("grid"), the distance between the rings.
Task: Recreate what you see in the preview. Move the mouse over the grid, click and press 1, 2 and 3.
Prior knowledge: Everything from module 6`,
  "m7t1_1": `Module: 7
Topic: 1 - Tiles: triangles
Level: 1
Boss level: No
Learning goal: A picture made of many 80 × 80 tiles. Two loops inside each other go through all positions: x from left to right, y from top to bottom. Every tile consists of two triangles, triangle(x, y, x + 80, y, x, y + 80) is the top left half. The color comes from the position (rot = 30 + x * 0.3, blau = 30 + y * 0.3, rot = "red", blau = "blue") - this creates a color gradient over the whole picture. In the second triangle gruen2 = (zeit + x + y) % 255 (gruen = "green", zeit = "time") keeps counting, so a green stripe moves diagonally through the picture.
Task: Recreate what you see in the preview. Make the tiles 40 × 40 - remember to change every 80.
Prior knowledge: Module 6 (for loop, loop inside a loop, zeit and %)`,
  "m7t1_2": `Module: 7
Topic: 1 - Tiles: maze
Level: 2
Boss level: No
Learning goal: Every tile randomly gets one of two diagonals: richtung = random(0, 1) (richtung = "direction"), and if (richtung < 0.5) draws one of them, otherwise the other one is drawn. Together this looks like a maze. To keep the picture from flickering, randomSeed(7) is at the start of draw(): with the same starting value random() gives the same numbers in every frame. If a tile is close to the mouse (dist(x + 20, y + 20, mouseX, mouseY) < 120), richtung = 1 - richtung flips its diagonal, and the line glows yellow.
Task: Recreate what you see in the preview. Move the mouse over the maze, then change the 7 in randomSeed(7).
Prior knowledge: Level m7t1_1 (tiles), module 3 (dist)`,
  "m7t1_3": `Module: 7
Topic: 1 - Tiles: new mazes
Level: 3
Boss level: No
Learning goal: Now you decide which maze comes. Instead of randomSeed(7), randomSeed(muster) (muster = "pattern") is at the start of draw(), and a click sets muster = random(0, 1000) - new starting value, new random numbers, new maze. The keys 1, 2 and 3 set groesse ("size") to 40, 80 or 100, so loops, lines and the middle now use groesse instead of 40. The mouse rebuilds the maze like before.
Task: Recreate what you see in the preview. Click, press 1, 2 and 3, then change 120 to 250.
Prior knowledge: Levels m7t1_1, m7t1_2 (tiles, maze), module 3 (mousePressed), module 4 (keyPressed, key)`,
  "m7t2_1": `Module: 7
Topic: 2 - Disco dance floor: beat
Level: 1
Boss level: No
Learning goal: A dance floor of 100 fields that changes its colors to the beat. takt = int(zeit / 20) (takt = "beat", zeit = "time") only moves on by one every 20 frames. randomSeed(takt) makes random() return the same numbers as long as takt stays the same - so the colors stay until the next beat, even though draw() paints them again every frame. With groesse = 76 - (zeit % 20) / 2 (groesse = "size") the fields jump big on every beat and then shrink.
Task: Recreate what you see in the preview. Then change the 20 in takt and groesse to make the dance floor faster or slower.
Prior knowledge: Module 6 (loop in a loop, zeit and %), module 2 (random)`,
  "m7t2_2": `Module: 7
Topic: 2 - Disco dance floor: spotlight
Level: 2
Boss level: No
Learning goal: A spotlight follows the mouse across the dance floor. For every field dist(x, y, mouseX, mouseY) measures the distance to the mouse. if (abstand < radius) (abstand = "distance") makes the field brighter with rot = rot + 60, otherwise rot = rot * 0.25 dims it to a quarter. Two see-through circles with fill(255, 255, 200, 25) draw a soft light spot on top.
Task: Recreate what you see in the preview. Then change radius and the factor 0.25 and watch how the light changes.
Prior knowledge: Level m7t2_1 (beat with randomSeed), module 3 (dist)`,
  "m7t2_3": `Module: 7
Topic: 2 - Disco dance floor: disco desk
Level: 3
Boss level: No
Learning goal: Your disco control desk: the dance floor and the spotlight get controls. With w, k and b you choose the color scheme (schema) - an if with else if decides inside the loop which range the random colors come from, for example rot = random(200, 255) for warm (w = warm, k = kalt = "cold", b = bunt = "colorful"). The space bar sets blitz = 255 (blitz = "flash"), and a white area then gets more see-through every frame with blitz = blitz - 10. A click switches tempo (= "speed") between 20 and 10 frames per beat.
Task: Recreate what you see in the preview. Then invent your own color scheme for a new key, for example g for green.
Prior knowledge: Levels m7t2_1, m7t2_2 (beat, spotlight), module 4 (keyPressed, key)`,
  "m7t3_1": `Module: 7
Topic: 3 - Waves without sin: hopping row
Level: 1
Boss level: No
Learning goal: 20 circles hop one after another - without sin. hoehe = (zeit + i * 10) % 100 (hoehe = "height", zeit = "time") counts from 0 to 99 and then jumps back to 0. if (hoehe > 50) { hoehe = 100 - hoehe; } turns the second half around: 60 becomes 40, 90 becomes 10. So hoehe counts up to 50 and back down again. i * 10 makes every circle a bit further along than its neighbor - this creates a wave.
Task: Recreate what you see in the preview. Change i * 10 to i * 3 - what does the wave look like now?
Prior knowledge: Module 6 (for loop, zeit and %)`,
  "m7t3_2": `Module: 7
Topic: 3 - Waves without sin: color wave
Level: 2
Boss level: No
Learning goal: The same wave now controls not only the height but also size and color: groesse = 20 + hoehe (groesse = "size"), rot = 255 - hoehe * 4, gruen = hoehe * 5 (rot = "red", gruen = "green"). At the top the circles are big and turquoise, at the bottom small and pink. With i * 5 instead of i * 10 the difference between neighbors is smaller, so exactly one wave fits into the row.
Task: Recreate what you see in the preview. Swap the calculations of rot and gruen - what color are the big circles now?
Prior knowledge: Level m7t3_1 (wave with %)`,
  "m7t3_3": `Module: 7
Topic: 3 - Waves without sin: wave grid
Level: 3
Boss level: No
Learning goal: One wave for the whole grid. Two loops place 20 × 20 circles. versatz = (x + y) / 4 (versatz = "offset") is the same on every diagonal line from bottom left to top right, so the waves run diagonally through the picture. welle = (zeit + versatz) % 100 (welle = "wave") with the turnaround above 50 controls size and color. tempo = 1 + mouseX / 100 makes the waves faster the further right the mouse is. A click switches ringe ("rings"): then versatz = dist(x, y, mouseX, mouseY) / 4, and the waves run as rings towards the mouse.
Task: Recreate what you see in the preview. Change (x + y) / 4 to x / 4 - how do the waves run now?
Prior knowledge: Levels m7t3_1, m7t3_2 (wave), module 6 (loop inside a loop), module 3 (dist, mousePressed)`,
  "m7t4_1": `Module: 7
Topic: 4 - Patterns with if: four quarters
Level: 1
Boss level: No
Learning goal: A grid in which every quarter looks different. New is the nested if: first if (x < 400) asks whether the field is on the left, and inside it if (y < 400) asks whether it is at the top. That way every field ends up in exactly one of four branches and gets its own shape and color there. The counter zeit (= "time") makes all shapes pulse with puls = zeit % 60 (puls = "pulse").
Task: Recreate what you see in the preview. Then swap the shapes of two quarters.
Prior knowledge: Module 6 (loop in a loop, zeit and %), modules 2 and 3 (if, else)`,
  "m7t4_2": `Module: 7
Topic: 4 - Patterns with if: mouse zones
Level: 2
Boss level: No
Learning goal: Rings appear around the mouse. dist(x, y, mouseX, mouseY) measures the distance from every dot to the mouse. With if (abstand < 100) ... else if (abstand < 200) ... (abstand = "distance"), dots in the inner ring become big and yellow, dots in the outer ring medium-sized and brighter, and all others stay small. Inside the inner ring there is one more if: while the mouse is pressed (if (mouseIsPressed)), the dots sparkle in random colors.
Task: Recreate what you see in the preview. Then add a third ring, for example with else if (abstand < 300).
Prior knowledge: Level m7t4_1 (nested if), module 6 (loop in a loop, dist to the mouse)`,
  "m7t4_3": `Module: 7
Topic: 4 - Patterns with if: pattern switch
Level: 3
Boss level: No
Learning goal: With the keys 1, 2 and 3 you switch between stripes (x % 80 == 20), a chessboard ((x + y) % 80 == 0) and rings around the middle (int(mitte / 80) % 2 == 0, mitte = "middle"). A nested if first decides which pattern (muster) is active and then whether the field gets the second color - the variable anders (= "different", true or false) remembers that. The mouse zones from the last level work in every pattern, and a click rolls new colors.
Task: Recreate what you see in the preview. Then invent a fourth pattern for the key 4, for example horizontal stripes with y.
Prior knowledge: Levels m7t4_1, m7t4_2 (nested if, mouse zones), module 3 (mousePressed), module 4 (keyPressed)`,
  "m7t5_1": `Module: 7
Topic: 5 - String art (boss step 1)
Level: 1
Boss level: No
Learning goal: String art with two loops: the outer loop goes through every point at the top (obenX, oben = "top"), the inner loop through every point at the bottom (untenX, unten = "bottom"). line(obenX, 100, untenX, 700) connects every point at the top with every point at the bottom - 11 × 11 = 121 threads. Where the threads cross, diamond shapes appear. The color comes from both points, and gruen = (zeit + obenX + untenX) % 255 (zeit = "time") lets a stripe of light move through the net. The fourth number in stroke(rot, gruen, blau, 180) makes the threads slightly see-through.
Task: Recreate what you see in the preview. Change the step of the inner loop from 80 to 40 - what happens to the net?
Prior knowledge: Module 6 (loop inside a loop, line art, zeit and %)`,
  "m7t5_2": `Module: 7
Topic: 5 - String art (boss step 2)
Level: 2
Boss level: No
Learning goal: The net dances. versatz ("offset") moves back and forth between -200 and 200 with tempo ("speed") and bounces at the limits like a ball. At the top versatz is added (x1 = obenX + versatz), at the bottom it is subtracted (x2 = untenX - versatz). That is why the points at the top slide right and the points at the bottom slide left, and the whole net turns back and forth. gruen ("green") also depends on versatz, so the color changes too.
Task: Recreate what you see in the preview. Then change the 200 and the tempo.
Prior knowledge: Level m7t5_1 (thread net), modules 2 and 3 (bouncing with ||)`,
  "m7t5_3": `Module: 7
Topic: 5 - String art
Level: 3 - BOSS LEVEL
Boss level: YES
Learning goal: The dancing net glows where the mouse is. t = (mouseY - 100) / 600 tells how far the mouse is from the top row (0) to the bottom row (1). fadenX = x1 + (x2 - x1) * t (faden = "thread") is the spot where a thread passes at the height of the mouse. A nested if checks the distance: below 40 the thread glows in the glow color, below 10 it even turns white. m and w change anzahl ("number"), the space bar turns the dancing on and off, a click rolls a new glow color (leucht = "glow").
Task: Recreate what you see in the preview. Move the mouse through the net, press m, w and the space bar, and click.
Prior knowledge: Everything from module 7`
};
