const rl = require("raylib");

const drawVerticleLines = (window, grid, cellSize) => {
  for (let i = 0; i < grid.rows; i++) {
    const startPos = { x: i * cellSize, y: 0 };
    const endPos = { x: i * cellSize, y: window.height };
    rl.DrawLineEx(startPos, endPos, 1, rl.LIGHTGRAY);
  }
};

const drawHorizontalLines = (window, grid, cellSize) => {
  for (let i = 0; i < grid.rows; i++) {
    const startPos = { x: 0, y: i * cellSize };
    const endPos = { x: window.width, y: i * cellSize };
    rl.DrawLineEx(startPos, endPos, 1, rl.LIGHTGRAY);
  }
};

const drawGrid = (window, grid, cellSize) => {
  drawVerticleLines(window, grid, cellSize);
  drawHorizontalLines(window, grid, cellSize);
};

module.exports = { drawGrid };
