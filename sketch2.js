let starColor;
let hexagramColor;
let heptagramColor;
let octagramColor;

function setup() {
  createCanvas(400, 400);
  background(240);

  starColor = color(random(255), random(255), random(255));
  hexagramColor = color(random(255), random(255), random(255));
  heptagramColor = color(random(255), random(255), random(255));
  octagramColor = color(random(255), random(255), random(255));

  drawShapes();
}


function drawShapes(){

  drawStar();
  drawHexagram();
  drawHeptagram();
  drawOctagram();

}


function drawStar() {
  noStroke();
  fill(starColor);

  push();
  translate(130, 130);

  beginShape();
  vertex(0, -50);
  vertex(14, -15);
  vertex(47, -15);
  vertex(23, 7);
  vertex(29, 40);
  vertex(0, 25);
  vertex(-29, 40);
  vertex(-23, 7);
  vertex(-47, -15);
  vertex(-14, -15);
  endShape();

  pop();
}

function drawHexagram() {
  noStroke();
  fill(hexagramColor);

  push();
  translate(270, 135);

  triangle(0,-40,  -35,20,  35, 20);

  triangle(0,40,  -35,-20,  35,-20);

  pop();
}

function drawHeptagram() {
  noStroke();
  fill(heptagramColor);

  push();
  translate(130, 250);

  triangle(0,-40,  -35,20,  35, 20);
  
  triangle(0,40,  -35,-20,  35,-20);
  
  rect(-23,-25,45,50);

  pop();
}

function drawOctagram() {
  noStroke();
  fill(octagramColor); 

  push();
  translate(270, 250);
 
  triangle(0,-40,  -35,20,  35, 20);
 
  rotate(8);
  triangle(0,40,  -35,-20,  35,-20);

  rotate(7);
  triangle(0,40,  -35,-20,  35,-20);

  pop();
}


// change colors when the mouse is clicked
function mousePressed() {
  starColor = color(random(255), random(255), random(255));
  hexagramColor = color(random(255), random(255), random(255));
  heptagramColor = color(random(255), random(255), random(255));
  octagramColor = color(random(255), random(255), random(255));

  drawShapes(); // redraw
}