let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  let randomNum = Math.floor(Math.random() * 3);
  if (randomNum === 0) return "rock";
  if (randomNum === 1) return "paper";
  return "scissors";
}

function getHumanChoice() {
  let choice;
  do {
    choice = prompt("Enter rock, paper, or scissors").toLowerCase();
  } while (!["rock", "paper", "scissors"].includes(choice));
  return choice;
}

function playRound(humanChoice, computerChoice) {
  console.log(`You chose ${humanChoice}, Computer chose ${computerChoice}`);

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

  console.log(`You scored: ${humanScore}, Computer scored: ${computerScore}`);
}

function startGame() {
  humanScore = 0;
  computerScore = 0;

  for (let i = 0; i < 5; i++) {
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
  }

  if (humanScore > computerScore) {
    alert(
      `Final Score — You: ${humanScore}, Computer: ${computerScore} 🎉 You win!`
    );
  } else if (humanScore < computerScore) {
    alert(
      `Final Score — You: ${humanScore}, Computer: ${computerScore} 😞 You lose!`
    );
  } else {
    alert(
      `Final Score — You: ${humanScore}, Computer: ${computerScore} 🤝 It's a draw!`
    );
  }
}
