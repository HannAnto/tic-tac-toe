let turn = "blue"
let color_wins = [0, 0]
let bot = false

function gen_var(name){
    return document.getElementById(name).style.backgroundColor
}

function getBoard() {
    let board = [];
    for (let i = 1; i <= 9; i++) {
        let color = getComputedStyle(
            document.getElementById(`f${i}`)
        ).backgroundColor;

        if (color === "rgb(255, 255, 255)") board.push(null);
        else if (color === "rgb(0, 0, 255)") board.push("blue");
        else if (color === "rgb(255, 0, 0)") board.push("red");
    }
    return board;
}

const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function checkWinner(board) {
    for (let [a,b,c] of wins) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    if (board.every(cell => cell !== null)) return "draw";
    return null;
}

function minimax(board, isMaximizing) {
    let result = checkWinner(board);
    if (result !== null) {
        if (result === "red") return 1;
        if (result === "blue") return -1;
        return 0;
    }

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === null) {
                board[i] = "red";
                let score = minimax(board, false);
                board[i] = null;
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === null) {
                board[i] = "blue";
                let score = minimax(board, true);
                board[i] = null;
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

function ai_turn() {
    let board = getBoard();
    let bestScore = -Infinity;
    let bestMove = null;

    for (let i = 0; i < 9; i++) {
        if (board[i] === null) {
            board[i] = "red";
            let score = minimax(board, false);
            board[i] = null;

            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }

    if (bestMove !== null) {
        document.getElementById(`f${bestMove + 1}`).style.backgroundColor = "red";
        check_win("red");
        turn = "blue";
        document.getElementById("turn").style.backgroundColor = turn;
    }
}

function check_win(color) {
    const colors = [
        gen_var("f1"), gen_var("f2"), gen_var("f3"),
        gen_var("f4"), gen_var("f5"), gen_var("f6"),
        gen_var("f7"), gen_var("f8"), gen_var("f9")
    ];
    const wins = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    for (const [a, b, c] of wins){
        if (colors[a] === color && colors[b] === color && colors[c] === color) {
            if (color === "blue"){
                color_wins[0] += 1;
                document.getElementById("bluewins").innerText = color_wins[0].toString();
            }else{
                color_wins[1] += 1;
                document.getElementById("redwins").innerText = color_wins[1].toString();
            }
        }
    }
}

function tap(num) {
    if (checkWinner(getBoard()) !== null) return;
    const field = document.getElementById(`f${num}`);
    const color = getComputedStyle(field).backgroundColor;

    if (color === "rgb(255, 255, 255)") {
        field.style.backgroundColor = turn;
        check_win(turn);
        turn = (turn === "blue") ? "red" : "blue";
        document.getElementById("turn").style.backgroundColor = turn;
    }
    if (bot){
    if (turn === "red") {
    setTimeout(ai_turn, 200);
    }
}
}

function reload(){
    function set_white(num){
        document.getElementById(`f${num}`).style.backgroundColor = "white"
    }
    let i = 1;
    while (i <= 9) {
        set_white(i);
        i += 1;
    }
    turn = "blue"
}

function botStatus(){
    const field = document.getElementById(`bot`);
    const color = getComputedStyle(field).backgroundColor;
    if (color === "rgb(255, 255, 255)") {
        document.getElementById("bot").style.backgroundColor = "green"
        bot = true
    }else{
        document.getElementById("bot").style.backgroundColor = "white"
        bot = false
    }
}