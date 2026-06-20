//funtion to get computer's choice
function getComputerChoice(){
    const move = Math.floor(Math.random()*3); //*3 increases range of random function from 0 to 1 to 0 to 3(e.g 0.23 * 3 = 0.something) and floor returns only integer part
    if (move == 0){
        return "rock";
    }
    else if (move == 1){
        return "paper"
    }
    else{
        return "scissors"
    }
}

function getHumanChoice(){
    const move = prompt("Enter Rock/Paper/Scissors:");
    return move.toLocaleLowerCase();
}


function playround(computerChoice, humanChoice){
    let humanScore = 0;
    let computerScore = 0;

    for(let i=0;i<5;i++){
    console.log("Round ", (i+1));
    const computerChoice = getComputerChoice();
    const humanChoice = getHumanChoice();

    if (computerChoice === humanChoice ){
        console.log("This round is Tie")
    }
    else if (humanChoice === "rock" && computerChoice === "scissors" || humanChoice === "paper" && computerChoice === "rock" || humanChoice === "scissors" && computerChoice === "paper"){
        humanScore ++;
        console.log("You Beat Computer in this Round!")
    }
    else{
        computerScore++;
        console.log("Computer Beats you in this Round!")
    }
  }

    if (humanScore == computerScore){
       console.log("It's a Tie!");
    }
    else if(humanScore > computerScore){
       console.log("You Wins!");
    }
    else{
       console.log("Computer Wins!")
    }

    console.log("\nScore:\nYour Score: ", humanScore, " Computer Score: ", computerScore);
}

playround();

