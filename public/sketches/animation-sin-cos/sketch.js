let nb=50;
let dim=0;
let margin = 60;
let f = 0.25;
let freq=-3;
let x, y;

function setup() {
  createCanvas(500, 500);
  dim=(width-2*margin)/nb
  angleMode(DEGREES)
  //createLoop({duration:4, gif:true})
}

function draw() {
  background(0);
  noStroke()
  fill(150)
  rectMode(CENTER)

for (let j = 0; j < nb; j = j+1 ){
  for (let i = 0; i < nb; i = i+1){

    x = margin+dim/2+i*dim
    y = margin+dim/2+j*dim
    
    f = sin(freq*frameCount+24*dist(width/2, height/2, x, y))
    //f = sin(freq*frameCount + 3*dist(mouseX,mouseY, x, y))
    //rect(margin+dim/2+i*dim,margin+dim/2+j*dim, 0.6*dim,0.4*dim)
  
    circle(x,y, f*dim)
    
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