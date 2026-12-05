const r = require("raylib");
const { getRandomValue } = require("./geometry.js");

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

const moveUp = (matrix) => {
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
};

const moveDown = (matrix) => {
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
};

const moveLeft = (matrix) => {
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
};

const moveRight = (matrix) => {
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
};

const draw = (grid, matrix, cellSize, pallete) => {
  for (let i = 0; i < grid.rows; i++) {
    for (let j = 0; j < grid.cols; j++) {
      if (matrix[i][j] !== 0) {
        const val = String(matrix[i][j]);

        const x = j * cellSize + 5;
        const y = i * cellSize + 5;

        const color = pallete[val];

        const rect = {
          x,
          y,
          width: cellSize - 10,
          height: cellSize - 10,
        };

        r.DrawRectangleRounded(rect, 0.2, 3, color);
        r.DrawText(val, x + 40, y + 30, 70, r.BLACK);
      }
    }
  }
};

module.exports = {
  createMatrix,
  crop,
  draw,
  moveDown,
  moveLeft,
  moveRight,
  moveUp,
  getEmptySpaces,
};
