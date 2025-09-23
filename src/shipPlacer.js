// src/shipPlacer.js

function placeShips(board, ships) {
  const size = board.length;

  ships.forEach((ship) => {
    let placed = false;

    while (!placed) {
      const horizontal = Math.random() < 0.5; // horizontal or vertical
      const row = Math.floor(Math.random() * size);
      const col = Math.floor(Math.random() * size);

      const positions = [];

      for (let i = 0; i < ship.length; i++) {
        const r = horizontal ? row : row + i;
        const c = horizontal ? col + i : col;

        if (r >= size || c >= size) break; // out of bounds
        if (board[r][c].type !== "empty") break; // overlap

        positions.push({ row: r, col: c });
      }

      if (positions.length === ship.length) {
        // Place ship
        ship.cells = []; // store actual board cells
        positions.forEach((pos) => {
          board[pos.row][pos.col] = {
            type: ship.type,
            id: ship.id,
            hit: false,
          };
          ship.cells.push(board[pos.row][pos.col]);
        });
        placed = true;
      }
    }
  });

  return board;
}

module.exports = placeShips;
