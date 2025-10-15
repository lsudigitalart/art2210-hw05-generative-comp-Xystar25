let penColor;

function setup() {
  createCanvas(400, 400);
  noStroke();
  penColor=color(random(255), random(255), random(255))
}

function draw() {
  // background(220);
  fill(penColor)
  ellipse(mouseX, mouseY, 10, 10)
}

function mousePressed(){
  penColor=color(random(255), random(255), random(255))
}
