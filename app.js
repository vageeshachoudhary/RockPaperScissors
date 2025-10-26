let userScore=0;
let computerScore=0;

const choices = document.querySelectorAll(".choice");

const genComputerChoice = ()=>{
    const choiceArray = ["rock","paper","scissors"];
    const randomIndex = Math.floor(Math.random()*3);
    return choiceArray[randomIndex];
}

const playGame = (userChoice)=>{
    const computerChoice = genComputerChoice();

    if(userChoice === computerChoice){
        window.alert("It's a tie!");
    }
    else if((userChoice === "rock" && computerChoice === "scissors") ||
            (userChoice === "paper" && computerChoice === "rock") ||
            (userChoice === "scissors" && computerChoice === "paper")){
        window.alert("You win! " + userChoice + " beats " + computerChoice);
        userScore++;
    }
    else{
        window.alert("You lose! " + computerChoice + " beats " + userChoice);
        computerScore++;
    }

    document.querySelector(".score").textContent = `Player: ${userScore} | Computer: ${computerScore}`;
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})
