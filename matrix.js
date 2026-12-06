const rl = require("raylib");
const { getRandomValue } = require("./geometry.js");
const geo = require("./geometry.js");

const createMatrix = (rows, cols) => {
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

const crop = (matrix, start, end) => {
  const arr = [];
  for (let row = start.row; row <= end.row; row++) {
    arr.push(...matrix[row].slice(start.col, end.col + 1));
  }

  return arr;
};

const getEmptySpaces = (matrix) => {
  const newEmptySpaces = [];

  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      if (matrix[i][j] === 0) {
        newEmptySpaces.push({ row: i, col: j });
      }
    }
  }
  return newEmptySpaces;
};

const getData = (matrix, i, start, end) => {
  const filteredArr = crop(matrix, start, end).filter((n) => n !== 0);

  for (let i = 0; i < filteredArr.length; i++) {
    if (filteredArr[i] === filteredArr[i + 1]) {
      filteredArr[i] = filteredArr[i] + filteredArr[i + 1];
      filteredArr[i + 1] = 0;
    }
  }

  return filteredArr.filter((n) => n !== 0);
};

const moveUp = (matrix) => {
  for (let i = 0; i < 4; i++) {
    const start = { row: 0, col: i };
    const end = { row: 3, col: i };
    const rowData = getData(matrix, i, start, end);
    for (let k = rowData.length; k < 4; k++) {
      rowData.push(0);
    }

    for (let row = 0; row < 4; row++) {
      matrix[row][i] = rowData[row];
    }
  }

  return matrix;
};

const moveDown = (matrix) => {
  for (let i = 0; i < 4; i++) {
    const start = { row: 0, col: i };
    const end = { row: 3, col: i };
    const rowData = getData(matrix, i, start, end);

    for (let k = rowData.length; k < 4; k++) {
      rowData.unshift(0);
    }

    for (let row = 0; row < 4; row++) {
      matrix[row][i] = rowData[row];
    }
  }

  return matrix;
};

const moveLeft = (matrix) => {
  for (let i = 0; i < 4; i++) {
    const start = { row: i, col: 0 };
    const end = { row: i, col: 3 };
    const colData = getData(matrix, i, start, end);

    for (let k = colData.length; k < 4; k++) {
      colData.push(0);
    }

    matrix[i] = colData;
  }

  return matrix;
};

const moveRight = (matrix) => {
  for (let i = 0; i < 4; i++) {
    const start = { row: i, col: 0 };
    const end = { row: i, col: 3 };
    const colData = getData(matrix, i, start, end);

    for (let k = colData.length; k < 4; k++) {
      colData.unshift(0);
    }

    matrix[i] = colData;
  }

  return matrix;
};

const something = (matrix, emptySpaces) => {
  if (emptySpaces.length === 0) return;
  const { row, col } = geo.getRandomPos(emptySpaces);
  matrix[row][col] = geo.getRandomValue();
};

function update(matrix, world, emptySpaces) {
  if (rl.IsKeyPressed(rl.KEY_LEFT)) {
    world.matrix = moveLeft(matrix);
    world.emptySpaces = getEmptySpaces(world.matrix);
    something(matrix, emptySpaces);
  }
  if (rl.IsKeyPressed(rl.KEY_RIGHT)) {
    world.matrix = moveRight(matrix);
    world.emptySpaces = getEmptySpaces(world.matrix);
    something(matrix, emptySpaces);
  }
  if (rl.IsKeyPressed(rl.KEY_UP)) {
    world.matrix = moveUp(matrix);
    world.emptySpaces = getEmptySpaces(world.matrix);
    something(matrix, emptySpaces);
  }
  if (rl.IsKeyPressed(rl.KEY_DOWN)) {
    world.matrix = moveDown(matrix);
    world.emptySpaces = getEmptySpaces(world.matrix);
    something(matrix, emptySpaces);
  }
}

const draw = (grid, matrix, cellSize, pallete) => {
  for (let i = 0; i < grid.rows; i++) {
    for (let j = 0; j < grid.cols; j++) {
      if (matrix[i][j] !== 0) {
        const val = String(matrix[i][j]);

        const color = pallete[val];

        const rect = {
          x: j * cellSize + 5,
          y: i * cellSize + 5,
          width: cellSize - 10,
          height: cellSize - 10,
        };

        rl.DrawRectangleRounded(rect, 0.2, 3, color);
        rl.DrawText(val, rect.x + 40, rect.y + 30, 70, rl.BLACK);
      }
    }
  }
};

module.exports = {
  createMatrix,
  crop,
  update,
  draw,
  moveDown,
  moveLeft,
  moveRight,
  moveUp,
  getEmptySpaces,
};
