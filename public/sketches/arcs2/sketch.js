function setup() {
  createCanvas(500, 500);
  angleMode(DEGREES)
}

function draw() {
  background(220);
  arc(250, 250, 400, 400, -45, 45)
  arc(250, 250, 300, 300, -25, 65)
  arc(250, 250, 200, 200, -10, 90)
  arc(250, 250, 100, 100, 10, 120)
}