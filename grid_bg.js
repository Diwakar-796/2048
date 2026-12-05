const r = require("raylib");

const drawVerticleLines = (window, grid, cellSize) => {
  for (let i = 0; i < grid.rows; i++) {
    const startPos = { x: i * cellSize, y: 0 };
    const endPos = { x: i * cellSize, y: window.height };
    r.DrawLineEx(startPos, endPos, 1, r.LIGHTGRAY);
  }
};

const drawHorizontalLines = (window, grid, cellSize) => {
  for (let i = 0; i < grid.rows; i++) {
    const startPos = { x: 0, y: i * cellSize };
    const endPos = { x: window.width, y: i * cellSize };
    r.DrawLineEx(startPos, endPos, 1, r.LIGHTGRAY);
  }
};

const drawGrid = (window, grid, cellSize) => {
  drawVerticleLines(window, grid, cellSize);
  drawHorizontalLines(window, grid, cellSize);
};

module.exports = { drawGrid };
