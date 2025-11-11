class Quadrilateral {
  constructor(side1, side2, side3, side4) {
    this.side1 = side1
    this.side2 = side2
    this.side3 = side3
    this.side4 = side4
  }
  getPerimeter() {
    return this.side1 + this.side2 + this.side3 + this.side4
  }
}

class Rectangle extends Quadrilateral {
  constructor(width, height) {
    super(width, height, width, height)
    this.width = width
    this.height = height
  }
  getArea() {
    return this.height * this.width
  }
}

class Square extends Rectangle {
  constructor(sideLength) {
    super(sideLength, sideLength)
    this.sideLength = sideLength
  }
  getDiagonal() {
    return Math.sqrt(this.width * this.width + this.height * this.height)
  }
}

/* Be creative with this one! */
class Person {

}

module.exports = {
  Quadrilateral,
  Rectangle,
  Square,
  Person,
};
