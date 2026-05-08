let boxes = document.querySelectorAll(".box");
let statusText = document.getElementById("status");
let resetBtn = document.getElementById("resetBtn");
let line = document.getElementById("winLine");

let turn = "X";
let gameOver = false;

let winPatterns = [
  // Horizontal
  [0,1,2, "row", 0],
  [3,4,5, "row", 1],
  [6,7,8, "row", 2],

  // Vertical
  [0,3,6, "col", 0],
  [1,4,7, "col", 1],
  [2,5,8, "col", 2],

  // Diagonal
  [0,4,8, "diag", 0],
  [2,4,6, "diag", 1]
];

function drawLine(pattern) {
  // Box ka actual size dynamically lo
  let boxSize = boxes[0].offsetWidth;
  let half = boxSize / 2;

  let transform = "";
  let width = "";

  let type = pattern[3];
  let index = pattern[4];

  if (type === "row") {
    // Horizontal: line row ke beech mein
    let y = boxSize * index + half;
    transform = `translate(0px, ${y}px) rotate(0deg)`;
    width = `${boxSize * 3}px`;

  } else if (type === "col") {
    // Vertical: rotate 90deg, column ke beech mein
    let x = boxSize * index + half;
    transform = `translate(${x}px, 0px) rotate(90deg)`;
    width = `${boxSize * 3}px`;

  } else if (type === "diag") {
    if (index === 0) {
      // Top-left to bottom-right
      transform = `translate(0px, 0px) rotate(45deg)`;
    } else {
      // Top-right to bottom-left
      transform = `translate(${boxSize * 3}px, 0px) rotate(135deg)`;
    }
    // Diagonal length = sqrt(2) * side
    width = `${Math.sqrt(2) * boxSize * 3}px`;
  }

  line.style.transform = transform;
  setTimeout(() => {
    line.style.width = width;
  }, 50);
}

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.innerText === "" && !gameOver) {
      box.innerText = turn;
      checkWinner();
      if (!gameOver) {
        turn = turn === "X" ? "O" : "X";
        statusText.innerText = `Turn for ${turn}`;
      }
    }
  });
});

function checkWinner() {
  winPatterns.forEach((pattern) => {
    let pos1 = pattern[0];
    let pos2 = pattern[1];
    let pos3 = pattern[2];

    if (
      boxes[pos1].innerText !== "" &&
      boxes[pos1].innerText === boxes[pos2].innerText &&
      boxes[pos2].innerText === boxes[pos3].innerText
    ) {
      statusText.innerText = `${boxes[pos1].innerText} Wins`;
      gameOver = true;
      drawLine(pattern);
    }
  });

  // Draw check
  let filled = true;
  boxes.forEach((box) => {
    if (box.innerText === "") filled = false;
  });

  if (filled && !gameOver) {
    statusText.innerText = "Match Draw";
  }
}

resetBtn.addEventListener("click", () => {
  boxes.forEach((box) => {
    box.innerText = "";
  });
  turn = "X";
  gameOver = false;
  statusText.innerText = "Turn for X";
  line.style.width = "0";
});