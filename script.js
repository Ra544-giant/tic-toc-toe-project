// Tic Tac Toe - two-player local

const cells = Array.from(document.querySelectorAll('.cell'));
const statusEl = document.getElementById('status');
const btnNew = document.getElementById('new-game');
const btnReset = document.getElementById('reset-all');

const scoreXEl = document.getElementById('score-x');
const scoreOEl = document.getElementById('score-o');
const scoreDEl = document.getElementById('score-d');

let board = Array(9).fill(null);
let current = 'X';
let gameOver = false;

const scores = { X: 0, O: 0, D: 0 };

const WINS = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6],
];

function setStatus(text){
  statusEl.textContent = text;
}

function renderScores(){
  scoreXEl.textContent = scores.X;
  scoreOEl.textContent = scores.O;
  scoreDEl.textContent = scores.D;
}

function markCell(idx){
  const cell = cells[idx];
  cell.textContent = current;
  cell.classList.add(current);
}

function highlight(combo){
  combo.forEach(i => cells[i].classList.add('won'));
}

function checkWinner(player){
  for (const combo of WINS){
    const [a,b,c] = combo;
    if (board[a] === player && board[b] === player && board[c] === player){
      return combo;
    }
  }
  return null;
}

function handleClick(e){
  const idx = Number(e.currentTarget.dataset.index);
  if (board[idx] || gameOver) return;

  board[idx] = current;
  markCell(idx);

  const winCombo = checkWinner(current);
  if (winCombo){
    gameOver = true;
    highlight(winCombo);
    scores[current] += 1;
    renderScores();
    setStatus(`Player ${current === 'X' ? '❌ X' : '⭕ O'} wins! 🎉`);
    return;
  }

  if (board.every(v => v !== null)){
    scores.D += 1;
    renderScores();
    setStatus(`It's a draw 🤝`);
    gameOver = true;
    return;
  }

  current = current === 'X' ? 'O' : 'X';
  setStatus(`Player ${current === 'X' ? '❌ X' : '⭕ O'}’s turn`);
}

function newGame(){
  board = Array(9).fill(null);
  gameOver = false;
  current = 'X';
  cells.forEach(c=>{
    c.textContent = '';
    c.classList.remove('X','O','won');
  });
  setStatus('Player ❌ X’s turn');
}

function resetAll(){
  scores.X = 0; scores.O = 0; scores.D = 0;
  renderScores();
  newGame();
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
btnNew.addEventListener('click', newGame);
btnReset.addEventListener('click', resetAll);

// initial render
renderScores();
setStatus('Player ❌ X’s turn');
