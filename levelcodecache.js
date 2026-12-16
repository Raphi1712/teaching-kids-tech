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
  Lernziel:       Zwei Kreise mit eigenen Variablen: Spieler 1 steuert mit W A S D (x1, y1), Spieler 2 mit den Pfeiltasten (x2, y2). keyIsDown() erkennt mehrere Tasten gleichzeitig, darum können beide zugleich fahren.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Spielt zu zweit: einer mit W A S D, einer mit den Pfeiltasten.
  Benoetiges Vorwissen: Level m4t4_1 (W A S D)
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
  Lernziel:       Drei Knöpfe, drei eigene Funktionen: Jede setzt die Variable form auf einen Text, z. B. form = "rechteck", und würfelt eine neue Farbe. In draw() entscheidet eine Kette aus if, else if und else, welche Form an der Maus gezeichnet wird.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Wähle mit den Knöpfen eine Form und bewege die Maus.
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
  Lernziel:       Drei Regler von 0 bis 255 liefern rot, gruen und blau. fill(rot, gruen, blau) mischt daraus die Farbe des großen Kreises. Neben jedem Regler zeigt text() die Zahl und ein kleiner Kreis den einzelnen Farbanteil.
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
  Thema:          3 - Zeit: Blinklicht
  Level:          1
  Boss-Level:     Nein
  Lernziel:       frameCount zählt die Bilder seit dem Start: etwa 60 pro Sekunde. % ist der Rest beim Teilen: frameCount % 60 läuft immer wieder von 0 bis 59. Mit if (frameCount % 60 < 30) ist das Licht eine halbe Sekunde an und eine halbe Sekunde aus.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Beobachte die Zahlen oben und die beiden Lichter.
  Benoetiges Vorwissen: Modul 3 (if, else)
  =============================================
 
`,
  "m5t3_2": ` 
  =============================================
  Modul:          5
  Thema:          3 - Zeit: Ampel
  Level:          2
  Boss-Level:     Nein
  Lernziel:       zeit = frameCount % 300 zählt von 0 bis 299 und beginnt dann neu. Eine Kette aus else if teilt die Zeit auf: unter 120 rot, dann gelb, dann grün und wieder gelb. Das Auto fährt bei Grün - oder wenn es nicht direkt vor der Haltelinie steht (||).
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Beobachte, wann das Auto anhält.
  Benoetiges Vorwissen: Level m5t3_1 (frameCount, %), Modul 3 (else if, ||)
  =============================================
 
`,
  "m5t3_3": ` 
  =============================================
  Modul:          5
  Thema:          3 - Zeit: Countdown
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Alle 60 Bilder, also jede Sekunde, wird zahl um 1 kleiner: if (frameCount % 60 == 0 && zahl > 0). Bei 0 startet die Rakete und die Flamme flackert. Die Sterne blinken mit frameCount % 40. Der Knopf Neustart setzt zahl und raketeY zurück.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Warte bis 0 und klicke dann auf Neustart.
  Benoetiges Vorwissen: Level m5t3_1, m5t3_2 (frameCount, %), Thema 1 (Knöpfe)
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
  Thema:          4 - Mal-Werkstatt: Farbknöpfe
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Die Knöpfe Rot, Gelb und Blau setzen rot, gruen und blau, Zufall würfelt eine Farbe. Der Knopf Loeschen ruft loeschen() auf: background() malt alles zu und das Bild ist wieder leer. Die Leiste oben zeigt den Pinsel in der aktuellen Farbe und Größe.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Male ein Bild in mehreren Farben und lösche es danach.
  Benoetiges Vorwissen: Level m5t4_1 (Pinsel), Thema 1 (Knöpfe)
  =============================================
 
`,
  "m5t4_3": ` 
  =============================================
  Modul:          5
  Thema:          4 - Mal-Werkstatt: Spiegel-Malen
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Jeder Punkt wird zweimal gemalt: bei mouseX und bei 800 - mouseX - so weit vom rechten Rand weg wie die Maus vom linken. Der Knopf Vierfach an/aus schaltet zwei weitere Spiegelbilder unten dazu (920 - mouseY). Die Farbe wechselt mit der Zeit, weil frameCount % 255 immer wieder von 0 bis 254 läuft.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Male auf einer Seite und schalte Vierfach an.
  Benoetiges Vorwissen: Level m5t4_1, m5t4_2 (Pinsel, Loeschen), Thema 3 (frameCount, %)
  =============================================
 
`,
  "m5t5_1": ` 
  =============================================
  Modul:          5
  Thema:          5 - Party-Maschine (Boss-Vorstufe 1)
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Zwei Kreise fliegen durchs Bild: x1 = x1 + richtungX1 * tempo. Die Richtung bestimmt, wohin der Kreis fliegt, der Regler bestimmt tempo. Am Rand zeigt die Richtung wieder ins Bild, z. B. if (x1 > 740) { richtungX1 = -1; }. Bei tempo 0 steht alles still.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Schiebe den Regler ganz nach links und ganz nach rechts.
  Benoetiges Vorwissen: Thema 2 (Regler), Modul 4 (Fliegende Kreise)
  =============================================
 
`,
  "m5t5_2": ` 
  =============================================
  Modul:          5
  Thema:          5 - Party-Maschine (Boss-Vorstufe 2)
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Der Knopf Party schaltet party um: Ist sie true, wird sie false, sonst true (if und else). Im Party-Modus bekommen die Kreise jedes Bild neue Zufallsfarben, der Hintergrund alle 20 Bilder (frameCount % 20 == 0).
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Schalte die Party an und aus und ändere das Tempo.
  Benoetiges Vorwissen: Level m5t5_1 (Kreise mit Regler), Thema 3 (frameCount, %)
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
  Thema:          1 - Kreisreihe: wachsende Kreise
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Mit i kannst du in jeder Rechnung arbeiten: groesse = 20 + i * 6 macht jeden Kreis 6 Pixel größer als den davor, y = 600 - i * 45 schiebt ihn ein Stück nach oben. So entsteht eine Treppe aus Kreisen.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Probiere danach andere Zahlen statt 6 und 45 aus.
  Benoetiges Vorwissen: Level m6t1_1 (for-Schleife)
  =============================================
 
`,
  "m6t1_3": ` 
  =============================================
  Modul:          6
  Thema:          1 - Kreisreihe: Lauflicht
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Farbverlauf: blau = 30 + i * 25 macht die Kreise von links nach rechts heller. aktiv = int(frameCount / 10) % 10 zählt alle 10 Bilder eins weiter und beginnt nach 9 wieder bei 0. Ein if in der Schleife prüft i == aktiv - nur dieser Kreis wird groß und gelb.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Mach das Lauflicht danach schneller oder langsamer.
  Benoetiges Vorwissen: Level m6t1_1, m6t1_2 (Schleife, Rechnen mit i), frameCount und %
  =============================================
 
`,
  "m6t2_1": ` 
  =============================================
  Modul:          6
  Thema:          2 - Zielscheibe: Ringe
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Die Schleife zeichnet 10 Kreise übereinander in die Mitte. groesse = 700 - i * 70 macht jeden Kreis 70 Pixel kleiner. Der größte Kreis muss zuerst kommen, sonst verdeckt er alle kleinen. gruen = i * 25 färbt die Ringe von Rot nach Gelb.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Was passiert, wenn du groesse = 70 + i * 70 schreibst?
  Benoetiges Vorwissen: Thema 1 (for-Schleife, Rechnen mit i)
  =============================================
 
`,
  "m6t2_2": ` 
  =============================================
  Modul:          6
  Thema:          2 - Zielscheibe: Muster
  Level:          2
  Boss-Level:     Nein
  Lernziel:       i % 2 ist der Rest beim Teilen durch 2: 0 bei geraden Zahlen (0, 2, 4, ...), 1 bei ungeraden. Mit if (i % 2 == 0) bekommen die geraden Ringe die Farbe, die ungeraden werden weiß. Ein Mausklick wählt mit random() eine neue Farbe.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Klicke mehrmals in das Bild.
  Benoetiges Vorwissen: Level m6t2_1 (Ringe), Modul 3 (mousePressed)
  =============================================
 
`,
  "m6t2_3": ` 
  =============================================
  Modul:          6
  Thema:          2 - Zielscheibe: pulsierende Ringe
  Level:          3
  Boss-Level:     Nein
  Lernziel:       wachsen = frameCount * 2 % 140 zählt von 0 bis 138 und springt dann wieder auf 0. Jeder Ring wird um wachsen größer: groesse = 700 - i * 70 + wachsen. Nach 140 Pixeln ist jeder Ring so groß wie der Ring zwei Plätze weiter außen - darum sieht man den Sprung nicht, und die Ringe wandern endlos nach außen.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Klicke für eine neue Farbe. Was passiert, wenn du % 140 in % 70 änderst?
  Benoetiges Vorwissen: Level m6t2_1, m6t2_2 (Ringe, Muster), frameCount und %
  =============================================
 
`,
  "m6t3_1": ` 
  =============================================
  Modul:          6
  Thema:          3 - Sternenhimmel: hundert Sterne
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Die Schleife läuft 100 Mal und setzt jeden Stern mit random() an eine zufällige Stelle. Weil draw() immer wieder läuft, würden die Sterne ständig springen. randomSeed(42) am Anfang von draw() sorgt dafür, dass random() bei jedem Bild dieselben Zahlen liefert - so bleiben die Sterne stehen. groesse = 3 + i % 4 * 2 ergibt vier Sterngrößen.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Lösche danach randomSeed(42) und schau, was passiert. Probiere auch eine andere Zahl als 42.
  Benoetiges Vorwissen: Thema 1 und 2 (for-Schleife, %), Modul 2 (random)
  =============================================
 
`,
  "m6t3_2": ` 
  =============================================
  Modul:          6
  Thema:          3 - Sternenhimmel: Funkeln
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Jeder Stern bekommt eine zufällige Größe (random(2, 6)). Zufälliges Funkeln geht nicht, weil randomSeed() bei jedem Bild dieselben Zahlen liefert. Darum rechnet funkeln = (frameCount + i * 7) % 60: Durch i * 7 ist der Wert bei jedem Stern anders. Ist funkeln kleiner als 8, wird der Stern kurz groß und gelb - so funkeln die Sterne nacheinander.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Ändere danach die 7 und die 60 und beobachte das Funkeln.
  Benoetiges Vorwissen: Level m6t3_1 (randomSeed)
  =============================================
 
`,
  "m6t3_3": ` 
  =============================================
  Modul:          6
  Thema:          3 - Sternenhimmel: Raketenflug
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Die Rakete aus Modul 4 fliegt durch den Sternenhimmel. tempo = 1 + i % 3 gibt jedem Stern das Tempo 1, 2 oder 3. y = (random(0, 800) + frameCount * tempo) % 800 lässt die Sterne nach unten ziehen, und % 800 bringt sie unten raus wieder oben rein. Schnelle Sterne sind größer - so wirken sie näher.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Fliege mit den Pfeiltasten durch die Sterne.
  Benoetiges Vorwissen: Level m6t3_1, m6t3_2, Modul 4 (Rakete, keyIsDown)
  =============================================
 
`,
  "m6t4_1": ` 
  =============================================
  Modul:          6
  Thema:          4 - Linien-Kunst: Fächer
  Level:          1
  Boss-Level:     Nein
  Lernziel:       line(x1, y1, x2, y2) zeichnet eine Linie von Punkt 1 nach Punkt 2. Alle 21 Linien starten unten in der Mitte bei x = 400 und y = 760. Ihr Ende liegt oben bei x = i * 40, also bei 0, 40, 80, ... 800. Der Farbverlauf kommt von rot = 255 - i * 12 und blau = i * 12.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Lass danach alle Linien oben links in der Ecke starten.
  Benoetiges Vorwissen: Thema 1 (for-Schleife, Rechnen mit i), Modul 1 (line, stroke)
  =============================================
 
`,
  "m6t4_2": ` 
  =============================================
  Modul:          6
  Thema:          4 - Linien-Kunst: zur Maus
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Statt eines festen Punkts benutzt jede Linie mouseX und mouseY als Ende. In einem Durchgang der Schleife werden zwei Linien gezeichnet: eine vom oberen Rand und eine vom unteren Rand. Bewegst du die Maus, drehen sich alle 42 Linien mit.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Bewege die Maus über das Bild.
  Benoetiges Vorwissen: Level m6t4_1 (Fächer), Modul 3 (mouseX, mouseY)
  =============================================
 
`,
  "m6t4_3": ` 
  =============================================
  Modul:          6
  Thema:          4 - Linien-Kunst: Fadenbild
  Level:          3
  Boss-Level:     Nein
  Lernziel:       Bei einem Fadenbild verbindet jede gerade Linie einen Punkt auf einem Rand mit einem Punkt auf dem nächsten Rand: line(0, a, a, 800) geht vom linken zum unteren Rand. Wächst a, rutscht ein Ende nach unten und das andere nach rechts - zusammen ergeben die geraden Linien eine Kurve. Vier solche Linien pro Durchgang füllen alle vier Ecken. rot = (i * 12 + frameCount * 2) % 255 lässt die Farben wandern.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Nimm danach 41 Linien mit 20 Pixeln Abstand statt 21 Linien mit 40 Pixeln.
  Benoetiges Vorwissen: Level m6t4_1, m6t4_2 (Linien mit i), frameCount und %
  =============================================
 
`,
  "m6t5_1": ` 
  =============================================
  Modul:          6
  Thema:          5 - Stadt bei Nacht (Boss-Vorstufe 1)
  Level:          1
  Boss-Level:     Nein
  Lernziel:       Die Schleife baut 8 Häuser nebeneinander: x = 5 + i * 100. Jedes Haus bekommt mit random() eine eigene Höhe und Farbe. Damit die Häuser nicht bei jedem Bild springen, steht randomSeed(7) vor der Schleife. Die Fenster werden von x und y aus berechnet, darum sitzen sie in jedem Haus oben.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Probiere andere Zahlen in randomSeed() aus - jede Zahl baut eine andere Stadt.
  Benoetiges Vorwissen: Thema 1 (Rechnen mit i), Thema 3 (randomSeed)
  =============================================
 
`,
  "m6t5_2": ` 
  =============================================
  Modul:          6
  Thema:          5 - Stadt bei Nacht (Boss-Vorstufe 2)
  Level:          2
  Boss-Level:     Nein
  Lernziel:       Eine zweite Schleife zeichnet 80 Sterne, dazu kommt ein Mond: Ein Kreis in Himmelfarbe macht aus dem gelben Kreis eine Sichel. Weil die Sterne auch random() benutzen, steht vor den Häusern noch einmal randomSeed(7) - so sieht die Stadt aus wie in Level 1. licht = int(frameCount / 60) zählt jede Sekunde eins weiter, und if ((i + licht) % 3 == 0) schaltet in jedem dritten Haus das Licht aus.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Warte ein paar Sekunden und schau auf die Fenster.
  Benoetiges Vorwissen: Level m6t5_1 (Häuserreihe), Thema 3 (Sterne)
  =============================================
 
`,
  "m6t5_3": ` 
  =============================================
  Modul:          6
  Thema:          5 - Stadt bei Nacht
  Level:          3 - BOSS-LEVEL
  Boss-Level:     JA
  Lernziel:       Alles aus Modul 6: Der Regler (createSlider) bestimmt mit hell die Himmelsfarbe. Ist hell kleiner als 120, ist es Nacht: Sterne, Mond, Licht in den Fenstern und Scheinwerfer. Sonst scheint die Sonne. Vier Autos fahren ohne eigene Variablen: x = (frameCount * 3 + i * 250) % 1000 - 100 berechnet die Position aus i und frameCount. Gerade i fahren unten nach rechts, ungerade i oben nach links.
  Arbeitsauftrag:  Rekreire, was du in der Vorschau siehst. Schiebe den Regler zwischen Tag und Nacht hin und her.
  Benoetiges Vorwissen: Alles aus Modul 6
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
Learning goal: Two circles with their own variables: player 1 steers with W A S D (x1, y1), player 2 with the arrow keys (x2, y2). keyIsDown() detects several keys at the same time, so both can move at once.
Task: Recreate what you see in the preview. Play together: one with W A S D, one with the arrow keys.
Prior knowledge: Level m4t4_1 (W A S D)`,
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
Learning goal: Three buttons, three functions of your own: each one sets the variable form ("shape") to a text, for example form = "rechteck" ("rectangle"), and picks a new color. In draw() a chain of if, else if and else decides which shape is drawn at the mouse.
Task: Recreate what you see in the preview. Choose a shape with the buttons and move the mouse.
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
Learning goal: Three sliders from 0 to 255 give rot, gruen and blau ("red", "green", "blue"). fill(rot, gruen, blau) mixes the color of the big circle from them. Next to each slider, text() shows the number and a small circle shows that single part of the color.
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
Topic: 3 - Time: blinking light
Level: 1
Boss level: No
Learning goal: frameCount counts the frames since the start: about 60 per second. % is the remainder of a division: frameCount % 60 runs from 0 to 59 again and again. With if (frameCount % 60 < 30) the light is on for half a second and off for half a second.
Task: Recreate what you see in the preview. Watch the numbers at the top and the two lights.
Prior knowledge: Module 3 (if, else)`,
  "m5t3_2": `Module: 5
Topic: 3 - Time: traffic light
Level: 2
Boss level: No
Learning goal: zeit = frameCount % 300 (zeit = "time") counts from 0 to 299 and then starts again. A chain of else if splits up the time: below 120 red, then yellow, then green and yellow again. The car drives on green - or when it is not right in front of the stop line (||).
Task: Recreate what you see in the preview. Watch when the car stops.
Prior knowledge: Level m5t3_1 (frameCount, %), module 3 (else if, ||)`,
  "m5t3_3": `Module: 5
Topic: 3 - Time: countdown
Level: 3
Boss level: No
Learning goal: Every 60 frames, so every second, zahl ("number") gets 1 smaller: if (frameCount % 60 == 0 && zahl > 0). At 0 the rocket launches and the flame flickers. The stars blink with frameCount % 40. The Neustart button ("restart") resets zahl and raketeY.
Task: Recreate what you see in the preview. Wait until 0 and then click Neustart.
Prior knowledge: Levels m5t3_1, m5t3_2 (frameCount, %), topic 1 (buttons)`,
  "m5t4_1": `Module: 5
Topic: 4 - Paint workshop: brush
Level: 1
Boss level: No
Learning goal: background() is only in setup(), so everything you paint stays on the canvas. As long as the mouse is pressed (mouseIsPressed), draw() paints an ellipse at the mouse. The slider sets the brush size. The color depends on mouseX and mouseY.
Task: Recreate what you see in the preview. Paint while holding the mouse button and change the brush size.
Prior knowledge: Topic 2 (sliders), module 3 (mouseIsPressed), module 4 (painting with keys)`,
  "m5t4_2": `Module: 5
Topic: 4 - Paint workshop: color buttons
Level: 2
Boss level: No
Learning goal: The buttons Rot, Gelb and Blau ("red", "yellow", "blue") set rot, gruen and blau, Zufall ("random") picks a random color. The Loeschen button ("clear") calls loeschen(): background() paints over everything and the picture is empty again. The bar at the top shows the brush in the current color and size.
Task: Recreate what you see in the preview. Paint a picture in several colors and then clear it.
Prior knowledge: Level m5t4_1 (brush), topic 1 (buttons)`,
  "m5t4_3": `Module: 5
Topic: 4 - Paint workshop: mirror painting
Level: 3
Boss level: No
Learning goal: Every dot is painted twice: at mouseX and at 800 - mouseX - as far from the right edge as the mouse is from the left one. The button Vierfach an/aus ("four times on/off") adds two more mirror images at the bottom (920 - mouseY). The color changes over time because frameCount % 255 runs from 0 to 254 again and again.
Task: Recreate what you see in the preview. Paint on one side and turn on Vierfach.
Prior knowledge: Levels m5t4_1, m5t4_2 (brush, clearing), topic 3 (frameCount, %)`,
  "m5t5_1": `Module: 5
Topic: 5 - Party machine (boss warm-up 1)
Level: 1
Boss level: No
Learning goal: Two circles fly across the canvas: x1 = x1 + richtungX1 * tempo. The direction, richtung, decides where the circle flies, the slider decides tempo ("speed"). At the edge, the direction points back into the canvas, for example if (x1 > 740) { richtungX1 = -1; }. At tempo 0 everything stands still.
Task: Recreate what you see in the preview. Move the slider all the way to the left and all the way to the right.
Prior knowledge: Topic 2 (sliders), module 4 (flying circles)`,
  "m5t5_2": `Module: 5
Topic: 5 - Party machine (boss warm-up 2)
Level: 2
Boss level: No
Learning goal: The Party button switches party: if it is true, it becomes false, otherwise true (if and else). In party mode the circles get new random colors in every frame, the background every 20 frames (frameCount % 20 == 0).
Task: Recreate what you see in the preview. Turn the party on and off and change the speed.
Prior knowledge: Level m5t5_1 (circles with slider), topic 3 (frameCount, %)`,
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
Topic: 1 - Row of circles: growing circles
Level: 2
Boss level: No
Learning goal: You can use i in any calculation: groesse = 20 + i * 6 (groesse = "size") makes every circle 6 pixels bigger than the one before, and y = 600 - i * 45 moves it up a bit. This creates a staircase of circles.
Task: Recreate what you see in the preview. Then try other numbers instead of 6 and 45.
Prior knowledge: Level m6t1_1 (for loop)`,
  "m6t1_3": `Module: 6
Topic: 1 - Row of circles: running light
Level: 3
Boss level: No
Learning goal: Color gradient: blau = 30 + i * 25 (blau = "blue") makes the circles lighter from left to right. aktiv = int(frameCount / 10) % 10 (aktiv = "active") counts up by one every 10 frames and starts at 0 again after 9. An if inside the loop checks i == aktiv - only this circle becomes big and yellow.
Task: Recreate what you see in the preview. Then make the running light faster or slower.
Prior knowledge: Levels m6t1_1, m6t1_2 (loop, calculating with i), frameCount and %`,
  "m6t2_1": `Module: 6
Topic: 2 - Target: rings
Level: 1
Boss level: No
Learning goal: The loop draws 10 circles on top of each other in the middle. groesse = 700 - i * 70 makes every circle 70 pixels smaller. The biggest circle has to come first, otherwise it covers all the small ones. gruen = i * 25 (gruen = "green") colors the rings from red to yellow.
Task: Recreate what you see in the preview. What happens if you write groesse = 70 + i * 70?
Prior knowledge: Topic 1 (for loop, calculating with i)`,
  "m6t2_2": `Module: 6
Topic: 2 - Target: pattern
Level: 2
Boss level: No
Learning goal: i % 2 is the remainder when dividing by 2: 0 for even numbers (0, 2, 4, ...), 1 for odd ones. With if (i % 2 == 0) the even rings get the color and the odd ones become white. A mouse click picks a new color with random().
Task: Recreate what you see in the preview. Click into the picture several times.
Prior knowledge: Level m6t2_1 (rings), module 3 (mousePressed)`,
  "m6t2_3": `Module: 6
Topic: 2 - Target: pulsing rings
Level: 3
Boss level: No
Learning goal: wachsen = frameCount * 2 % 140 (wachsen = "grow") counts from 0 to 138 and then jumps back to 0. Every ring gets bigger by wachsen: groesse = 700 - i * 70 + wachsen. After 140 pixels every ring is as big as the ring two places further out - that is why you do not see the jump, and the rings move outwards forever.
Task: Recreate what you see in the preview. Click for a new color. What happens if you change % 140 to % 70?
Prior knowledge: Levels m6t2_1, m6t2_2 (rings, pattern), frameCount and %`,
  "m6t3_1": `Module: 6
Topic: 3 - Starry sky: a hundred stars
Level: 1
Boss level: No
Learning goal: The loop runs 100 times and puts every star at a random place with random(). Because draw() runs again and again, the stars would jump all the time. randomSeed(42) at the beginning of draw() makes random() give the same numbers in every frame - so the stars stay where they are. groesse = 3 + i % 4 * 2 gives four star sizes.
Task: Recreate what you see in the preview. Then delete randomSeed(42) and see what happens. Also try a different number than 42.
Prior knowledge: Topics 1 and 2 (for loop, %), module 2 (random)`,
  "m6t3_2": `Module: 6
Topic: 3 - Starry sky: twinkling
Level: 2
Boss level: No
Learning goal: Every star gets a random size (random(2, 6)). Random twinkling does not work, because randomSeed() gives the same numbers in every frame. That is why funkeln = (frameCount + i * 7) % 60 (funkeln = "twinkle") is calculated: because of i * 7 the value is different for every star. If funkeln is smaller than 8, the star becomes big and yellow for a moment - so the stars twinkle one after the other.
Task: Recreate what you see in the preview. Then change the 7 and the 60 and watch the twinkling.
Prior knowledge: Level m6t3_1 (randomSeed)`,
  "m6t3_3": `Module: 6
Topic: 3 - Starry sky: rocket flight
Level: 3
Boss level: No
Learning goal: The rocket from module 4 flies through the starry sky. tempo = 1 + i % 3 (tempo = "speed") gives every star the speed 1, 2 or 3. y = (random(0, 800) + frameCount * tempo) % 800 makes the stars move down, and % 800 brings them back in at the top when they leave the bottom. Fast stars are bigger - so they look closer.
Task: Recreate what you see in the preview. Fly through the stars with the arrow keys.
Prior knowledge: Levels m6t3_1, m6t3_2, module 4 (rocket, keyIsDown)`,
  "m6t4_1": `Module: 6
Topic: 4 - Line art: fan
Level: 1
Boss level: No
Learning goal: line(x1, y1, x2, y2) draws a line from point 1 to point 2. All 21 lines start at the bottom in the middle at x = 400 and y = 760. Their end is at the top at x = i * 40, so at 0, 40, 80, ... 800. The color gradient comes from rot = 255 - i * 12 and blau = i * 12 (rot = "red", blau = "blue").
Task: Recreate what you see in the preview. Then let all lines start in the top left corner.
Prior knowledge: Topic 1 (for loop, calculating with i), module 1 (line, stroke)`,
  "m6t4_2": `Module: 6
Topic: 4 - Line art: to the mouse
Level: 2
Boss level: No
Learning goal: Instead of a fixed point, every line uses mouseX and mouseY as its end. In one round of the loop two lines are drawn: one from the top edge and one from the bottom edge. When you move the mouse, all 42 lines turn with it.
Task: Recreate what you see in the preview. Move the mouse over the picture.
Prior knowledge: Level m6t4_1 (fan), module 3 (mouseX, mouseY)`,
  "m6t4_3": `Module: 6
Topic: 4 - Line art: string art
Level: 3
Boss level: No
Learning goal: In string art every straight line connects a point on one edge with a point on the next edge: line(0, a, a, 800) goes from the left edge to the bottom edge. When a grows, one end slides down and the other one slides right - together the straight lines form a curve. Four such lines per round fill all four corners. rot = (i * 12 + frameCount * 2) % 255 makes the colors move.
Task: Recreate what you see in the preview. Then use 41 lines 20 pixels apart instead of 21 lines 40 pixels apart.
Prior knowledge: Levels m6t4_1, m6t4_2 (lines with i), frameCount and %`,
  "m6t5_1": `Module: 6
Topic: 5 - City at night (boss warm-up 1)
Level: 1
Boss level: No
Learning goal: The loop builds 8 houses next to each other: x = 5 + i * 100. Every house gets its own height and color with random(). So that the houses do not jump in every frame, randomSeed(7) comes before the loop. The windows are calculated from x and y, so they sit at the top of every house.
Task: Recreate what you see in the preview. Try other numbers in randomSeed() - every number builds a different city.
Prior knowledge: Topic 1 (calculating with i), topic 3 (randomSeed)`,
  "m6t5_2": `Module: 6
Topic: 5 - City at night (boss warm-up 2)
Level: 2
Boss level: No
Learning goal: A second loop draws 80 stars, and a moon is added: a circle in the sky color turns the yellow circle into a crescent. Because the stars also use random(), randomSeed(7) comes once more before the houses - so the city looks like in level 1. licht = int(frameCount / 60) (licht = "light") counts up by one every second, and if ((i + licht) % 3 == 0) switches off the light in every third house.
Task: Recreate what you see in the preview. Wait a few seconds and watch the windows.
Prior knowledge: Level m6t5_1 (row of houses), topic 3 (stars)`,
  "m6t5_3": `Module: 6
Topic: 5 - City at night
Level: 3 - BOSS LEVEL
Boss level: YES
Learning goal: Everything from module 6: the slider (createSlider) sets the sky color with hell ("bright"). If hell is smaller than 120, it is night: stars, moon, lights in the windows and headlights. Otherwise the sun is shining. Four cars drive without their own variables: x = (frameCount * 3 + i * 250) % 1000 - 100 calculates the position from i and frameCount. Even i drive right on the lower lane, odd i drive left on the upper lane.
Task: Recreate what you see in the preview. Move the slider back and forth between day and night.
Prior knowledge: Everything from module 6`
};
