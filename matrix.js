const rl = require("raylib");

const getEmptyMatrix = (rows, cols) => {
  const matrix = [];
  for (let i = 0; i < rows; i++) {
    matrix.push(Array(cols).fill(0));
  }

  return matrix;
};

const rotateMatrix = (matrix) =>
  matrix.map((row, i) => row.map((_, j) => matrix[matrix.length - j - 1][i]));

const reverseMatrix = (matrix) => matrix.map((row) => row.toReversed());

const transposeMatrix = (matrix) =>
  matrix.map((row, i) => row.map((_, j) => matrix[j][i]));

const padData = (data) =>
  data.map((row) => {
    const length = row.length;
    row.length = 4;
    return [...row.fill(0, length, 4)];
  });

const getRandomPos = (emptyCells) => {
  const pos = Math.floor(Math.random() * emptyCells.length);
  return emptyCells[pos] || {};
};

const getRandomValue = () => (Math.random() > 0.9 ? 4 : 2);

const isInRange = (idx, offset) => idx + offset >= 0 && idx + offset < 4;

const addNewTileToMatrix = (matrix) => {
  const emptyCells = getEmptyCells(matrix);
  const { row, col } = getRandomPos(emptyCells);

  if (row !== undefined && col !== undefined)
    matrix[row][col] = getRandomValue();
  return matrix;
};

const getData = (matrix) => {
  const newMatrix = [];
  for (let i = 0; i < 4; i++) {
    const data = matrix[i].filter((n) => n !== 0);

    for (let j = 1; j < data.length; j++) {
      if (data[j - 1] === data[j]) {
        data[j] = data[j - 1] + data[j];
        data.splice(j - 1, 1);
      }
    }

    newMatrix.push(data);
  }

  return newMatrix;
};

const getNeighbours = (matrix, r, c) => {
  const directions = [
    { x: 1, y: 0 },
    { x: 0, y: 1 },
  ];

  const neighbours = [];
  for (const direction of directions) {
    const { x, y } = direction;
    if (isInRange(r, x) && isInRange(c, y)) {
      neighbours.push(matrix[r + x][c + y]);
    }
  }

  return neighbours;
};

const isAnyNeighbourEqual = (neighbours, val) =>
  neighbours.some((n) => n === val);

const getEmptyCells = (matrix) =>
  matrix.flatMap((row, i) =>
    row.flatMap((cell, j) => (cell === 0 ? { row: i, col: j } : [])),
  );

function updateMatrix(matrix) {
  if (rl.IsKeyPressed(rl.KEY_LEFT)) {
    const data = getData(matrix);
    matrix = padData(data);
    matrix = addNewTileToMatrix(matrix);
  }

  if (rl.IsKeyPressed(rl.KEY_RIGHT)) {
    const data = getData(reverseMatrix(matrix));
    matrix = reverseMatrix(padData(data));
    matrix = addNewTileToMatrix(matrix);
  }

  if (rl.IsKeyPressed(rl.KEY_UP)) {
    const data = getData(reverseMatrix(rotateMatrix(matrix)));
    matrix = transposeMatrix(padData(data));
    matrix = addNewTileToMatrix(matrix);
  }

  if (rl.IsKeyPressed(rl.KEY_DOWN)) {
    const data = getData(rotateMatrix(matrix));
    matrix = transposeMatrix(reverseMatrix(padData(data)));
    matrix = addNewTileToMatrix(matrix);
  }

  return matrix;
}

const drawMatrix = (matrix, size, pallete) => {
  for (let j = 0; j < matrix.length; j++) {
    for (let i = 0; i < matrix[0].length; i++) {
      if (matrix[j][i] !== 0) {
        const rect = {
          x: i * size + 5,
          y: j * size + 5,
          width: size - 10,
          height: size - 10,
        };

        const color = pallete[matrix[j][i]];

        rl.DrawRectangleRounded(rect, 0.2, 50, color);
        rl.DrawText(
          `${matrix[j][i]}`,
          rect.x + size / 3,
          rect.y + size / 3,
          50,
          rl.BLACK,
        );
      }
    }
  }
};

module.exports = {
  getEmptyMatrix,
  getEmptyCells,
  getNeighbours,
  isAnyNeighbourEqual,
  addNewTileToMatrix,
  updateMatrix,
  drawMatrix,
};
