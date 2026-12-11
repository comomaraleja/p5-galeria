let nb=10;
//inicializamos la variable en cero puesto que estamos antes del la
//funcion inicializadora setup, por lo cual requiere un valor por default
//hasta que la inicializacion este completa
let dim=0;
let margin = 20;

function setup() {
  createCanvas(500, 500);
  dim=(width-2*margin)/nb
}

function draw() {
  background(0);
  stroke(255)
  strokeWeight(3)
  fill(255)
  // Nos permite dibujar rectangulos desde el centro
  rectMode(CENTER)
for (let j = 0; j<nb; j=j+1){
  
  for (let i=0; i<nb; i=i+1){
    rect(margin+dim/2+i*dim,
         margin+dim/2+j*dim, 
         0.6*dim,0.4*dim)
    //circle(dim/2+i*dim,dim/2+j*dim,dim*random(0.1,0.9))
    //circle(dim/2+i*dim,dim/2+j*dim,dim*random(0.1,0.9))
    //rect(dim/2+i*dim,dim/2+j*dim, random(0.1,0.9)*dim,     random(0.1,0.9)*dim)
    //myPattern(dim/2+i*dim,dim/2+j*dim, 10,10)

    }
  }
}

function myPattern(x,y,d,amp){
  beginShape()
    vertex(x-d/2 + random(-amp, amp), y-d/2 + random(-amp, amp))
    vertex(x+d/2 + random(-amp, amp), y-d/2 + random(-amp, amp))
    vertex(x+d/2 + random(-amp, amp), y+d/2 + random(-amp, amp))
    vertex(x-d/2 + random(-amp, amp), y+d/2 + random(-amp, amp))
  endShape(CLOSE)
}

//function keyPressed(){
  //save('pattern.png')
//}