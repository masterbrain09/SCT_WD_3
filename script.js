let boardState = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = false;
let gameMode = "";

const winningCombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const board = document.getElementById("board");
const statusDisplay = document.getElementById("status");

function createBoard() {
    board.innerHTML = "";
    boardState.forEach((cell, index) => {
        const cellDiv = document.createElement("div");
        cellDiv.classList.add("cell");
        cellDiv.dataset.index = index;
        cellDiv.innerText = cell;
        cellDiv.addEventListener("click", handleClick);
        board.appendChild(cellDiv);
    });
}

function setMode(mode) {
    gameMode = mode;
    resetGame();
    gameActive = true;
    statusDisplay.innerText = `Player ${currentPlayer}'s Turn`;
}

function handleClick(e) {
    const index = e.target.dataset.index;

    if (boardState[index] !== "" || !gameActive) return;

    makeMove(index);

    if (gameMode === "cpu" && currentPlayer === "O" && gameActive) {
        setTimeout(computerMove, 500);
    }
}

function makeMove(index) {
    boardState[index] = currentPlayer;
    createBoard();
    checkWinner();
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    if (gameActive)
        statusDisplay.innerText = `Player ${currentPlayer}'s Turn`;
}

function computerMove() {
    let emptyCells = boardState
        .map((val, idx) => val === "" ? idx : null)
        .filter(val => val !== null);

    if (emptyCells.length === 0) return;

    let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    makeMove(randomIndex);
}

function checkWinner() {
    for (let combo of winningCombinations) {
        const [a, b, c] = combo;
        if (boardState[a] &&
            boardState[a] === boardState[b] &&
            boardState[a] === boardState[c]) {

            highlightWinner(combo);
            statusDisplay.innerText = `🎉 Player ${boardState[a]} Wins!`;
            gameActive = false;
            return;
        }
    }

    if (!boardState.includes("")) {
        statusDisplay.innerText = "It's a Draw!";
        gameActive = false;
    }
}

function highlightWinner(combo) {
    const cells = document.querySelectorAll(".cell");
    combo.forEach(index => {
        cells[index].classList.add("winner");
    });
}

function resetGame() {
    boardState = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = gameMode !== "";
    createBoard();
    statusDisplay.innerText = gameMode ? 
        `Player ${currentPlayer}'s Turn` : 
        "Choose Game Mode";
}

createBoard();
