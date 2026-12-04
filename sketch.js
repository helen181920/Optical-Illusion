
function setup() {
  createCanvas(600, 600, WEBGL);
}

function draw() {
  background(0);

  let spacing = 20;

  // CAMERA
  camera(
    400, -100, 500,
    -300, 300, -300,
    0, 1, 0
  );

  // ANIMATION SETTINGS
  let speed = 0.0006;
  let waveWidth = 100;

  // Progress moves from 0 to 1
  let progress = (millis() * speed) % 2;

  let pinkWave = progress <= 1;

  // Pink out, yellow in
  let waveDistance;

  if (pinkWave) {
    waveDistance = progress * 1200;
  } else {
    waveDistance = (2 - progress) * 1200;
  }

  // DRAW FLOOR
  for (let i = -300; i <= 300; i += spacing) {
    drawGridLine(i, 300, -300, i, 300, 300,
                 waveDistance, waveWidth, pinkWave);

    drawGridLine(-300, 300, i, 300, 300, i,
                 waveDistance, waveWidth, pinkWave);
  }

  // DRAW LEFT WALL
  for (let i = -300; i <= 300; i += spacing) {
    drawGridLine(-300, i, -300, -300, i, 300,
                 waveDistance, waveWidth, pinkWave);

    drawGridLine(-300, -300, i, -300, 300, i,
                 waveDistance, waveWidth, pinkWave);
  }

  // DRAW BACK WALL
  for (let i = -300; i <= 300; i += spacing) {
    drawGridLine(i, -300, -300, i, 300, -300,
                 waveDistance, waveWidth, pinkWave);

    drawGridLine(-300, i, -300, 300, i, -300,
                 waveDistance, waveWidth, pinkWave);
  }
}

// GRIDS
function drawGridLine(x1, y1, z1, x2, y2, z2,
                      waveDistance, waveWidth, pinkWave) {

  // Divide each line into smaller segments
  let segments = 10;

  for (let j = 0; j < segments; j++) {

    let t1 = j / segments;
    let t2 = (j + 1) / segments;

    let ax = lerp(x1, x2, t1);
    let ay = lerp(y1, y2, t1);
    let az = lerp(z1, z2, t1);

    let bx = lerp(x1, x2, t2);
    let by = lerp(y1, y2, t2);
    let bz = lerp(z1, z2, t2);

    // Distance from the corner
    let d = dist(ax, ay, az, -300, 300, -300);

    // Distance from the moving wave
    let difference = abs(d - waveDistance);

    if (difference < waveWidth) {

      if (pinkWave) {
        stroke(255, 20, 180); // NEON PINK
      } else {
        stroke(255, 255, 0);  // NEON YELLOW
      }

      strokeWeight(2);

    } else {
      stroke(100);
      strokeWeight(1);
    }

    line(ax, ay, az, bx, by, bz);
  }
}
