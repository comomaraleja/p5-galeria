function setup() {
  createCanvas(500, 500);
  angleMode(DEGREES)
}

function draw() {
  background(220);
  arc(150, 250, 150, 200, 90, 180)
  arc(150, 250, 100, 200, 0, 90)
  arc(250, 250, 100, 400, -180, -90)
  arc(250, 250, 100, 400, -90, 0)
  arc(350, 250, 100, 500, 90, 180)
  arc(350, 250, 100, 500, 0, 90)

}