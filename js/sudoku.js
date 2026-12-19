/**
 * Lookout Publishing — Unique-Solution Sudoku Engine
 * Uses MRV (Minimum Remaining Values) backtracking and exact uniqueness verification.
 */

const DIFFICULTY_CLUES = {
  easy: 42,
  medium: 34,
  hard: 27,
};

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function findBestEmpty(board) {
  let best = null;
  let bestCands = null;

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] !== 0) continue;
      const used = new Uint8Array(10);
      for (let i = 0; i < 9; i++) {
        used[board[r][i]] = 1;
        used[board[i][c]] = 1;
      }
      const br = Math.floor(r / 3) * 3;
      const bc = Math.floor(c / 3) * 3;
      for (let i = br; i < br + 3; i++) {
        for (let j = bc; j < bc + 3; j++) {
          used[board[i][j]] = 1;
        }
      }
      const cands = [];
      for (let n = 1; n <= 9; n++) {
        if (!used[n]) cands.push(n);
      }
      if (cands.length === 0) return { r, c, cands: [] };
      if (!best || cands.length < bestCands.length) {
        best = { r, c };
        bestCands = cands;
        if (cands.length === 1) return { r, c, cands };
      }
    }
  }
  return best ? { r: best.r, c: best.c, cands: bestCands } : null;
}

function fillBoard(board) {
  const cell = findBestEmpty(board);
  if (!cell) return true;
  if (cell.cands.length === 0) return false;

  const cands = shuffle(cell.cands.slice());
  for (const num of cands) {
    board[cell.r][cell.c] = num;
    if (fillBoard(board)) return true;
    board[cell.r][cell.c] = 0;
  }
  return false;
}

function countSolutions(board, limit = 2) {
  const cell = findBestEmpty(board);
  if (!cell) return 1;
  if (cell.cands.length === 0) return 0;

  let total = 0;
  for (const num of cell.cands) {
    board[cell.r][cell.c] = num;
    total += countSolutions(board, limit - total);
    board[cell.r][cell.c] = 0;
    if (total >= limit) return total;
  }
  return total;
}

export function generateSudoku(difficulty = 'medium') {
  const diffKey = DIFFICULTY_CLUES[difficulty] ? difficulty : 'medium';
  const targetClues = DIFFICULTY_CLUES[diffKey];

  const solution = Array.from({ length: 9 }, () => Array(9).fill(0));
  fillBoard(solution);

  const puzzle = solution.map((row) => row.slice());
  const cells = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      cells.push([r, c]);
    }
  }
  shuffle(cells);

  let clues = 81;
  for (const [r, c] of cells) {
    if (clues <= targetClues) break;
    const backup = puzzle[r][c];
    puzzle[r][c] = 0;
    const copy = puzzle.map((row) => row.slice());
    if (countSolutions(copy, 2) !== 1) {
      puzzle[r][c] = backup;
    } else {
      clues--;
    }
  }

  const label = diffKey.charAt(0).toUpperCase() + diffKey.slice(1);
  return {
    type: 'sudoku',
    difficulty: diffKey,
    difficultyLabel: label,
    clues,
    puzzle,
    solution,
    serial: Math.floor(100 + Math.random() * 900),
  };
}
