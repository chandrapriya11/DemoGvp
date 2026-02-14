const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X";
let gameActive = true;

const winningCombinations = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

// Add click event to each cell
cells.forEach(cell => cell.addEventListener("click", handleClick));
restartBtn.addEventListener("click", restartGame);

function handleClick() {
  if (this.textContent !== "" || !gameActive) return;

  this.textContent = currentPlayer;
  checkResult();
}

function checkResult() {
  let roundWon = false;

  for (let combo of winningCombinations) {
    const a = cells[combo[0]].textContent;
    const b = cells[combo[1]].textContent;
    const c = cells[combo[2]].textContent;

    if (a === "" || b === "" || c === "") continue;

    if (a === b && b === c) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    statusText.textContent = `Player ${currentPlayer} Wins! 🎉`;
    gameActive = false;
    return;
  }

  // Check draw
  if ([...cells].every(cell => cell.textContent !== "")) {
    statusText.textContent = "It's a Draw 😐";
    gameActive = false;
    return;
  }

  // Change player
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer} Turn`;
}

function restartGame() {
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X Turn";
  cells.forEach(cell => cell.textContent = "");
}
