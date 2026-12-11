let scene = 1;
let progress = 0;
let Me, TV, Door, Sofa, Curtain, Phone;
let enemies = [];

let MedoAnim = [];
let MedoFrame = 0;
let MedoSpeed = 10;
let MedoScale = 0.25;

let pictures = {};
let progressImgs = [];
let TVframes = ["TVL1", "TVL2", "TVR1", "TVR2"];
let imageScale = 0.5;
let ready = false;

let walkTime = 300;
let walkDistance = 30;
let walkSpeed = 5;

let sceneLocked = false;
let actionName = "";
let actionTimer = 0;

let Start, Count;
let S3Time = 1200;

async function setup() {
  createCanvas(600, 400);
  frameRate(60);
  noSmooth();

  let names = [
    "1", "2", "3", "4", "5", "6", "7",
    "TV", "Watching", "TVL1", "TVL2", "TVR1", "TVR2",
    "S1F", "S1LR", "S1B", "yeah",
    "Room", "Door", "Sofa", "Curtain", "Curtain2",
    "Friends", "Em", "Work", "S2F", "S2LR", "S2B",
    "S3", "Phone", "Assignment", "Social"
  ];

  let loading = [];

  for (let i = 0; i < names.length; i++) {
    loading.push(loadImage("Assets/" + names[i] + ".PNG").catch(() => null));
  }

  let loaded = await Promise.all(loading);

  for (let i = 0; i < names.length; i++) pictures[names[i]] = loaded[i];
  for (let i = 1; i <= 7; i++) progressImgs.push(pictures[i]);

  let MeAnimImg = ["Medo1", "Medo2", "Medo3", "Medo4", "Medo5", "Medo6"];
  let endLoading = [];

  for (let i = 0; i < MeAnimImg.length; i++) {
    endLoading.push(loadImage("Medomedol/" + MeAnimImg[i] + ".jpg").catch(() => null));
  }

  MedoAnim = (await Promise.all(endLoading)).filter(img => img);

  setupScene1();
  ready = true;
}

function setupScene1() {
  Me = new MeChar1(90, 300);
  TV = new TVitem(130, 100);

  scene = 1;
  progress = 0;
  sceneLocked = false;
  actionName = "";
}

function setupScene2() {
  Me = new MeChar2(300, 300);
  Door = new DoorItem(0, 0);
  Curtain = new CurtainItem(240, 0);
  Sofa = new SofaItem(400, 200);

  scene = 2;
  progress = 0;
  sceneLocked = false;
  actionName = "";
}

function setupScene3() {
  Me = new MeChar3(300, 200);
  Phone = new Phoneitem(500, 320, 2, -2);

  enemies = [
    new Enemy(120, 120, 2, 2, "Assignment"),
    new Enemy(480, 260, -3, 2, "Social")
  ];

  scene = 3;
  progress = 6;
  Start = frameCount;
  Count = frameCount;
  sceneLocked = false;
}

function draw() {
  if (!ready) {
    background("white");
    return;
  }

  switch (scene) {
    case 1: scene1(); break;
    case 2: scene2(); break;
    case 3: scene3(); break;
    case 4: end1(); break;
    case 5: end2(); break;
  }
}

function scene1() {
  background("white");
  TV.show();
  Me.move();
  Me.show();
  showProgress(progress * 3);

  if (sceneLocked && frameCount >= actionTimer) {
    if (actionName == "watch") {
      TV.watching = false;
      Me.x = Me.savedX;
      Me.y = Me.savedY;
      Me.targetX = Me.x;
      Me.pose = "";
      Me.lastMoveFrame = frameCount;

      progress = 1;
      sceneLocked = false;
      actionName = "";

    } else if (actionName == "yeah") {
      progress = 2;
      setupScene2();
    }
  }
}

function scene2() {
  background("white");
  drawAsset(pictures.Room, 0, 0);

  Door.show();
  Curtain.show();
  Sofa.show();

  Me.move();
  Me.show();
  showProgress(progress * 2);

  if (sceneLocked && frameCount >= actionTimer) {
    if (actionName == "door") Door.hidden = false;
    if (actionName == "curtain") Curtain.opened = false;

    progress++;
    Me.pose = "";
    Me.targetX = Me.x;
    Me.lastMoveFrame = frameCount;

    sceneLocked = false;
    actionName = "";

    if (progress == 3) setupScene3();
  }
}

function scene3() {
  background("white");
  Me.move();

  if (frameCount - Count >= 100) {
    progress--;
    Count = frameCount;
  }

  for (let i = 0; i < enemies.length; i++) {
    let enemy = enemies[i];
    enemy.move();
    enemy.show();

    if (enemy.touch()) {
      if (!enemy.touching) {
        progress--;
        Count = frameCount;
        enemy.touching = true;
      }
    } else {
      enemy.touching = false;
    }
  }

  if (progress < 0) {
    scene = 5;
    return;
  }

  Phone.move();
  Phone.touch();
  Phone.show();
  Me.show();

  showProgress(progress);
  showTime();

  if (frameCount - Start >= S3Time) {
    scene = 4;
    MedoFrame = frameCount;
  }
}

function end1() {
  background("white");
  if (MedoAnim.length == 0) return;

  let index = floor((frameCount - MedoFrame) / MedoSpeed) % MedoAnim.length;
  let img = MedoAnim[index];
  let w = img.width * MedoScale;
  let h = img.height * MedoScale;

  image(img, (width - w) / 2, (height - h) / 2, w, h);
}

function end2() {
  background("red");
}

class MeChar1 {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.targetX = x;
    this.targetItem = null;
    this.lastMoveFrame = frameCount;
    this.facing = 1;
    this.isMoving = false;
    this.pose = "";
  }

  sprite() {
    if (this.pose == "back") return pictures.S1B;
    if (this.pose == "yeah") return pictures.yeah;
    if (this.isMoving) return pictures.S1LR;
    return pictures.S1F;
  }

  randomTarget() {
    let direction = random([-1, 1]);
    let halfW = assetW(this.sprite()) / 2;

    if (this.x < halfW + 15) direction = 1;
    else if (this.x > width - halfW - 15) direction = -1;

    this.targetX = constrain(this.x + direction * walkDistance, halfW, width - halfW);
  }

  move() {
    this.isMoving = false;
    if (sceneLocked) return;

    if (this.targetItem == null && this.x == this.targetX && frameCount - this.lastMoveFrame >= walkTime) {
      this.randomTarget();
      this.lastMoveFrame = frameCount;
    }

    if (this.x < this.targetX) {
      this.x = min(this.x + walkSpeed, this.targetX);
      this.facing = 1;
      this.isMoving = true;
    } else if (this.x > this.targetX) {
      this.x = max(this.x - walkSpeed, this.targetX);
      this.facing = -1;
      this.isMoving = true;
    }

    if (this.x == this.targetX && this.targetItem != null) {
      let item = this.targetItem;
      this.targetItem = null;
      this.isMoving = false;
      item.interact();
      this.lastMoveFrame = frameCount;
    }
  }

  goTo(item) {
    if (sceneLocked || this.targetItem != null) return false;

    this.targetItem = item;
    this.targetX = constrain(item.x + item.w / 2, 40, width - 40);
    return true;
  }

  show() {
    let img = this.sprite();
    let w = assetW(img);

    drawAsset(img, this.x - w / 2, this.y, this.isMoving && this.facing == -1);
  }
}

class MeChar2 extends MeChar1 {
  sprite() {
    if (this.pose == "em") return pictures.Em;
    if (this.pose == "work") return pictures.Work;
    if (this.pose == "back") return pictures.S2B;
    if (this.isMoving) return pictures.S2LR;
    return pictures.S2F;
  }
}

class MeChar3 {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.angle = 0;
    this.dragging = false;
  }

  move() {
    if (this.dragging) {
      this.x = mouseX;
      this.y = mouseY;
    }

    this.x = constrain(this.x, 70, 530);
    this.y = constrain(this.y, 75, 325);
  }

  show() {
    push();
    translate(this.x, this.y);
    rotate(this.angle);

    drawAsset(pictures.S3, -assetW(pictures.S3) / 2, -assetH(pictures.S3) / 2);

    pop();
    this.angle += 0.05;
  }

  clicked() {
    if (abs(mouseX - this.x) < assetW(pictures.S3) / 2 &&
        abs(mouseY - this.y) < assetH(pictures.S3) / 2) {
      this.dragging = true;
    }
  }
}

class TVitem {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.w = assetW(pictures.TV);
    this.h = assetH(pictures.TV);
    this.watching = false;
    this.clickCount = 0;
  }

  show() {
    let img = pictures.TV;

    if (this.watching) img = pictures.Watching;
    else if (this.clickCount > 0) img = pictures[TVframes[this.clickCount - 1]];

    drawAsset(img, this.x, this.y);
  }

  clicked() {
    if (!insideItem(this) || sceneLocked) return;

    if (progress == 0) {
      Me.goTo(this);

    } else if (progress == 1 && this.clickCount < 4) {
      this.clickCount++;

      if (this.clickCount == 4) {
        Me.x = 300;
        Me.y = 250;
        Me.targetX = Me.x;
        Me.pose = "yeah";
        lockAction("yeah");
      }
    }
  }

  interact() {
    if (progress != 0) return;

    this.watching = true;
    Me.savedX = Me.x;
    Me.savedY = Me.y;

    Me.x = 300;
    Me.y = 260;
    Me.targetX = Me.x;
    Me.pose = "back";

    lockAction("watch");
  }
}

class RoomItem {
  constructor(x, y, name) {
    this.x = x;
    this.y = y;
    this.name = name;
    this.w = assetW(pictures[name]);
    this.h = assetH(pictures[name]);
    this.used = false;
  }

  show() {
    drawAsset(pictures[this.name], this.x, this.y);
  }

  clicked() {
    if (this.used || sceneLocked || !insideItem(this)) return false;
    return Me.goTo(this);
  }
}

class DoorItem extends RoomItem {
  constructor(x, y) {
    super(x, y, "Door");
    this.hidden = false;
  }

  show() {
    if (!this.hidden) super.show();
  }

  interact() {
    this.used = true;
    this.hidden = true;
    Me.pose = "em";
    lockAction("door");
  }
}

class SofaItem extends RoomItem {
  constructor(x, y) {
    super(x, y, "Sofa");
  }

  interact() {
    this.used = true;
    Me.pose = "work";
    lockAction("sofa");
  }
}

class CurtainItem extends RoomItem {
  constructor(x, y) {
    super(x, y, "Curtain");
    this.opened = false;
  }

  show() {
    let img = this.opened ? pictures.Curtain2 : pictures.Curtain;
    drawAsset(img, this.x, this.y);

    if (this.opened) drawAsset(pictures.Friends, 300, 200);
  }

  interact() {
    this.used = true;
    this.opened = true;
    Me.pose = "back";
    lockAction("curtain");
  }
}

class Enemy {
  constructor(x, y, speedX, speedY, name) {
    this.x = x;
    this.y = y;
    this.speedX = speedX;
    this.speedY = speedY;
    this.name = name;
    this.w = assetW(pictures[name]);
    this.h = assetH(pictures[name]);
    this.touching = false;
  }

  move() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < this.w / 2 || this.x > width - this.w / 2) this.speedX *= -1;
    if (this.y < 70 + this.h / 2 || this.y > height - this.h / 2) this.speedY *= -1;

    this.x = constrain(this.x, this.w / 2, width - this.w / 2);
    this.y = constrain(this.y, 70 + this.h / 2, height - this.h / 2);
  }

  show() {
    drawAsset(pictures[this.name], this.x - this.w / 2, this.y - this.h / 2);
  }

  touch() {
    return dist(this.x, this.y, Me.x, Me.y) < 60;
  }
}

class Phoneitem {
  constructor(x, y, speedX, speedY) {
    this.x = x;
    this.y = y;
    this.speedX = speedX;
    this.speedY = speedY;
    this.w = assetW(pictures.Phone);
    this.h = assetH(pictures.Phone);
    this.readyFrame = 0;
  }

  move() {
    if (frameCount < this.readyFrame) return;

    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < this.w / 2 || this.x > width - this.w / 2) this.speedX *= -1;
    if (this.y < 70 + this.h / 2 || this.y > height - this.h / 2) this.speedY *= -1;

    this.x = constrain(this.x, this.w / 2, width - this.w / 2);
    this.y = constrain(this.y, 70 + this.h / 2, height - this.h / 2);
  }

  show() {
    if (frameCount >= this.readyFrame) {
      drawAsset(pictures.Phone, this.x - this.w / 2, this.y - this.h / 2);
    }
  }

  touch() {
    if (frameCount >= this.readyFrame && dist(this.x, this.y, Me.x, Me.y) < 60 && progress < 6) {
      progress++;
      Count = frameCount;
      this.readyFrame = frameCount + 240;
      this.x = random(80, width - 80);
      this.y = random(130, height - 80);
    }
  }
}

function assetW(img) {
  return img ? img.width * imageScale : 0;
}

function assetH(img) {
  return img ? img.height * imageScale : 0;
}

function drawAsset(img, x, y, flip = false) {
  if (!img) return;

  let w = assetW(img);
  let h = assetH(img);

  if (flip) {
    push();
    translate(x + w, y);
    scale(-1, 1);
    image(img, 0, 0, w, h);
    pop();
  } else {
    image(img, x, y, w, h);
  }
}

function insideItem(item) {
  return mouseX >= item.x && mouseX <= item.x + item.w &&
         mouseY >= item.y && mouseY <= item.y + item.h;
}

function lockAction(name) {
  sceneLocked = true;
  actionName = name;
  actionTimer = frameCount + 180;
}

function showProgress(index) {
  drawAsset(progressImgs[index], 20, 20);
}

function showTime() {
  let seconds = max(0, ceil((S3Time - (frameCount - Start)) / 60));

  fill("black");
  textSize(25);
  textAlign(RIGHT, TOP);
  text(seconds, 580, 20);
}

function mousePressed() {
  if (!ready || sceneLocked) return;

  switch (scene) {
    case 1:
      TV.clicked();
      break;
    case 2:
      if (Sofa.clicked()) break;
      if (Curtain.clicked()) break;
      Door.clicked();
      break;
    case 3:
      Me.clicked();
      break;
    case 4:
    case 5:
      setupScene1();
      break;
  }
}

function mouseReleased() {
  if (scene == 3) Me.dragging = false;
}