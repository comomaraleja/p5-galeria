//---------------------------------------
var angle = 0;
var diametre = 0;
var frequence = 1;
var mode = 0; // 0 = cercle, 1 = croix (rotation), 2 = croix (taille + rotation)

var nbPoints = 6;
var dephasage = 20;

//---------------------------------------
var chkSinValues;
var sliderFrequence, sliderNbPoints;

//------------------------------------
function setup() 
{
  createCanvas(500, 500).parent("container-canvas");
  chkSinValues = createCheckbox("values", true).parent("controls");
  sliderFrequence = createSlider(1,4,1).parent("controls");
  sliderNbPoints = createSlider(1,8,1).parent("controls");
}

//---------------------------------------
function draw() {
  frequence = int(sliderFrequence.value()); 
  nbPoints = int(sliderNbPoints.value());
  // Dessin du fond en blanc
  background(255);
  // Pas de contour
  noStroke();
  // Dessin de l'ellipse
  if (mode == 0) 
  {
    let amp = nbPoints == 1 ? height/2 : width/nbPoints;
    for (var i=0;i<nbPoints;i++)
    {
      diametre = amp * getSinValue(dephasage*i);
      fill(getGreyValue(i));
      ellipse(i*width/nbPoints + width/nbPoints/2, 375, diametre, diametre);
    }
  } else if (mode == 1) 
  {
    for (var i=0;i<nbPoints;i++)
    {
      diametre = width/nbPoints * getSinValue(dephasage*i);
      push();
      translate(i*width/nbPoints + width/nbPoints/2,375);
      rotate(radians(90 * getSinValue(0)));
      fill(getGreyValue(i));
      croix(0, 0, diametre);
      pop();
    }  
  } 

  // Dessin de la fonction cosinus (un peu compliqué)
  drawSinus(10, color(160));

  // angle va incrémenter de 0 (sa valeur initiale) par pas de 1 degré
  angle += 1;
}

//---------------------------------------
function getGreyValue(i)
{
  return  color( map(i,0,nbPoints-1,0,200) ) ;
}

//---------------------------------------
function getSinValue(phase) {
  return sin(frequence * radians(angle + phase));
}

//---------------------------------------
function croix(x, y, taille) // 3 paramètres
{
  rectMode(CENTER);
  noStroke();
  rect(x, y, taille, taille / 4);
  rect(x, y, taille / 4, taille);
}

//---------------------------------------
function drawSinus(border, colorAxis) {
  stroke(colorAxis);
  noFill();
  line(border, 125, width - border, 125);
  rect(border, border, width - 2 * border, 250 - 2 * border);

  fill(colorAxis);
  text("+1", border + 4, 26);
  text("-1", border + 4, 236);
  text("0", border + 4, 123);

  push();
  stroke(200, 0, 0);
  noFill();
  beginShape();
  for (var x = border; x <= width - border; x += 3) {
    vertex(x, 125 - (125 - border) * sin(frequence * map(x, border, width - border, 0, TWO_PI)));
  }
  endShape();
  pop();

  fill(200, 0, 0);
  noStroke();
  var f = "sin(" + frequence + "*angle)";
  if (frequence == 1) f = "sin(angle)";
  var funcw = textWidth(f);
  text(f, 0.5 * (width - funcw), 250 - 20);


  for (var i = 0; i < nbPoints; i++) 
  {
    var phase = dephasage * i;
    var x = map((angle + phase) % 360.0, 0, 360.0, border, width - border);
    var s = getSinValue(phase)
    var y = 125 - (125 - border) * s;
    
    fill(0);
    noStroke();
      fill(getGreyValue(i));
    ellipse(x, y, 5, 5);

    stroke(getGreyValue(i));
    line(x, y, x, 125);
    line(x, y, border, y);

    if (nbPoints == 1 && chkSinValues.checked())
    {
//      fill(colorAxis);
      text("angle = " + nf(angle % 360.0, 1, 1), x + 4, 123);
    }
    if (s > 0.99) s = 1;
    if (s < -0.99) s = -1;

    if (chkSinValues.checked())
    {
      fill(getGreyValue(i));
      text(nf(s, 1, 1), border + 4, y - 4);
    }
  }
}

function keyPressed() {
  if (key == '1')
    mode = 0;
  else if (key == '2')
    mode = 1;
  else if (key == ' ')
    save("cours10_sinus.png");
}