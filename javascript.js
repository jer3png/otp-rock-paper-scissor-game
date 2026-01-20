globalThis.humanScore = 0
globalThis.computerScore = 0

function getComputerChoice () {
    let ranNum = Math.random()
    let compChoice = (ranNum >= 0 && ranNum < 0.33) ? "Rock" : (ranNum >= 0.33 && ranNum < 0.66) ? "Paper" : "Scissor";
    console.log("Computer chose "+compChoice)
    return compChoice
}

function getHumanChoice () {
    let userChoice = prompt("Choose between Rock, Paper and Scissor")
    console.log("Human chose "+userChoice)
    return userChoice
}

function playGame () {
    function playRound(humanChoice,computerChoice) {
        let results = ""
        humanChoice = humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1).toLowerCase()

        if (humanChoice === computerChoice) {
            results = "Draw! Both players chose " + humanChoice
        } else if (humanChoice === "Rock" && computerChoice === "Scissor") {
            results = "You win! Rock beats Scissor"
            humanScore++
        } else if (humanChoice === "Scissor" && computerChoice === "Paper") {
            results = "You win! Scissor beats Paper"
            humanScore++
        } else if (humanChoice === "Paper" && computerChoice === "Rock") {
            results = "You win! Paper beats Rock"
            humanScore++
        } else {
            results = "You lose! " + computerChoice + " beats " + humanChoice
            computerScore++
        }
        return results
    }

    let round = 0
    while (round < 5) {
        const humanSelection = getHumanChoice()
        const computerSelection = getComputerChoice()

        console.log(playRound(humanSelection,computerSelection));
        console.log(humanScore);
        console.log(computerScore);
        round++;  
    }

    console.log("Human Final Score: "+humanScore)
    console.log("Computer Final Score: "+computerScore)

}

playGame()