let nb=10
let rot = 3
let dim = 350
let f = 1.0
let fmin = 0.2
let slidernb, sliderrot, sliderfmin


function setup() {
  createCanvas(500, 500);
  rectMode(CENTER)
  angleMode(DEGREES)
  slidernb=createSlider(2,50,nb,1)
  sliderrot=createSlider(0, 90, rot)
  sliderfmin=createSlider(0.0, 1.0, fmin, 0.01)
}


function draw() {
  nb = slidernb.value()
  rot = sliderrot.value()
  fmin = sliderfmin.value()
  
  background(0);
  translate(width/2, height/2)
  noFill()
  stroke(255)
  for (let i = 0; i<nb; i=i+1){
    for (let j =0; j<nb; j=j+1){
    f=map(i,0,nb-1,1,fmin)
      circle(10, 50, f*dim)
       //triangle(0, 0, 10, 10, f*dim, f*dim)
    //square(0,0,f * dim)
    rotate(rot)}
  }
  
}

function keyPressed(){
  save(".png")
}