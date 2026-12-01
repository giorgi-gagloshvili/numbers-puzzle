const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 400;
canvas.style.background = "#eee";

const COLUMN_LENGTH = 4;
const ROW_LENGTH = 4;
let number = 0;
const squares = [];
const indexes = [];

class Index {
  constructor(index, reserved) {
    this.index = index;
    this.reserved = reserved;
  }

  update() {
    this.reserved = !this.reserved;
  }
}

class Square {
  constructor(x, y, number, currentIndex) {
    this.x = x;
    this.y = y;
    this.position = {
      x: this.x * 100,
      y: this.y * 100,
    };
    this.width = canvas.width / 4;
    this.height = canvas.height / 4;
    this.number = number;
    this.currentIndex = currentIndex;
  }

  draw() {
    ctx.fillStyle = "#415EFA";
    ctx.strokeStyle = "#F5F9FF";
    ctx.lineWidth = 4;
    ctx.fillRect(this.position.x, this.position.y, this.width, this.height);
    ctx.strokeRect(this.position.x, this.position.y, this.width, this.height);

    ctx.font = "bold 22px 'Outfit', sans-serif";
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      this.number,
      this.position.x + this.width / 2,
      this.position.y + this.height / 2,
    );
  }

  update() {
    // this.position.x = this.x * 100;
    this.position.x += (this.x * 100 - this.position.x) * 0.3;
    this.position.y += (this.y * 100 - this.position.y) * 0.3;
  }
}

for (let i = 0; i < ROW_LENGTH * COLUMN_LENGTH; i++) {
  if (i < ROW_LENGTH * COLUMN_LENGTH - 1) {
    indexes.push(new Index(i, true));
  } else {
    indexes.push(new Index(i, false));
  }
}

const numbersArray = numberGenerator();

for (let i = 0; i < ROW_LENGTH; i++) {
  for (let j = 0; j < COLUMN_LENGTH; j++) {
    if (i === 3 && j === 3) {
      continue;
    } else {
      squares.push(new Square(j, i, numbersArray[number], number));
      number++;
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  requestAnimationFrame(animate);

  for (let i = 0; i < squares.length; i++) {
    squares[i].draw();
    squares[i].update();
  }
}

animate();

canvas.addEventListener("click", (event) => {
  for (let square of squares) {
    if (
      event.x > square.position.x &&
      event.x < square.position.x + square.width &&
      event.y > square.position.y &&
      event.y < square.position.y + square.height
    ) {
      for (let i = 0; i < indexes.length; i++) {
        if (
          indexes[i - 1] &&
          indexes[i].index === square.currentIndex &&
          !indexes[i - 1].reserved &&
          square.position.x > 0
        ) {
          indexes[i].reserved = false;
          indexes[i - 1].reserved = true;
          square.currentIndex -= 1;
          square.x -= 1;
        } else if (
          indexes[i + 1] &&
          indexes[i].index === square.currentIndex &&
          !indexes[i + 1].reserved &&
          square.position.x + square.width < canvas.width
        ) {
          indexes[i].reserved = false;
          indexes[i + 1].reserved = true;
          square.currentIndex += 1;
          square.x += 1;
          break;
        } else if (
          indexes[i + ROW_LENGTH] &&
          indexes[i].index === square.currentIndex &&
          !indexes[i + ROW_LENGTH].reserved &&
          square.position.y + square.height < canvas.height
        ) {
          indexes[i].reserved = false;
          indexes[i + ROW_LENGTH].reserved = true;
          square.currentIndex += ROW_LENGTH;
          square.y += 1;
          break;
        } else if (
          indexes[i - ROW_LENGTH] &&
          indexes[i].index === square.currentIndex &&
          !indexes[i - ROW_LENGTH].reserved &&
          square.position.y > 0
        ) {
          indexes[i].reserved = false;
          indexes[i - ROW_LENGTH].reserved = true;
          square.currentIndex -= ROW_LENGTH;
          square.y -= 1;
          break;
        }
      }
    }
  }
});

function numberGenerator() {
  const numbersArray = [];

  while (numbersArray.length < 15) {
    let n = Math.ceil(Math.random() * 15);
    if (!numbersArray.includes(n)) {
      numbersArray.push(n);
    }
  }

  return numbersArray;
}
