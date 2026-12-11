// I checked the examples posted on OpenProcessing to get inspiration and created this circle that is made up of a set number of rings, and each ring consists of segments with different colors and lerpColor() to create color gradients. The rotation is controlled by multiplying frameCount by the speed. 1 makes the rings rotate clockwise, -1 makes them rotate counterclockwise. And at certain moments, the colors align with each other. I feel that I have become more comfortable using frameCount and I also experimented with using arc() to draw rings. By the way, the image looked a bit weird in class, but it's working fine here, maybe because it was going too fast. I've adjusted it to 0.5 and -0.5.

function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES);

  c1 = color("#8c7399");
  c2 = color("#d99d98");
  c3 = color("#f2e6aa");
  c4 = color("#d8e6da");
}

function draw() {
  translate(width / 2, height / 2); 
  // Set the orignal point to (300, 300)
  Radius = 500 // Total size
  Rings = 10;
  segment = 100;
  ringSize = Radius / Rings; // Size of each rings

  for (i = 0; i < Rings; i++) { // Draw rings
    r1 = Radius - i * ringSize; // Outer
    r2 = r1 - ringSize; // Inner

    // Animation
    rotation = 0;
    if (i % 2 == 0) {
      rotation = frameCount * 0.5; // Clockwise
    } else {
      rotation = frameCount * -0.5; // Anticlockwise
    }
    for (j = 0; j < segment; j++) {
      // Segment rings for lerpColor
      a1 = j * 360 / segment + rotation // Start
      a2 = (j + 1) * 360 / segment + rotation // End
      Length = j / segment;
      ColorC = "white";

      if (Length < 0.25) {
        ColorC = lerpColor(c1, c2, map(Length, 0, 0.25, 0, 1));
      } else if (Length < 0.5) {
        ColorC = lerpColor(c2, c3, map(Length, 0.25, 0.5, 0, 1));
      } else if (Length < 0.75) {
        ColorC = lerpColor(c3, c4, map(Length, 0.5, 0.75, 0, 1));
      } else if (Length < 1) {
        ColorC = lerpColor(c4, c1, map(Length, 0.75, 1, 0, 1));
      }
      
      stroke(ColorC);
      strokeWeight(ringSize);
      strokeCap(SQUARE);
      arc(0, 0, r1 + r2, r1 + r2, a1, a2);
    }
  }
}