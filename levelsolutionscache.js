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
  // Hintergrund nur einmal: jeder Faden bleibt liegen
  background(25, 30, 45);
}
function draw() {
  // Spieler 1: W A S D
  if (keyIsDown(87) && y1 > 80) {
    y1 = y1 - 4;
  }
  if (keyIsDown(83) && y1 < 780) {
    y1 = y1 + 4;
  }
  if (keyIsDown(65) && x1 > 20) {
    x1 = x1 - 4;
  }
  if (keyIsDown(68) && x1 < 780) {
    x1 = x1 + 4;
  }
  // Spieler 2: Pfeiltasten
  if (keyIsDown(UP_ARROW) && y2 > 80) {
    y2 = y2 - 4;
  }
  if (keyIsDown(DOWN_ARROW) && y2 < 780) {
    y2 = y2 + 4;
  }
  if (keyIsDown(LEFT_ARROW) && x2 > 20) {
    x2 = x2 - 4;
  }
  if (keyIsDown(RIGHT_ARROW) && x2 < 780) {
    x2 = x2 + 4;
  }
  // Die Farbe haengt davon ab, wo die Spieler gerade sind
  let rot = x1 * 0.3;
  let gruen = y2 * 0.3;
  let blau = 255 - y1 * 0.3;
  // Ein Faden zwischen den beiden Spielern
  stroke(rot, gruen, blau);
  strokeWeight(2);
  line(x1, y1, x2, y2);
  noStroke();
  fill(80, 200, 255);
  ellipse(x1, y1, 8, 8);
  fill(255, 160, 60);
  ellipse(x2, y2, 8, 8);
  // Nur die Leiste oben wird jedes Bild neu gemalt
  fill(25, 30, 45);
  rect(0, 0, 800, 60);
  fill(255);
  textSize(24);
  text("Spieler 1: W A S D    Spieler 2: Pfeiltasten    Leertaste: neu", 20, 40);
}
function keyPressed() {
  // Leertaste: alles wegwischen und neu anfangen
  if (key == " ") {
    background(25, 30, 45);
  }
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
}
// Diese Funktion ruft der Knopf bei jedem Klick auf
function neueFarbe() {
  rot = random(0, 255);
  gruen = random(0, 255);
  blau = random(0, 255);
}
`,
  "m5t1_2": `let form = "ellipse";
let formX = 400;
let formY = 430;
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
  if (form == "ellipse") {
    ellipse(formX, formY, 160, 160);
  } else if (form == "rechteck") {
    rect(formX - 80, formY - 80, 160, 160);
  } else {
    triangle(formX - 90, formY + 80, formX + 90, formY + 80, formX, formY - 90);
  }
  fill(255);
  textSize(26);
  text("Klicke auf die Zeichenflaeche", 230, 770);
}
// Ein Klick auf die Zeichenflaeche setzt die Form an die Maus
// mouseY > 100: ein Klick auf einen Knopf oben zaehlt nicht
function mousePressed() {
  if (mouseY > 100) {
    formX = mouseX;
    formY = mouseY;
  }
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
  text("Schiebe den Regler", 20, 762);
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
  // Kleine Kreise zeigen die einzelnen Farbanteile neben ihrem Regler
  fill(rot, 0, 0);
  ellipse(200, 640, 40, 40);
  fill(0, gruen, 0);
  ellipse(200, 700, 40, 40);
  fill(0, 0, blau);
  ellipse(200, 760, 40, 40);
  fill(255);
  textSize(26);
  text("Rot", 20, 650);
  text("Gruen", 20, 710);
  text("Blau", 20, 770);
  // Rechts neben jedem Regler steht seine Zahl
  text(rot, 600, 650);
  text(gruen, 600, 710);
  text(blau, 600, 770);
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
  text("Tempo", 20, 50);
  text("Flamme", 20, 110);
  if (gestartet == false) {
    text("Regler einstellen, dann Start klicken", 180, 760);
  }
}
function starten() {
  gestartet = true;
}
`,
  "m5t3_1": `let fischX = 400;
let farbwaehler;
function setup() {
  createCanvas(800, 800);
  // Farbwaehler oben links, Startfarbe Orange
  farbwaehler = createColorPicker("#ff8800");
  farbwaehler.position(30, 25);
}
function draw() {
  background(30, 110, 190);
  noStroke();
  // Sand
  fill(230, 200, 130);
  rect(0, 700, 800, 100);
  // Der Fisch schwimmt nach rechts und kommt links wieder herein
  fischX = fischX + 3;
  if (fischX > 950) {
    fischX = -150;
  }
  // Die Farbe aus dem Farbwaehler holen und damit den Fisch malen
  let farbe = farbwaehler.color();
  fill(farbe);
  ellipse(fischX, 400, 160, 90);
  triangle(fischX - 70, 400, fischX - 130, 350, fischX - 130, 450);
  // Auge
  fill(255);
  ellipse(fischX + 45, 388, 26, 26);
  fill(0);
  ellipse(fischX + 48, 388, 12, 12);
  fill(255);
  textSize(24);
  text("Farbe waehlen", 150, 52);
}
`,
  "m5t3_2": `let x = 200;
let y = 350;
let speedX = 6;
let speedY = 4;
let schalterSpuren;
let schalterBunt;
function setup() {
  createCanvas(800, 800);
  background(20, 20, 40);
  // Zwei Schalter, am Anfang ohne Haken
  schalterSpuren = createCheckbox("Spuren", false);
  schalterSpuren.position(30, 35);
  schalterBunt = createCheckbox("Bunt", false);
  schalterBunt.position(280, 35);
}
function draw() {
  // Ohne Haken bei Spuren: jedes Bild ein neuer Hintergrund
  // Mit Haken: kein Hintergrund - der Kreis malt eine Spur
  if (schalterSpuren.checked() == false) {
    background(20, 20, 40);
  }
  x = x + speedX;
  y = y + speedY;
  if (x < 50 || x > 750) {
    speedX = -speedX;
  }
  if (y < 150 || y > 750) {
    speedY = -speedY;
  }
  noStroke();
  // Mit Haken bei Bunt: jedes Bild eine neue Zufallsfarbe
  if (schalterBunt.checked()) {
    let rot = random(0, 255);
    let gruen = random(0, 255);
    let blau = random(0, 255);
    fill(rot, gruen, blau);
  } else {
    fill(255, 200, 0);
  }
  ellipse(x, y, 100, 100);
  // Helle Leiste fuer die Schalter
  fill(230, 230, 240);
  rect(0, 0, 800, 100);
  fill(40);
  textSize(24);
  text("Klicke auf die Kaestchen", 450, 58);
}
`,
  "m5t3_3": `let x = 400;
let y = 450;
let speedX = 5;
let speedY = 4;
let auswahl;
let farbwaehler;
function setup() {
  createCanvas(800, 800);
  // Auswahlliste mit drei Bewegungen
  auswahl = createSelect();
  auswahl.position(30, 35);
  auswahl.option("Abprallen");
  auswahl.option("Zittern");
  auswahl.option("Zur Maus");
  farbwaehler = createColorPicker("#33ddff");
  farbwaehler.position(270, 28);
}
function draw() {
  // Halb durchsichtiger Hintergrund: der Kreis zieht eine kurze Spur
  background(20, 20, 40, 50);
  // value() ist der Text der gewaehlten Zeile
  let art = auswahl.value();
  if (art == "Abprallen") {
    x = x + speedX;
    y = y + speedY;
  } else if (art == "Zittern") {
    x = x + random(-12, 12);
    y = y + random(-12, 12);
  } else {
    // Jedes Bild ein Zehntel des Wegs zur Maus
    x = x + (mouseX - x) / 10;
    y = y + (mouseY - y) / 10;
  }
  // Am Rand: zurueck ins Bild und die Richtung zeigt wieder hinein
  if (x > 750) {
    x = 750;
    speedX = -5;
  }
  if (x < 50) {
    x = 50;
    speedX = 5;
  }
  if (y > 750) {
    y = 750;
    speedY = -4;
  }
  if (y < 150) {
    y = 150;
    speedY = 4;
  }
  noStroke();
  let farbe = farbwaehler.color();
  fill(farbe);
  ellipse(x, y, 100, 100);
  fill(255);
  ellipse(x - 20, y - 20, 25, 25);
  // Helle Leiste fuer Auswahlliste und Farbwaehler
  fill(230, 230, 240);
  rect(0, 0, 800, 100);
  fill(40);
  textSize(24);
  text("Waehle Bewegung und Farbe", 420, 58);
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
  text("Pinsel", 20, 60);
  fill(255, 250, 235);
  ellipse(700, 50, groesse, groesse);
}
`,
  "m5t4_2": `let stempel = "blume";
let regler;
let knopfBlume;
let knopfHaus;
let knopfBallon;
function setup() {
  createCanvas(800, 800);
  // Hintergrund nur einmal: jeder Stempel bleibt liegen
  background(255, 250, 235);
  knopfBlume = createButton("Blume");
  knopfBlume.position(20, 20);
  knopfBlume.mousePressed(blumeWaehlen);
  knopfHaus = createButton("Haus");
  knopfHaus.position(160, 20);
  knopfHaus.mousePressed(hausWaehlen);
  knopfBallon = createButton("Ballon");
  knopfBallon.position(300, 20);
  knopfBallon.mousePressed(ballonWaehlen);
  regler = createSlider(40, 200, 100);
  regler.position(170, 85);
}
function draw() {
  // Nur die Leiste oben wird jedes Bild neu gezeichnet
  noStroke();
  fill(50, 50, 70);
  rect(0, 0, 800, 140);
  fill(255);
  textSize(24);
  text("Groesse", 20, 107);
  text("Klicke zum Stempeln", 540, 107);
}
// Ein Klick unterhalb der Leiste setzt einen Stempel an die Maus
function mousePressed() {
  let g = regler.value();
  let rot = random(0, 255);
  let gruen = random(0, 255);
  let blau = random(0, 255);
  noStroke();
  fill(rot, gruen, blau);
  if (stempel == "blume" && mouseY > 140) {
    ellipse(mouseX - g / 4, mouseY, g / 2, g / 2);
    ellipse(mouseX + g / 4, mouseY, g / 2, g / 2);
    ellipse(mouseX, mouseY - g / 4, g / 2, g / 2);
    ellipse(mouseX, mouseY + g / 4, g / 2, g / 2);
    fill(255, 220, 0);
    ellipse(mouseX, mouseY, g / 3, g / 3);
  } else if (stempel == "haus" && mouseY > 140) {
    rect(mouseX - g / 2, mouseY - g / 4, g, g * 0.75);
    fill(blau, rot, gruen);
    triangle(mouseX - g * 0.6, mouseY - g / 4, mouseX + g * 0.6, mouseY - g / 4, mouseX, mouseY - g * 0.8);
    fill(90, 60, 30);
    rect(mouseX - g / 8, mouseY + g / 6, g / 4, g / 3);
  } else if (stempel == "ballon" && mouseY > 140) {
    ellipse(mouseX, mouseY, g * 0.8, g);
    stroke(80);
    strokeWeight(3);
    line(mouseX, mouseY + g / 2, mouseX, mouseY + g * 1.2);
  }
}
function blumeWaehlen() {
  stempel = "blume";
}
function hausWaehlen() {
  stempel = "haus";
}
function ballonWaehlen() {
  stempel = "ballon";
}
`,
  "m5t4_3": `let vierfach = false;
let farbe = 0;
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
  // Die Farbe wechselt langsam: farbe zaehlt bis 255 und beginnt dann wieder bei 0
  farbe = farbe + 1;
  if (farbe > 255) {
    farbe = 0;
  }
  let rot = farbe;
  let gruen = 255 - farbe;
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
  text("Pinsel", 20, 97);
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
  "m5t5_1": `let x = 400;
let y = 350;
let richtungX = 1;
let richtungY = 1;
let reglerX;
let reglerY;
let knopf;
function setup() {
  createCanvas(800, 800);
  background(15, 15, 30);
  reglerX = createSlider(0, 15, 6);
  reglerX.position(140, 690);
  reglerY = createSlider(0, 15, 3);
  reglerY.position(140, 745);
  knopf = createButton("Neu");
  knopf.position(660, 715);
  knopf.mousePressed(neu);
}
function draw() {
  // Kein Hintergrund in draw(): der Ball malt seine Spur
  let speedX = reglerX.value();
  let speedY = reglerY.value();
  x = x + richtungX * speedX;
  y = y + richtungY * speedY;
  // Am Rand zeigt die Richtung wieder ins Bild
  if (x > 760) {
    richtungX = -1;
  }
  if (x < 40) {
    richtungX = 1;
  }
  if (y > 630) {
    richtungY = -1;
  }
  if (y < 40) {
    richtungY = 1;
  }
  // Die Farbe haengt davon ab, wo der Ball gerade ist
  let rot = x / 3;
  let gruen = y / 3;
  noStroke();
  fill(rot, gruen, 220);
  ellipse(x, y, 60, 60);
  // Leiste unten mit den Namen der Regler
  fill(50, 50, 70);
  rect(0, 670, 800, 130);
  fill(255);
  textSize(24);
  text("Tempo X", 20, 712);
  text("Tempo Y", 20, 767);
}
// Neu: alles uebermalen und der Ball startet wieder in der Mitte
function neu() {
  background(15, 15, 30);
  x = 400;
  y = 350;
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
let zaehler = 0;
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
  // Party: zaehler zaehlt die Bilder - alle 20 Bilder ein neuer Zufalls-Hintergrund
  zaehler = zaehler + 1;
  if (party && zaehler > 20) {
    hintergrundRot = random(0, 255);
    hintergrundGruen = random(0, 255);
    hintergrundBlau = random(0, 255);
    zaehler = 0;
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
  text("Tempo", 20, 760);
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
let zaehler = 0;
let reglerTempo;
let reglerGroesse;
let knopf;
function setup() {
  createCanvas(800, 800);
  reglerTempo = createSlider(0, 20, 6);
  reglerTempo.position(140, 690);
  reglerGroesse = createSlider(40, 300, 120);
  reglerGroesse.position(140, 745);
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
  zaehler = zaehler + 1;
  if (party && zaehler > 20) {
    background(rot, gruen, blau);
    zaehler = 0;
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
    ellipse(x1, y1, groesse, groesse);
    // Farben vertauscht: der zweite Kreis bekommt eine andere Zufallsfarbe
    fill(blau, rot, gruen);
    ellipse(x2, y2, groesse, groesse);
  } else {
    fill(255, 80, 160);
    ellipse(x1, y1, groesse, groesse);
    fill(60, 200, 255);
    ellipse(x2, y2, groesse, groesse);
  }
  fill(50, 50, 70);
  rect(0, 670, 800, 130);
  fill(255);
  textSize(24);
  text("Tempo", 20, 712);
  text("Groesse", 20, 767);
  text("Leertaste: neue Richtungen", 440, 785);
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
}
`,
  "m6t1_2": `let zeit = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(30, 30, 60);
  zeit = zeit + 1;
  // Alle 10 Bilder wandert das Licht einen Kreis weiter: 0, 1, 2, ... 9, 0, 1, ...
  let aktiv = int(zeit / 10) % 10;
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
}
`,
  "m6t1_3": `let zeit = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(40, 120, 60);
  zeit = zeit + 1;
  textSize(24);
  for (let i = 0; i < 10; i = i + 1) {
    let y = 85 + i * 70;
    // Jede Bahn hat ihr eigenes Tempo: Kreis 0 ist am langsamsten, Kreis 9 am schnellsten
    let tempo = 1 + i * 0.5;
    // % 900 laesst x immer wieder bei 0 anfangen - der Kreis kommt links wieder herein
    let x = (zeit * tempo) % 900 - 50;
    stroke(255);
    strokeWeight(2);
    line(0, y + 35, 800, y + 35);
    noStroke();
    fill(255, 150, 0);
    ellipse(x, y, 50, 50);
    fill(0);
    text(i, x - 7, y + 9);
  }
}
`,
  "m6t2_1": `let verschiebung = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  // Die ganze Kette rutscht nach links
  verschiebung = verschiebung - 2;
  // Nach zwei Abstaenden springt sie zurueck - dann sieht alles wieder gleich aus
  if (verschiebung < -160) {
    verschiebung = verschiebung + 160;
  }
  for (let i = 0; i < 13; i = i + 1) {
    let x = i * 80 + verschiebung;
    // Gerade i oben, ungerade i unten: so entsteht ein Zickzack
    let y = 340;
    let naechstesY = 460;
    if (i % 2 == 1) {
      y = 460;
      naechstesY = 340;
    }
    // Die Farbe haengt davon ab, wo die Perle gerade ist: links pink, rechts blau
    let rot = 255 - x * 0.25;
    let gruen = 60;
    let blau = 55 + x * 0.25;
    stroke(255);
    strokeWeight(3);
    line(x, y, x + 80, naechstesY);
    noStroke();
    fill(rot, gruen, blau);
    ellipse(x, y, 60, 60);
    fill(255);
    ellipse(x - 12, y - 12, 12, 12);
  }
}
`,
  "m6t2_2": `let kette1X = 0;
let kette2X = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  // Kette 1 faehrt nach links, Kette 2 nach rechts
  kette1X = kette1X - 2;
  if (kette1X < -160) {
    kette1X = kette1X + 160;
  }
  kette2X = kette2X + 3;
  if (kette2X > 0) {
    kette2X = kette2X - 160;
  }
  stroke(255);
  strokeWeight(4);
  line(0, 300, 800, 300);
  line(0, 500, 800, 500);
  noStroke();
  for (let i = 0; i < 13; i = i + 1) {
    let x1 = i * 80 + kette1X;
    let x2 = i * 80 + kette2X;
    // Gerade i bekommen die eine Farbe, ungerade i die andere
    if (i % 2 == 0) {
      fill(255, 180, 0);
    } else {
      fill(255, 60, 110);
    }
    ellipse(x1, 300, 60, 60);
    if (i % 2 == 0) {
      fill(0, 200, 255);
    } else {
      fill(120, 255, 120);
    }
    ellipse(x2, 500, 60, 60);
  }
}
`,
  "m6t2_3": `let kette1X = 0;
let kette2X = 0;
let rot = 255;
let gruen = 180;
let blau = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  // Maus links: Kette 1 faehrt nach links, Maus rechts: nach rechts. Kette 2 faehrt immer andersherum.
  let tempo = (mouseX - 400) / 40;
  kette1X = kette1X + tempo;
  kette2X = kette2X - tempo;
  if (kette1X < -160) {
    kette1X = kette1X + 160;
  }
  if (kette1X > 0) {
    kette1X = kette1X - 160;
  }
  if (kette2X < -160) {
    kette2X = kette2X + 160;
  }
  if (kette2X > 0) {
    kette2X = kette2X - 160;
  }
  // Maus hoch und runter: die Ketten wandern auseinander oder zusammen
  let y1 = 100 + mouseY * 0.75;
  let y2 = 800 - y1;
  stroke(255);
  strokeWeight(4);
  line(0, y1, 800, y1);
  line(0, y2, 800, y2);
  noStroke();
  for (let i = 0; i < 13; i = i + 1) {
    let x1 = i * 80 + kette1X;
    let x2 = i * 80 + kette2X;
    // Lupe: Kreise in der Naehe der Maus werden groesser
    let abstand1 = dist(x1, y1, mouseX, mouseY);
    let abstand2 = dist(x2, y2, mouseX, mouseY);
    let groesse1 = 60;
    let groesse2 = 60;
    if (abstand1 < 150) {
      groesse1 = 60 + (150 - abstand1) / 2;
    }
    if (abstand2 < 150) {
      groesse2 = 60 + (150 - abstand2) / 2;
    }
    if (i % 2 == 0) {
      fill(rot, gruen, blau);
    } else {
      fill(255 - rot, 255 - gruen, 255 - blau);
    }
    ellipse(x1, y1, groesse1, groesse1);
    if (i % 2 == 0) {
      fill(255 - rot, 255 - gruen, 255 - blau);
    } else {
      fill(rot, gruen, blau);
    }
    ellipse(x2, y2, groesse2, groesse2);
  }
  fill(255);
  textSize(24);
  text("Maus: Tempo und Hoehe    Klick: neue Farben", 20, 40);
}
function mousePressed() {
  rot = random(0, 255);
  gruen = random(0, 255);
  blau = random(0, 255);
}
`,
  "m6t3_1": `let x = 300;
let y = 350;
let speedX = 4;
let speedY = 3;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  // Die Zielscheibe fliegt und prallt an den Raendern ab
  x = x + speedX;
  y = y + speedY;
  if (x < 180 || x > 620) {
    speedX = -speedX;
  }
  if (y < 180 || y > 620) {
    speedY = -speedY;
  }
  stroke(20, 20, 40);
  strokeWeight(3);
  // Zuerst den groessten Ring, dann immer kleiner - sonst wuerde er alle anderen verdecken
  for (let i = 0; i < 10; i = i + 1) {
    let groesse = 360 - i * 36;
    let gruen = i * 25;
    fill(255, gruen, 60);
    ellipse(x, y, groesse, groesse);
  }
}
`,
  "m6t3_2": `let x = 300;
let y = 350;
let speedX = 4;
let speedY = 3;
let abstand = 36;
let zeit = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  zeit = zeit + 1;
  x = x + speedX;
  y = y + speedY;
  if (x < 180 || x > 620) {
    speedX = -speedX;
  }
  if (y < 180 || y > 620) {
    speedY = -speedY;
  }
  // Maus gedrueckt: die Ringe ruecken auseinander, losgelassen: wieder zusammen
  if (mouseIsPressed && abstand < 90) {
    abstand = abstand + 3;
  } else if (mouseIsPressed == false && abstand > 36) {
    abstand = abstand - 3;
  }
  noStroke();
  for (let i = 0; i < 10; i = i + 1) {
    let groesse = (10 - i) * abstand;
    if (mouseIsPressed) {
      // Die Farbe wandert durch die Ringe, weil zeit und i mitgerechnet werden
      let rot = (zeit * 8 + i * 25) % 255;
      if (i % 2 == 0) {
        fill(rot, 80, 255 - rot);
      } else {
        fill(255 - rot, 255, rot);
      }
    } else if (i % 2 == 0) {
      fill(220, 30, 40);
    } else {
      fill(255);
    }
    ellipse(x, y, groesse, groesse);
  }
  fill(255);
  textSize(24);
  text("Maus gedrueckt halten", 20, 40);
}
`,
  "m6t3_3": `let wachsen = 0;
let rot = 220;
let gruen = 30;
let blau = 40;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  noStroke();
  // Maus gedrueckt: die Ringe wandern schneller
  let tempo = 2;
  if (mouseIsPressed) {
    tempo = 7;
  }
  // wachsen zaehlt hoch und springt nach 140 wieder zurueck
  wachsen = wachsen + tempo;
  if (wachsen > 140) {
    wachsen = wachsen - 140;
  }
  for (let i = 0; i < 11; i = i + 1) {
    let groesse = 700 - i * 70 + wachsen;
    // Kleine Ringe rutschen zur Maus, grosse bleiben in der Mitte - wie ein Tunnel
    let x = 400 + (mouseX - 400) * (1 - groesse / 800);
    let y = 400 + (mouseY - 400) * (1 - groesse / 800);
    if (i % 2 == 0) {
      fill(rot, gruen, blau);
    } else {
      fill(255);
    }
    ellipse(x, y, groesse, groesse);
  }
  // Dunkler Rand um die Schrift: so bleibt sie auf jedem Ring lesbar
  stroke(20, 20, 40);
  strokeWeight(5);
  fill(255);
  textSize(24);
  text("Maus bewegen und druecken    Leertaste: Farbe", 20, 40);
}
function keyPressed() {
  if (key == " ") {
    rot = random(0, 255);
    gruen = random(0, 255);
    blau = random(0, 255);
  }
}
`,
  "m6t4_1": `let startX = 400;
let tempo = 4;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  // Der gemeinsame Startpunkt unten faehrt hin und her
  startX = startX + tempo;
  if (startX < 100 || startX > 700) {
    tempo = -tempo;
  }
  strokeWeight(4);
  // 21 Linien: alle starten bei startX und enden oben bei x = 0, 40, 80, ... 800
  for (let i = 0; i < 21; i = i + 1) {
    let x = i * 40;
    let rot = 255 - i * 12;
    let blau = i * 12;
    stroke(rot, 80, blau);
    line(startX, 760, x, 40);
  }
}
`,
  "m6t4_2": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  // Die Maus mischt die Farben: links und rechts aendert rot, oben und unten aendert blau
  let rot = mouseX * 0.3;
  let blau = mouseY * 0.3;
  strokeWeight(2);
  for (let i = 0; i < 21; i = i + 1) {
    let x = i * 40;
    let gruen = i * 12;
    // Von oben und unten zeigen Linien zur Maus ...
    stroke(rot, gruen, 255 - blau);
    line(x, 0, mouseX, mouseY);
    line(x, 800, mouseX, mouseY);
    // ... und von links und rechts auch
    stroke(255 - rot, gruen, blau);
    line(0, x, mouseX, mouseY);
    line(800, x, mouseX, mouseY);
  }
  noStroke();
  fill(255, 230, 0);
  ellipse(mouseX, mouseY, 30, 30);
  fill(255);
  textSize(26);
  text("Bewege die Maus", 20, 40);
}
`,
  "m6t4_3": `let anzahl = 20;
let rot = 255;
let gruen = 80;
let blau = 160;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 30);
  strokeWeight(2);
  for (let i = 0; i < anzahl + 1; i = i + 1) {
    // t waechst in kleinen Schritten von 0 bis 1
    let t = i / anzahl;
    // Vier Punkte wandern von den Ecken zur Maus ...
    let links = mouseX * t;
    let rechts = 800 - (800 - mouseX) * t;
    let oben = mouseY * t;
    let unten = 800 - (800 - mouseY) * t;
    // ... und vier Punkte von der Maus zu den Ecken
    let links2 = mouseX - mouseX * t;
    let rechts2 = mouseX + (800 - mouseX) * t;
    let oben2 = mouseY - mouseY * t;
    let unten2 = mouseY + (800 - mouseY) * t;
    // Jede Linie verbindet einen Punkt "Ecke zur Maus" mit einem Punkt "Maus zur naechsten Ecke"
    stroke(rot, gruen, blau);
    line(links, oben, rechts2, oben2);
    line(rechts, unten, links2, unten2);
    stroke(255 - rot, 255 - gruen, 255 - blau);
    line(rechts, oben, rechts2, unten2);
    line(links, unten, links2, oben2);
  }
  noStroke();
  fill(255);
  textSize(22);
  text("Maus: biegen    m / w: mehr / weniger Faeden    f: Farbe", 20, 30);
}
function keyPressed() {
  if (key == "m" && anzahl < 60) {
    anzahl = anzahl + 5;
  } else if (key == "w" && anzahl > 5) {
    anzahl = anzahl - 5;
  } else if (key == "f") {
    rot = random(0, 255);
    gruen = random(0, 255);
    blau = random(0, 255);
  }
}
`,
  "m6t5_1": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  noStroke();
  // Maus nach rechts: die Kreise werden kleiner
  let groesse = 70 - mouseX / 16;
  // Aeussere Schleife: eine Spalte nach der anderen (x)
  for (let x = 80; x < 800; x = x + 80) {
    // Innere Schleife: in jeder Spalte alle Kreise von oben nach unten (y)
    for (let y = 80; y < 800; y = y + 80) {
      let rot = x / 3;
      let gruen = y / 3;
      fill(rot, gruen, 200);
      ellipse(x, y, groesse, groesse);
    }
  }
  fill(255);
  textSize(22);
  text("Maus nach links und rechts", 20, 28);
}
`,
  "m6t5_2": `function setup() {
  createCanvas(800, 800);
  background(220);
}
function draw() {
  noFill();
  strokeWeight(2);
  for (let x = 0; x < 830; x = x + 30) {
    for (let y = 0; y < 830; y = y + 30) {
      let rot = random(0, 255);
      let gruen = random(0, 255);
      let blau = random(0, 255);
      // Die vierte Zahl macht die Farbe halb durchsichtig - so flackert es ruhiger
      stroke(rot, gruen, blau, 120);
      ellipse(x, y, 50, 50);
    }
  }
}
`,
  "m6t5_3": `let glitzer = false;
let raster = 30;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(15, 15, 30);
  noFill();
  strokeWeight(2);
  for (let x = 0; x < 830; x = x + raster) {
    for (let y = 0; y < 830; y = y + raster) {
      let abstand = dist(x, y, mouseX, mouseY);
      // Nahe Ringe werden groesser
      let groesse = raster + 10;
      if (abstand < 200) {
        groesse = raster + 10 + (200 - abstand) / 3;
      }
      // Die Farbe haengt vom Abstand zur Maus ab: nah = rot, weit weg = blau
      let rot = 255 - abstand / 3;
      let gruen = 60;
      let blau = abstand / 3;
      // Glitzer an: nahe Ringe bekommen bei jedem Bild Zufallsfarben
      if (glitzer && abstand < 200) {
        rot = random(0, 255);
        gruen = random(0, 255);
        blau = random(0, 255);
      }
      stroke(rot, gruen, blau);
      ellipse(x, y, groesse, groesse);
    }
  }
  noStroke();
  fill(255);
  textSize(24);
  text("Maus bewegen    Klick: Glitzer    1 / 2 / 3: Gitter", 20, 40);
}
function mousePressed() {
  if (glitzer) {
    glitzer = false;
  } else {
    glitzer = true;
  }
}
function keyPressed() {
  if (key == "1") {
    raster = 20;
  } else if (key == "2") {
    raster = 30;
  } else if (key == "3") {
    raster = 50;
  }
}
`,
  // === MODUL 7 ===
  "m7t1_1": `let zeit = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(0);
  zeit = zeit + 2;
  stroke(10, 10, 30);
  strokeWeight(2);
  for (let x = 0; x < 800; x = x + 80) {
    for (let y = 0; y < 800; y = y + 80) {
      // Farbe aus der Position: rechts mehr rot, unten mehr blau
      let rot = 30 + x * 0.3;
      let gruen = 60;
      let blau = 30 + y * 0.3;
      // Erstes Dreieck: die Haelfte oben links in der Kachel
      fill(rot, gruen, blau);
      triangle(x, y, x + 80, y, x, y + 80);
      // Zweites Dreieck: sein Gruen zaehlt mit zeit hoch und springt bei 255 zurueck
      let gruen2 = (zeit + x + y) % 255;
      fill(rot, gruen2, blau);
      triangle(x + 80, y, x + 80, y + 80, x, y + 80);
    }
  }
}
`,
  "m7t1_2": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(15, 15, 35);
  // Gleicher Startwert = gleiche Zufallszahlen in jedem Bild: das Labyrinth bleibt still
  randomSeed(7);
  for (let x = 0; x < 800; x = x + 40) {
    for (let y = 0; y < 800; y = y + 40) {
      // Jede Kachel bekommt eine Zufallszahl zwischen 0 und 1
      let richtung = random(0, 1);
      // Farbe aus der Position: links oben gruen, rechts unten pink
      let rot = 50 + x * 0.25;
      let gruen = 230 - y * 0.25;
      let blau = 200;
      strokeWeight(8);
      // Kacheln nah an der Maus drehen ihre Diagonale um und leuchten
      if (dist(x + 20, y + 20, mouseX, mouseY) < 120) {
        richtung = 1 - richtung;
        rot = 255;
        gruen = 240;
        blau = 100;
        strokeWeight(12);
      }
      stroke(rot, gruen, blau);
      // Halbe Chance fuer jede Diagonale
      if (richtung < 0.5) {
        line(x, y, x + 40, y + 40);
      } else {
        line(x + 40, y, x, y + 40);
      }
    }
  }
  // Dunkler Rand um die Schrift: so bleibt sie lesbar
  stroke(15, 15, 35);
  strokeWeight(5);
  fill(255);
  textSize(24);
  text("Maus: umbauen", 20, 40);
}
`,
  "m7t1_3": `let muster = 1;
let groesse = 40;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(15, 15, 35);
  randomSeed(muster);
  for (let x = 0; x < 800; x = x + groesse) {
    for (let y = 0; y < 800; y = y + groesse) {
      // Jede Kachel bekommt eine Zufallszahl zwischen 0 und 1
      let richtung = random(0, 1);
      // Farbe aus der Position
      let rot = 50 + x * 0.25;
      let gruen = 230 - y * 0.25;
      let blau = 200;
      strokeWeight(groesse / 5);
      // Kacheln nah an der Maus drehen ihre Diagonale um und leuchten
      let mitteX = x + groesse / 2;
      let mitteY = y + groesse / 2;
      if (dist(mitteX, mitteY, mouseX, mouseY) < 120) {
        richtung = 1 - richtung;
        rot = 255;
        gruen = 240;
        blau = 100;
        strokeWeight(groesse / 3);
      }
      stroke(rot, gruen, blau);
      if (richtung < 0.5) {
        line(x, y, x + groesse, y + groesse);
      } else {
        line(x + groesse, y, x, y + groesse);
      }
    }
  }
  stroke(15, 15, 35);
  strokeWeight(5);
  fill(255);
  textSize(24);
  text("Maus: umbauen    Klick: neues Labyrinth    1 / 2 / 3: Groesse", 20, 40);
}
function mousePressed() {
  muster = random(0, 1000);
}
function keyPressed() {
  if (key == "1") {
    groesse = 40;
  } else if (key == "2") {
    groesse = 80;
  } else if (key == "3") {
    groesse = 100;
  }
}
`,
  "m7t2_1": `let zeit = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 20);
  zeit = zeit + 1;
  // takt springt alle 20 Bilder eins weiter: 0, 1, 2, ...
  let takt = int(zeit / 20);
  // Gleicher takt = gleiche Zufallszahlen: so bleiben die Farben bis zum naechsten Takt
  randomSeed(takt);
  // Bei jedem neuen Takt sind die Felder gross und schrumpfen dann ein bisschen
  let groesse = 76 - (zeit % 20) / 2;
  noStroke();
  rectMode(CENTER);
  for (let x = 40; x < 800; x = x + 80) {
    for (let y = 40; y < 800; y = y + 80) {
      let rot = random(0, 255);
      let gruen = random(0, 255);
      let blau = random(0, 255);
      fill(rot, gruen, blau);
      rect(x, y, groesse, groesse, 8);
    }
  }
}
`,
  "m7t2_2": `let zeit = 0;
let radius = 200;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 20);
  zeit = zeit + 1;
  // Neue Zufallsfarben nur alle 20 Bilder
  let takt = int(zeit / 20);
  randomSeed(takt);
  let groesse = 76 - (zeit % 20) / 2;
  noStroke();
  rectMode(CENTER);
  for (let x = 40; x < 800; x = x + 80) {
    for (let y = 40; y < 800; y = y + 80) {
      let rot = random(0, 255);
      let gruen = random(0, 255);
      let blau = random(0, 255);
      let abstand = dist(x, y, mouseX, mouseY);
      if (abstand < radius) {
        // Im Lichtkegel: heller
        rot = rot + 60;
        gruen = gruen + 60;
        blau = blau + 60;
      } else {
        // Ausserhalb: nur ein Viertel der Farbe, also dunkel
        rot = rot * 0.25;
        gruen = gruen * 0.25;
        blau = blau * 0.25;
      }
      fill(rot, gruen, blau);
      rect(x, y, groesse, groesse, 8);
    }
  }
  // Weicher Lichtfleck: zwei durchsichtige Kreise uebereinander
  fill(255, 255, 200, 25);
  ellipse(mouseX, mouseY, radius * 2, radius * 2);
  ellipse(mouseX, mouseY, radius, radius);
  // Dunkler Rand um die Schrift: so bleibt sie lesbar
  stroke(10, 10, 20);
  strokeWeight(5);
  fill(255);
  textSize(24);
  text("Maus bewegen: Licht", 20, 40);
}
`,
  "m7t2_3": `let zeit = 0;
let radius = 200;
let schema = "b";
let blitz = 0;
let tempo = 20;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 20);
  zeit = zeit + 1;
  // Neue Zufallsfarben nur alle tempo Bilder
  let takt = int(zeit / tempo);
  randomSeed(takt);
  let groesse = 76 - (zeit % tempo) / 2;
  noStroke();
  rectMode(CENTER);
  for (let x = 40; x < 800; x = x + 80) {
    for (let y = 40; y < 800; y = y + 80) {
      // Das Farbschema entscheidet, aus welchem Bereich die Zufallsfarben kommen
      let rot = 0;
      let gruen = 0;
      let blau = 0;
      if (schema == "w") {
        // Warm: viel Rot, etwas Gruen, kaum Blau
        rot = random(200, 255);
        gruen = random(40, 180);
        blau = random(0, 60);
      } else if (schema == "k") {
        // Kalt: kaum Rot, viel Blau
        rot = random(0, 80);
        gruen = random(80, 220);
        blau = random(180, 255);
      } else {
        // Bunt: alles ist erlaubt
        rot = random(0, 255);
        gruen = random(0, 255);
        blau = random(0, 255);
      }
      let abstand = dist(x, y, mouseX, mouseY);
      if (abstand < radius) {
        // Im Lichtkegel: heller
        rot = rot + 60;
        gruen = gruen + 60;
        blau = blau + 60;
      } else {
        // Ausserhalb: dunkel
        rot = rot * 0.25;
        gruen = gruen * 0.25;
        blau = blau * 0.25;
      }
      fill(rot, gruen, blau);
      rect(x, y, groesse, groesse, 8);
    }
  }
  // Weicher Lichtfleck: zwei durchsichtige Kreise uebereinander
  fill(255, 255, 200, 25);
  ellipse(mouseX, mouseY, radius * 2, radius * 2);
  ellipse(mouseX, mouseY, radius, radius);
  // Blitz: weisse Flaeche, die jedes Bild etwas durchsichtiger wird
  if (blitz > 0) {
    fill(255, 255, 255, blitz);
    rect(400, 400, 800, 800);
    blitz = blitz - 10;
  }
  // Dunkle Leiste hinter der Schrift
  fill(0, 0, 0, 170);
  rect(400, 32, 800, 64);
  fill(255);
  textSize(22);
  text("Maus: Licht   w / k / b: Farben   Leertaste: Blitz   Klick: Tempo", 16, 40);
}
function keyPressed() {
  if (key == "w" || key == "k" || key == "b") {
    schema = key;
  } else if (key == " ") {
    blitz = 255;
  }
}
function mousePressed() {
  // Klick: zwischen langsamem und schnellem Takt wechseln
  if (tempo == 20) {
    tempo = 10;
  } else {
    tempo = 20;
  }
}
`,
  "m7t3_1": `let zeit = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 50);
  zeit = zeit + 2;
  noStroke();
  for (let i = 0; i < 20; i = i + 1) {
    // Jeder Kreis ist etwas weiter: hoehe zaehlt von 0 bis 99 und springt auf 0
    let hoehe = (zeit + i * 10) % 100;
    // Ueber 50 zaehlt hoehe rueckwaerts: 0 ... 50 ... 0 - hoch und runter
    if (hoehe > 50) {
      hoehe = 100 - hoehe;
    }
    let x = 20 + i * 40;
    let y = 560 - hoehe * 6;
    // Schatten am Boden: je hoeher der Kreis, desto kleiner
    fill(60, 60, 110);
    ellipse(x, 590, 34 - hoehe / 3, 10);
    // Farbverlauf von links nach rechts
    let rot = 255 - i * 10;
    let gruen = 80 + i * 8;
    let blau = 200;
    fill(rot, gruen, blau);
    ellipse(x, y, 34, 34);
  }
}
`,
  "m7t3_2": `let zeit = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 50);
  zeit = zeit + 2;
  noStroke();
  for (let i = 0; i < 20; i = i + 1) {
    // Die gleiche Welle wie vorher: 0 ... 50 ... 0
    let hoehe = (zeit + i * 5) % 100;
    if (hoehe > 50) {
      hoehe = 100 - hoehe;
    }
    // Die Welle steuert alles: Hoehe, Groesse und Farbe
    let y = 550 - hoehe * 5;
    let groesse = 20 + hoehe;
    let rot = 255 - hoehe * 4;
    let gruen = hoehe * 5;
    let blau = 120 + hoehe * 2;
    fill(rot, gruen, blau);
    ellipse(20 + i * 40, y, groesse, groesse);
  }
}
`,
  "m7t3_3": `let zeit = 0;
let ringe = false;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 30);
  // Maus weiter rechts = schnellere Wellen
  let tempo = 1 + mouseX / 100;
  zeit = zeit + tempo;
  noStroke();
  for (let x = 20; x < 800; x = x + 40) {
    for (let y = 20; y < 800; y = y + 40) {
      // Versatz x + y: Kreise auf einer Schraege sind gleich weit - die Welle laeuft schraeg
      let versatz = (x + y) / 4;
      // Klick: Versatz ist der Abstand zur Maus - die Wellen werden Ringe
      if (ringe) {
        versatz = dist(x, y, mouseX, mouseY) / 4;
      }
      let welle = (zeit + versatz) % 100;
      if (welle > 50) {
        welle = 100 - welle;
      }
      // Die Welle steuert Groesse und Farbe
      let groesse = 6 + welle * 0.75;
      let rot = welle * 5;
      let gruen = 255 - welle * 4;
      let blau = 255;
      fill(rot, gruen, blau);
      ellipse(x, y, groesse, groesse);
    }
  }
  stroke(10, 10, 30);
  strokeWeight(5);
  fill(255);
  textSize(24);
  text("Maus links / rechts: Tempo    Klick: Ringe", 20, 40);
}
function mousePressed() {
  if (ringe) {
    ringe = false;
  } else {
    ringe = true;
  }
}
`,
  "m7t4_1": `let zeit = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(20, 20, 40);
  zeit = zeit + 1;
  // puls zaehlt von 0 bis 30 hoch und wieder herunter
  let puls = zeit % 60;
  if (puls > 30) {
    puls = 60 - puls;
  }
  noStroke();
  rectMode(CENTER);
  for (let x = 40; x < 800; x = x + 80) {
    for (let y = 40; y < 800; y = y + 80) {
      // Farbverlauf: je weiter unten, desto heller
      let hell = y / 8;
      // Erst fragen: links oder rechts? Dann: oben oder unten?
      if (x < 400) {
        if (y < 400) {
          // Oben links: rote Kreise
          fill(200 + hell, 40, 80);
          ellipse(x, y, 30 + puls, 30 + puls);
        } else {
          // Unten links: gelbe Quadrate, sie werden kleiner, wenn die Kreise wachsen
          fill(150 + hell, 120 + hell, 20);
          rect(x, y, 60 - puls, 60 - puls);
        }
      } else {
        if (y < 400) {
          // Oben rechts: blaue Dreiecke
          fill(40, 120 + hell, 255);
          triangle(x, y - 10 - puls, x - 30, y + 25, x + 30, y + 25);
        } else {
          // Unten rechts: gruene Kreuze aus zwei Linien
          stroke(40, 100 + hell, 90);
          strokeWeight(8);
          line(x - 10 - puls / 2, y - 10 - puls / 2, x + 10 + puls / 2, y + 10 + puls / 2);
          line(x + 10 + puls / 2, y - 10 - puls / 2, x - 10 - puls / 2, y + 10 + puls / 2);
          noStroke();
        }
      }
    }
  }
}
`,
  "m7t4_2": `function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 30);
  noStroke();
  for (let x = 20; x < 800; x = x + 40) {
    for (let y = 20; y < 800; y = y + 40) {
      let abstand = dist(x, y, mouseX, mouseY);
      // Farbverlauf: links blau, rechts lila
      let rot = 60 + x / 5;
      let gruen = 60;
      let blau = 200;
      let groesse = 8;
      if (abstand < 100) {
        // Innerer Ring: gross und hell
        groesse = 38;
        rot = 255;
        gruen = 240;
        blau = 120;
        // Maus gedrueckt: im inneren Ring funkelt es bunt
        if (mouseIsPressed) {
          rot = random(100, 255);
          gruen = random(100, 255);
          blau = random(100, 255);
        }
      } else if (abstand < 200) {
        // Aeusserer Ring: mittelgross und etwas heller
        groesse = 22;
        rot = rot + 60;
        gruen = 140;
        blau = 255;
      }
      fill(rot, gruen, blau);
      ellipse(x, y, groesse, groesse);
    }
  }
  // Dunkler Rand um die Schrift: so bleibt sie lesbar
  stroke(10, 10, 30);
  strokeWeight(5);
  fill(255);
  textSize(24);
  text("Maus bewegen    Maus druecken: Funkeln", 20, 40);
}
`,
  "m7t4_3": `let muster = 1;
let rot1 = 240;
let gruen1 = 60;
let blau1 = 120;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(15, 15, 35);
  noStroke();
  rectMode(CENTER);
  for (let x = 20; x < 800; x = x + 40) {
    for (let y = 20; y < 800; y = y + 40) {
      // Welches Feld bekommt die zweite Farbe? Das haengt vom Muster ab
      let anders = false;
      if (muster == 1) {
        // Streifen: jede zweite Spalte
        if (x % 80 == 20) {
          anders = true;
        }
      } else if (muster == 2) {
        // Schachbrett: x + y wechselt von Feld zu Feld
        if ((x + y) % 80 == 0) {
          anders = true;
        }
      } else {
        // Ringe: der Abstand zur Mitte entscheidet
        let mitte = dist(x, y, 400, 400);
        if (int(mitte / 80) % 2 == 0) {
          anders = true;
        }
      }
      let rot = rot1;
      let gruen = gruen1;
      let blau = blau1;
      // Die zweite Farbe ist die Gegenfarbe: so sieht man das Muster immer
      if (anders) {
        rot = 255 - rot1;
        gruen = 255 - gruen1;
        blau = 255 - blau1;
      }
      // Maus-Zonen: nah = gross und hell, mittel = mittelgross, weit weg = klein
      let abstand = dist(x, y, mouseX, mouseY);
      let groesse = 22;
      if (abstand < 100) {
        groesse = 38;
        rot = rot + 90;
        gruen = gruen + 90;
        blau = blau + 90;
      } else if (abstand < 200) {
        groesse = 30;
      }
      fill(rot, gruen, blau);
      rect(x, y, groesse, groesse, 6);
    }
  }
  // Dunkler Rand um die Schrift: so bleibt sie lesbar
  stroke(15, 15, 35);
  strokeWeight(5);
  fill(255);
  textSize(24);
  text("1 / 2 / 3: Muster    Klick: neue Farben    Maus bewegen", 20, 40);
}
function mousePressed() {
  rot1 = random(0, 255);
  gruen1 = random(0, 255);
  blau1 = random(0, 255);
}
function keyPressed() {
  if (key == "1") {
    muster = 1;
  } else if (key == "2") {
    muster = 2;
  } else if (key == "3") {
    muster = 3;
  }
}
`,
  "m7t5_1": `let zeit = 0;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 30);
  zeit = zeit + 3;
  strokeWeight(2);
  // Aeussere Schleife: jeder Punkt oben
  for (let obenX = 0; obenX <= 800; obenX = obenX + 80) {
    // Innere Schleife: jeder Punkt unten - so wird jeder mit jedem verbunden
    for (let untenX = 0; untenX <= 800; untenX = untenX + 80) {
      // Farbe aus beiden Punkten: oben bestimmt rot, unten bestimmt blau
      let rot = obenX * 0.3;
      let blau = untenX * 0.3;
      // Ein Lichtstreifen wandert mit zeit durch das Netz
      let gruen = (zeit + obenX + untenX) % 255;
      // Die vierte Zahl macht die Faeden etwas durchsichtig
      stroke(rot, gruen, blau, 180);
      line(obenX, 100, untenX, 700);
    }
  }
}
`,
  "m7t5_2": `let versatz = 0;
let tempo = 3;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(10, 10, 30);
  // versatz faehrt zwischen -200 und 200 hin und her
  versatz = versatz + tempo;
  if (versatz > 200 || versatz < -200) {
    tempo = -tempo;
  }
  strokeWeight(2);
  for (let obenX = 0; obenX <= 800; obenX = obenX + 80) {
    for (let untenX = 0; untenX <= 800; untenX = untenX + 80) {
      // Oben rutschen die Punkte nach rechts, unten nach links: das Netz dreht sich
      let x1 = obenX + versatz;
      let x2 = untenX - versatz;
      // Farbe aus beiden Punkten, gruen wechselt mit dem versatz
      let rot = obenX * 0.3;
      let gruen = 120 + versatz * 0.5;
      let blau = untenX * 0.3;
      stroke(rot, gruen, blau, 180);
      line(x1, 100, x2, 700);
    }
  }
}
`,
  "m7t5_3": `let anzahl = 10;
let versatz = 0;
let tempo = 2;
let tanzen = true;
let leuchtRot = 255;
let leuchtGruen = 200;
let leuchtBlau = 80;
function setup() {
  createCanvas(800, 800);
}
function draw() {
  background(5, 5, 20);
  // Das Netz tanzt nur, wenn tanzen an ist
  if (tanzen) {
    versatz = versatz + tempo;
    if (versatz > 200 || versatz < -200) {
      tempo = -tempo;
    }
  }
  let abstand = 800 / anzahl;
  // t: wie weit die Maus von oben (0) nach unten (1) im Netz ist
  let t = (mouseY - 100) / 600;
  for (let obenX = 0; obenX < 801; obenX = obenX + abstand) {
    for (let untenX = 0; untenX < 801; untenX = untenX + abstand) {
      let x1 = obenX + versatz;
      let x2 = untenX - versatz;
      // Wo der Faden auf der Hoehe der Maus vorbeilaeuft
      let fadenX = x1 + (x2 - x1) * t;
      let abstandMaus = dist(fadenX, mouseY, mouseX, mouseY);
      // Dunkle Faeden als Grundfarbe
      let rot = 40;
      let gruen = 40;
      let blau = 90;
      strokeWeight(1);
      // Nah an der Maus leuchtet der Faden, ganz nah wird er fast weiss
      if (abstandMaus < 40) {
        rot = leuchtRot;
        gruen = leuchtGruen;
        blau = leuchtBlau;
        strokeWeight(3);
        if (abstandMaus < 10) {
          rot = 255;
          gruen = 255;
          blau = 255;
          strokeWeight(4);
        }
      }
      stroke(rot, gruen, blau);
      line(x1, 100, x2, 700);
    }
  }
  noStroke();
  fill(255);
  textSize(22);
  text("Maus: Licht    m / w: Punkte    Leertaste: Tanzen    Klick: Farbe", 20, 40);
}
function mousePressed() {
  // Neue Farbe fuer das Leuchten
  leuchtRot = random(100, 255);
  leuchtGruen = random(0, 255);
  leuchtBlau = random(0, 255);
}
function keyPressed() {
  if (key == "m" && anzahl < 30) {
    anzahl = anzahl + 2;
  } else if (key == "w" && anzahl > 4) {
    anzahl = anzahl - 2;
  } else if (key == " ") {
    // Leertaste: Tanzen an oder aus
    if (tanzen) {
      tanzen = false;
    } else {
      tanzen = true;
    }
  }
}
`
};