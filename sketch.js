const r = require("raylib");
const mt = require("./matrix.js");
const { drawGrid } = require("./grid_bg.js");
const {
  getRandomValue,
  getRandomPos,
  areNeighboursEqual,
} = require("./geometry.js");

const createWindow = (window) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(window.width, window.height, window.title);
  r.SetTargetFPS(window.fps);
};

const setup = () => {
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

  const gameOver = false;

  const cellSize = window.width / 4;

  const matrix = mt.createMatrix(grid.rows, grid.cols);

  const emptySpaces = [];

  createWindow(window);

  const pallete = {
    2: { r: 239, g: 71, b: 111, a: 255 },
    4: { r: 255, g: 209, b: 102, a: 255 },
    8: { r: 6, g: 214, b: 160, a: 255 },
    16: { r: 17, g: 138, b: 178, a: 255 },
    32: { r: 7, g: 59, b: 76, a: 255 },
    64: { r: 212, g: 175, b: 55, a: 255 },
    128: { r: 245, g: 235, b: 215, a: 255 },
    256: { r: 45, g: 55, b: 80, a: 255 },
  };

  return {
    window,
    grid,
    cellSize,
    matrix,
    emptySpaces,
    gameOver,
    pallete,
  };
};

const isGameOver = (matrix) => {
  for (let i = 0; i < 4; i++) {
    const cropedValues = mt.crop(
      matrix,
      { row: i, col: 0 },
      { row: i, col: 4 },
    );
    const hasZero = matrix.flat().some((n) => n === 0);

    if (!hasZero && !areNeighboursEqual(cropedValues)) {
      const cropedValues2 = mt.crop(
        matrix,
        { row: 0, col: i },
        { row: 3, col: i },
      );

      if (areNeighboursEqual(cropedValues2)) return false;
    } else return false;
  }

  return true;
};

const update = (world) => {
  const { matrix, emptySpaces, grid } = world;

  if (r.IsKeyPressed(r.KEY_R)) {
    world.matrix = mt.createMatrix(grid.rows, grid.cols);
    world.gameOver = false;
  }

  world.gameOver = isGameOver(matrix);

  if (world.gameOver) return;

  world.emptySpaces = mt.getEmptySpaces(matrix);

  if (r.IsKeyPressed(r.KEY_LEFT)) {
    mt.moveLeft(matrix);
    if (emptySpaces.length === 0) return;
    const { row, col } = getRandomPos(emptySpaces);
    matrix[row][col] = getRandomValue();
  }
  if (r.IsKeyPressed(r.KEY_RIGHT)) {
    mt.moveRight(matrix);
    if (emptySpaces.length === 0) return;
    const { row, col } = getRandomPos(emptySpaces);
    matrix[row][col] = getRandomValue();
  }
  if (r.IsKeyPressed(r.KEY_UP)) {
    mt.moveUp(matrix);
    if (emptySpaces.length === 0) return;
    const { row, col } = getRandomPos(emptySpaces);
    matrix[row][col] = getRandomValue();
  }
  if (r.IsKeyPressed(r.KEY_DOWN)) {
    mt.moveDown(matrix);
    if (emptySpaces.length === 0) return;
    const { row, col } = getRandomPos(emptySpaces);
    matrix[row][col] = getRandomValue();
  }
};

const draw = (world) => {
  const { window, grid, cellSize, matrix, gameOver, pallete } = world;

  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);

  drawGrid(window, grid, cellSize);
  mt.draw(grid, matrix, cellSize, pallete);

  if (gameOver) r.DrawText("Game Over", 80, 80, 60, r.BLACK);

  r.EndDrawing();
};

const running = () => {
  return !r.WindowShouldClose();
};

const teardown = () => {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
