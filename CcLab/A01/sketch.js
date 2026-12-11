function setup() {
  createCanvas(400,400);
}

function draw() {
  background(220);

  from = color(120, 215, 240);
  to = color(200, 250, 245);

  noStroke();
  res = 10;

  for (let i = 0; i < res; i += 1) {
    push();
    col = lerpColor(from, to, i * 1/res);
    fill(col);
    rect(0, i * height/2/res, width, height/2/res);
    pop();
  }
  push();
  buildings = color(200);
  fill(buildings);
  rect(0,height/2-15,50,20);
  rect(50,height/2-10,50,20);
  rect(100,height/2-15,50,20);
  rect(150,height/2-15,50,20);
  rect(200,height/2-10,50,20);
  rect(250,height/2-15,50,20);
  rect(300,height/2-15,50,20);
  rect(350,height/2-10,50,20);
  rect(400,height/2-15,50,20);
  grass = color(175, 195, 145);
  fill(grass);
  rect(0, height/2, width);
  pop();

  push();
  let x = frameCount * 1;
  x = x % (20+width);
  translate(x, 50);
  ellipse(40, 0, 80, 40);
  ellipse(60, 20, 100, 50);
  ellipse(20, 20, 100, 50);
  ellipse(140, 50, 90, 40);
  ellipse(0, 75, 70, 35);
  ellipse(260, 50, 80, 40);
  ellipse(280, 70, 100, 50);
  ellipse(240, 70, 100, 50);
  ellipse(320, 20, 50, 25);
  
  ellipse(-380, 0, 80, 40);
  ellipse(-360, 20, 100, 50);
  ellipse(-400, 20, 100, 50);
  ellipse(-280, 50, 90, 40);
  ellipse(-420, 75, 70, 35);
  ellipse(-160, 50, 80, 40);
  ellipse(-140, 70, 100, 50);
  ellipse(-180, 70, 100, 50);
  ellipse(-100, 20, 50, 25);
  pop();

  push();
  trunk = color(115,115,90)
  stroke(trunk);
  strokeWeight(20);
  line(300,350,300,100);
  strokeWeight(15)
  line(300,300,220,200);
  pop();
  
  push();
  blendMode(MULTIPLY);
  tree = color(90, 130, 90);
  fill(tree);
  circle(300, 100, 100);
  circle(250, 185, 75);
  circle(365, 225, 60);
  circle(335, 175, 110);
  circle(245, 140, 90);
  circle(310, 220, 90);
  circle(230, 220, 80);
  circle(265, 230, 50);
  pop();

  Fur = color(180,125,95);

  push();
  let angle = cos(frameCount * 0.1)*0.05
  rotate(angle);
  fill(Fur)
  ellipse(115, 325, 35, 10);
  pop();

  push();
  DogBody = color(250,230,200)
  stroke(DogBody);
  strokeWeight(30);
  line(120,250,100,250);
  line(110,270,100,250);
  line(120,250,110,270);
  strokeWeight(20)
  line(110,270,110,325);
  line(120,300,120,325);
  line(100,300,100,325);
  line(90,325,130,325);
  pop();

  push();
  fill(Fur);
  circle(120,255,25);
  stroke(Fur);
  strokeWeight(20);
  line(130,240,140,250)
  line(90,240,80,250)
  pop();
  
  push();
  fill("Black")
  circle(100,255,7);
  circle(120,255,7)
  ellipse(110,275,10,5)
  pop();
}
//Description: A few years ago, my mom took me somewhere that I don't remember exactly where it was, where our dog could play and run. There is a vast expanse of lawn, almost entirely grass with only a few trees. The surroundings are open, with distant buildings on the horizon that are hard to see and nothing else but the sky above. Those buildings are rectangular and horizontal.