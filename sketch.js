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

  const row1 = Math.floor(Math.random() * 3);
  const row2 = Math.floor(Math.random() * 3);
  const col1 = Math.floor(Math.random() * 3);
  const col2 = Math.floor(Math.random() * 3);
  matrix[row1][col1] = getRandomValue();
  matrix[row2][col2] = getRandomValue();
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
  const gameOver = false;

  const cellSize = window.width / 4;

  const matrix = createMatrix(grid.rows, grid.cols);

  const moveRight = false;

  const emptySpaces = [];

  createWindow(window);

  return { window, grid, cellSize, matrix, moveRight, emptySpaces, gameOver };
}

const crop = function (matrix, start, end) {
  const arr = [];

  for (let row = start.row; row <= end.row; row++) {
    arr.push(...matrix[row].slice(start.col, end.col + 1));
  }
  return arr;
};

function moveUp(matrix) {
  for (let i = 0; i < 4; i++) {
    const filteredArr = crop(
      matrix,
      { row: 0, col: i },
      { row: 3, col: i },
    ).filter((n) => n !== 0);

    for (let i = 0; i < filteredArr.length; i++) {
      if (filteredArr[i] === filteredArr[i + 1]) {
        filteredArr[i] = filteredArr[i] + filteredArr[i + 1];
        filteredArr[i + 1] = 0;
      }
    }

    const tempArr = filteredArr.filter((n) => n !== 0);
    for (let k = tempArr.length; k < 4; k++) {
      tempArr.push(0);
    }

    for (let row = 0; row <= 3; row++) {
      matrix[row][i] = tempArr[row];
    }
  }
}

function moveDown(matrix) {
  for (let i = 0; i < 4; i++) {
    const filteredArr = crop(
      matrix,
      { row: 0, col: i },
      { row: 3, col: i },
    ).filter((n) => n !== 0);

    for (let i = 0; i < filteredArr.length; i++) {
      if (filteredArr[i] === filteredArr[i + 1]) {
        filteredArr[i] = filteredArr[i] + filteredArr[i + 1];
        filteredArr[i + 1] = 0;
      }
    }

    const tempArr = filteredArr.filter((n) => n !== 0);
    for (let k = tempArr.length; k < 4; k++) {
      tempArr.unshift(0);
    }

    for (let row = 0; row <= 3; row++) {
      matrix[row][i] = tempArr[row];
    }
  }
}

function moveLeft(matrix) {
  for (let i = 0; i < 4; i++) {
    const filteredArr = crop(
      matrix,
      { row: i, col: 0 },
      { row: i, col: 4 },
    ).filter((n) => n !== 0);

    for (let i = 0; i < filteredArr.length; i++) {
      if (filteredArr[i] === filteredArr[i + 1]) {
        filteredArr[i] = filteredArr[i] + filteredArr[i + 1];
        filteredArr[i + 1] = 0;
      }
    }

    const tempArr = filteredArr.filter((n) => n !== 0);
    for (let k = tempArr.length; k < 4; k++) {
      tempArr.push(0);
    }

    matrix[i] = tempArr;
  }
}

function moveRight(matrix) {
  for (let i = 0; i < 4; i++) {
    const filteredArr = crop(
      matrix,
      { row: i, col: 0 },
      { row: i, col: 4 },
    ).filter((n) => n !== 0);

    for (let i = 0; i < filteredArr.length; i++) {
      if (filteredArr[i] === filteredArr[i + 1]) {
        filteredArr[i] = filteredArr[i] + filteredArr[i + 1];
        filteredArr[i + 1] = 0;
      }
    }

    const str = filteredArr.filter((n) => n !== 0);
    for (let k = str.length; k < 4; k++) {
      str.unshift(0);
    }

    matrix[i] = str;
  }
}

const getRandomPos = (emptySpaces) => {
  return emptySpaces[Math.floor(Math.random() * emptySpaces.length)];
};

const getRandomValue = () => {
  return Math.random() > 0.9 ? 4 : 2;
};

const areNeighboursEqual = (arr) => {
  for (let i = 0; i < 4; i++) {
    if (arr[i] === arr[i + 1]) return true;
  }
  return false;
};

const isGameOver = (matrix) => {
  for (let i = 0; i < 4; i++) {
    const cropedValues = crop(matrix, { row: i, col: 0 }, { row: i, col: 4 });
    const hasZero = matrix.flat().some((n) => n === 0);

    if (!hasZero && !areNeighboursEqual(cropedValues)) {
      const cropedValues2 = crop(
        matrix,
        { row: 0, col: i },
        { row: 3, col: i },
      );
      if (areNeighboursEqual(cropedValues2)) return false;
    } else return false;
  }
  return true;
};

function update(world) {
  const { matrix, emptySpaces, grid } = world;

  if (r.IsKeyPressed(r.KEY_R)) {
    world.matrix = createMatrix(grid.rows, grid.cols);
    world.gameOver = false;
  }

  world.gameOver = isGameOver(matrix);

  if (world.gameOver) return;

  world.emptySpaces = getEmptySpaces(matrix);

  if (r.IsKeyPressed(r.KEY_LEFT)) {
    moveLeft(matrix);
    if (emptySpaces.length === 0) return;
    const { row, col } = getRandomPos(emptySpaces);
    matrix[row][col] = getRandomValue();
  }
  if (r.IsKeyPressed(r.KEY_RIGHT)) {
    moveRight(matrix);
    if (emptySpaces.length === 0) return;
    const { row, col } = getRandomPos(emptySpaces);
    matrix[row][col] = getRandomValue();
  }
  if (r.IsKeyPressed(r.KEY_UP)) {
    moveUp(matrix);
    if (emptySpaces.length === 0) return;
    const { row, col } = getRandomPos(emptySpaces);
    matrix[row][col] = getRandomValue();
  }
  if (r.IsKeyPressed(r.KEY_DOWN)) {
    moveDown(matrix);
    if (emptySpaces.length === 0) return;
    const { row, col } = getRandomPos(emptySpaces);
    matrix[row][col] = getRandomValue();
  }
}

function getEmptySpaces(matrix) {
  const newEmptySpaces = [];

  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      if (matrix[i][j] === 0) {
        newEmptySpaces.push({ row: i, col: j });
      }
    }
  }
  return newEmptySpaces;
}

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
  const { window, grid, cellSize, matrix, gameOver } = world;

  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);

  drawMatrix(grid, matrix, cellSize);
  drawGrid(window, grid, cellSize);

  if (gameOver) r.DrawText("Game Over", 80, 100, 80, r.RED);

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
