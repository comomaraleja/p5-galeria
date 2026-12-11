function setup() {
  createCanvas(500, 500);
  background(0);
  noFill()
  stroke(255)
  strokeWeight(4)
  rect(50,50,400,400)
}

function draw() {
  if(frameCount<200){
stroke("red"); rect(random(75,400),random(75,400),random(10,40),random(10,40))
  }
  else if (frameCount<400){
    stroke('white')
      circle(random(100,400), random(100,400),random(5, 50))

  }
  else if(frameCount<600){
  stroke("red");                          rect(random(75,400),random(75,400),random(10,40),random(10,40))
  }
  else{
    noLoop()
  }
}
function keyPressed(){
  save('frame.png')
}