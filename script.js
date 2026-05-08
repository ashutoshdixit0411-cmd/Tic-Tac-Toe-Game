let boxes = document.querySelectorAll(".box");
let statusText = document.getElementById("status");
let resetBtn = document.getElementById("resetBtn");
let line = document.getElementById("winLine");

let turn = "X";
let gameOver = false;

let winPatterns = [

  // Horizontal
  [0,1,2, "translate(0px,55px) rotate(0deg)", "330px"],
  [3,4,5, "translate(0px,165px) rotate(0deg)", "330px"],
  [6,7,8, "translate(0px,275px) rotate(0deg)", "330px"],

  // Vertical
  [0,3,6, "translate(55px,0px) rotate(90deg)", "330px"],
  [1,4,7, "translate(165px,0px) rotate(90deg)", "330px"],
  [2,5,8, "translate(275px,0px) rotate(90deg)", "330px"],

  // Diagonal
  [0,4,8, "translate(0px,0px) rotate(45deg)", "470px"],
  [2,4,6, "translate(330px,0px) rotate(135deg)", "470px"]

];
boxes.forEach((box) => {

  box.addEventListener("click", () => {

    if(box.innerText === "" && !gameOver){

      box.innerText = turn;

      checkWinner();

      if(!gameOver){
        turn = turn === "X" ? "O" : "X";
        statusText.innerText = `Turn for ${turn}`;
      }

    }

  });

});

function checkWinner(){

  winPatterns.forEach((pattern) => {

    let pos1 = pattern[0];
    let pos2 = pattern[1];
    let pos3 = pattern[2];

    if(
      boxes[pos1].innerText !== "" &&
      boxes[pos1].innerText === boxes[pos2].innerText &&
      boxes[pos2].innerText === boxes[pos3].innerText
    ){

      statusText.innerText = `${boxes[pos1].innerText} Wins `;

      gameOver = true;


      line.style.transform = pattern[3];

      setTimeout(() => {
        line.style.width = pattern[4];
        }, 50);

        

      

    }

  });

  // Draw Match

  let filled = true;

  boxes.forEach((box) => {
    if(box.innerText === ""){
      filled = false;
    }
  });

  if(filled && !gameOver){
    statusText.innerText = "Match Draw ";
  }

}

resetBtn.addEventListener("click", () => {

  boxes.forEach((box) => {
    box.innerText = "";
  });

  turn = "X";
  gameOver = false;

  statusText.innerText = "Turn for X";

  // line wahi se gayab hogi
  line.style.width = "0";

});