//This clock uses a tree to show time. With lerpColor(), each leaf slowly changes from green to yellow over one hour, and during the next hour it falls to the ground. This repeats each 2 hour. I made a custom function called LeafFall() to control each leaf’s x and y position, where it lands, when it starts changing color, and the current time value d. For example, the first leaf starts at 0, the second at 2, etc. At the same time, the ground slowly turns white, so the whole scene changes from spring to winter.
//At first I wanted to make 24 leaves, but it felt too complicated and made the screen look messy, so I kept it to 12. I also added a real-time digital clock at the top so the exact time is still easy to see.
//I chose this idea because it was the first one I thought of in class, and it felt very direct. Beaacue things changing over time are an easy way to show time passing. I also had two other sketches. One was three people racing to represent seconds, minutes, and hours, but it's just basically using the code we wrote in class. The other was my OC slowly being covered by water, but it felt a little too complex, it need a lot of animations, such as flowing water in wavy patterns, but I'm not sure how to do. I might try working on it when I have more freetime. Overall, I enjoyed working with second(), minute(), and hour(), and it made me think about games that sync in-game time with real-world time, which is something I would like to try in the future.

function setup() {
  createCanvas(600, 600);
}

function draw() {
  background(150, 225, 225);

  let h = hour();
  let m = minute();
  let s = second();
  let d = h + m / 60 + s / 3600;
  //let d = map(mouseX, 0, width, 0, 24);

  let g = map(d, 0, 24, 0, 1);
  let Ground = lerpColor(color(100, 135, 75), color(255, 255, 255), g);

  fill(Ground);
  rect(0, 420, 600, 180);

  stroke(95, 85, 55);
  strokeWeight(20);
  line(300, 520, 300, 230);

  strokeWeight(15);
  line(300, 430, 190, 300);
  line(255, 380, 200, 360);
  line(300, 350, 180, 250);
  line(260, 315, 230, 230);
  line(300, 300, 230, 150);
  line(275, 245, 270, 165);
  
  line(300, 430, 410, 300);
  line(345, 380, 400, 360);
  line(300, 350, 420, 250);
  line(340, 315, 370, 230);
  line(300, 300, 370, 150);
  line(325, 245, 330, 165);

  noStroke();
  LeafFall(195, 360, 195, 535, 0, d);
  LeafFall(190, 300, 190, 555, 2, d);
  LeafFall(180, 250, 180, 535, 4, d);
  LeafFall(230, 225, 230, 555, 6, d);
  LeafFall(270, 150, 270, 535, 8, d);
  LeafFall(225, 140, 225, 555, 10, d);
  
  LeafFall(405, 360, 405, 535, 12, d);
  LeafFall(410, 300, 410, 555, 14, d);
  LeafFall(420, 250, 420, 535, 16, d);
  LeafFall(370, 225, 370, 555, 18, d);
  LeafFall(330, 150, 330, 535, 20, d);
  LeafFall(375, 140, 375, 555, 22, d);

  fill(Ground);
  textSize(20);
  text(nf(h, 2) + ":" + nf(m, 2) + ":" + nf(s, 2), 20, 30);
}

function LeafFall(x,y,gx,gy,start,d) {
  let Leaf1 = color(75, 170, 75);
  let Leaf2 = color(200, 155, 75);

  if (d < start) {
    fill(Leaf1);
    circle(x, y, 30);
  } 
  
  else if (d < start + 1) {
    let t = map(d,start,start + 1, 0, 1);
    let Leaf = lerpColor(Leaf1,Leaf2,t);
    fill(Leaf);
    circle(x, y, 30);
  } 
    
  else {
    fill(Leaf2);
    circle(gx, gy, 30);
  }
}