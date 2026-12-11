
function setup() {
  createCanvas(500, 500);
  background(255);
}

function draw() {
  noFill()
  stroke(0)
  strokeWeight(5)
  
  
  beginShape()
  //left face
  vertex(200, 50)
  vertex(250, 100)
  vertex(250, 300)
  vertex(180, 200)
  vertex(200,50)
  
  //right face
  vertex(250,100)
  vertex(300, 50)
  vertex(320,200)
  
  //mouth
  vertex(250,300)
  vertex(370, 350)//
  vertex(250, 330)
  vertex(130, 350)
  vertex(250, 370)
  vertex(370, 350)//
  vertex(250, 400)
  vertex(130,350)
  vertex(250,300)
  vertex(250, 330)
  endShape();
  
  line(250, 400, 250, 370)
  
  dibujaOjo()
  translate(260,0)
  noFill()
  dibujaOjo()
}

function dibujaOjo(){
  //eye
  beginShape()
  vertex(190, 110)//
  vertex(120, 50)
  vertex(50,110)//
  vertex(120, 170)
  vertex(190, 110)
  vertex(120, 75)
  vertex(50,110)//
  vertex(120, 140)
  vertex(190, 110)//
  endShape()
  circle(120,108, 55)
  fill(255)
  circle(120,108,10)
  
}

 function mouseClicked(){
  console.log(mouseX, mouseY)
 }

function keyPressed(){
  save("sketch.jpg")
}