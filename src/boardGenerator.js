function generateBoard(size) {
  const board = [];

  for (let row = 0; row < size; row++) {
    const rowArray = [];

    for (let col = 0; col < size; col++) {
      rowArray.push({
        type: "empty",
        id: null,
        hit: false,
      });
    }

    board.push(rowArray);
  }

  return board;
}

module.exports = generateBoard;
