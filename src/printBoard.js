// src/printBoard.js
function printBoard(board, debug = false) {
  const rows = {};
  const rowLabels = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  board.forEach((row, rowIndex) => {
    const rowKey = rowLabels[rowIndex];
    rows[rowKey] = row.map((cell) => {
      if (debug) {
        if (cell.type === "small") return "🟠";
        if (cell.type === "large") return "🔵";
        return "-";
      }
      if (cell.hit) {
        if (cell.type === "small") return "🟠";
        if (cell.type === "large") return "🔵";
        return "❌"; // miss
      }
      return "-"; // unhit
    });
  });

  console.table(rows);
}

module.exports = printBoard;
