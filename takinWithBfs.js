const gethitMatrix = (max) => {
  const hitMatrix = [];
  for (let i = 1; i < max; i++)
    for (let j = i + 1; j <= max; j++) hitMatrix.push([i, j]);
  return hitMatrix;
};

const makeBoardString = (board) => board.map((row) => row.join(",")).join(";");

const hitMatrix = gethitMatrix(8);

const checkParityState = (boardString) => {
  let inv = 0;
  for (const hit of hitMatrix)
    if (boardString.indexOf(hit[0]) > boardString.indexOf(hit[1])) inv++;
  return inv % 2 === 0 ? "pair" : "impair";
};

const objectif = makeBoardString(SOLVED_STATE_2D);

const visitedBoards = new Set();

const getMoves = (emptyCell, crrBoard) => {
  const [x, y] = emptyCell;
  const moves = [];
  const directions = [
    [x, y - 1],
    [x, y + 1],
    [x + 1, y],
    [x - 1, y],
  ];

  const EmptyCellRowLength = crrBoard[0].length;
  for (const [dx, dy] of directions) {
    if (
      dx >= 0 &&
      dx < EmptyCellRowLength &&
      dy >= 0 &&
      dy < EmptyCellRowLength
    ) {
      const newBoard = crrBoard.map((row) => row.slice());

      newBoard[x][y] = newBoard[dx][dy];
      newBoard[dx][dy] = "_";
      if (!visitedBoards.has(makeBoardString(newBoard))) moves.push(newBoard);
    }
  }
  return moves;
};

const findEmptyCell = (board) => {
  for (let i = 0; i < board.length; i++)
    for (let j = 0; j < board[i].length; j++)
      if (board[i][j] === "_") return [i, j];
  return null;
};

const makePuzzle = (board) => {
  let moveAnimation = [];
  const opennedBoards = [board];
  if (checkParityState(makeBoardString(board)) !== checkParityState(objectif)) {
    console.log("Unsolvable puzzle");

    return "Unsolvable puzzle";
  }

  let currentBoard = opennedBoards.shift();
  do {
    const moves = getMoves(findEmptyCell(currentBoard), currentBoard);
    for (const move of moves) {
      opennedBoards.push(move);
    }
    visitedBoards.add(makeBoardString(currentBoard));

    currentBoard = opennedBoards.shift();
    moveAnimation.push(currentBoard);
  } while (makeBoardString(currentBoard) !== objectif);
  return { currentBoard, moveAnimation };
};

const solveButton = document.getElementById("resolve-btn");

solveButton.addEventListener("click", () => {
  const res = makePuzzle(board);

  if (res.currentBoard) renderBoard(res.currentBoard);
});

solveButton.removeEventListener("click");
