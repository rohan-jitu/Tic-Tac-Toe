const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset-btn");
const minMessage = document.querySelector("#winner"); 

resetBtn.addEventListener("click", () =>{
    return location.reload();
});

const winningArr = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let turn0 = true;

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0 === true) {
      box.innerText = "O";
      box.classList.add = "bg-sky-400";
      turn0 = false;
    } else {
      box.innerText = "X";
      box.classList.add = "bg-red-400";
      turn0 = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

const checkWinner = () => {
  for (pattern of winningArr) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        winDiv.classList.toggle("hidden");
        minMessage.innerText = pos1Val;
      }
    }
  }
};

const btn = document.getElementById("actionBtn");
const winDiv = document.getElementById("pop-win");

btn.addEventListener("click", () => {
  // 1. Toggle the 'hidden' class
  winDiv.classList.toggle("hidden");

  // 2. Optional: Delay the reload
  // We use setTimeout so the user can actually see the toggle
  // before the page refreshes.
  setTimeout(() => {
    location.reload();
  }, 1000); // 1000ms = 1 second delay
});