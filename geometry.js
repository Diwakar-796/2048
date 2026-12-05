const getRandomValue = () => {
  return Math.random() > 0.9 ? 4 : 2;
};

const getRandomPos = (emptySpaces) => {
  return emptySpaces[Math.floor(Math.random() * emptySpaces.length)];
};

const areNeighboursEqual = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === arr[i + 1]) return true;
  }
  return false;
};

module.exports = { getRandomValue, getRandomPos, areNeighboursEqual };
