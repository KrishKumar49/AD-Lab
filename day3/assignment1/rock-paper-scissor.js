choice =  ["rock", "paper", "scissor"];

console.log(Math.floor(Math.random() * 3));

function computerMoves() {
    const index = Math.floor(Math.random() * 3);
    return choice[index];
}

let n = 5

while (n > 0) {
    const userInput = prompt("Enter your move: rock, paper, scissor");
    const computerInput = computerMoves();
    console.log("Computer chose: " + computerInput);
    if (userInput === computerInput) {
        console.log("It's a tie!");
    }
    else if ((userInput === "rock" && computerInput === "scissor") ||
             (userInput === "paper" && computerInput === "rock") ||
             (userInput === "scissor" && computerInput === "paper")) {
        console.log("You win!");
    }
    else {
        console.log("Computer wins!");
    }
    n--;
}