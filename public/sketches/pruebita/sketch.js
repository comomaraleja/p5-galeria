let nb = 20;
let dim = 0;
let margin = 20;
let x,y;

function setup() {
  createCanvas(500, 500);
  dim=(width-2*margin)/nb
  noLoop()
}

function draw() {
  background(0);
  for(let j = 0; j<nb; j= j+1){
    for (let i=0; i<nb; i = i+1){
   
      x= margin+i*dim;
      y= margin+j*dim;
      
      noStroke()
      fill(255)

      let rnd = int(random(0,4))
      
      if (rnd==0){
        // círculo que ocupa toda la celda
        circle(x+dim/2, y+dim/2, dim)
      }
      else if(rnd==1){
        triangle(x,y, x+dim,y+dim, x+dim, y)
      }
      else if(rnd==2){
        // círculo chico en el centro de la celda
        circle(x+dim/2, y+dim/2, dim/2)
      }
      else{
        triangle(x, y+dim, x+dim,y+dim, x+dim, y)
        
      }
    }
  }
}

function keyPressed(){
  redraw()
  save("grid.png")
}