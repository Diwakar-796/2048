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
  matrix[0][0] = 2;

  createWindow(window);

  return { window, grid, cellSize, matrix };
}

function update(world) {}

function draw(world) {
  const { window, grid, cellSize } = world;

  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);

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
