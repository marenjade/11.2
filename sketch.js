let brush;
let paused = false;

function setup() {
  const canvas = createCanvas(900, 620);
  canvas.parent('sketch');
  colorMode(HSB, 360, 100, 100, 100);
  angleMode(DEGREES);
  noStroke();

  brush = {
    x: width / 2,
    y: height / 2,
    angle: random(360),
    speed: 8,
    size: 58,
    hue: 175,
  };

  background(38, 18, 95);
}

function draw() {
  if (paused) {
    return;
  }

  brush.x += cos(brush.angle) * brush.speed;
  brush.y += sin(brush.angle) * brush.speed;

  if (brush.x < 0 || brush.x > width) {
    brush.angle = 180 - brush.angle;
  }

  if (brush.y < 0 || brush.y > height) {
    brush.angle = 360 - brush.angle;
  }

  brush.x = constrain(brush.x, 0, width);
  brush.y = constrain(brush.y, 0, height);

  for (let i = 0; i < 9; i++) {
    const trailX = brush.x - cos(brush.angle) * i * 12;
    const trailY = brush.y - sin(brush.angle) * i * 12;
    const trailSize = brush.size - i * 2;
    const alpha = 42 - i * 4;

    drawShape(trailX, trailY, trailSize, alpha, i);
  }
}

function drawShape(x, y, size, alpha, index) {
  push();
  translate(x, y);
  rotate(brush.angle + index * 8);
  fill((brush.hue + index * 5) % 360, 55, 92, alpha);
  ellipse(0, 0, size, size);

  pop();
}

function keyPressed() {
  if (keyCode === ENTER) {
    paused = !paused;
    return false;
  }

  brush.angle = random(360);
  brush.speed = random(5, 14);
  brush.size = random(42, 120);
  brush.hue = random(360);

  if (key === 's' || key === 'S') {
    saveCanvas('key-streak', 'png');
  }

  return false;
}

window.addEventListener('keydown', function (event) {
  if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault();
  }
});