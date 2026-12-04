const r = require("raylib");
const { drawGrid } = require("./grid_bg");

function createWindow(window) {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(window.width, window.height, window.title);
  r.SetTargetFPS(window.fps);
}

const createMatrix = function (rows, cols) {
  const matrix = [];

  for (let i = 0; i < rows; i++) {
    matrix.push(Array(cols).fill(0));
  }
  return matrix;
};

function setup() {
  const window = {
    width: 500,
    height: 500,
    title: "2048",
    fps: 60,
  };

  const grid = {
    rows: 4,
    cols: 4,
  };

  const cellSize = window.width / 4;

  const matrix = createMatrix(grid.rows, grid.cols);
  matrix[0][3] = 2;
  // matrix[3][0] = 16;

  const moveRight = false;

  createWindow(window);

  return { window, grid, cellSize, matrix, moveRight };
}

const crop = function (matrix, start, end) {
  const arr = [];

  for (let row = start.row; row <= end.row; row++) {
    arr.push(...matrix[row].slice(start.col, end.col + 1));
  }
  return arr;
};

function update(world) {}

function drawMatrix(grid, matrix, cellSize) {
  for (let i = 0; i < grid.rows; i++) {
    for (let j = 0; j < grid.cols; j++) {
      if (matrix[i][j] !== 0) {
        const val = String(matrix[i][j]);

        const x = j * cellSize;
        const y = i * cellSize;
        r.DrawRectangle(x, y, cellSize, cellSize, r.LIGHTGRAY);
        r.DrawText(val, x + 40, y + 30, 70, r.DARKGRAY);
      }
    }
  }
}

function draw(world) {
  const { window, grid, cellSize, matrix } = world;

  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);

  drawMatrix(grid, matrix, cellSize);
  drawGrid(window, grid, cellSize);

  r.EndDrawing();
}

function running() {
  return !r.WindowShouldClose();
}

function teardown() {
  r.CloseWindow();
}

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
