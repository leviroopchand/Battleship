const printBoard = require("./printBoard");
const generateBoard = require("./boardGenerator");
const placeShips = require("./shipPlacer");
const attack = require("./attack");

// Step 1: create empty board
const board = generateBoard(5);

// Step 2: define ships
const ships = [{ id: "Destroyer" }, { id: "Submarine" }, { id: "Cruiser" }];

// Step 3: place ships
placeShips(board, ships);

// Step 4: print board before attacks (debug mode ON)
console.log("Initial board with ships:");
printBoard(board, true);

// Step 5: try attacking some spots
console.log("\nAttacking row 0, col 0:");
console.log(attack(board, 0, 0)); // result could be hit/miss

console.log("\nAttacking row 2, col 3:");
console.log(attack(board, 2, 3));

console.log("\nBoard after attacks:");
printBoard(board, true);
