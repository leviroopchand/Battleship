// src/index.js
const inquirer = require("inquirer");
const playerTurn = require("./playerTurn");
const createBoard = require("./boardGenerator");
const placeShips = require("./shipPlacer");
const printBoard = require("./printBoard");

function getShips(size) {
  if (size === 4)
    return [
      { id: 1, type: "large", length: 3 },
      { id: 2, type: "small", length: 2 },
    ];
  if (size === 5)
    return [
      { id: 1, type: "large", length: 3 },
      { id: 2, type: "large", length: 3 },
      { id: 3, type: "small", length: 2 },
    ];
  return [
    { id: 1, type: "large", length: 3 },
    { id: 2, type: "large", length: 3 },
    { id: 3, type: "small", length: 2 },
    { id: 4, type: "small", length: 2 },
  ];
}

async function startGame() {
  const answers = await inquirer.prompt([
    {
      type: "list",
      name: "boardSize",
      message: "Choose your board size:",
      choices: ["4x4", "5x5", "6x6"],
    },
  ]);

  const size = parseInt(answers.boardSize[0]);
  let board = createBoard(size);
  const ships = getShips(size);

  board = placeShips(board, ships);

  console.log(`\n✅ Game started with ${size}x${size} board!`);
  console.log(`🚢 Ships placed: ${ships.length}`);
  console.log("Here’s your board (debug mode):\n");
  printBoard(board, true); // debug view

  let allSunk = false;

  // Main game loop
  while (!allSunk) {
    console.log("\nYour turn:\n");
    printBoard(board, false); // show hits/misses
    await playerTurn(board, ships);

    // Check if all ships are sunk
    allSunk = ships.every((ship) => ship.cells.every((cell) => cell.hit));
    console.clear();
  }

  // Game over
  console.log(`
========
__   _______ _   _   _    _ _____ _   _
\\ \\ / /  _  | | | | | |  | |_   _| \\ | |
 \\ V /| | | | | | | | |  | | | | |  \\| |
  \\ / | | | | | | | | |/\\| | | | | . ' |
  | | \\ \\_/ / |_| | \\  /\\  /_| |_| |\\  |
  \\_/  \\___/ \\___/   \\/  \/\\ \\___/\\_| \\_/
========
`);
}

startGame();
