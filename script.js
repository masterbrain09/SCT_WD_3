document.addEventListener("DOMContentLoaded", function () {

    let board = ["", "", "", "", "", "", "", "", ""];
    let currentPlayer = "X";
    let gameActive = true;

    const winningCombinations = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

    const boardElement = document.getElementById("board");
    const statusText = document.getElementById("status");

    function createBoard() {
        boardElement.innerHTML = "";

        board.forEach((cell, index) => {
            const cellElement = document.createElement("div");
            cellElement.classList.add("cell");
            cellElement.textContent = cell;

            if (cell === "X") cellElement.classList.add("X");
            if (cell === "O") cellElement.classList.add("O");

            cellElement.addEventListener("click", function () {
                handleClick(index);
            });

            boardElement.appendChild(cellElement);
        });
    }

    function handleClick(index) {
        if (board[index] !== "" || !gameActive) return;

        board[index] = currentPlayer;
        checkWinner();

        if (gameActive) {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
            statusText.textContent = "Player " + currentPlayer + "'s Turn";
        }

        createBoard();
    }

    function checkWinner() {
        for (let combo of winningCombinations) {
            let [a, b, c] = combo;

            if (board[a] &&
                board[a] === board[b] &&
                board[a] === board[c]) {

                statusText.textContent =
                    "🎉 Player " + board[a] + " Wins!";
                gameActive = false;

                const cells = document.querySelectorAll(".cell");
                cells[a].classList.add("winner");
                cells[b].classList.add("winner");
                cells[c].classList.add("winner");

                return;
            }
        }

        if (!board.includes("")) {
            statusText.textContent = "It's a Draw!";
            gameActive = false;
        }
    }

    window.resetGame = function () {
        board = ["", "", "", "", "", "", "", "", ""];
        currentPlayer = "X";
        gameActive = true;
        statusText.textContent = "Player X's Turn";
        createBoard();
    };

    statusText.textContent = "Player X's Turn";
