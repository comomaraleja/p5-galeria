function setup() {
  createCanvas(500, 500);
  //pasar la funcion background a la funcion setup crea un efecto de     capas y evita que cuando dibujemos, cada dibujo sea borrado cuando se ejecute la funcion background
   background(0);
}

function draw() {
  fill(0)
  //noFill()
  stroke(255)
  //stroke(random(0,255),random(0,255),random(0,255))
  strokeWeight(2)
  //noStroke()
  if (mouseIsPressed){
  //circle(mouseX, mouseY, random(10,50))
    myPattern(mouseX, mouseY, 25, mouseY/10)
    //rect(mouseX, mouseY, 50, 50)
  }
    
}

function keyPressed () {
  save("draw.png")
  background(0)
}

function myPattern(x,y,d,amp){
  beginShape()
    vertex(x-d/2 + random(-amp, amp), y-d/2 + random(-amp, amp))
    vertex(x+d/2 + random(-amp, amp), y-d/2 + random(-amp, amp))
    vertex(x+d/2 + random(-amp, amp), y+d/2 + random(-amp, amp))
    vertex(x-d/2 + random(-amp, amp), y+d/2 + random(-amp, amp))
  endShape(CLOSE)
}