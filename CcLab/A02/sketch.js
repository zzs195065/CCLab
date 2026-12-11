let cols = ["#b6b6f2", "#9898d9", "#7c7cbf", "#5e5e99", "#494573", "#594c47", "#4d3f3a", "#40312d", "#332621", "#261b17"];
let Faces = 0;
let eyeW = 50;
let eyeH = 50;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background("#3852ff");
  noStroke();

  let moveX = map(mouseX, 0, 400, -25, 25);
  let moveY = map(mouseY, 0, 400, -25, 25);

  let mapH = map(mouseX, 0, 400, 0, cols.length-1);
  let Hair = cols[int(mapH)];
  FaceC = "#f2cab6"
  Ear = "#bf8673"

  fill(Hair);
  circle(200, 200, 250);
  rect(75, 200, 25, 75);
  rect(300, 200, 25, 75);
  
  triangle(30, 295, 190, 125, 200, 265);
  triangle(55, 310, 225, 135, 225, 290);
  triangle(100, 315, 250, 145, 250, 310);
  
  triangle(370, 295, 190, 125, 200, 265);
  triangle(345, 310, 175, 135, 175, 290);
  triangle(300, 315, 150, 145, 150, 310);

  fill(Ear);
  ellipse(100, 220, 40, 55);
  ellipse(300, 220, 40, 55);

  strokeWeight(4);
  fill(FaceC);
  circle(200, 200, 220);
  fill(Hair)
  
  push();
  stroke(Hair);
  strokeWeight(35);
  line(105, 150, 200, 115);
  line(200, 115, 295, 150);
  pop();

  fill(Hair);
  ellipse(200, 120, 180, 60);
  triangle(150, 180, 250, 100, 230, 165);
  rect(170, 115, 30, 50)
  triangle(80,170,100,215,120,120);
  triangle(330, 150, 300, 215, 280, 120);

  fill("white");
  ellipse(150 + moveX, 200 + moveY, eyeW, eyeH);
  ellipse(250 + moveX, 200 + moveY, eyeW, eyeH);

  if (Faces == 0) {
    fill("#8b2323");
    triangle(185+moveX, 250+moveY, 215+moveX, 250+moveY, 200+moveX, 275+moveY);
  } 
  
  else if (Faces == 1) {
    stroke("black");
    strokeWeight(5);
    line(190+moveX, 250+moveY, 210+moveX, 250+moveY);
  } 
  
  else if (Faces == 2) {
    fill("#e66772");
    ellipse(100+moveX, 250+moveY, 50, 25);
    ellipse(300+moveX, 250+moveY, 50, 25);
  } 
  
  else if (Faces == 3) {
    fill("#8b2323")
    circle(200+moveX, 250+moveY, 20);
  }
}

function mouseMoved() {
  eyeW = random(25, 75);
  eyeH = random(25, 75); 
}

function keyPressed() {
  if (key === " ")
    Faces = int(random(0, 4));
}