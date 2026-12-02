
let boxes = document.querySelectorAll(".board button");

let board = ["", "", "", "", "", "", "", "", ""];

let userScore = 0;
let aiScore = 0;

let gameOver = false;

let win = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function play(i) {

    if (board[i] != "" || gameOver) {
        return;
    }

    board[i] = "X";
    boxes[i].innerText = "X";

    if (check("X")) {
        document.getElementById("msg").innerText = "You Win!";
        userScore++;
        document.getElementById("user").innerText = userScore;
        gameOver = true;
        return;
    }

    if (board.every(box => box != "")) {
        document.getElementById("msg").innerText = "Draw!";
        gameOver = true;
        return;
    }

    aiPlay();
}

function aiPlay() {

    let empty = [];

    for (let i = 0; i < 9; i++) {
        if (board[i] == "") {
            empty.push(i);
        }
    }

    let random = empty[Math.floor(Math.random() * empty.length)];

    board[random] = "O";
    boxes[random].innerText = "O";

    if (check("O")) {
        document.getElementById("msg").innerText = "AI Wins!";
        aiScore++;
        document.getElementById("ai").innerText = aiScore;
        gameOver = true;
    }
    else if (board.every(box => box != "")) {
        document.getElementById("msg").innerText = "Draw!";
        gameOver = true;
    }
}

function check(player) {

    for (let i = 0; i < win.length; i++) {

        let a = win[i][0];
        let b = win[i][1];
        let c = win[i][2];

        if (board[a] == player &&
            board[b] == player &&
            board[c] == player) {
            return true;
        }
    }

    return false;
}

function resetGame() {

    board = ["", "", "", "", "", "", "", "", ""];
    gameOver = false;

    for (let i = 0; i < 9; i++) {
        boxes[i].innerText = "";
    }

    document.getElementById("msg").innerText = "Your Turn (X)";
}
