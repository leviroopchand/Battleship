const inquirer = require("inquirer");

async function playerTurn(board, ships) {
  const rowLabels = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const size = board.length;

  const answer = await inquirer.prompt([
    {
      type: "input",
      name: "guess",
      message: "Enter your guess (e.g., A0, B2):",
    },
  ]);

  const guess = answer.guess.toUpperCase();

  const row = rowLabels.indexOf(guess[0]);
  const col = parseInt(guess.slice(1));

  if (row < 0 || row >= size || isNaN(col) || col < 0 || col >= size) {
    console.log("Sorry, that is not a valid input. Try again.");
    return playerTurn(board, ships);
  }

  const cell = board[row][col];

  if (cell.hit) {
    console.log("You already guessed this spot. Try again.");
    return playerTurn(board, ships);
  }

  cell.hit = true;

  if (cell.type === "empty") {
    console.log("❌ Miss!");
  } else {
    console.log(`Hit! ${cell.type === "small" ? "🟠" : "🔵"}`);
  }
}

module.exports = playerTurn;
