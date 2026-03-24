class Node extends p5.Vector {
  constructor(x, y, minX, maxX, minY, maxY) {
    super(x, y, 0);

    // Proper default bounds
    this.minX = (minX !== undefined) ? minX : -Infinity;
    this.maxX = (maxX !== undefined) ? maxX : Infinity;
    this.minY = (minY !== undefined) ? minY : -Infinity;
    this.maxY = (maxY !== undefined) ? maxY : Infinity;

    // Physics properties
    this.radius = 200;
    this.ramp = 1;
    this.strength = -1;
    this.damping = 0.5;

    this.velocity = createVector(0, 0);
    this.maxVelocity = 10;
  }

  attractNodes(nodeArray) {
    for (let i = 0; i < nodeArray.length; i++) {
      const otherNode = nodeArray[i];

      if (!otherNode) break;
      if (otherNode === this) continue;

      this.attract(otherNode);
    }
  }

  attract(otherNode) {
    const thisNodeVector = createVector(this.x, this.y);
    const otherNodeVector = createVector(otherNode.x, otherNode.y);

    const d = thisNodeVector.dist(otherNodeVector);

    if (d > 0 && d < this.radius) {
      const s = pow(d / this.radius, 1 / this.ramp);
      const f = s * 9 * this.strength * (1 / (s + 1) + ((s - 3) / 4)) / d;

      // Safe vector subtraction (no mutation)
      const df = p5.Vector.sub(thisNodeVector, otherNodeVector);
      df.mult(f);

      otherNode.velocity.add(df);

      // Optional: symmetric force (uncomment if desired)
      // this.velocity.sub(df);
    }
  }

  update() {
    this.velocity.limit(this.maxVelocity);

    this.x += this.velocity.x;
    this.y += this.velocity.y;

    // Boundary handling (bounce)
    if (this.x < this.minX) {
      this.x = this.minX - (this.x - this.minX);
      this.velocity.x *= -1;
    }
    if (this.x > this.maxX) {
      this.x = this.maxX - (this.x - this.maxX);
      this.velocity.x *= -1;
    }

    if (this.y < this.minY) {
      this.y = this.minY - (this.y - this.minY);
      this.velocity.y *= -1;
    }
    if (this.y > this.maxY) {
      this.y = this.maxY - (this.y - this.maxY);
      this.velocity.y *= -1;
    }

    // Damping
    this.velocity.mult(1 - this.damping);
  }
}