function checkWin(board) {
  for (let row of board) {
    for (let cell of row) {
      if (cell.type === "ship" && cell.hit === false) {
        return false;
      }
    }
  }
  return true;
}

module.exports = checkWin;
