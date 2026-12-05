var playerRed = "R";
var playerYellow = "Y";
var currPlayer = playerRed;
 
var gameOver = false;
var board;
 
var rows = 6;
var columns = 7;
 
window.onload = function(){
    setgame();
}
 
function setgame(){
    board = [];
 
    for(let r = 0; r < rows; r++){
        let row = [];
        for(let c = 0; c < columns; c++){
            row.push(' ');
 
            let tile = document.createElement("div");
            tile.id = r.toString() + "-" + c.toString();
            tile.classList.add("tile");
            tile.addEventListener("click", setPiece);
            document.getElementById("board").append(tile);
        }
        board.push(row);
    }
}
 
function setPiece(){
    if(gameOver){
        return;
    }
 
    let coords = this.id.split("-");
    let c = parseInt(coords[1]);
 
    // find the lowest empty row in this column
    let r = rows - 1;
    while(r >= 0 && board[r][c] != ' '){
        r -= 1;
    }
 
    if(r < 0){
        return; // column full
    }
 
    board[r][c] = currPlayer;
 
    let tile = document.getElementById(r.toString() + "-" + c.toString());
    tile.classList.add(currPlayer == playerRed ? "red-piece" : "yellow-piece");
 
    if(checkWinner(r, c)){
        gameOver = true;
        document.getElementById("winner").innerText =
            (currPlayer == playerRed ? "Red" : "Yellow") + " wins!";
        return;
    }
 
    if(isBoardFull()){
        gameOver = true;
        document.getElementById("winner").innerText = "It's a draw!";
        return;
    }
 
    currPlayer = (currPlayer == playerRed) ? playerYellow : playerRed;
}
 
function isBoardFull(){
    for(let r = 0; r < rows; r++){
        for(let c = 0; c < columns; c++){
            if(board[r][c] == ' '){
                return false;
            }
        }
    }
    return true;
}
 
function checkWinner(r, c){
    let player = board[r][c];
 
    let directions = [
        [0, 1],   // horizontal
        [1, 0],   // vertical
        [1, 1],   // diagonal down-right
        [1, -1]   // diagonal down-left
    ];
 
    for(let d = 0; d < directions.length; d++){
        let dr = directions[d][0];
        let dc = directions[d][1];
 
        let count = 1;
        count += countDirection(r, c, dr, dc, player);
        count += countDirection(r, c, -dr, -dc, player);
 
        if(count >= 4){
            return true;
        }
    }
    return false;
}
 
function countDirection(r, c, dr, dc, player){
    let count = 0;
    let row = r + dr;
    let col = c + dc;
 
    while(row >= 0 && row < rows && col >= 0 && col < columns && board[row][col] == player){
        count += 1;
        row += dr;
        col += dc;
    }
    return count;
}
 
