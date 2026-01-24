// Define global score counts
globalThis.humanScore = 0
globalThis.computerScore = 0

const resultsArea = document.querySelector(".results");
const humanTotalScore = document.querySelector("#human");
const humanHeader = humanTotalScore.textContent;
const compTotalScore = document.querySelector("#computer");
const compHeader = compTotalScore.textContent;
const humanDecision = document.querySelector("#humanDecision");
const computerDecision = document.querySelector("#computerDecision");
const finalDecision = document.querySelector("#finalDecision");

// Define function for Computer Choice
function getComputerChoice () {
    let ranNum = Math.random()
    let compChoice = (ranNum >= 0 && ranNum < 0.33) ? "Rock" : (ranNum >= 0.33 && ranNum < 0.66) ? "Paper" : "Scissor";
    console.log("Computer chose "+compChoice)
    return compChoice
}

// Define function for Huamn Choice
function getHumanChoice (event) {
    // This prompts user to enter a decision
    let userChoice = prompt("Choose between Rock, Paper and Scissor")

    console.log("Human chose "+userChoice)
    return userChoice
}

function playRound(event) {
    let results = ""
    const computerChoice = getComputerChoice();
    let humanChoice = event.target.textContent;

    // Display choices of both Human and Computer 
    humanDecision.textContent = "Human chose : "+humanChoice;
    computerDecision.textContent = "Computer chose : "+computerChoice;

    if (humanChoice === computerChoice) {
        finalDecision.textContent = "DRAW! Both players chose " + humanChoice;
    } else if (humanChoice === "Rock" && computerChoice === "Scissor") {
        finalDecision.textContent = "WON! Rock beats Scissor";
        humanScore++
    } else if (humanChoice === "Scissor" && computerChoice === "Paper") {
        finalDecision.textContent = "WON! Scissor beats Paper";
        humanScore++
    } else if (humanChoice === "Paper" && computerChoice === "Rock") {
        finalDecision.textContent = "WON! Paper beats Rock";
        humanScore++
    } else {
        finalDecision.textContent = "LOSE! " + computerChoice + " beats " + humanChoice;
        computerScore++
    }

    humanTotalScore.textContent = (humanHeader + humanScore);
    compTotalScore.textContent = (compHeader + computerScore);

    const finalWinner = document.createElement("h2");

    if (humanScore === 5) {
        finalWinner.textContent = "** HUMAN WINS **";
        resultsArea.appendChild(finalWinner);
    } else if (computerScore === 5) {
        finalWinner.textContent = "** COMPUTER WINS **";
        resultsArea.appendChild(finalWinner);       
    }
 }

const buttons = document.querySelectorAll("button");
buttons.forEach((button) => {
    button.addEventListener('click',playRound);
})