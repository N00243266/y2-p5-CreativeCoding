



  // An array with nodes
  var nodes = [];
  var nodeCount = 200;

function setup() {
    createCanvas(windowWidth, windowHeight);
    noStroke();

    // Create nodes
    createNodes();
  };

  function draw() {
    fill(255, 20);
    rect(0, 0, width, height);

    fill(0);
    for (var i = 0; i < nodes.length; i++) {
      // Let all nodes repel each other
      nodes[i].attractNodes(nodes);
      // Apply velocity vector and update position
      nodes[i].update();
      // Draw node
      ellipse(nodes[i].x, nodes[i].y, 10, 10);
    }
  };

function keyPressed() {
    if (key == 's' || key == 'S') saveCanvas(gd.timestamp(), 'png');
    if (key == 'r' || key == 'R') {
      background(255);
      createNodes();
    }
  };

  function createNodes() {
    nodes = [];
    for (var i = 0; i < nodeCount; i++) {
      nodes.push(new Node(
        width / 2 + random(-1, 1),
        height / 2 + random(-1, 1),
        5,
        width - 5,
        5,
        height - 5
      ));
    }
  }




