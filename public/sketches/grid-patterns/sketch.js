//Número de cuadrados por fila y por columna
let nb = 30;
//Dimensión (tamaño) de cada cuadrado individual (se calcula después)
let dim = 0;
//Margen/espacio en píxeles desde los bordes del canvas
let margin = 20;
//Coordenadas para posicionar cada cuadrado (se calculan en cada iteración)
let x,y;

function setup() {
  createCanvas(500, 500);
  //Resta los márgenes y divide entre la cantidad de cuadrados
  dim=(width-2*margin)/nb
  noLoop()
}

function draw() {
  background(255);
  for(let j = 0; j<nb; j= j+1){
    for (let i = 0; i<nb; i = i+1){
      //Posición horizontal = margen inicial + (número de columna × tamaño del cuadrado)
      x= margin+i*dim;
      //Igual para la posicion vertical
      y= margin+j*dim;
      
      noFill()
      //stroke(220)
      //rect(x,y,dim,dim)
      stroke(0)
      strokeWeight(4)
      
      //elegimos un numero random y lo guardamos en una variable temporal
      let rnd = int(random(0,4))
      
      if (rnd==0){
        line(x,y,x+dim,y+dim)
      }
      else if(rnd==1){
        line(x, y+dim, x+dim, y)
      }
      else if(rnd==2){
        line(x+dim/2,y,x+dim/2,y+dim)
        
      }
      else{
        line(x, y+dim/2, x+dim,y+dim/2)
        
      }
    }
  }
}

function keyPressed(){
  redraw()
  save("grid.png")
}