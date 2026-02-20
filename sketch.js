let x = 200;
let y = 200;

let targetX = 200;
let targetY = 200;

let ox = 0;
let oy = 0;

let freezeBG = false;
let bgColors = []; // stores the colors for each tile [] mean empty container

let hairColor = [160, 70, 180]; // original purple hair

 let value = 0;
 let valuee = 0;
 let valueee = 0;

function setup() {
  createCanvas(600, 600);
  makeBG();
  background(203, 195, 227);
  console.log("DON'T PRESS B OR N!"); // just a reminder in the console
}

function diamond(cx, cy, size) {
  push();
  translate(cx, cy);
  rotate(PI / 5);           
  rectMode(CENTER);
  rect(0, 0, size, size);
  pop();
}

function makeBG() {
  bgColors = [];
  for (let i = 0; i < 800; i += 10) {
    for (let j = 0; j < 800; j += 5) {
      bgColors.push([random(140), random(150), random(220)]);
    }
  }
}

function keyPressed() {
  if (key === 'B' || key === 'b') {
    freezeBG = true;      // stop changing
  }
  if (key === 'N' || key === 'n') {
    freezeBG = false;     // continue changing
  }
}

function draw() {
  background(203, 195, 227); // redraw background 
  
  x = lerp(x, targetX, 0.06);
  y = lerp(y, targetY, 0.06);

 // if NOT frozen, refresh the random colors each frame
if (!freezeBG) {
  makeBG();
}

// draw the background using stored colors
let idx = 0;
for (let i = 0; i < 800; i += 10) {
  for (let j = 0; j < 800; j += 5) {
    let c = bgColors[idx];
    fill(c[0], c[1], c[2]);
    rect(i + 0, j + 0, 30, 10);
    idx++;
  }
}
    let xval = mouseX / 40;
    let yval = mouseY / 35;

    // face
    fill(255, 221, 196);
    arc(100 + x, 50 + y, 300, 300, 0, PI);

    // hair
    fill(hairColor[0], hairColor[1], hairColor[2]);
    arc(100 + x, 50 + y, 350, 350, PI, TWO_PI);

    // hair clip (diamond)
    noStroke();
    fill(255, valuee, 120);         
    diamond(200 + x, -10 + y, 40);   

    // eyes
    fill(255);
    ellipse(20 + x, 100 + y, 100, 100);
    ellipse(180 + x, 100 + y, 100, 100);

    // pupils (stay inside eyeball)
    let eyeMoveX = constrain(mouseX - (20 + x), -20, 20);
    let eyeMoveY = constrain(mouseY - (100 + y), -20, 20);

    fill(value+ 0.5,valuee + 5,valuee + 1);
    ellipse(20 + x + eyeMoveX, 100 + y + eyeMoveY, 50, 50);

    let eyeMoveX2 = constrain(mouseX - (180 + x), -20, 20);
    let eyeMoveY2 = constrain(mouseY - (100 + y), -20, 20);

    ellipse(180 + x + eyeMoveX2, 100 + y + eyeMoveY2, 50, 50);

    // mouth
    fill(220, 20, 70);
    arc(100 + x, 150 + y, 70, 70, 0, PI);

    // nose
    fill(255, 200, 180);
    triangle(90 + x, 120 + y, 110 + x, 120 + y, 100 + x, 140 + y);

    // side hair
    noStroke();
    fill(hairColor[0], hairColor[1], hairColor[2]);
    rect(-75 + x, 45 + y, 50, 160);
    rect(225 + x, 45 + y, 50, 160);

    // hair shine 
    fill(255, 200, 255, 100);
    rect(-60 + x + ox, -20 + y + oy, 50, 30);

   
  }
function mousePressed() {

  // move face
  targetX = mouseX - 100;
  targetY = mouseY - 50;

  // top left corner → grey hair
  if (mouseX < 150 && mouseY < 150) {
    let r = random(100);
    let g = random(200);
    let b = random (100);
    hairColor = [r, g, b];
  }

  // bottom right corner → purple hair
  if (mouseX > width - 50 && mouseY > height - 50) {
    hairColor = [160, 70, 180];
  }
}
    function mouseMoved() {
    console.log("value: " + value + ", valuee: " + valuee + ", valueee: " + valueee);
    value = value + 2.5;
    valuee = valuee + 1;
    valueee = valueee + 0.5;
    if (value > 200) {   
      value = 10;
    }
    if (valuee > 200) {
      valuee = 10;
    }
    if (valueee > 200) {
      valueee = 10;
    }
}
 