function attack(board, row, col) {
  const cell = board[row][col];

  // If already attacked
  if (cell.hit) {
    return { result: "already", cell };
  }

  // Mark as attacked
  cell.hit = true;

  if (cell.type === "ship") {
    return { result: "hit", cell };
  } else {
    return { result: "miss", cell };
  }
}

module.exports = attack;
