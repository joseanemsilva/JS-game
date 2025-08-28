/*
* Rock paper scissors game developed as part of The Odin Project curriculum, to work on JavaScript fundamentals.
*/

// Function to handle the computer choice
function getComputerChoice() {
    const computerChoice = Math.floor(Math.random() * 3);
    switch (computerChoice) {
        case 0:
            return 'rock';
        case 1:
            return 'paper';
        case 2:
            return 'scissors';
    }
}

// Function to handle the human choice
function getHumanChoice() {
    // Prompt to get user input
    let humanChoice = prompt("Enter your choice (rock, paper, scissors):");
    
    return humanChoice.toLowerCase();
}

// Variables to keep track of player score
let humanScore = 0;
let computerScore = 0;

// Function and conditional statements to play a round and determine the winner, incrementing the scores.
function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        console.log("It's a tie!");
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        console.log("You win!");
        humanScore++;
    } else {
        console.log("You lose!" + computerChoice + " beats " + humanChoice);
        computerScore++;
    }
}

// Function to play the game, implementing a loop to play 5 rounds and display the final scores and winner.
// The function will call the other functions to get the computer and human choices, and play a round.
function playGame() {
    for (let i = 0; i < 5; i++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }

    // Display final scores
    console.log("Final Scores:");
    console.log("You: " + humanScore);
    console.log("Computer: " + computerScore);
    if (humanScore > computerScore) {
        console.log("Congratulations! You are the overall winner!");
    } else if (humanScore < computerScore) {
        console.log("Sorry! The computer is the overall winner.");
    } else {
        console.log("It's a overall tie!");
    }
}
playGame();