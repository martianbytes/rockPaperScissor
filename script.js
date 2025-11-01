var options = ["rock", "paper", "scissors"];
var optionsEmoji = {
  'rock' :'👊',
  'paper' : '📜',
  'scissors' : '✂️'
};

const buttons = document.querySelectorAll(".btn");
const resultDiv = document.querySelector(".result");


buttons.forEach(button => {
  button.addEventListener('click', () => {
    const userChoice = button.getAttribute('user-choice');
    const computerChoice = options[Math.floor(Math.random() * options.length)];

    let result = '';
    if (userChoice === computerChoice) {
      result = `It's a tie!.`
    }
    else if (
      (userChoice === "rock" && computerChoice === "scissors") ||
      (userChoice === "paper" && computerChoice === "rock") ||
      (userChoice === "scissors" && computerChoice === "paper")
    ) {
      result = `You Win!.`
    }
    else {
      result = `Computer Wins!.`
    }

    resultDiv.textContent = 
      `You: ${optionsEmoji[userChoice]}\n` +
      `Computer: ${optionsEmoji[computerChoice]}\n` +
      `${result}`;
  })
});
