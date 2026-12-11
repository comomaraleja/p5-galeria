let nb = 10

function setup() {
  createCanvas(500, 500);
  rectMode(CENTER)
  angleMode(DEGREES)
}

function draw() {
  background(0);
  translate(width/2, height/2)
  //rotate(frameCount*0.2)
  rotate(mouseX)
  fill(255)
  square(0,0,350)
}