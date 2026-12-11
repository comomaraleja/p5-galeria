let yMouth = 400
let yEye=150
let dEyes=30

function setup() {
  createCanvas(500, 500);
}

function draw() {
  background(0);
  strokeWeight(8)
  stroke("#ff312e")
  
  line(50,50,50,450)
  line(150,50,150,450)
  line(250,50,250,450)
  line(350,50,350,450)
  line(450,50,450,450)
  
  line(50,50,450,50)
  line(50,150,450,150)
  line(50,250,450,250)
  line(50,350,450,350)
  line(50,450,450,450)
  
  line(50,150,150,50)
  line(150,50,250,150)
  line(250,150,350,50)
  line(350,50,450,150)
  
  line(150,250,250,350)
  line(350,250,250,350)
  
  line (150, yMouth, 350, yMouth)
  
  fill("#ff312e")
  circle(yEye,yEye,dEyes)
  circle(350,yEye,dEyes)
}

function keyPressed(){
  console.log("key pressed");
  save("face_bruno_munari.png")
}