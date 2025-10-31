let dots = [];
let numDots = 2800;
let t = 0;
let splashRadius = 45;
let rippleOffsets = [];

function setup() {
  createCanvas(900, 600);
  textFont('monospace');
  textAlign(CENTER, CENTER);
  noStroke();

  for (let i = 0; i < 20; i++) {
    rippleOffsets.push(random(TWO_PI));
  }

  for (let i = 0; i < numDots; i++) {
    let y = random(height);
    let perspective = map(y, 0, height, 0.3, 1.5);
    dots.push({
      baseX: random(width),
      baseY: y,
      size: random(1, 3) * perspective,
      depth: perspective,
      offsetX: 0,
      offsetY: 0
    });
  }
}

function draw() {
  drawGradientBackground();
  t += 0.05;

  // Orbit angle based on mouseX
  let orbitAngle = map(mouseX, 0, width, -PI / 30, PI / 30);

  push();
  translate(width / 2, height / 2);
  rotate(orbitAngle);
  translate(-width / 2, -height / 2);

  drawRipples();
  drawDots();
  drawFloatingText();

  pop();
}

function drawDots() {
  blendMode(ADD);
  for (let dot of dots) {
    let rippleX = sin((dot.baseX + dot.baseY) * 0.01 + t) * 4 * dot.depth;
    let rippleY = cos((dot.baseY + dot.baseX) * 0.01 + t) * 4 * dot.depth;

    let floatX = sin(t + dot.baseX * 0.02) * 2.5 * dot.depth;
    let floatY = cos(t + dot.baseY * 0.02) * 2.5 * dot.depth;

    let d = dist(mouseX, mouseY, dot.baseX, dot.baseY);
    if (d < splashRadius) {
      let angle = atan2(dot.baseY - mouseY, dot.baseX - mouseX);
      let force = (splashRadius - d) * 0.6;
      dot.offsetX = lerp(dot.offsetX, cos(angle) * force, 0.5);
      dot.offsetY = lerp(dot.offsetY, sin(angle) * force, 0.5);
    } else {
      dot.offsetX *= 0.9;
      dot.offsetY *= 0.9;
    }

    let x = dot.baseX + rippleX + floatX + dot.offsetX;
    let y = dot.baseY + rippleY + floatY + dot.offsetY;

    fill(200, 220, 255, 100);
    ellipse(x, y, dot.size);
  }
  blendMode(BLEND);
}

function drawFloatingText() {
  let waveY = height / 2 + sin(width / 2 * 0.02 + t + rippleOffsets[0]) * 10 * 1.1;
  let perspectiveScale = map(waveY, 0, height, 0.5, 1.5);
  let textSizeScaled = 64 * perspectiveScale;
  textSize(textSizeScaled);

  // Shadow
  fill(0, 0, 0, 100);
  text("ORCA", width / 2, waveY - 100 * perspectiveScale + textSizeScaled * 0.05);

  // Main text
  fill(255);
  text("ORCA", width / 2, waveY - 100 * perspectiveScale);
}

function drawRipples() {
  stroke(255, 255, 255, 30);
  strokeWeight(1.5);
  noFill();
  for (let i = 0; i < rippleOffsets.length; i++) {
    beginShape();
    for (let x = 0; x <= width; x += 10) {
      let y = height / 15 + i * 35 + sin(x * 0.02 + t + rippleOffsets[i]) * 6 * (1 + i * 0.1);
      vertex(x, y);
    }
    endShape();
  }
  noStroke();
}

function drawGradientBackground() {
  for (let y = 0; y < height; y++) {
    let inter = map(y, 5, height, 0, 1);
    let c1 = color(30, 45, 80
                  );
    let c2 = color(4, 150, 220);
    let c = lerpColor(c1, c2, inter);
    stroke(c);
    line(8, y, width, y);
  }
}
