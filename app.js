let playerScore = 0;
let computerScore = 0;
function rollDice(){

    // Random Numbers
    let playerRandom =
    Math.floor(Math.random() * 6) + 1;

    let computerRandom =
    Math.floor(Math.random() * 6) + 1;

    // Show Dice Numbers
    document.getElementById("playerDice")
    .innerHTML = playerRandom;

    document.getElementById("computerDice")
    .innerHTML = computerRandom;

    // Winner Check
    if(playerRandom > computerRandom){

        playerScore++;

        document.getElementById("result")
        .innerHTML = "🏆 You Win!";
    }

    else if(computerRandom > playerRandom){

        computerScore++;

        document.getElementById("result")
        .innerHTML = "💻 Computer Wins!";
    }

    else{

        document.getElementById("result")
        .innerHTML = "🤝 Match Draw!";
    }

    // Update Scores
    document.getElementById("player-score")
    .innerHTML = playerScore;

    document.getElementById("computer-score")
    .innerHTML = computerScore;
}