let levelSolutionCache = {
  // === MODUL 1 ===
  "m1t1_1": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(250,0,0);
  }
`,
  "m1t1_2": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(80);
  fill(255, 220, 0);
  ellipse(400, 400, 250, 250);
  }
`,
  "m1t1_3": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(180, 220, 255);
  fill(255, 220, 0);
  circle(120, 120, 100);
  fill(255, 120, 40);
  rect(0, 610, 800, 190);
  fill(40, 40, 60);
  textSize(64);
  text("Hallo, p5!", 220, 210);
  }
`,
  "m1t2_1": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(245);
  fill(255, 0, 0);
  rect(90, 250, 180, 300);
  fill(0, 255, 0);
  rect(310, 250, 180, 300);
  fill(0, 0, 255);
  rect(530, 250, 180, 300);
  }
`,
  "m1t2_2": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(40);
  fill(255, 255, 0);
  ellipse(200, 280, 200, 200);
  fill(255, 0, 255);
  ellipse(400, 280, 200, 200);
  fill(0, 255, 255);
  ellipse(600, 280, 200, 200);
  fill(255, 150, 0);
  ellipse(200, 520, 200, 200);
  fill(140, 70, 200);
  ellipse(400, 520, 200, 200);
  fill(255, 255, 255);
  ellipse(600, 520, 200, 200);
  }
`,
  "m1t2_3": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  fill(40, 120, 70);
  rect(0, 540, 800, 260);
  fill(120, 80, 180);
  triangle(90, 560, 280, 260, 470, 560);
  fill(80, 140, 220);
  triangle(330, 560, 520, 220, 710, 560);
  fill(255, 170, 0);
  rect(360, 430, 80, 110);
  fill(255, 230, 120);
  rect(390, 460, 20, 35);
  }
`,
  "m1t3_1": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(230, 245, 255);
  fill(255, 220, 0);
  ellipse(120, 120, 90, 90);
  fill(255, 255, 255);
  ellipse(300, 140, 140, 70);
  ellipse(360, 140, 120, 65);
  fill(80, 180, 90);
  rect(0, 620, 800, 180);
  fill(220, 80, 60);
  rect(120, 460, 150, 160);
  fill(150, 90, 40);
  triangle(100, 460, 195, 390, 290, 460);
  }
`,
  "m1t3_2": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(180, 225, 255);
  fill(90, 180, 90);
  rect(0, 590, 800, 210);
  fill(255, 210, 0);
  ellipse(700, 120, 110, 110);
  fill(205, 70, 55);
  rect(280, 370, 260, 220);
  fill(145, 80, 35);
  triangle(250, 370, 410, 250, 570, 370);
  fill(100, 65, 35);
  rect(390, 470, 70, 120);
  fill(190, 235, 255);
  rect(320, 430, 55, 55);
  rect(445, 430, 55, 55);
  }
`,
  "m1t3_3": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(165, 220, 255);
  fill(85, 175, 90);
  rect(0, 580, 800, 220);
  fill(255, 215, 0);
  ellipse(90, 95, 85, 85);
  fill(255, 255, 255);
  ellipse(210, 120, 110, 58);
  ellipse(260, 120, 95, 54);
  fill(210, 70, 55);
  rect(260, 390, 300, 200);
  fill(150, 85, 35);
  triangle(230, 390, 410, 255, 590, 390);
  fill(120, 70, 30);
  rect(385, 485, 70, 105);
  fill(235, 245, 255);
  rect(305, 440, 55, 55);
  rect(460, 440, 55, 55);
  fill(240, 200, 90);
  rect(600, 470, 140, 120);
  fill(120, 60, 140);
  triangle(585, 470, 670, 400, 755, 470);
  fill(120, 70, 30);
  rect(650, 525, 40, 65);
  }
`,
  "m1t4_1": `let x = 300;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(40, 60, 110);
  fill(240, 245, 255);
  rect(0, 600, 800, 200);
  ellipse(x, 520, 220, 220);
  ellipse(x, 360, 160, 160);
  ellipse(x, 240, 110, 110);
  fill(20, 20, 20);
  ellipse(x - 20, 225, 12, 12);
  ellipse(x + 20, 225, 12, 12);
  fill(255, 140, 0);
  triangle(x, 240, x, 252, x + 45, 246);
}
`,
  "m1t4_2": `let x = 400;
let y = 520;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(40, 60, 110);
  fill(250, 245, 200);
  ellipse(660, 120, 90, 90);
  fill(240, 245, 255);
  rect(0, 600, 800, 200);
  ellipse(x, y, 220, 220);
  ellipse(x, y - 160, 160, 160);
  ellipse(x, y - 280, 110, 110);
  fill(20, 20, 20);
  ellipse(x - 20, y - 295, 12, 12);
  ellipse(x + 20, y - 295, 12, 12);
  ellipse(x, y - 180, 14, 14);
  ellipse(x, y - 140, 14, 14);
  rect(x - 45, y - 345, 90, 15);
  rect(x - 30, y - 400, 60, 55);
  fill(255, 140, 0);
  triangle(x, y - 280, x, y - 268, x + 45, y - 274);
}
`,
  "m1t4_3": `let x = 400;
let y = 540;
let groesse = 200;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(40, 60, 110);
  fill(250, 245, 200);
  ellipse(660, 120, 90, 90);
  fill(240, 245, 255);
  rect(0, 600, 800, 200);
  ellipse(x, y, groesse, groesse);
  ellipse(x, y - groesse * 0.75, groesse * 0.75, groesse * 0.75);
  ellipse(x, y - groesse * 1.3, groesse * 0.5, groesse * 0.5);
  fill(220, 40, 40);
  rect(x - groesse * 0.3, y - groesse * 1.1, groesse * 0.6, groesse * 0.1);
  fill(20, 20, 20);
  ellipse(x - groesse * 0.1, y - groesse * 1.35, groesse * 0.06, groesse * 0.06);
  ellipse(x + groesse * 0.1, y - groesse * 1.35, groesse * 0.06, groesse * 0.06);
  fill(255, 140, 0);
  triangle(x, y - groesse * 1.3, x, y - groesse * 1.25, x + groesse * 0.2, y - groesse * 1.275);
}
`,
  "m1t5_1": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(255, 230, 150);
  noStroke();
  fill(255, 205, 160);
  ellipse(400, 400, 420, 420);
  fill(255, 255, 255);
  ellipse(320, 350, 90, 60);
  ellipse(480, 350, 90, 60);
  fill(60, 120, 200);
  ellipse(320, 350, 40, 40);
  ellipse(480, 350, 40, 40);
  fill(20, 20, 20);
  ellipse(320, 350, 18, 18);
  ellipse(480, 350, 18, 18);
}
`,
  "m1t5_2": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(255, 230, 150);
  noStroke();
  fill(255, 205, 160);
  ellipse(190, 400, 90, 90);
  ellipse(610, 400, 90, 90);
  ellipse(400, 400, 420, 420);
  fill(255, 255, 255);
  ellipse(320, 350, 90, 60);
  ellipse(480, 350, 90, 60);
  fill(60, 120, 200);
  ellipse(320, 350, 40, 40);
  ellipse(480, 350, 40, 40);
  fill(20, 20, 20);
  ellipse(320, 350, 18, 18);
  ellipse(480, 350, 18, 18);
  fill(255, 150, 160);
  ellipse(290, 460, 60, 60);
  ellipse(510, 460, 60, 60);
  fill(240, 160, 120);
  triangle(400, 380, 375, 450, 425, 450);
  fill(200, 40, 60);
  ellipse(400, 520, 150, 50);
}
`,
  "m1t5_3": `let x = 400;
let y = 430;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(120, 200, 255);
  noStroke();
  fill(90, 180, 95);
  rect(0, 700, 800, 100);
  fill(120, 70, 30);
  ellipse(x, y - 120, 400, 240);
  fill(255, 205, 160);
  ellipse(x - 200, y, 80, 80);
  ellipse(x + 200, y, 80, 80);
  ellipse(x, y, 400, 400);
  fill(255, 255, 255);
  ellipse(x - 80, y - 50, 90, 60);
  ellipse(x + 80, y - 50, 90, 60);
  fill(40, 160, 90);
  ellipse(x - 80, y - 50, 40, 40);
  ellipse(x + 80, y - 50, 40, 40);
  fill(20, 20, 20);
  ellipse(x - 80, y - 50, 18, 18);
  ellipse(x + 80, y - 50, 18, 18);
  fill(255, 150, 160);
  ellipse(x - 110, y + 60, 60, 60);
  ellipse(x + 110, y + 60, 60, 60);
  fill(240, 160, 120);
  triangle(x, y - 20, x - 25, y + 50, x + 25, y + 50);
  fill(200, 40, 60);
  ellipse(x, y + 120, 160, 50);
  fill(255, 80, 120);
  triangle(x - 90, y - 210, x, y - 370, x + 90, y - 210);
  fill(255, 230, 0);
  ellipse(x, y - 370, 40, 40);
}
`,
  // === MODUL 2 ===
  "m2t1_1": `let x = 120;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(170, 220, 255);
  noStroke();
  fill(80, 170, 90);
  rect(0, 560, 800, 240);
  fill(255, 210, 0);
  ellipse(x, 250, 90, 90);
  x = x + 2;
}
`,
  "m2t1_2": `let cloudX = 0;
let speed = 3;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(165, 220, 255);
  noStroke();
  fill(255, 255, 255);
  ellipse(cloudX, 170, 120, 70);
  ellipse(cloudX + 55, 150, 95, 60);
  ellipse(cloudX + 110, 170, 120, 70);
  fill(90, 180, 95);
  rect(0, 600, 800, 200);
  cloudX = cloudX + speed;
}
`,
  "m2t1_3": `let balloonY = 800;
let speedY = 2.5;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(170, 225, 255);
  noStroke();
  fill(90, 180, 95);
  rect(0, 610, 800, 190);
  fill(255, 120, 120);
  ellipse(430, balloonY, 90, 115);
  stroke(80);
  line(430, balloonY + 55, 430, balloonY + 95);
  noStroke();
  fill(170, 110, 60);
  rect(405, balloonY + 95, 50, 35);
  balloonY = balloonY - speedY;
}
`,
  "m2t2_1": `function setup() {
  createCanvas(800, 800);
  background(30, 30, 50);
  noStroke();
}
function draw() {
  let rot = random(0, 255);
  let gruen = random(0, 255);
  let blau = random(0, 255);
  fill(rot, gruen, blau);
  ellipse(random(800), random(800), random(10, 40), random(10, 40));
}
`,
  "m2t2_2": `let x1;
let y1;
let x2;
let y2;
let x3;
let y3;
function setup() {
  createCanvas(800, 800);
  background(20, 20, 40);
  noStroke();
  x1 = random(100, 700);
  y1 = random(100, 700);
  x2 = random(100, 700);
  y2 = random(100, 700);
  x3 = random(100, 700);
  y3 = random(100, 700);
}
function draw() {
  fill(255, 80, 80);
  ellipse(x1, y1, 30, 30);
  fill(80, 255, 120);
  ellipse(x2, y2, 30, 30);
  fill(80, 160, 255);
  ellipse(x3, y3, 30, 30);
  x1 = x1 + 3;
  y1 = y1 + 3;
  x2 = x2 - 3;
  y2 = y2 + 3;
  x3 = x3 + 3;
  y3 = y3 - 3;
}
`,
  "m2t2_3": `function setup() {
  createCanvas(800, 800);
  background(255);
  noStroke();
}
function draw() {
  let rot = random(0, 255);
  let gruen = random(0, 255);
  let blau = random(0, 255);
  fill(rot, gruen, blau);
  ellipse(mouseX + random(-30, 30), mouseY + random(-30, 30), random(10, 50), random(10, 50));
}
`,
  "m2t3_1": `let x = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(40, 130, 210);
  fill(20, 80, 150);
  rect(0, 530, 800, 270);
  fill(255, 170, 60);
  ellipse(x, 400, 110, 68);
  triangle(x - 55, 400, x - 105, 365, x - 105, 435);
  x = x + 3;
}
`,
  "m2t3_2": `let fish1X = 0;
let fish2X = 800;
function setup() {
  createCanvas(800, 800);
  noStroke();
}
function draw() {
  background(40, 130, 210);
  fill(20, 80, 150);
  rect(0, 600, 800, 200);
  fill(255, 170, 60);
  ellipse(fish1X, 300, 110, 68);
  triangle(fish1X - 55, 300, fish1X - 105, 265, fish1X - 105, 335);
  fill(255, 90, 150);
  ellipse(fish2X, 480, 110, 68);
  triangle(fish2X + 55, 480, fish2X + 105, 445, fish2X + 105, 515);
  fill(20, 20, 30);
  ellipse(fish1X + 30, 290, 10, 10);
  ellipse(fish2X - 30, 470, 10, 10);
  fill(200, 235, 255);
  let blase = random(5, 20);
  ellipse(random(800), random(600), blase, blase);
  fish1X = fish1X + 3;
  fish2X = fish2X - 2;
}
`,
  "m2t3_3": `let x1 = -60;
let x2 = -60;
let x3 = -60;
let y1;
let y2;
let y3;
let speed1;
let speed2;
let speed3;
let rot1;
let gruen1;
let blau1;
let rot2;
let gruen2;
let blau2;
let rot3;
let gruen3;
let blau3;
function setup() {
  createCanvas(800, 800);
  noStroke();
  y1 = random(100, 550);
  y2 = random(100, 550);
  y3 = random(100, 550);
  speed1 = random(1, 6);
  speed2 = random(1, 6);
  speed3 = random(1, 6);
  rot1 = random(0, 255);
  gruen1 = random(0, 255);
  blau1 = random(0, 255);
  rot2 = random(0, 255);
  gruen2 = random(0, 255);
  blau2 = random(0, 255);
  rot3 = random(0, 255);
  gruen3 = random(0, 255);
  blau3 = random(0, 255);
}
function draw() {
  background(40, 130, 210);
  fill(20, 80, 150);
  rect(0, 600, 800, 200);
  fill(rot1, gruen1, blau1);
  ellipse(x1, y1, 110, 68);
  triangle(x1 - 55, y1, x1 - 105, y1 - 35, x1 - 105, y1 + 35);
  fill(rot2, gruen2, blau2);
  ellipse(x2, y2, 110, 68);
  triangle(x2 - 55, y2, x2 - 105, y2 - 35, x2 - 105, y2 + 35);
  fill(rot3, gruen3, blau3);
  ellipse(x3, y3, 110, 68);
  triangle(x3 - 55, y3, x3 - 105, y3 - 35, x3 - 105, y3 + 35);
  fill(200, 235, 255);
  let blase = random(5, 20);
  ellipse(random(800), random(600), blase, blase);
  x1 = x1 + speed1;
  x2 = x2 + speed2;
  x3 = x3 + speed3;
}
`,
  "m2t4_1": `function setup() {
  createCanvas(800, 800);
  noStroke();
  frameRate(10);
}
function draw() {
  background(170, 225, 255);
  fill(90, 180, 95);
  rect(0, 600, 800, 200);
  fill(70, 145, 65);
  rect(210, 430, 20, 170);
  rect(390, 430, 20, 170);
  rect(570, 430, 20, 170);
  let groesse1 = random(10, 70);
  let groesse2 = random(10, 70);
  let groesse3 = random(10, 70);
  fill(255, 130, 180);
  ellipse(220, 430, groesse1 * 2, groesse1 * 2);
  fill(255, 160, 60);
  ellipse(400, 430, groesse2 * 2, groesse2 * 2);
  fill(170, 110, 255);
  ellipse(580, 430, groesse3 * 2, groesse3 * 2);
  fill(255, 220, 0);
  ellipse(220, 430, groesse1, groesse1);
  ellipse(400, 430, groesse2, groesse2);
  ellipse(580, 430, groesse3, groesse3);
}
`,
  "m2t4_2": `function setup() {
  createCanvas(800, 800);
  noStroke();
  frameRate(10);
}
function draw() {
  background(20, 20, 40);
  let hoehe1 = random(10, 70);
  let hoehe2 = random(10, 70);
  let hoehe3 = random(10, 70);
  let hoehe4 = random(10, 70);
  let hoehe5 = random(10, 70);
  fill(255, 80, 80);
  rect(100, 650 - hoehe1 * 8, 100, hoehe1 * 8);
  fill(255, 180, 60);
  rect(225, 650 - hoehe2 * 8, 100, hoehe2 * 8);
  fill(255, 240, 80);
  rect(350, 650 - hoehe3 * 8, 100, hoehe3 * 8);
  fill(80, 220, 120);
  rect(475, 650 - hoehe4 * 8, 100, hoehe4 * 8);
  fill(80, 160, 255);
  rect(600, 650 - hoehe5 * 8, 100, hoehe5 * 8);
}
`,
  "m2t4_3": `function setup() {
  createCanvas(800, 800);
  noStroke();
  frameRate(5);
}
function draw() {
  let wolkeX = random(80, 580);
  background(110, 130, 160);
  fill(90, 160, 95);
  rect(0, 650, 800, 150);
  fill(70, 120, 255);
  rect(wolkeX + random(-60, 200), random(200, 650), 4, random(10, 70));
  rect(wolkeX + random(-60, 200), random(200, 650), 4, random(10, 70));
  rect(wolkeX + random(-60, 200), random(200, 650), 4, random(10, 70));
  rect(wolkeX + random(-60, 200), random(200, 650), 4, random(10, 70));
  rect(wolkeX + random(-60, 200), random(200, 650), 4, random(10, 70));
  fill(230, 230, 235);
  ellipse(wolkeX, 150, 160, 90);
  ellipse(wolkeX + 70, 125, 130, 80);
  ellipse(wolkeX + 140, 150, 160, 90);
}
`,
  "m2t5_1": `let x = 400;
let y = 400;
let speedX;
let speedY;
let rot;
let gruen;
let blau;
function setup() {
  createCanvas(800, 800);
  noStroke();
  speedX = random(-3, 3);
  speedY = random(-3, 3);
  rot = random(0, 255);
  gruen = random(0, 255);
  blau = random(0, 255);
}
function draw() {
  background(20, 20, 40);
  fill(rot, gruen, blau);
  ellipse(x, y, 60, 60);
  x = x + speedX;
  y = y + speedY;
}
`,
  "m2t5_2": `let x1 = 400;
let y1 = 400;
let x2 = 400;
let y2 = 400;
let x3 = 400;
let y3 = 400;
let sx1;
let sy1;
let sx2;
let sy2;
let sx3;
let sy3;
let rot1;
let gruen1;
let blau1;
let rot2;
let gruen2;
let blau2;
let rot3;
let gruen3;
let blau3;
function setup() {
  createCanvas(800, 800);
  background(20, 20, 40);
  noStroke();
  sx1 = random(-5, 5);
  sy1 = random(-5, 5);
  sx2 = random(-5, 5);
  sy2 = random(-5, 5);
  sx3 = random(-5, 5);
  sy3 = random(-5, 5);
  rot1 = random(0, 255);
  gruen1 = random(0, 255);
  blau1 = random(0, 255);
  rot2 = random(0, 255);
  gruen2 = random(0, 255);
  blau2 = random(0, 255);
  rot3 = random(0, 255);
  gruen3 = random(0, 255);
  blau3 = random(0, 255);
}
function draw() {
  fill(rot1, gruen1, blau1);
  ellipse(x1, y1, 40, 40);
  fill(rot2, gruen2, blau2);
  ellipse(x2, y2, 40, 40);
  fill(rot3, gruen3, blau3);
  ellipse(x3, y3, 40, 40);
  x1 = x1 + sx1;
  y1 = y1 + sy1;
  x2 = x2 + sx2;
  y2 = y2 + sy2;
  x3 = x3 + sx3;
  y3 = y3 + sy3;
}
`,
  "m2t5_3": `let x1;
let y1;
let x2;
let y2;
let x3;
let y3;
let sx1;
let sy1;
let sx2;
let sy2;
let sx3;
let sy3;
let rot1;
let gruen1;
let blau1;
let rot2;
let gruen2;
let blau2;
let rot3;
let gruen3;
let blau3;
let groesse1;
let groesse2;
let groesse3;
function setup() {
  createCanvas(800, 800);
  background(20, 20, 40);
  noStroke();
  fill(255, 255, 255);
  textSize(28);
  text("Klicke irgendwo hin!", 20, 40);
  neueKreise(400, 400);
}
function neueKreise(startX, startY) {
  x1 = startX;
  y1 = startY;
  x2 = startX;
  y2 = startY;
  x3 = startX;
  y3 = startY;
  sx1 = random(-6, 6);
  sy1 = random(-6, 6);
  sx2 = random(-6, 6);
  sy2 = random(-6, 6);
  sx3 = random(-6, 6);
  sy3 = random(-6, 6);
  rot1 = random(0, 255);
  gruen1 = random(0, 255);
  blau1 = random(0, 255);
  rot2 = random(0, 255);
  gruen2 = random(0, 255);
  blau2 = random(0, 255);
  rot3 = random(0, 255);
  gruen3 = random(0, 255);
  blau3 = random(0, 255);
  groesse1 = random(20, 70);
  groesse2 = random(20, 70);
  groesse3 = random(20, 70);
}
function mousePressed() {
  neueKreise(mouseX, mouseY);
}
function draw() {
  fill(rot1, gruen1, blau1);
  ellipse(x1, y1, groesse1, groesse1);
  fill(rot2, gruen2, blau2);
  ellipse(x2, y2, groesse2, groesse2);
  fill(rot3, gruen3, blau3);
  ellipse(x3, y3, groesse3, groesse3);
  let rot = random(0, 255);
  let gruen = random(0, 255);
  let blau = random(0, 255);
  fill(rot, gruen, blau);
  ellipse(random(800), random(800), random(3, 10), random(3, 10));
  x1 = x1 + sx1;
  y1 = y1 + sy1;
  x2 = x2 + sx2;
  y2 = y2 + sy2;
  x3 = x3 + sx3;
  y3 = y3 + sy3;
}
`,
  // === MODUL 3 ===
  "m3t1_1": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(220);
  fill(230, 70, 70);
  if (mouseX > 400) {
    fill(60, 120, 230);
  }
  circle(400, 400, 190);
}
`,
  "m3t1_2": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(245);
  fill(220, 70, 70);
  if (mouseY > 400) {
    background(255, 235, 120);
    fill(40, 170, 80);
  }
  circle(400, 400, 190);
}
`,
  "m3t1_3": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  if (mouseX > 400) {
    background(50, 100, 220);
    fill(255, 255, 255);
    textSize(36);
    text("Rechte Seite", 265, 120);
  } else {
    background(255, 160, 30);
    fill(40, 30, 20);
    textSize(36);
    text("Linke Seite", 280, 120);
  }
  circle(400, 420, 200);
}
`,
  "m3t2_1": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(50, 50, 80);
  if (mouseIsPressed) {
    fill(255, 230, 0);
  } else {
    fill(150, 150, 170);
  }
  circle(400, 400, 220);
}
`,
  "m3t2_2": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(30, 30, 50);
  if (mouseX < 200) {
    fill(220, 50, 50);
  } else if (mouseX < 400) {
    fill(255, 200, 0);
  } else if (mouseX < 600) {
    fill(50, 200, 80);
  } else {
    fill(50, 100, 230);
  }
  circle(400, 400, 200);
}
`,
  "m3t2_3": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  if (mouseIsPressed && mouseX < 400) {
    background(80, 50, 0);
    fill(255, 230, 0);
  } else if (mouseIsPressed) {
    background(60, 0, 60);
    fill(255, 80, 200);
  } else if (mouseX < 400) {
    fill(50, 130, 255);
  } else {
    fill(50, 200, 80);
  }
  circle(400, 400, 200);
}
`,
  "m3t3_1": `function setup() {
  createCanvas(800, 800);
  background(20, 20, 60);
}
function draw() {
  let r = random(0, 255);
  let g = random(0, 255);
  let b = random(0, 255);
  let x = random(0, 800);
  let y = random(0, 800);
  let d = random(20, 120);
  noStroke();
  fill(r, g, b);
  circle(x, y, d);
}
`,
  "m3t3_2": `let flowerX = 400;
let flowerY = 430;
let flowerColor = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(165, 220, 255);
  noStroke();
  fill(90, 180, 95);
  rect(0, 600, 800, 200);
  fill(70, 145, 65);
  rect(flowerX - 10, flowerY - 110, 20, 150);
  fill(255, 120 + flowerColor / 2, 170);
  circle(flowerX, flowerY - 125, 90);
  circle(flowerX, flowerY - 55, 90);
  circle(flowerX - 45, flowerY - 90, 90);
  circle(flowerX + 45, flowerY - 90, 90);
  fill(255, 220 - flowerColor / 2, 0);
  circle(flowerX, flowerY - 90, 96);
}
function mousePressed() {
  flowerX = random(120, 680);
  flowerY = random(230, 680);
  flowerColor = (flowerColor + 60) % 255;
}
`,
  "m3t3_3": `let flowerX = 400;
let flowerY = 430;
let punkte = 0;
let sichtbar = true;
let pause = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(165, 220, 255);
  noStroke();
  fill(90, 180, 95);
  rect(0, 600, 800, 200);
  fill(35, 35, 50);
  textSize(34);
  text("Punkte: " + punkte, 30, 50);
  if (sichtbar) {
    fill(70, 145, 65);
    rect(flowerX - 10, flowerY - 110, 20, 150);
    fill(255, 120, 170);
    circle(flowerX, flowerY - 125, 90);
    circle(flowerX, flowerY - 55, 90);
    circle(flowerX - 45, flowerY - 90, 90);
    circle(flowerX + 45, flowerY - 90, 90);
    fill(255, 220, 0);
    circle(flowerX, flowerY - 90, 96);
  } else {
    fill(30, 30, 50);
    textSize(30);
    text("Treffer! Neue Blume kommt...", 175, 120);
  }
  if (!sichtbar) {
    pause = pause - 1;
    if (pause <= 0) {
      flowerX = random(120, 680);
      flowerY = random(230, 680);
      sichtbar = true;
    }
  }
}
function mousePressed() {
  let abstand = dist(mouseX, mouseY, flowerX, flowerY - 90);
  if (sichtbar && abstand < 48) {
    punkte = punkte + 1;
    sichtbar = false;
    pause = 35;
  } else {
    punkte = max(0, punkte - 1);
  }
}
`,
  "m3t4_1": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 60);
  let zielX = 400 + sin(frameCount * 0.03) * 170;
  let zielY = 400 + cos(frameCount * 0.04) * 120;
  let abstand = dist(mouseX, mouseY, zielX, zielY);
  fill(255, 255, 255);
  textSize(28);
  text("Abstand: " + nfc(abstand, 0), 50, 50);
  fill(255, 200, 0);
  circle(zielX, zielY, 80);
  fill(0, 200, 255);
  circle(mouseX, mouseY, 25);
}
`,
  "m3t4_2": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 80, 20);
  let zielX = 400 + sin(frameCount * 0.025) * 210;
  let zielY = 390 + cos(frameCount * 0.03) * 140;
  let abstand = dist(mouseX, mouseY, zielX, zielY);
  if (abstand < 80) {
    background(80, 60, 0);
    fill(255, 220, 0);
    circle(zielX, zielY, 105);
    fill(255, 255, 255);
    textSize(40);
    text("Schatz gefunden!", 170, 620);
  } else {
    fill(255, 200, 0);
    circle(zielX, zielY, 55);
  }
  fill(255, 100, 100);
  circle(mouseX, mouseY, 20);
}
`,
  "m3t4_3": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 30);
  let kernX = 400 + sin(frameCount * 0.02) * 170;
  let kernY = 400 + cos(frameCount * 0.018) * 130;
  let abstand = dist(mouseX, mouseY, kernX, kernY);
  if (abstand < 90) {
    fill(255, 50, 50);
    circle(kernX, kernY, 300);
    fill(255, 255, 255);
    textSize(32);
    text("ZU NAH!", kernX - 75, kernY + 12);
  } else if (abstand < 220) {
    fill(255, 200, 0);
    circle(kernX, kernY, 180);
  } else {
    fill(50, 100, 200);
    circle(kernX, kernY, 80);
  }
  fill(255);
  circle(mouseX, mouseY, 15);
}
`,
  "m3t5_1": `let punkte = 0;
let zielX = 140;
let speed = 4;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 30);
  zielX = zielX + speed;
  if (zielX > 760 || zielX < 40) {
    speed = -speed;
  }
  fill(255, 100, 0);
  circle(zielX, 420, 90);
  fill(255, 255, 255);
  textSize(35);
  text("Punkte: " + nfc(punkte, 0), 50, 50);
  textSize(24);
  text("Treffe den bewegten Kreis", 50, 90);
}
function mousePressed() {
  let abstand = dist(mouseX, mouseY, zielX, 420);
  if (abstand < 45) {
    punkte = punkte + 10;
  }
}
`,
  "m3t5_2": `let punkte = 0;
let zielX = 400;
let zielY = 400;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 30);
  let drawX = zielX + sin(frameCount * 0.08) * 18;
  let drawY = zielY + cos(frameCount * 0.08) * 18;
  fill(255, 120, 0);
  circle(drawX, drawY, 80);
  fill(255, 255, 255);
  textSize(35);
  text("Punkte: " + nfc(punkte, 0), 50, 50);
}
function mousePressed() {
  let drawX = zielX + sin(frameCount * 0.08) * 18;
  let drawY = zielY + cos(frameCount * 0.08) * 18;
  let abstand = dist(mouseX, mouseY, drawX, drawY);
  if (abstand < 40) {
    punkte = punkte + 10;
    zielX = random(90, 710);
    zielY = random(150, 710);
  }
}
`,
  "m3t5_3": `let punkte = 0;
let treffer = 0;
let fehlversuche = 0;
let ziel1X = 220;
let ziel1Y = 360;
let v1X = 3;
let v1Y = 2;
let ziel2X = 600;
let ziel2Y = 470;
let v2X = -2.6;
let v2Y = 2.2;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 30);
  if (treffer >= 12) {
    background(0, 150, 0);
    fill(255, 255, 0);
    textSize(60);
    text("GEWONNEN!", 170, 360);
    fill(255, 255, 255);
    textSize(34);
    text("Punkte: " + nfc(punkte, 0), 260, 430);
    return;
  }
  if (fehlversuche >= 8) {
    background(150, 30, 30);
    fill(255, 255, 255);
    textSize(58);
    text("GAME OVER", 175, 360);
    textSize(34);
    text("Punkte: " + nfc(punkte, 0), 270, 430);
    return;
  }
  ziel1X = ziel1X + v1X;
  ziel1Y = ziel1Y + v1Y;
  ziel2X = ziel2X + v2X;
  ziel2Y = ziel2Y + v2Y;
  if (ziel1X > 765 || ziel1X < 35) {
    v1X = -v1X;
  }
  if (ziel1Y > 565 || ziel1Y < 175) {
    v1Y = -v1Y;
  }
  if (ziel2X > 765 || ziel2X < 35) {
    v2X = -v2X;
  }
  if (ziel2Y > 565 || ziel2Y < 175) {
    v2Y = -v2Y;
  }
  fill(255, 100, 0);
  circle(ziel1X, ziel1Y, 70);
  fill(255, 200, 0);
  circle(ziel1X, ziel1Y, 35);
  fill(80, 170, 255);
  circle(ziel2X, ziel2Y, 70);
  fill(200, 240, 255);
  circle(ziel2X, ziel2Y, 35);
  fill(255, 255, 255);
  textSize(30);
  text("Punkte: " + nfc(punkte, 0), 25, 40);
  text("Treffer: " + treffer + " / 12", 25, 78);
  text("Fehlklicks: " + fehlversuche + " / 8", 25, 116);
}
function mousePressed() {
  if (treffer >= 12 || fehlversuche >= 8) {
    return;
  }
  let hit1 = dist(mouseX, mouseY, ziel1X, ziel1Y) < 35;
  let hit2 = dist(mouseX, mouseY, ziel2X, ziel2Y) < 35;
  if (hit1 || hit2) {
    punkte = punkte + 12;
    treffer = treffer + 1;
    if (hit1) {
      ziel1X = random(80, 720);
      ziel1Y = random(180, 560);
    }
    if (hit2) {
      ziel2X = random(80, 720);
      ziel2Y = random(180, 560);
    }
  } else {
    fehlversuche = fehlversuche + 1;
    punkte = max(0, punkte - 6);
  }
}`,
  // === MODUL 4 ===
  "m4t1_1": `let x = 400;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(30, 30, 60);
  if (keyIsDown(LEFT_ARROW)) {
    x = x - 5;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    x = x + 5;
  }
  noStroke();
  fill(255, 200, 0);
  ellipse(x, 400, 100, 100);
  fill(255);
  textSize(26);
  text("Pfeiltasten: links und rechts", 20, 40);
}
`,
  "m4t1_2": `let x = 400;
let y = 400;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(30, 30, 60);
  if (keyIsDown(LEFT_ARROW)) {
    x = x - 5;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    x = x + 5;
  }
  if (keyIsDown(UP_ARROW)) {
    y = y - 5;
  }
  if (keyIsDown(DOWN_ARROW)) {
    y = y + 5;
  }
  // Der Kreis bleibt im Bild
  if (x < 50) {
    x = 50;
  }
  if (x > 750) {
    x = 750;
  }
  if (y < 50) {
    y = 50;
  }
  if (y > 750) {
    y = 750;
  }
  noStroke();
  fill(0, 200, 255);
  ellipse(x, y, 100, 100);
  fill(255);
  textSize(26);
  text("Pfeiltasten: alle Richtungen", 20, 40);
}
`,
  "m4t1_3": `let x = 400;
let y = 400;
let rot = 255;
let gruen = 255;
let blau = 255;
function setup() {
  createCanvas(800, 800);
  background(20, 20, 30);
}
function draw() {
  if (keyIsDown(LEFT_ARROW)) {
    x = x - 4;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    x = x + 4;
  }
  if (keyIsDown(UP_ARROW)) {
    y = y - 4;
  }
  if (keyIsDown(DOWN_ARROW)) {
    y = y + 4;
  }
  noStroke();
  fill(rot, gruen, blau);
  ellipse(x, y, 40, 40);
  // Hinweis-Leiste: wird jedes Bild neu gezeichnet und bleibt darum immer sichtbar
  fill(50, 50, 70);
  rect(0, 0, 800, 60);
  fill(255);
  textSize(22);
  text("Pfeile: malen    r / g / b / z: Farbe    Leertaste: neues Bild", 20, 38);
}
function keyPressed() {
  if (key == "r") {
    rot = 255;
    gruen = 50;
    blau = 50;
  } else if (key == "g") {
    rot = 50;
    gruen = 220;
    blau = 80;
  } else if (key == "b") {
    rot = 60;
    gruen = 120;
    blau = 255;
  } else if (key == "z") {
    rot = random(0, 255);
    gruen = random(0, 255);
    blau = random(0, 255);
  } else if (key == " ") {
    background(20, 20, 30);
  }
}
`,
  "m4t2_1": `let raketeY = 620;
let gestartet = false;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 40);
  noStroke();
  // Startrampe
  fill(90, 90, 100);
  rect(300, 680, 200, 30);
  if (gestartet) {
    raketeY = raketeY - 4;
    let gruen = random(80, 220);
    fill(255, gruen, 0);
    ellipse(400, raketeY + 75, 30, random(30, 70));
  }
  // Rakete
  fill(230, 230, 240);
  rect(380, raketeY - 40, 40, 100);
  fill(220, 40, 40);
  triangle(380, raketeY - 40, 420, raketeY - 40, 400, raketeY - 90);
  triangle(380, raketeY + 60, 380, raketeY + 20, 355, raketeY + 60);
  triangle(420, raketeY + 60, 420, raketeY + 20, 445, raketeY + 60);
  if (gestartet == false) {
    fill(255);
    textSize(30);
    text("Leertaste: Start", 290, 100);
  }
}
function keyPressed() {
  if (key == " ") {
    gestartet = true;
  }
}
`,
  "m4t2_2": `let raketeX = 400;
let raketeY = 620;
let gestartet = false;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 40);
  noStroke();
  fill(255);
  ellipse(120, 150, 5, 5);
  ellipse(650, 90, 5, 5);
  ellipse(500, 400, 5, 5);
  ellipse(220, 600, 5, 5);
  if (gestartet) {
    raketeY = raketeY - 4;
    if (keyIsDown(LEFT_ARROW)) {
      raketeX = raketeX - 6;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      raketeX = raketeX + 6;
    }
    let gruen = random(80, 220);
    fill(255, gruen, 0);
    ellipse(raketeX, raketeY + 75, 30, random(30, 70));
  }
  // Oben raus = unten wieder rein
  if (raketeY < -100) {
    raketeY = 900;
  }
  fill(230, 230, 240);
  rect(raketeX - 20, raketeY - 40, 40, 100);
  fill(220, 40, 40);
  triangle(raketeX - 20, raketeY - 40, raketeX + 20, raketeY - 40, raketeX, raketeY - 90);
  triangle(raketeX - 20, raketeY + 60, raketeX - 20, raketeY + 20, raketeX - 45, raketeY + 60);
  triangle(raketeX + 20, raketeY + 60, raketeX + 20, raketeY + 20, raketeX + 45, raketeY + 60);
}
function keyPressed() {
  if (key == " ") {
    gestartet = true;
  }
}
`,
  "m4t2_3": `let raketeX = 400;
let raketeY = 520;
let tempo = 0;
let gestartet = false;
let stern1X = 120;
let stern1Y = 100;
let stern2X = 500;
let stern2Y = 350;
let stern3X = 700;
let stern3Y = 600;
let planet1X = 180;
let planet1Y = 220;
let planet2X = 640;
let planet2Y = -150;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 40);
  // Die Rakete bleibt stehen, die Welt zieht vorbei - so sieht es nach Fliegen aus
  // Planeten sind weiter weg und ziehen darum langsamer vorbei als die Sterne
  planet1Y = planet1Y + tempo;
  planet2Y = planet2Y + tempo;
  if (planet1Y > 950) {
    planet1Y = -150;
    planet1X = random(80, 720);
  }
  if (planet2Y > 950) {
    planet2Y = -150;
    planet2X = random(80, 720);
  }
  noStroke();
  fill(230, 140, 60);
  ellipse(planet1X, planet1Y, 160, 160);
  noFill();
  stroke(250, 210, 150);
  strokeWeight(5);
  ellipse(planet1X, planet1Y, 260, 50);
  noStroke();
  fill(70, 120, 220);
  ellipse(planet2X, planet2Y, 90, 90);
  fill(50, 90, 180);
  ellipse(planet2X + 15, planet2Y - 10, 30, 25);

  stern1Y = stern1Y + tempo * 2;
  stern2Y = stern2Y + tempo * 2;
  stern3Y = stern3Y + tempo * 2;
  if (stern1Y > 800) {
    stern1Y = 0;
    stern1X = random(0, 800);
  }
  if (stern2Y > 800) {
    stern2Y = 0;
    stern2X = random(0, 800);
  }
  if (stern3Y > 800) {
    stern3Y = 0;
    stern3X = random(0, 800);
  }
  if (tempo > 12) {
    // Sehr schnell: aus den Sternen werden Striche
    stroke(255);
    strokeWeight(4);
    line(stern1X, stern1Y, stern1X, stern1Y - tempo * 5);
    line(stern2X, stern2Y, stern2X, stern2Y - tempo * 5);
    line(stern3X, stern3Y, stern3X, stern3Y - tempo * 5);
  } else {
    noStroke();
    fill(255);
    ellipse(stern1X, stern1Y, 6, 6);
    ellipse(stern2X, stern2Y, 6, 6);
    ellipse(stern3X, stern3Y, 6, 6);
  }
  noStroke();
  if (gestartet) {
    if (keyIsDown(UP_ARROW) && tempo < 25) {
      tempo = tempo + 0.2;
    } else if (tempo > 3) {
      tempo = tempo - 0.1;
    }
    if (keyIsDown(LEFT_ARROW)) {
      raketeX = raketeX - 6;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      raketeX = raketeX + 6;
    }
    let gruen = random(80, 220);
    fill(255, gruen, 0);
    ellipse(raketeX, raketeY + 75, 30, tempo * 6 + random(20, 40));
  }
  fill(230, 230, 240);
  rect(raketeX - 20, raketeY - 40, 40, 100);
  fill(220, 40, 40);
  triangle(raketeX - 20, raketeY - 40, raketeX + 20, raketeY - 40, raketeX, raketeY - 90);
  triangle(raketeX - 20, raketeY + 60, raketeX - 20, raketeY + 20, raketeX - 45, raketeY + 60);
  triangle(raketeX + 20, raketeY + 60, raketeX + 20, raketeY + 20, raketeX + 45, raketeY + 60);
  fill(255);
  textSize(26);
  text("Tempo: " + int(tempo), 20, 40);
  if (gestartet == false) {
    text("Leertaste: Start    Pfeil hoch: schneller", 170, 770);
  }
}
function keyPressed() {
  if (key == " ") {
    gestartet = true;
    tempo = 3;
  }
}
`,
  "m4t3_1": `let x1 = 400;
let y1 = 400;
let speedX1 = 0;
let speedY1 = 0;
let gruen1 = 100;
let x2 = 400;
let y2 = 400;
let speedX2 = 0;
let speedY2 = 0;
let blau2 = 100;
let x3 = 400;
let y3 = 400;
let speedX3 = 0;
let speedY3 = 0;
let rot3 = 100;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 35);
  x1 = x1 + speedX1;
  y1 = y1 + speedY1;
  x2 = x2 + speedX2;
  y2 = y2 + speedY2;
  x3 = x3 + speedX3;
  y3 = y3 + speedY3;
  // An den Raendern abprallen
  if (x1 < 35 || x1 > 765) {
    speedX1 = -speedX1;
  }
  if (y1 < 35 || y1 > 765) {
    speedY1 = -speedY1;
  }
  if (x2 < 35 || x2 > 765) {
    speedX2 = -speedX2;
  }
  if (y2 < 35 || y2 > 765) {
    speedY2 = -speedY2;
  }
  if (x3 < 35 || x3 > 765) {
    speedX3 = -speedX3;
  }
  if (y3 < 35 || y3 > 765) {
    speedY3 = -speedY3;
  }
  noStroke();
  fill(255, gruen1, 60);
  ellipse(x1, y1, 70, 70);
  fill(60, 160, blau2);
  ellipse(x2, y2, 70, 70);
  fill(rot3, 80, 255);
  ellipse(x3, y3, 70, 70);
  fill(255);
  textSize(26);
  text("Leertaste: drei Kreise abschiessen", 20, 40);
}
function keyPressed() {
  if (key == " ") {
    // Alle drei starten in der Mitte, jeder in eine zufaellige Richtung
    x1 = 400;
    y1 = 400;
    speedX1 = random(-8, 8);
    speedY1 = random(-8, 8);
    gruen1 = random(0, 255);
    x2 = 400;
    y2 = 400;
    speedX2 = random(-8, 8);
    speedY2 = random(-8, 8);
    blau2 = random(0, 255);
    x3 = 400;
    y3 = 400;
    speedX3 = random(-8, 8);
    speedY3 = random(-8, 8);
    rot3 = random(0, 255);
  }
}
`,
  "m4t3_2": `let x1 = 200;
let y1 = 700;
let speedX1 = 0;
let speedY1 = 0;
let gruen1 = 100;
let x2 = 400;
let y2 = 700;
let speedX2 = 0;
let speedY2 = 0;
let blau2 = 100;
let x3 = 600;
let y3 = 700;
let speedX3 = 0;
let speedY3 = 0;
let rot3 = 100;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 35);
  noStroke();
  // Drei Startplaetze: jede Taste hat ihren eigenen
  fill(60, 60, 90);
  rect(150, 740, 100, 40);
  rect(350, 740, 100, 40);
  rect(550, 740, 100, 40);
  x1 = x1 + speedX1;
  y1 = y1 + speedY1;
  x2 = x2 + speedX2;
  y2 = y2 + speedY2;
  x3 = x3 + speedX3;
  y3 = y3 + speedY3;
  if (x1 < 35 || x1 > 765) {
    speedX1 = -speedX1;
  }
  if (y1 < 35 || y1 > 705) {
    speedY1 = -speedY1;
  }
  if (x2 < 35 || x2 > 765) {
    speedX2 = -speedX2;
  }
  if (y2 < 35 || y2 > 705) {
    speedY2 = -speedY2;
  }
  if (x3 < 35 || x3 > 765) {
    speedX3 = -speedX3;
  }
  if (y3 < 35 || y3 > 705) {
    speedY3 = -speedY3;
  }
  fill(255, gruen1, 60);
  ellipse(x1, y1, 70, 70);
  fill(60, 160, blau2);
  ellipse(x2, y2, 70, 70);
  fill(rot3, 80, 255);
  ellipse(x3, y3, 70, 70);
  // Auf jedem Kreis und Startplatz steht seine Taste
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(30);
  text("A", x1, y1);
  text("S", x2, y2);
  text("D", x3, y3);
  textSize(22);
  text("A", 200, 760);
  text("S", 400, 760);
  text("D", 600, 760);
  textAlign(LEFT, BASELINE);
  textSize(26);
  text("Tasten a, s und d: Kreis vom Startplatz abschiessen", 20, 40);
}
function keyPressed() {
  if (key == "a") {
    x1 = 200;
    y1 = 700;
    speedX1 = random(-4, 4);
    speedY1 = random(-12, -6);
    gruen1 = random(0, 255);
  } else if (key == "s") {
    x2 = 400;
    y2 = 700;
    speedX2 = random(-4, 4);
    speedY2 = random(-12, -6);
    blau2 = random(0, 255);
  } else if (key == "d") {
    x3 = 600;
    y3 = 700;
    speedX3 = random(-4, 4);
    speedY3 = random(-12, -6);
    rot3 = random(0, 255);
  }
}
`,
  "m4t3_3": `let form = 1;
let chaos = false;
function setup() {
  createCanvas(800, 800);
  background(20, 20, 35);
}
function draw() {
  // Halb durchsichtiger Hintergrund: alte Formen verblassen langsam
  background(20, 20, 35, 25);
  noStroke();
  let rot = random(0, 255);
  let gruen = random(0, 255);
  let blau = random(0, 255);
  let x = random(0, 800);
  let y = random(60, 800);
  let groesse = random(20, 80);
  fill(rot, gruen, blau);
  // form bestimmt, welche Form gezeichnet wird: 1 Ellipse, 2 Rechteck, 3 Dreieck
  if (form == 1) {
    ellipse(x, y, groesse, groesse);
  } else if (form == 2) {
    rect(x, y, groesse, groesse);
  } else {
    triangle(x, y - groesse, x - groesse, y + groesse, x + groesse, y + groesse);
  }
  // Chaos: zusaetzlich viele grosse Formen in allen Farben
  if (chaos) {
    rot = random(0, 255);
    gruen = random(0, 255);
    blau = random(0, 255);
    fill(rot, gruen, blau);
    ellipse(random(0, 800), random(60, 800), random(50, 200), random(50, 200));
    rot = random(0, 255);
    blau = random(0, 255);
    fill(rot, 255, blau);
    rect(random(0, 800), random(60, 800), random(30, 150), random(30, 150));
    gruen = random(0, 255);
    blau = random(0, 255);
    fill(255, gruen, blau);
    x = random(0, 800);
    y = random(60, 800);
    triangle(x, y - 80, x - 80, y + 60, x + 80, y + 60);
    rot = random(0, 255);
    gruen = random(0, 255);
    fill(rot, gruen, 255);
    ellipse(random(0, 800), random(60, 800), random(10, 40), random(10, 40));
  }
  // Hinweis-Leiste oben
  fill(50, 50, 70);
  rect(0, 0, 800, 60);
  fill(255);
  textSize(22);
  text("1 / 2 / 3: Ellipse, Rechteck, Dreieck    Leertaste: Chaos an / aus", 20, 38);
}
function keyPressed() {
  if (key == "1") {
    form = 1;
  } else if (key == "2") {
    form = 2;
  } else if (key == "3") {
    form = 3;
  } else if (key == " " && chaos == false) {
    chaos = true;
  } else if (key == " ") {
    chaos = false;
  }
}
`,
  "m4t4_1": `let x = 400;
let y = 400;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(25, 30, 45);
  // keyIsDown mit dem Tastencode: W = 87, A = 65, S = 83, D = 68
  if (keyIsDown(87) && y > 40) {
    y = y - 5;
  }
  if (keyIsDown(83) && y < 760) {
    y = y + 5;
  }
  if (keyIsDown(65) && x > 40) {
    x = x - 5;
  }
  if (keyIsDown(68) && x < 760) {
    x = x + 5;
  }
  noStroke();
  fill(80, 200, 255);
  ellipse(x, y, 80, 80);
  fill(255);
  textSize(24);
  text("W A S D: steuern", 20, 40);
}
`,
  "m4t4_2": `let x1 = 200;
let y1 = 400;
let x2 = 600;
let y2 = 400;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(25, 30, 45);
  // Spieler 1: W A S D
  if (keyIsDown(87) && y1 > 40) {
    y1 = y1 - 5;
  }
  if (keyIsDown(83) && y1 < 760) {
    y1 = y1 + 5;
  }
  if (keyIsDown(65) && x1 > 40) {
    x1 = x1 - 5;
  }
  if (keyIsDown(68) && x1 < 760) {
    x1 = x1 + 5;
  }
  // Spieler 2: Pfeiltasten
  if (keyIsDown(UP_ARROW) && y2 > 40) {
    y2 = y2 - 5;
  }
  if (keyIsDown(DOWN_ARROW) && y2 < 760) {
    y2 = y2 + 5;
  }
  if (keyIsDown(LEFT_ARROW) && x2 > 40) {
    x2 = x2 - 5;
  }
  if (keyIsDown(RIGHT_ARROW) && x2 < 760) {
    x2 = x2 + 5;
  }
  noStroke();
  fill(80, 200, 255);
  ellipse(x1, y1, 80, 80);
  fill(255, 160, 60);
  ellipse(x2, y2, 80, 80);
  fill(255);
  textSize(24);
  text("Spieler 1: W A S D", 20, 40);
  text("Spieler 2: Pfeiltasten", 520, 40);
}
`,
  "m4t4_3": `let x1 = 150;
let y1 = 400;
let x2 = 650;
let y2 = 400;
let gefangen = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(25, 30, 45);
  // Spieler 1 faengt (W A S D) und ist etwas schneller
  if (keyIsDown(87) && y1 > 40) {
    y1 = y1 - 6;
  }
  if (keyIsDown(83) && y1 < 760) {
    y1 = y1 + 6;
  }
  if (keyIsDown(65) && x1 > 40) {
    x1 = x1 - 6;
  }
  if (keyIsDown(68) && x1 < 760) {
    x1 = x1 + 6;
  }
  // Spieler 2 laeuft weg (Pfeiltasten)
  if (keyIsDown(UP_ARROW) && y2 > 40) {
    y2 = y2 - 5;
  }
  if (keyIsDown(DOWN_ARROW) && y2 < 760) {
    y2 = y2 + 5;
  }
  if (keyIsDown(LEFT_ARROW) && x2 > 40) {
    x2 = x2 - 5;
  }
  if (keyIsDown(RIGHT_ARROW) && x2 < 760) {
    x2 = x2 + 5;
  }
  // Gefangen: die Kreise beruehren sich, beide starten wieder an ihrem Platz
  if (dist(x1, y1, x2, y2) < 80) {
    gefangen = gefangen + 1;
    x1 = 150;
    y1 = 400;
    x2 = 650;
    y2 = 400;
  }
  noStroke();
  fill(240, 70, 70);
  ellipse(x1, y1, 80, 80);
  fill(255, 200, 60);
  ellipse(x2, y2, 80, 80);
  fill(255);
  textSize(24);
  text("Faenger: W A S D", 20, 40);
  text("Laeufer: Pfeiltasten", 540, 40);
  text("Gefangen: " + gefangen, 330, 780);
}
`,
  "m4t5_1": `let raketeX = 400;
let a1X = 200;
let a1Y = -50;
let a1Speed = 3;
let a2X = 600;
let a2Y = -350;
let a2Speed = 4;
let zusammenstoesse = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 40);
  noStroke();
  // Rakete mit den Pfeiltasten steuern (bleibt im Bild)
  if (keyIsDown(LEFT_ARROW) && raketeX > 50) {
    raketeX = raketeX - 7;
  }
  if (keyIsDown(RIGHT_ARROW) && raketeX < 750) {
    raketeX = raketeX + 7;
  }
  // Asteroiden fallen nach unten
  a1Y = a1Y + a1Speed;
  a2Y = a2Y + a2Speed;
  // Unten raus: oben an einer zufaelligen Stelle neu starten
  if (a1Y > 850) {
    a1Y = -50;
    a1X = random(50, 750);
  }
  if (a2Y > 850) {
    a2Y = -50;
    a2X = random(50, 750);
  }
  // Zusammenstoss: Asteroid beruehrt die Rakete
  if (dist(raketeX, 690, a1X, a1Y) < 70) {
    zusammenstoesse = zusammenstoesse + 1;
    a1Y = -50;
    a1X = random(50, 750);
  }
  if (dist(raketeX, 690, a2X, a2Y) < 70) {
    zusammenstoesse = zusammenstoesse + 1;
    a2Y = -50;
    a2X = random(50, 750);
  }
  // Asteroiden mit Kratern
  fill(130, 110, 95);
  ellipse(a1X, a1Y, 80, 80);
  ellipse(a2X, a2Y, 80, 80);
  fill(100, 85, 75);
  ellipse(a1X - 15, a1Y - 10, 20, 20);
  ellipse(a1X + 18, a1Y + 12, 14, 14);
  ellipse(a2X - 15, a2Y - 10, 20, 20);
  ellipse(a2X + 18, a2Y + 12, 14, 14);
  // Rakete
  fill(230, 230, 240);
  rect(raketeX - 20, 640, 40, 100);
  fill(220, 40, 40);
  triangle(raketeX - 20, 640, raketeX + 20, 640, raketeX, 590);
  triangle(raketeX - 20, 740, raketeX - 20, 700, raketeX - 45, 740);
  triangle(raketeX + 20, 740, raketeX + 20, 700, raketeX + 45, 740);
  fill(255);
  textSize(24);
  text("Pfeile: ausweichen", 20, 40);
  text("Zusammenstoesse: " + zusammenstoesse, 540, 40);
}
`,
  "m4t5_2": `let raketeX = 400;
let a1X = 200;
let a1Y = -50;
let a1Speed = 3;
let a2X = 600;
let a2Y = -350;
let a2Speed = 4;
let zusammenstoesse = 0;
let punkte = 0;
let schussAktiv = false;
let schussX = 0;
let schussY = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 40);
  noStroke();
  // Rakete mit den Pfeiltasten steuern (bleibt im Bild)
  if (keyIsDown(LEFT_ARROW) && raketeX > 50) {
    raketeX = raketeX - 7;
  }
  if (keyIsDown(RIGHT_ARROW) && raketeX < 750) {
    raketeX = raketeX + 7;
  }
  // Asteroiden fallen nach unten
  a1Y = a1Y + a1Speed;
  a2Y = a2Y + a2Speed;
  // Unten raus: oben an einer zufaelligen Stelle neu starten
  if (a1Y > 850) {
    a1Y = -50;
    a1X = random(50, 750);
  }
  if (a2Y > 850) {
    a2Y = -50;
    a2X = random(50, 750);
  }
  // Zusammenstoss: Asteroid beruehrt die Rakete
  if (dist(raketeX, 690, a1X, a1Y) < 70) {
    zusammenstoesse = zusammenstoesse + 1;
    a1Y = -50;
    a1X = random(50, 750);
  }
  if (dist(raketeX, 690, a2X, a2Y) < 70) {
    zusammenstoesse = zusammenstoesse + 1;
    a2Y = -50;
    a2X = random(50, 750);
  }
  // Der Schuss fliegt nach oben; oben raus ist er weg
  if (schussAktiv) {
    schussY = schussY - 14;
  }
  if (schussY < -30) {
    schussAktiv = false;
  }
  // Treffer: Schuss unterwegs und nah genug am Asteroiden
  if (schussAktiv && dist(schussX, schussY, a1X, a1Y) < 45) {
    punkte = punkte + 1;
    schussAktiv = false;
    a1Y = -50;
    a1X = random(50, 750);
  }
  if (schussAktiv && dist(schussX, schussY, a2X, a2Y) < 45) {
    punkte = punkte + 1;
    schussAktiv = false;
    a2Y = -50;
    a2X = random(50, 750);
  }
  if (schussAktiv) {
    stroke(255, 60, 90);
    strokeWeight(6);
    line(schussX, schussY, schussX, schussY + 30);
    noStroke();
  }
  // Asteroiden mit Kratern
  fill(130, 110, 95);
  ellipse(a1X, a1Y, 80, 80);
  ellipse(a2X, a2Y, 80, 80);
  fill(100, 85, 75);
  ellipse(a1X - 15, a1Y - 10, 20, 20);
  ellipse(a1X + 18, a1Y + 12, 14, 14);
  ellipse(a2X - 15, a2Y - 10, 20, 20);
  ellipse(a2X + 18, a2Y + 12, 14, 14);
  // Rakete
  fill(230, 230, 240);
  rect(raketeX - 20, 640, 40, 100);
  fill(220, 40, 40);
  triangle(raketeX - 20, 640, raketeX + 20, 640, raketeX, 590);
  triangle(raketeX - 20, 740, raketeX - 20, 700, raketeX - 45, 740);
  triangle(raketeX + 20, 740, raketeX + 20, 700, raketeX + 45, 740);
  fill(255);
  textSize(24);
  text("Pfeile: steuern    Leertaste: schiessen", 20, 40);
  text("Punkte: " + punkte, 20, 75);
  text("Zusammenstoesse: " + zusammenstoesse, 540, 75);
}
function keyPressed() {
  // Nur ein Schuss gleichzeitig: neuer Schuss erst, wenn der alte weg ist
  if (key == " " && schussAktiv == false) {
    schussAktiv = true;
    schussX = raketeX;
    schussY = 570;
  }
}
`,
  "m4t5_3": `let raketeX = 400;
let a1X = 150;
let a1Y = -50;
let a1Speed = 3;
let a2X = 400;
let a2Y = -300;
let a2Speed = 4;
let punkte = 0;
let stufe = 1;
let schussAktiv = false;
let schussX = 0;
let schussY = 0;
let explosionX = 0;
let explosionY = 0;
let explosion = 0;
let getroffen = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 40);
  noStroke();
  if (keyIsDown(LEFT_ARROW) && raketeX > 50) {
    raketeX = raketeX - 7;
  }
  if (keyIsDown(RIGHT_ARROW) && raketeX < 750) {
    raketeX = raketeX + 7;
  }
  // Alle 5 Punkte eine Stufe hoeher: die Asteroiden werden schneller
  stufe = 1 + int(punkte / 5);
  a1Y = a1Y + a1Speed + stufe;
  a2Y = a2Y + a2Speed + stufe;
  if (a1Y > 850) {
    a1Y = -50;
    a1X = random(50, 750);
  }
  if (a2Y > 850) {
    a2Y = -50;
    a2X = random(50, 750);
  }
  // Schuss
  if (schussAktiv) {
    schussY = schussY - 14;
  }
  if (schussY < -30) {
    schussAktiv = false;
  }
  // Treffer: Punkt, kleine Explosion, Asteroid startet oben neu
  if (schussAktiv && dist(schussX, schussY, a1X, a1Y) < 45) {
    punkte = punkte + 1;
    schussAktiv = false;
    explosionX = a1X;
    explosionY = a1Y;
    explosion = 12;
    a1Y = -50;
    a1X = random(50, 750);
  }
  if (schussAktiv && dist(schussX, schussY, a2X, a2Y) < 45) {
    punkte = punkte + 1;
    schussAktiv = false;
    explosionX = a2X;
    explosionY = a2Y;
    explosion = 12;
    a2Y = -50;
    a2X = random(50, 750);
  }
  // Zusammenstoss: kostet 3 Punkte, die Rakete leuchtet kurz rot
  if (dist(raketeX, 690, a1X, a1Y) < 70) {
    punkte = punkte - 3;
    getroffen = 30;
    a1Y = -50;
    a1X = random(50, 750);
  }
  if (dist(raketeX, 690, a2X, a2Y) < 70) {
    punkte = punkte - 3;
    getroffen = 30;
    a2Y = -50;
    a2X = random(50, 750);
  }
  if (punkte < 0) {
    punkte = 0;
  }
  if (schussAktiv) {
    stroke(255, 60, 90);
    strokeWeight(6);
    line(schussX, schussY, schussX, schussY + 30);
    noStroke();
  }
  // Explosion: ein Ring, der waechst und verschwindet
  if (explosion > 0) {
    noFill();
    stroke(255, 200, 60);
    strokeWeight(4);
    ellipse(explosionX, explosionY, 100 - explosion * 5, 100 - explosion * 5);
    noStroke();
    explosion = explosion - 1;
  }
  fill(130, 110, 95);
  ellipse(a1X, a1Y, 80, 80);
  ellipse(a2X, a2Y, 80, 80);
  fill(100, 85, 75);
  ellipse(a1X - 15, a1Y - 10, 20, 20);
  ellipse(a2X - 15, a2Y - 10, 20, 20);
  // Rakete: nach einem Zusammenstoss kurz rot
  if (getroffen > 0) {
    fill(255, 90, 90);
    getroffen = getroffen - 1;
  } else {
    fill(230, 230, 240);
  }
  rect(raketeX - 20, 640, 40, 100);
  fill(220, 40, 40);
  triangle(raketeX - 20, 640, raketeX + 20, 640, raketeX, 590);
  triangle(raketeX - 20, 740, raketeX - 20, 700, raketeX - 45, 740);
  triangle(raketeX + 20, 740, raketeX + 20, 700, raketeX + 45, 740);
  fill(255);
  textSize(24);
  text("Pfeile: steuern    Leertaste: schiessen", 20, 40);
  text("Punkte: " + punkte, 20, 75);
  text("Stufe: " + stufe, 680, 75);
}
function keyPressed() {
  if (key == " " && schussAktiv == false) {
    schussAktiv = true;
    schussX = raketeX;
    schussY = 570;
  }
}
`,
  // === MODUL 5 ===
  "m5t1_1": `let rot = 40;
let gruen = 120;
let blau = 200;
let klicks = 0;
let knopf;
function setup() {
  createCanvas(800, 800);
  // Der Knopf wird nur einmal erstellt - darum steht er in setup()
  knopf = createButton("Neue Farbe");
  knopf.position(340, 420);
  knopf.mousePressed(neueFarbe);
}
function draw() {
  background(rot, gruen, blau);
  // Weisse Schrift mit schwarzem Rand ist auf jeder Farbe lesbar
  stroke(0);
  strokeWeight(4);
  fill(255);
  textSize(32);
  text("Klicke auf den Knopf", 250, 360);
  text("Klicks: " + klicks, 20, 50);
}
// Diese Funktion ruft der Knopf bei jedem Klick auf
function neueFarbe() {
  rot = random(0, 255);
  gruen = random(0, 255);
  blau = random(0, 255);
  klicks = klicks + 1;
}
`,
  "m5t1_2": `let form = "ellipse";
let rot = 255;
let gruen = 200;
let blau = 0;
let knopfKreis;
let knopfRechteck;
let knopfDreieck;
function setup() {
  createCanvas(800, 800);
  knopfKreis = createButton("Kreis");
  knopfKreis.position(150, 30);
  knopfKreis.mousePressed(kreisWaehlen);
  knopfRechteck = createButton("Rechteck");
  knopfRechteck.position(330, 30);
  knopfRechteck.mousePressed(rechteckWaehlen);
  knopfDreieck = createButton("Dreieck");
  knopfDreieck.position(550, 30);
  knopfDreieck.mousePressed(dreieckWaehlen);
}
function draw() {
  background(30, 30, 50);
  noStroke();
  fill(rot, gruen, blau);
  // Die Form folgt der Maus
  if (form == "ellipse") {
    ellipse(mouseX, mouseY, 160, 160);
  } else if (form == "rechteck") {
    rect(mouseX - 80, mouseY - 80, 160, 160);
  } else {
    triangle(mouseX - 90, mouseY + 80, mouseX + 90, mouseY + 80, mouseX, mouseY - 90);
  }
  fill(255);
  textSize(26);
  text("Form: " + form, 20, 770);
}
function kreisWaehlen() {
  form = "ellipse";
  rot = random(0, 255);
  gruen = random(0, 255);
  blau = random(0, 255);
}
function rechteckWaehlen() {
  form = "rechteck";
  rot = random(0, 255);
  gruen = random(0, 255);
  blau = random(0, 255);
}
function dreieckWaehlen() {
  form = "dreieck";
  rot = random(0, 255);
  gruen = random(0, 255);
  blau = random(0, 255);
}
`,
  "m5t1_3": `let stimmung = "froh";
let traeneY = 440;
let knopfFroh;
let knopfTraurig;
let knopfWuetend;
function setup() {
  createCanvas(800, 800);
  knopfFroh = createButton("Froh");
  knopfFroh.position(160, 30);
  knopfFroh.mousePressed(froh);
  knopfTraurig = createButton("Traurig");
  knopfTraurig.position(350, 30);
  knopfTraurig.mousePressed(traurig);
  knopfWuetend = createButton("Wuetend");
  knopfWuetend.position(550, 30);
  knopfWuetend.mousePressed(wuetend);
}
function draw() {
  background(150, 210, 255);
  noStroke();
  let x = 400;
  let y = 450;
  let rot = 255;
  let gruen = 210;
  let blau = 60;
  // Die Stimmung bestimmt die Farbe des Gesichts
  if (stimmung == "traurig") {
    rot = 120;
    gruen = 170;
    blau = 230;
  } else if (stimmung == "wuetend") {
    rot = 230;
    gruen = 70;
    blau = 50;
    x = 400 + random(-6, 6);
  }
  fill(rot, gruen, blau);
  ellipse(x, y, 400, 400);
  fill(255);
  ellipse(x - 80, y - 50, 90, 60);
  ellipse(x + 80, y - 50, 90, 60);
  fill(30);
  ellipse(x - 80, y - 50, 30, 30);
  ellipse(x + 80, y - 50, 30, 30);
  traeneY = traeneY + 4;
  if (traeneY > 650) {
    traeneY = 440;
  }
  stroke(60, 40, 20);
  strokeWeight(12);
  // Mund und Augenbrauen passend zur Stimmung
  if (stimmung == "froh") {
    line(x - 120, y - 120, x - 40, y - 130);
    line(x + 40, y - 130, x + 120, y - 120);
    noStroke();
    fill(200, 40, 60);
    ellipse(x, y + 90, 200, 110);
    fill(rot, gruen, blau);
    ellipse(x, y + 60, 220, 90);
  } else if (stimmung == "traurig") {
    line(x - 120, y - 100, x - 40, y - 125);
    line(x + 40, y - 125, x + 120, y - 100);
    noStroke();
    fill(200, 40, 60);
    ellipse(x, y + 110, 200, 110);
    fill(rot, gruen, blau);
    ellipse(x, y + 140, 220, 90);
    fill(80, 140, 255);
    ellipse(x - 90, traeneY, 20, 30);
  } else {
    line(x - 120, y - 130, x - 40, y - 95);
    line(x + 40, y - 95, x + 120, y - 130);
    noStroke();
    fill(90, 20, 20);
    rect(x - 80, y + 90, 160, 25);
  }
}
function froh() {
  stimmung = "froh";
}
function traurig() {
  stimmung = "traurig";
}
function wuetend() {
  stimmung = "wuetend";
}
`,
  "m5t2_1": `let regler;
function setup() {
  createCanvas(800, 800);
  // Regler von 20 bis 600, am Anfang auf 200
  regler = createSlider(20, 600, 200);
  regler.position(300, 740);
}
function draw() {
  background(25, 25, 45);
  // value() liest die Zahl, auf der der Regler gerade steht
  let groesse = regler.value();
  let blau = 255 - groesse / 3;
  noStroke();
  fill(255, 120, blau);
  ellipse(400, 380, groesse, groesse);
  fill(255);
  textSize(28);
  text("Groesse: " + groesse, 20, 50);
  text("Regler:", 180, 762);
}
`,
  "m5t2_2": `let reglerRot;
let reglerGruen;
let reglerBlau;
function setup() {
  createCanvas(800, 800);
  // Drei Regler von 0 bis 255
  reglerRot = createSlider(0, 255, 255);
  reglerRot.position(250, 620);
  reglerGruen = createSlider(0, 255, 120);
  reglerGruen.position(250, 680);
  reglerBlau = createSlider(0, 255, 40);
  reglerBlau.position(250, 740);
}
function draw() {
  background(30);
  let rot = reglerRot.value();
  let gruen = reglerGruen.value();
  let blau = reglerBlau.value();
  // Die gemischte Farbe
  noStroke();
  fill(rot, gruen, blau);
  ellipse(400, 290, 420, 420);
  // Kleine Kreise zeigen die einzelnen Farbanteile
  fill(rot, 0, 0);
  ellipse(200, 640, 40, 40);
  fill(0, gruen, 0);
  ellipse(200, 700, 40, 40);
  fill(0, 0, blau);
  ellipse(200, 760, 40, 40);
  fill(255);
  textSize(26);
  text("Rot: " + rot, 20, 650);
  text("Gruen: " + gruen, 20, 710);
  text("Blau: " + blau, 20, 770);
}
`,
  "m5t2_3": `let raketeY = 600;
let gestartet = false;
let reglerTempo;
let reglerFlamme;
let knopf;
function setup() {
  createCanvas(800, 800);
  reglerTempo = createSlider(1, 20, 5);
  reglerTempo.position(210, 30);
  reglerFlamme = createSlider(20, 200, 80);
  reglerFlamme.position(210, 90);
  knopf = createButton("Start");
  knopf.position(620, 40);
  knopf.mousePressed(starten);
}
function draw() {
  background(10, 10, 40);
  let tempo = reglerTempo.value();
  let flamme = reglerFlamme.value();
  noStroke();
  // Sterne
  fill(255);
  ellipse(100, 300, 6, 6);
  ellipse(650, 220, 6, 6);
  ellipse(300, 480, 6, 6);
  ellipse(560, 420, 6, 6);
  // Startrampe
  fill(90, 90, 110);
  rect(300, 660, 200, 30);
  if (gestartet) {
    raketeY = raketeY - tempo;
    // Die Flamme ist so lang, wie der Regler sagt - und flackert
    let gruen = random(80, 220);
    fill(255, gruen, 0);
    ellipse(400, raketeY + 50 + flamme / 2, 34, flamme + random(-15, 15));
  }
  // Oben raus: zurueck auf die Startrampe
  if (raketeY < -150) {
    raketeY = 600;
    gestartet = false;
  }
  fill(230, 230, 240);
  rect(380, raketeY - 40, 40, 100);
  fill(220, 40, 40);
  triangle(380, raketeY - 40, 420, raketeY - 40, 400, raketeY - 90);
  triangle(380, raketeY + 60, 380, raketeY + 20, 355, raketeY + 60);
  triangle(420, raketeY + 60, 420, raketeY + 20, 445, raketeY + 60);
  fill(255);
  textSize(26);
  text("Tempo: " + tempo, 20, 50);
  text("Flamme: " + flamme, 20, 110);
  if (gestartet == false) {
    text("Regler einstellen, dann Start klicken", 180, 760);
  }
}
function starten() {
  gestartet = true;
}
`,
  "m5t3_1": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  noStroke();
  // frameCount zaehlt die Bilder: 1, 2, 3, ... (etwa 60 pro Sekunde)
  // % 60 ist der Rest beim Teilen durch 60: 0, 1, 2, ... 59, dann wieder 0
  let rest = frameCount % 60;
  // Gehaeuse
  fill(70, 70, 90);
  rect(200, 250, 400, 220);
  rect(380, 470, 40, 280);
  // Gelbes Licht: 30 Bilder an, 30 Bilder aus
  if (rest < 30) {
    fill(255, 220, 0);
    ellipse(300, 360, 220, 220);
    fill(255, 240, 120);
  } else {
    fill(80, 70, 20);
  }
  ellipse(300, 360, 140, 140);
  // Rotes Licht blinkt schneller: 10 an, 10 aus
  if (frameCount % 20 < 10) {
    fill(255, 40, 60);
  } else {
    fill(80, 20, 30);
  }
  ellipse(500, 360, 140, 140);
  fill(255);
  textSize(28);
  text("frameCount: " + frameCount, 20, 50);
  text("frameCount % 60: " + rest, 20, 90);
}
`,
  "m5t3_2": `let autoX = -200;
let rot = 50;
let gruen = 120;
let blau = 255;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(150, 210, 255);
  noStroke();
  // zeit laeuft von 0 bis 299 und faengt dann wieder bei 0 an
  let zeit = frameCount % 300;
  let licht = "rot";
  if (zeit < 120) {
    licht = "rot";
  } else if (zeit < 150) {
    licht = "gelb";
  } else if (zeit < 270) {
    licht = "gruen";
  } else {
    licht = "gelb";
  }
  // Strasse mit Haltelinie
  fill(80, 180, 90);
  rect(0, 500, 800, 300);
  fill(70);
  rect(0, 560, 800, 160);
  fill(255);
  rect(370, 560, 12, 160);
  // Ampel: alle Lichter dunkel, dann das aktuelle hell
  fill(50);
  rect(470, 340, 20, 220);
  rect(420, 100, 120, 260);
  fill(90, 20, 20);
  ellipse(480, 150, 70, 70);
  fill(90, 80, 20);
  ellipse(480, 230, 70, 70);
  fill(20, 80, 30);
  ellipse(480, 310, 70, 70);
  if (licht == "rot") {
    fill(255, 40, 40);
    ellipse(480, 150, 70, 70);
  } else if (licht == "gelb") {
    fill(255, 210, 0);
    ellipse(480, 230, 70, 70);
  } else {
    fill(40, 230, 80);
    ellipse(480, 310, 70, 70);
  }
  // Das Auto faehrt bei Gruen - oder wenn es nicht direkt vor der Haltelinie steht
  if (licht == "gruen" || autoX < 200 || autoX > 260) {
    autoX = autoX + 4;
  }
  if (autoX > 850) {
    autoX = -200;
    rot = random(0, 255);
    gruen = random(0, 255);
    blau = random(0, 255);
  }
  fill(rot, gruen, blau);
  rect(autoX, 600, 160, 50);
  rect(autoX + 30, 570, 90, 40);
  fill(30);
  ellipse(autoX + 35, 655, 40, 40);
  ellipse(autoX + 125, 655, 40, 40);
  fill(0);
  textSize(28);
  text("zeit: " + zeit, 20, 50);
  text("Licht: " + licht, 20, 90);
}
`,
  "m5t3_3": `let zahl = 10;
let raketeY = 600;
let rot = 255;
let gruen = 255;
let blau = 255;
let knopf;
function setup() {
  createCanvas(800, 800);
  knopf = createButton("Neustart");
  knopf.position(620, 30);
  knopf.mousePressed(neustart);
}
function draw() {
  background(10, 10, 40);
  noStroke();
  // Jede Sekunde (alle 60 Bilder) wird zahl um 1 kleiner - aber nicht unter 0
  if (frameCount % 60 == 0 && zahl > 0) {
    zahl = zahl - 1;
    rot = random(100, 255);
    gruen = random(100, 255);
    blau = random(100, 255);
  }
  // Sterne blinken abwechselnd
  if (frameCount % 40 < 20) {
    fill(255);
  } else {
    fill(90);
  }
  ellipse(120, 200, 8, 8);
  ellipse(650, 330, 8, 8);
  ellipse(250, 520, 8, 8);
  ellipse(700, 600, 8, 8);
  fill(90, 90, 110);
  rect(300, 660, 200, 30);
  // Grosse Zahl in der Mitte oben
  fill(rot, gruen, blau);
  textAlign(CENTER, CENTER);
  textSize(160);
  if (zahl > 0) {
    text(zahl, 400, 250);
  } else {
    textSize(80);
    text("Abflug", 400, 250);
  }
  textAlign(LEFT, BASELINE);
  // Bei 0 startet die Rakete
  if (zahl == 0) {
    raketeY = raketeY - 6;
    let flammeGruen = random(80, 220);
    fill(255, flammeGruen, 0);
    ellipse(400, raketeY + 100, 36, random(70, 120));
  }
  fill(230, 230, 240);
  rect(380, raketeY - 40, 40, 100);
  fill(220, 40, 40);
  triangle(380, raketeY - 40, 420, raketeY - 40, 400, raketeY - 90);
  triangle(380, raketeY + 60, 380, raketeY + 20, 355, raketeY + 60);
  triangle(420, raketeY + 60, 420, raketeY + 20, 445, raketeY + 60);
}
function neustart() {
  zahl = 10;
  raketeY = 600;
}
`,
  "m5t4_1": `let regler;
function setup() {
  createCanvas(800, 800);
  // Hintergrund nur einmal: alles Gemalte bleibt liegen
  background(255, 250, 235);
  regler = createSlider(5, 80, 30);
  regler.position(230, 35);
}
function draw() {
  let groesse = regler.value();
  // Malen nur bei gedrueckter Maus und nicht oben in der Leiste
  if (mouseIsPressed && mouseY > 100) {
    let rot = mouseX / 3;
    let blau = mouseY / 3;
    noStroke();
    fill(rot, 150, blau);
    ellipse(mouseX, mouseY, groesse, groesse);
  }
  // Leiste oben: wird jedes Bild neu gezeichnet
  noStroke();
  fill(50, 50, 70);
  rect(0, 0, 800, 100);
  fill(255);
  textSize(26);
  text("Pinsel: " + groesse, 20, 60);
  fill(255, 250, 235);
  ellipse(700, 50, groesse, groesse);
}
`,
  "m5t4_2": `let rot = 230;
let gruen = 40;
let blau = 60;
let regler;
let knopfRot;
let knopfGelb;
let knopfBlau;
let knopfZufall;
let knopfLoeschen;
function setup() {
  createCanvas(800, 800);
  background(255, 250, 235);
  regler = createSlider(5, 80, 30);
  regler.position(200, 90);
  knopfRot = createButton("Rot");
  knopfRot.position(20, 20);
  knopfRot.mousePressed(rotWaehlen);
  knopfGelb = createButton("Gelb");
  knopfGelb.position(140, 20);
  knopfGelb.mousePressed(gelbWaehlen);
  knopfBlau = createButton("Blau");
  knopfBlau.position(260, 20);
  knopfBlau.mousePressed(blauWaehlen);
  knopfZufall = createButton("Zufall");
  knopfZufall.position(380, 20);
  knopfZufall.mousePressed(zufallWaehlen);
  knopfLoeschen = createButton("Loeschen");
  knopfLoeschen.position(620, 20);
  knopfLoeschen.mousePressed(loeschen);
}
function draw() {
  let groesse = regler.value();
  if (mouseIsPressed && mouseY > 140) {
    noStroke();
    fill(rot, gruen, blau);
    ellipse(mouseX, mouseY, groesse, groesse);
  }
  noStroke();
  fill(50, 50, 70);
  rect(0, 0, 800, 140);
  fill(255);
  textSize(26);
  text("Pinsel: " + groesse, 20, 112);
  // Vorschau: so sieht der Pinsel gerade aus
  fill(rot, gruen, blau);
  ellipse(560, 100, groesse, groesse);
}
function rotWaehlen() {
  rot = 230;
  gruen = 40;
  blau = 60;
}
function gelbWaehlen() {
  rot = 255;
  gruen = 210;
  blau = 0;
}
function blauWaehlen() {
  rot = 40;
  gruen = 110;
  blau = 255;
}
function zufallWaehlen() {
  rot = random(0, 255);
  gruen = random(0, 255);
  blau = random(0, 255);
}
// background() malt alles zu - das Bild ist leer
function loeschen() {
  background(255, 250, 235);
}
`,
  "m5t4_3": `let vierfach = false;
let regler;
let knopfLoeschen;
let knopfVierfach;
function setup() {
  createCanvas(800, 800);
  background(15, 15, 30);
  regler = createSlider(5, 60, 25);
  regler.position(200, 75);
  knopfVierfach = createButton("Vierfach an/aus");
  knopfVierfach.position(20, 20);
  knopfVierfach.mousePressed(vierfachUmschalten);
  knopfLoeschen = createButton("Loeschen");
  knopfLoeschen.position(620, 20);
  knopfLoeschen.mousePressed(loeschen);
}
function draw() {
  let groesse = regler.value();
  // Die Farbe wechselt mit der Zeit: frameCount % 255 laeuft von 0 bis 254
  let rot = frameCount % 255;
  let gruen = 255 - frameCount % 255;
  let blau = 220;
  noStroke();
  fill(rot, gruen, blau);
  if (mouseIsPressed && mouseY > 120) {
    ellipse(mouseX, mouseY, groesse, groesse);
    // Spiegelbild: gleich weit vom rechten Rand weg wie die Maus vom linken
    ellipse(800 - mouseX, mouseY, groesse, groesse);
  }
  if (mouseIsPressed && mouseY > 120 && vierfach) {
    ellipse(mouseX, 920 - mouseY, groesse, groesse);
    ellipse(800 - mouseX, 920 - mouseY, groesse, groesse);
  }
  // Spiegel-Linie in der Mitte
  stroke(255, 255, 255, 60);
  strokeWeight(2);
  line(400, 120, 400, 800);
  noStroke();
  fill(50, 50, 70);
  rect(0, 0, 800, 120);
  fill(255);
  textSize(24);
  text("Pinsel: " + groesse, 20, 97);
  fill(rot, gruen, blau);
  ellipse(560, 80, groesse, groesse);
}
function vierfachUmschalten() {
  if (vierfach) {
    vierfach = false;
  } else {
    vierfach = true;
  }
}
function loeschen() {
  background(15, 15, 30);
}
`,
  "m5t5_1": `let x1 = 200;
let y1 = 300;
let richtungX1 = 1;
let richtungY1 = 0.7;
let x2 = 550;
let y2 = 550;
let richtungX2 = -0.6;
let richtungY2 = 1;
let regler;
function setup() {
  createCanvas(800, 800);
  regler = createSlider(0, 20, 6);
  regler.position(180, 735);
}
function draw() {
  background(20, 15, 40);
  let tempo = regler.value();
  // Richtung mal Tempo: der Regler macht beide Kreise schneller oder langsamer
  x1 = x1 + richtungX1 * tempo;
  y1 = y1 + richtungY1 * tempo;
  x2 = x2 + richtungX2 * tempo;
  y2 = y2 + richtungY2 * tempo;
  // Am Rand zeigt die Richtung wieder ins Bild
  if (x1 > 740) {
    richtungX1 = -1;
  }
  if (x1 < 60) {
    richtungX1 = 1;
  }
  if (y1 > 640) {
    richtungY1 = -0.7;
  }
  if (y1 < 60) {
    richtungY1 = 0.7;
  }
  if (x2 > 740) {
    richtungX2 = -0.6;
  }
  if (x2 < 60) {
    richtungX2 = 0.6;
  }
  if (y2 > 640) {
    richtungY2 = -1;
  }
  if (y2 < 60) {
    richtungY2 = 1;
  }
  noStroke();
  fill(255, 80, 160);
  ellipse(x1, y1, 120, 120);
  fill(60, 200, 255);
  ellipse(x2, y2, 120, 120);
  // Boden-Leiste fuer den Regler
  fill(50, 50, 70);
  rect(0, 700, 800, 100);
  fill(255);
  textSize(26);
  text("Tempo: " + tempo, 20, 760);
}
`,
  "m5t5_2": `let x1 = 200;
let y1 = 300;
let richtungX1 = 1;
let richtungY1 = 0.7;
let x2 = 550;
let y2 = 550;
let richtungX2 = -0.6;
let richtungY2 = 1;
let party = false;
let hintergrundRot = 20;
let hintergrundGruen = 15;
let hintergrundBlau = 40;
let regler;
let knopf;
function setup() {
  createCanvas(800, 800);
  regler = createSlider(0, 20, 6);
  regler.position(180, 735);
  knopf = createButton("Party");
  knopf.position(620, 735);
  knopf.mousePressed(partyUmschalten);
}
function draw() {
  // Party: alle 20 Bilder ein neuer Zufalls-Hintergrund
  if (party && frameCount % 20 == 0) {
    hintergrundRot = random(0, 255);
    hintergrundGruen = random(0, 255);
    hintergrundBlau = random(0, 255);
  }
  if (party) {
    background(hintergrundRot, hintergrundGruen, hintergrundBlau);
  } else {
    background(20, 15, 40);
  }
  let tempo = regler.value();
  x1 = x1 + richtungX1 * tempo;
  y1 = y1 + richtungY1 * tempo;
  x2 = x2 + richtungX2 * tempo;
  y2 = y2 + richtungY2 * tempo;
  if (x1 > 740) {
    richtungX1 = -1;
  }
  if (x1 < 60) {
    richtungX1 = 1;
  }
  if (y1 > 640) {
    richtungY1 = -0.7;
  }
  if (y1 < 60) {
    richtungY1 = 0.7;
  }
  if (x2 > 740) {
    richtungX2 = -0.6;
  }
  if (x2 < 60) {
    richtungX2 = 0.6;
  }
  if (y2 > 640) {
    richtungY2 = -1;
  }
  if (y2 < 60) {
    richtungY2 = 1;
  }
  noStroke();
  if (party) {
    // Jeder Kreis bekommt jedes Bild neue Zufallsfarben
    let rot = random(0, 255);
    let gruen = random(0, 255);
    let blau = random(0, 255);
    fill(rot, gruen, blau);
    ellipse(x1, y1, 120, 120);
    rot = random(0, 255);
    gruen = random(0, 255);
    blau = random(0, 255);
    fill(rot, gruen, blau);
    ellipse(x2, y2, 120, 120);
  } else {
    fill(255, 80, 160);
    ellipse(x1, y1, 120, 120);
    fill(60, 200, 255);
    ellipse(x2, y2, 120, 120);
  }
  fill(50, 50, 70);
  rect(0, 700, 800, 100);
  fill(255);
  textSize(26);
  text("Tempo: " + tempo, 20, 760);
}
// Ein Klick schaltet die Party an - der naechste wieder aus
function partyUmschalten() {
  if (party) {
    party = false;
  } else {
    party = true;
  }
}
`,
  "m5t5_3": `let x1 = 200;
let y1 = 200;
let richtungX1 = 1;
let richtungY1 = 0.7;
let x2 = 550;
let y2 = 450;
let richtungX2 = -0.6;
let richtungY2 = 1;
let party = false;
let reglerTempo;
let reglerGroesse;
let knopf;
function setup() {
  createCanvas(800, 800);
  reglerTempo = createSlider(0, 20, 6);
  reglerTempo.position(190, 690);
  reglerGroesse = createSlider(40, 300, 120);
  reglerGroesse.position(190, 745);
  knopf = createButton("Party");
  knopf.position(620, 690);
  knopf.mousePressed(partyUmschalten);
}
function draw() {
  let tempo = reglerTempo.value();
  let groesse = reglerGroesse.value();
  let radius = groesse / 2;
  let rot = random(0, 255);
  let gruen = random(0, 255);
  let blau = random(0, 255);
  // Party: nur alle 20 Bilder ein neuer Hintergrund - dazwischen ziehen die Kreise bunte Spuren
  if (party && frameCount % 20 == 0) {
    background(rot, gruen, blau);
  } else if (party == false) {
    background(20, 15, 40);
  }
  x1 = x1 + richtungX1 * tempo;
  y1 = y1 + richtungY1 * tempo;
  x2 = x2 + richtungX2 * tempo;
  y2 = y2 + richtungY2 * tempo;
  // Am Rand eine zufaellige neue Richtung zurueck ins Bild
  if (x1 > 800 - radius) {
    richtungX1 = random(-1.5, -0.5);
  }
  if (x1 < radius) {
    richtungX1 = random(0.5, 1.5);
  }
  if (y1 > 670 - radius) {
    richtungY1 = random(-1.5, -0.5);
  }
  if (y1 < radius) {
    richtungY1 = random(0.5, 1.5);
  }
  if (x2 > 800 - radius) {
    richtungX2 = random(-1.5, -0.5);
  }
  if (x2 < radius) {
    richtungX2 = random(0.5, 1.5);
  }
  if (y2 > 670 - radius) {
    richtungY2 = random(-1.5, -0.5);
  }
  if (y2 < radius) {
    richtungY2 = random(0.5, 1.5);
  }
  noStroke();
  if (party) {
    fill(rot, gruen, blau);
  } else {
    fill(255, 80, 160);
  }
  ellipse(x1, y1, groesse, groesse);
  // Farben vertauscht: der zweite Kreis bekommt eine andere Zufallsfarbe
  if (party) {
    fill(blau, rot, gruen);
  } else {
    fill(60, 200, 255);
  }
  ellipse(x2, y2, groesse, groesse);
  fill(50, 50, 70);
  rect(0, 670, 800, 130);
  fill(255);
  textSize(24);
  text("Tempo: " + tempo, 20, 712);
  text("Groesse: " + groesse, 20, 767);
  textSize(20);
  text("Leertaste: neue Richtungen", 500, 785);
}
function partyUmschalten() {
  if (party) {
    party = false;
  } else {
    party = true;
  }
}
function keyPressed() {
  if (key == " ") {
    richtungX1 = random(-1.5, 1.5);
    richtungY1 = random(-1.5, 1.5);
    richtungX2 = random(-1.5, 1.5);
    richtungY2 = random(-1.5, 1.5);
  }
}
`,
  // === MODUL 6 ===
  "m6t1_1": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(30, 30, 60);
  noStroke();
  textSize(24);
  // Die Schleife laeuft 10 Mal: i ist nacheinander 0, 1, 2, ... 9
  for (let i = 0; i < 10; i = i + 1) {
    let x = 40 + i * 80;
    fill(255, 200, 0);
    ellipse(x, 400, 60, 60);
    // Unter jeden Kreis schreiben wir, welchen Wert i gerade hat
    fill(255);
    text(i, x - 7, 470);
  }
  textSize(26);
  text("Zehn Kreise mit einer Schleife", 20, 40);
}
`,
  "m6t1_2": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(30, 30, 60);
  noStroke();
  textSize(24);
  for (let i = 0; i < 10; i = i + 1) {
    let x = 40 + i * 80;
    // Mit jedem Durchgang wird der Kreis groesser und rutscht nach oben
    let groesse = 20 + i * 6;
    let y = 600 - i * 45;
    fill(255, 120, 60);
    ellipse(x, y, groesse, groesse);
    fill(255);
    text(i, x - 7, y + groesse / 2 + 35);
  }
  textSize(26);
  text("Groesse = 20 + i * 6", 20, 40);
}
`,
  "m6t1_3": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(30, 30, 60);
  // Alle 10 Bilder wandert das Licht einen Kreis weiter: 0, 1, 2, ... 9, 0, 1, ...
  let aktiv = int(frameCount / 10) % 10;
  for (let i = 0; i < 10; i = i + 1) {
    let x = 40 + i * 80;
    // Farbverlauf: kleines i = dunkel, grosses i = hell
    let rot = i * 20;
    let gruen = i * 20;
    let blau = 30 + i * 25;
    let groesse = 60;
    if (i == aktiv) {
      groesse = 78;
      rot = 255;
      gruen = 230;
      blau = 80;
    }
    stroke(255);
    strokeWeight(3);
    fill(rot, gruen, blau);
    ellipse(x, 400, groesse, groesse);
  }
  noStroke();
  fill(255);
  textSize(26);
  text("Lauflicht: aktiv = " + aktiv, 20, 40);
}
`,
  "m6t2_1": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  stroke(20, 20, 40);
  strokeWeight(4);
  // Zuerst den groessten Ring, dann immer kleiner - sonst wuerde er alle anderen verdecken
  for (let i = 0; i < 10; i = i + 1) {
    let groesse = 700 - i * 70;
    let gruen = i * 25;
    fill(255, gruen, 60);
    ellipse(400, 400, groesse, groesse);
  }
  noStroke();
  fill(255);
  textSize(26);
  text("Zielscheibe aus 10 Ringen", 20, 40);
}
`,
  "m6t2_2": `let rot = 220;
let gruen = 30;
let blau = 40;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  noStroke();
  for (let i = 0; i < 10; i = i + 1) {
    let groesse = 700 - i * 70;
    // i % 2 ist 0 bei geraden Zahlen: 0, 2, 4, ... Dann Farbe, sonst Weiss
    if (i % 2 == 0) {
      fill(rot, gruen, blau);
    } else {
      fill(255);
    }
    ellipse(400, 400, groesse, groesse);
  }
  fill(255);
  textSize(26);
  text("Klicke: neue Farbe", 20, 40);
}
function mousePressed() {
  rot = random(0, 255);
  gruen = random(0, 255);
  blau = random(0, 255);
}
`,
  "m6t2_3": `let rot = 220;
let gruen = 30;
let blau = 40;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  noStroke();
  // wachsen zaehlt 0, 2, 4, ... 138 und beginnt dann wieder bei 0
  let wachsen = frameCount * 2 % 140;
  for (let i = 0; i < 11; i = i + 1) {
    let groesse = 700 - i * 70 + wachsen;
    if (i % 2 == 0) {
      fill(rot, gruen, blau);
    } else {
      fill(255);
    }
    ellipse(400, 400, groesse, groesse);
  }
  // Ein fester Punkt in der Mitte
  fill(255, 220, 0);
  ellipse(400, 400, 40, 40);
  // Dunkler Rand um die Schrift: so bleibt sie auf jedem Ring lesbar
  stroke(20, 20, 40);
  strokeWeight(5);
  fill(255);
  textSize(26);
  text("Klicke: neue Farbe    wachsen = " + wachsen, 20, 40);
}
function mousePressed() {
  rot = random(0, 255);
  gruen = random(0, 255);
  blau = random(0, 255);
}
`,
  "m6t3_1": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 40);
  // Gleicher Startwert = jedes Bild dieselben Zufallszahlen. So bleiben die Sterne stehen.
  randomSeed(42);
  noStroke();
  for (let i = 0; i < 100; i = i + 1) {
    let x = random(0, 800);
    let y = random(0, 800);
    let gelb = random(150, 255);
    // i % 4 ist 0, 1, 2 oder 3 - so gibt es vier Sterngroessen: 3, 5, 7 und 9
    let groesse = 3 + i % 4 * 2;
    fill(255, 255, gelb);
    ellipse(x, y, groesse, groesse);
  }
  fill(255);
  textSize(26);
  text("100 Sterne", 20, 40);
}
`,
  "m6t3_2": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 40);
  randomSeed(42);
  noStroke();
  for (let i = 0; i < 100; i = i + 1) {
    let x = random(0, 800);
    let y = random(0, 800);
    let groesse = random(2, 6);
    let blau = random(150, 255);
    // Jeder Stern funkelt zu einer anderen Zeit, weil i mitgerechnet wird
    let funkeln = (frameCount + i * 7) % 60;
    if (funkeln < 8) {
      groesse = groesse + 10;
      blau = 80;
    }
    fill(255, 255, blau);
    ellipse(x, y, groesse, groesse);
  }
  fill(255);
  textSize(26);
  text("Die Sterne funkeln", 20, 40);
}
`,
  "m6t3_3": `let raketeX = 400;
let raketeY = 600;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 40);
  randomSeed(42);
  noStroke();
  for (let i = 0; i < 100; i = i + 1) {
    // tempo ist 1, 2 oder 3: nahe Sterne sind groesser und ziehen schneller vorbei
    let tempo = 1 + i % 3;
    let x = random(0, 800);
    // % 800 bringt den Stern unten raus wieder oben rein
    let y = (random(0, 800) + frameCount * tempo) % 800;
    let blau = random(150, 255);
    fill(255, 255, blau);
    ellipse(x, y, tempo * 2, tempo * 2);
  }
  if (keyIsDown(LEFT_ARROW) && raketeX > 50) {
    raketeX = raketeX - 6;
  }
  if (keyIsDown(RIGHT_ARROW) && raketeX < 750) {
    raketeX = raketeX + 6;
  }
  if (keyIsDown(UP_ARROW) && raketeY > 150) {
    raketeY = raketeY - 6;
  }
  if (keyIsDown(DOWN_ARROW) && raketeY < 680) {
    raketeY = raketeY + 6;
  }
  // Flamme: ihre Laenge springt mit frameCount hin und her
  fill(255, 160, 0);
  ellipse(raketeX, raketeY + 75, 30, 40 + frameCount % 4 * 8);
  fill(230, 230, 240);
  rect(raketeX - 20, raketeY - 40, 40, 100);
  fill(220, 40, 40);
  triangle(raketeX - 20, raketeY - 40, raketeX + 20, raketeY - 40, raketeX, raketeY - 90);
  triangle(raketeX - 20, raketeY + 60, raketeX - 20, raketeY + 20, raketeX - 45, raketeY + 60);
  triangle(raketeX + 20, raketeY + 60, raketeX + 20, raketeY + 20, raketeX + 45, raketeY + 60);
  fill(255);
  textSize(26);
  text("Pfeiltasten: Rakete steuern", 20, 40);
}
`,
  "m6t4_1": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  strokeWeight(4);
  // 21 Linien: alle starten unten in der Mitte und enden oben bei x = 0, 40, 80, ... 800
  for (let i = 0; i < 21; i = i + 1) {
    let x = i * 40;
    let rot = 255 - i * 12;
    let blau = i * 12;
    stroke(rot, 80, blau);
    line(400, 760, x, 80);
  }
  noStroke();
  fill(255);
  textSize(26);
  text("Ein Faecher aus 21 Linien", 20, 40);
}
`,
  "m6t4_2": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  strokeWeight(3);
  for (let i = 0; i < 21; i = i + 1) {
    let x = i * 40;
    let gruen = i * 12;
    // Von oben und von unten zeigen alle Linien zur Maus
    stroke(255, gruen, 120);
    line(x, 0, mouseX, mouseY);
    stroke(80, gruen, 255);
    line(x, 800, mouseX, mouseY);
  }
  noStroke();
  fill(255, 230, 0);
  ellipse(mouseX, mouseY, 30, 30);
  fill(255);
  textSize(26);
  text("Bewege die Maus", 20, 40);
}
`,
  "m6t4_3": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 30);
  strokeWeight(2);
  for (let i = 0; i < 21; i = i + 1) {
    let a = i * 40;
    // Die Farben wandern mit frameCount weiter
    let rot = (i * 12 + frameCount * 2) % 255;
    let blau = 255 - rot;
    // Jede Linie verbindet einen Punkt auf einem Rand mit einem Punkt auf dem naechsten Rand
    stroke(rot, 100, blau);
    line(0, a, a, 800);
    line(a, 0, 800, a);
    stroke(blau, 220, rot);
    line(800, a, 800 - a, 800);
    line(0, 800 - a, a, 0);
  }
  noStroke();
  fill(255);
  textSize(26);
  text("Fadenbild", 345, 410);
}
`,
  "m6t5_1": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 25, 60);
  randomSeed(7);
  noStroke();
  // Strasse
  fill(50, 50, 55);
  rect(0, 680, 800, 120);
  for (let i = 0; i < 8; i = i + 1) {
    let x = 5 + i * 100;
    let hoehe = random(200, 420);
    let y = 680 - hoehe;
    let rot = random(60, 180);
    let gruen = random(60, 140);
    let blau = random(80, 200);
    fill(rot, gruen, blau);
    rect(x, y, 90, hoehe);
    // Vier Fenster, immer oben im Haus
    fill(255, 220, 90);
    rect(x + 15, y + 30, 20, 30);
    rect(x + 55, y + 30, 20, 30);
    rect(x + 15, y + 90, 20, 30);
    rect(x + 55, y + 90, 20, 30);
  }
  fill(255);
  textSize(26);
  text("Haeuserreihe", 20, 40);
}
`,
  "m6t5_2": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 25, 60);
  noStroke();
  // Sterne
  randomSeed(3);
  for (let i = 0; i < 80; i = i + 1) {
    let x = random(0, 800);
    let y = random(0, 500);
    let groesse = 2 + i % 3;
    fill(255, 255, 200);
    ellipse(x, y, groesse, groesse);
  }
  // Mond: ein gelber Kreis, ein Kreis in Himmelfarbe macht daraus eine Sichel
  fill(255, 240, 170);
  ellipse(650, 130, 110, 110);
  fill(20, 25, 60);
  ellipse(680, 110, 100, 100);
  fill(50, 50, 55);
  rect(0, 680, 800, 120);
  // Eigener Startwert fuer die Haeuser: Sie sehen genauso aus wie in Level 1
  randomSeed(7);
  // Licht an oder aus: alle 60 Bilder springt licht um eins weiter
  let licht = int(frameCount / 60);
  for (let i = 0; i < 8; i = i + 1) {
    let x = 5 + i * 100;
    let hoehe = random(200, 420);
    let y = 680 - hoehe;
    let rot = random(60, 180);
    let gruen = random(60, 140);
    let blau = random(80, 200);
    fill(rot, gruen, blau);
    rect(x, y, 90, hoehe);
    if ((i + licht) % 3 == 0) {
      fill(40, 40, 60);
    } else {
      fill(255, 220, 90);
    }
    rect(x + 15, y + 30, 20, 30);
    rect(x + 55, y + 30, 20, 30);
    rect(x + 15, y + 90, 20, 30);
    rect(x + 55, y + 90, 20, 30);
  }
  fill(255);
  textSize(26);
  text("Stadt bei Nacht", 20, 40);
}
`,
  "m6t5_3": `let regler;
function setup() {
  createCanvas(800, 800);
  regler = createSlider(0, 255, 30);
  regler.position(20, 60);
}
function draw() {
  // hell: 0 = tiefe Nacht, 255 = heller Tag
  let hell = regler.value();
  let himmelRot = hell * 0.4;
  let himmelGruen = hell * 0.7;
  let himmelBlau = 60 + hell * 0.75;
  background(himmelRot, himmelGruen, himmelBlau);
  noStroke();
  if (hell < 120) {
    randomSeed(3);
    for (let i = 0; i < 80; i = i + 1) {
      let x = random(0, 800);
      let y = random(0, 500);
      let groesse = 2 + i % 3;
      fill(255, 255, 200);
      ellipse(x, y, groesse, groesse);
    }
    fill(255, 240, 170);
    ellipse(650, 130, 110, 110);
    fill(himmelRot, himmelGruen, himmelBlau);
    ellipse(680, 110, 100, 100);
  } else {
    fill(255, 220, 0);
    ellipse(650, 130, 120, 120);
  }
  // Eigener Startwert fuer die Haeuser: Sie bleiben gleich, egal ob Sterne gezeichnet wurden
  randomSeed(7);
  let licht = int(frameCount / 60);
  for (let i = 0; i < 8; i = i + 1) {
    let x = 5 + i * 100;
    let hoehe = random(200, 420);
    let y = 680 - hoehe;
    let rot = random(60, 180);
    let gruen = random(60, 140);
    let blau = random(80, 200);
    fill(rot, gruen, blau);
    rect(x, y, 90, hoehe);
    if (hell >= 120) {
      fill(160, 210, 240);
    } else if ((i + licht) % 3 == 0) {
      fill(40, 40, 60);
    } else {
      fill(255, 220, 90);
    }
    rect(x + 15, y + 30, 20, 30);
    rect(x + 55, y + 30, 20, 30);
    rect(x + 15, y + 90, 20, 30);
    rect(x + 55, y + 90, 20, 30);
  }
  fill(50, 50, 55);
  rect(0, 680, 800, 120);
  fill(230);
  for (let i = 0; i < 10; i = i + 1) {
    rect(i * 80 + 20, 737, 40, 6);
  }
  // Vier Autos: gerade i fahren unten nach rechts, ungerade i oben nach links
  for (let i = 0; i < 4; i = i + 1) {
    let x = (frameCount * 3 + i * 250) % 1000 - 100;
    let y = 770;
    let richtung = 1;
    if (i % 2 == 1) {
      x = 900 - (frameCount * 4 + i * 250) % 1000;
      y = 712;
      richtung = -1;
    }
    let vorne = x + 50 * richtung;
    if (hell < 120) {
      fill(255, 240, 150, 110);
      triangle(vorne, y - 8, vorne + 170 * richtung, y - 35, vorne + 170 * richtung, y + 20);
    }
    // Die Farbe kommt aus i: Auto 0 ist rot, Auto 3 ist blau
    let rot = 255 - i * 70;
    let blau = 50 + i * 65;
    fill(rot, 60, blau);
    rect(x - 50, y - 20, 100, 28);
    rect(x - 25, y - 40, 50, 22);
    fill(20);
    ellipse(x - 30, y + 8, 22, 22);
    ellipse(x + 30, y + 8, 22, 22);
    fill(255, 250, 200);
    ellipse(vorne, y - 8, 10, 10);
  }
  fill(255);
  textSize(26);
  text("Regler: Tag oder Nacht", 20, 40);
}
`
};