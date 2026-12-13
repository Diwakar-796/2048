const rl = require("raylib");
const { drawGrid } = require("./grid.js");
const {
  getEmptyMatrix,
  getEmptyCells,
  getNeighbours,
  isAnyNeighbourEqual,
  addNewTileToMatrix,
  updateMatrix,
  drawMatrix,
} = require("./matrix.js");

const createWindow = (window) => {
  rl.SetTraceLogLevel(rl.LOG_NONE);
  rl.InitWindow(window.width, window.height, window.title);
  rl.SetTargetFPS(window.fps);
};

const setup = () => {
  const window = {
    width: 500,
    height: 500,
    title: "2048",
    fps: 60,
  };

  const grid = { rows: 4, cols: 4 };
  const size = window.height / grid.rows;

  let matrix = getEmptyMatrix(grid.rows, grid.cols);
  matrix = addNewTileToMatrix(matrix);
  matrix = addNewTileToMatrix(matrix);

  const isGameOver = false;

  const pallete = {
    2: { r: 239, g: 71, b: 111, a: 255 },
    4: { r: 255, g: 209, b: 102, a: 255 },
    8: { r: 6, g: 214, b: 160, a: 255 },
    16: { r: 17, g: 138, b: 178, a: 255 },
    32: { r: 7, g: 59, b: 76, a: 255 },
    64: { r: 212, g: 175, b: 55, a: 255 },
    128: { r: 245, g: 235, b: 215, a: 255 },
    256: { r: 45, g: 55, b: 80, a: 255 },
    512: { r: 212, g: 160, b: 23, a: 255 },
    1024: { r: 92, g: 158, b: 173, a: 255 },
    2048: { r: 139, g: 195, b: 74, a: 255 },
    4096: { r: 240, g: 98, b: 146, a: 255 },
    8192: { r: 57, g: 73, b: 171, a: 255 },
    16384: { r: 255, g: 112, b: 67, a: 255 },
    32768: { r: 0, g: 150, b: 136, a: 255 },
    65536: { r: 141, g: 110, b: 99, a: 255 },
  };

  createWindow(window);

  return { window, size, grid, matrix, isGameOver, pallete };
};

const checkGameStatus = (matrix) => {
  if (getEmptyCells(matrix).length > 0) return false;

  return !matrix.some((row, i) =>
    row.some((cell, j) => {
      const neighbours = getNeighbours(matrix, i, j);
      return isAnyNeighbourEqual(neighbours, cell);
    }),
  );
};

const update = (world) => {
  if (rl.IsKeyPressed(rl.KEY_R)) {
    world.matrix = getEmptyMatrix(world.grid.rows, world.grid.cols);
    world.matrix = addNewTileToMatrix(world.matrix);
    world.matrix = addNewTileToMatrix(world.matrix);
    world.isGameOver = false;
  }

  world.isGameOver = checkGameStatus(world.matrix);
  if (world.isGameOver) return;

  world.matrix = updateMatrix(world.matrix);
};

const draw = (world) => {
  const { window, size, grid, matrix, pallete } = world;

  rl.BeginDrawing();
  rl.ClearBackground({ r: 30, g: 33, b: 41, a: 255 });

  drawMatrix(matrix, size, pallete);
  drawGrid(grid, size);
  if (world.isGameOver) {
    const color = { r: 200, g: 200, b: 200, a: 180 };
    rl.DrawRectangle(0, 0, window.width, window.height, color);
    rl.DrawText("Game Over", 120, 100, 50, rl.BLACK);
    rl.DrawText("Press R for restart", 100, 250, 30, rl.BLACK);
  }

  rl.EndDrawing();
};

const running = () => {
  return !rl.WindowShouldClose();
};

const teardown = () => {
  rl.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
