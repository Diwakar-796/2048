const rl = require("raylib");

const drawGrid = (grid, size) => {
  for (let i = 0; i < grid.rows; i++) {
    for (let j = 0; j < grid.cols; j++) {
      const startPosV = { x: i * size, y: 0 };
      const endPosV = { x: i * size, y: grid.cols * size };
      rl.DrawLineEx(startPosV, endPosV, 1, rl.BLACK);

      const startPosH = { x: 0, y: i * size };
      const endPosH = { x: grid.cols * size, y: i * size };
      rl.DrawLineEx(startPosH, endPosH, 1, rl.BLACK);
    }
  }
};

module.exports = { drawGrid };
