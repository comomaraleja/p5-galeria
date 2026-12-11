let nb=30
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

//Cada cuadrado se dibuja con un tamaño decreciente (f * dim) y luego rota, creando una espiral de cuadrados que van de grande a pequeño, donde el primero es grande (350px) y el último es pequeño (70px).
function draw() {
  nb = slidernb.value()
  rot = sliderrot.value()
  fmin = sliderfmin.value()
  
  background(0);
  translate(width/2, height/2)
  noFill()
  stroke(255)
  for (let i = 0; i<nb; i=i+1){
    //La función map() reescala un valor de un rango a otro rango. 
    //Su sintaxis es map(valor, inicio1, fin1, inicio2, fin2)
    f=map(i,0,nb-1,1,fmin)
    square(0,0,f * dim)
    rotate(rot)
  }
  
}