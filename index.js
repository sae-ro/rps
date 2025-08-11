let humanScore = 0;
let computerScore = 0;

let resultsDiv = document.getElementById("results");

function getComputerChoice() {
  let randomNum = Math.floor(Math.random() * 3);
  if (randomNum === 0) return "rock";
  if (randomNum === 1) return "paper";
  return "scissors";
}

function playRound(humanChoice, computerChoice) {
  let roundResult = `You chose ${humanChoice}, Computer chose ${computerChoice}. `;

  if (
    (humanChoice === "rock" && computerChoice === "paper") ||
    (humanChoice === "paper" && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "rock")
  ) {
    console.log("You Lose!");
    computerScore++;
  } else if (humanChoice === computerChoice) {
    console.log("Draw!");
  } else {
    console.log("You Win!");
    humanScore++;
  }

  resultsDiv.innerHTML = `
    <p>${roundResult}</p>
    <p>Score — You: ${humanScore}, Computer: ${computerScore}</p>
  `;
}

document.getElementById("rock").addEventListener("click", () => {
  playRound("rock", getComputerChoice());
});

document.getElementById("paper").addEventListener("click", () => {
  playRound("paper", getComputerChoice());
});

document.getElementById("scissors").addEventListener("click", () => {
  playRound("scissors", getComputerChoice());
});
