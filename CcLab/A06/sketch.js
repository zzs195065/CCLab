//Whenever I try to work on something, I usually get distracted by my phone, and this inspired me to create a data which collect how much time I spend focusing on drawing each day and how much time I scrolling on my phone.
//If the user is not playing the phone, the orange bar increases. If I press the spacebar, a phone will slides from the right to the center, and the grey bar starts increasing. The sky changes from blue to dark and then becomes bright again to represent the passage of a day. Everyday a new set of progress bars is generated, and after seven days, all the data resets.
//On canvas there’s a pen that follows the mouse. Users can only draw lines by pressing the mouse while the pen is inside the paper. The code was inspired by the circle(mouseX, mouseY, 20) that appears when creating a new project in OpenProcessing, but I used dots.push() to store the drawing points so that the lines would not be reset.
//For the phone, I just simply reused our Week 2 Face assignment and created a cat whose colors change randomly and whose eyes follow the mouse. I added this because I thought having a phone with an empty screen would be too boring.
//I decided not to use fixed data because the main goal of this assignment is to make data visualization more interesting, and adding interactive elements would make the project more engaging.
//Every objects were created by using classes. Compared to functions, I think classes make the code look more organized and make it easier to reuse and call objects.

let dayTime, paper, data, pencil, phone, cat;
let Week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
let currentDay = 0, dayFrames = 1000, dayStart = 0;
let drawing = 0, playing = 0;
let weekData = [], dots = [];
let phoneMode = 0, phoneX = 600;
let catColors = ["#c62f62", "#dd4561", "#d95652", "#e16d43", "#b72e64"];
let catColor = "white";

function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES);
  dayTime = new DayTime();
  paper = new Paper();
  data = new Data();
  pencil = new Pencil();
  phone = new Phone();
  cat = new Cat();
}

function draw() {
  if (frameCount - dayStart >= dayFrames) nextDay(); // Time for 1 day
  if (phoneMode == 0) drawing++;
  else playing++;

  if (mouseIsPressed && phoneMode == 0 && mouseX > 140 && mouseX < 480 && mouseY > 300 && mouseY < 545) {
    dots.push([mouseX, mouseY]); // Draw dots on canvas
  }

  background("#facccb");
  noStroke();
  fill("#67342c");
  rect(0, 300, 600, 300);
  dayTime.display();
  paper.display();
  data.display();
  pencil.display();
  phone.display();
  cat.display();
}

function keyPressed() {
  if (key == " ") { // Press space key to play the phone
    if (phoneMode == 1) phoneMode = 2;
    else phoneMode = 1;
    return false;
  }
}

function mouseMoved() {
  if (phoneMode == 1 && mouseX > phoneX + 15 && mouseX < phoneX + 235 && mouseY > 195 && mouseY < 555) {
    catColor = random(catColors);
  }
}

class DayTime {
  display() {
    let t = (frameCount - dayStart) / dayFrames;
    let c = 0;
    if (t < 0.5) c = t * 2;
    else c = (1 - t) * 2;
    
    fill("#653d36");
    rect(140, 20, 320, 280);
    fill(lerpColor(color("#a5f1ff"), color("#070848"), c));
    rect(160, 40, 280, 240);
  }
}

class Paper {
  display() {
    fill("#fff6ef");
    rect(120, 290, 360, 270, 15);
    fill("black");
    for (let i = 0; i < dots.length; i++) {
      circle(dots[i][0], dots[i][1], 5);
    }
  }
}

class Data {
  display() {
    textSize(15);
    textAlign(LEFT, TOP);
    for (let i = 0; i <= currentDay; i++) { // Mon ~ Sun
      let y = 10 + i * 30; // Position of each day
      noStroke();
      fill("#67342c"); // Text color
      text(Week[i], 5, y);

      strokeWeight(10);
      strokeCap(ROUND);

      stroke("#ffe1b9"); // drawing
      line(60, y + 10, 125, y + 10);

      stroke(200); // playing
      line(60, y + 25, 125, y + 25);

      stroke("#f89138");
      if (i < currentDay) {
        if (weekData[i][0] > 0) {
          line(60, y + 10, 60 + 65 * weekData[i][0] / dayFrames, y + 10);
        }
      } else {
        if (drawing > 0) {
          line(60, y + 10, 60 + 65 * drawing / dayFrames, y + 10);
        }
      } // fill the bar for drawing

      stroke("gray");
      if (i < currentDay) {
        if (weekData[i][1] > 0) {
          line(60, y + 25, 60 + 65 * weekData[i][1] / dayFrames, y + 25);
        }
      } else {
        if (playing > 0) {
          line(60, y + 25, 60 + 65 * playing / dayFrames, y + 25);
        }
      } // fill the bar for playing
    }
    noStroke();
  }
}

class Pencil {
  display() {
    if (phoneMode != 0) return;
    push();
    translate(mouseX, mouseY); // Pencil follow the mouse
    stroke("#ffc797");
    strokeWeight(5);
    line(0, 0, 15, -20);
    line(0, 0, 20, -15);
    stroke("#f89138");
    strokeWeight(15);
    line(20, -20, 85, -85);
    pop();
  }
}

class Phone {
  display() {
    if (phoneMode == 0) return; // Hide the phone
    
    if (phoneMode == 1) { // Phone move in
      phoneX = phoneX - 10; 
      if (phoneX <= 175) phoneX = 175;
    }

    else if (phoneMode == 2) { // Phone move out
      phoneX = phoneX + 10;

      if (phoneX >= 600) {
        phoneX = 600;
        phoneMode = 0;
      }
    }

    push();
    translate(phoneX, 165);
    fill("black");
    rect(0, 0, 250, 420, 15);
    fill("#ff9191");
    rect(15, 30, 220, 360, 5);
    pop();
  }
}

class Cat {
  display() {
    if (phoneMode == 0) return;

    push();
    translate(phoneX + 125, 375);
    rotate(frameCount * 5);
    
    let moveX = map(mouseX, 0, width, -20, 20);
    let moveY = map(mouseY, 0, height, -20, 20); // eyes stare at mouse

    fill(catColor);
    triangle(-35, -20, -35, -55, -5, -25);
    triangle(35, -20, 35, -55, 5, -25);
    circle(0, 0, 80);

    fill("black");
    circle(-15 + moveX, -5 + moveY, 10);
    circle(15 + moveX, -5 + moveY, 10);
    pop();
  }
}

function nextDay() {
  weekData.push([drawing, playing]);
  currentDay++;

  if (currentDay == 7) {
    currentDay = 0;
    weekData = []; // Repeat one week
  }
  drawing = 0;
  playing = 0;
  dayStart = frameCount; // Reset datas
}
