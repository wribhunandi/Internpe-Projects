const choiceButtons = document.querySelectorAll(".choice");
const userEmoji = document.querySelector("#user-emoji");
const computerEmoji = document.querySelector("#computer-emoji");
const userFighter = document.querySelector("#user-fighter");
const computerFighter = document.querySelector("#computer-fighter");
const resultBadge = document.querySelector("#result-badge");
const resultIcon = document.querySelector("#result-icon");
const resultMessage = document.querySelector("#result-message");
const moveSummary = document.querySelector("#move-summary");
const userScoreDisplay = document.querySelector("#user-score");
const computerScoreDisplay = document.querySelector("#computer-score");
const userStatus = document.querySelector("#user-status");
const computerStatus = document.querySelector("#computer-status");
const roundLabel = document.querySelector("#round-label");
const resetButton = document.querySelector("#reset-button");
const confettiLayer = document.querySelector("#confetti-layer");

const moves = ["rock", "paper", "scissors"];
const moveEmoji = { rock: "✊", paper: "✋", scissors: "✌️" };

let userScore = 0;
let computerScore = 0;
let round = 0;

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});

function playRound(userChoice) {
  const computerChoice = moves[Math.floor(Math.random() * moves.length)];
  round += 1;

  choiceButtons.forEach((button) => {
    button.classList.toggle("selected", button.dataset.choice === userChoice);
  });

  userEmoji.textContent = moveEmoji[userChoice];
  computerEmoji.textContent = moveEmoji[computerChoice];
  roundLabel.textContent = `ROUND ${String(round).padStart(2, "0")}`;

  // Restart the battle animation each time a player chooses.
  [userFighter, computerFighter].forEach((fighter) => {
    fighter.classList.remove("shake");
    void fighter.offsetWidth;
    fighter.classList.add("shake");
  });

  userFighter.querySelector(".fighter-ring").classList.remove("winner-ring", "loser-ring");
  computerFighter.querySelector(".fighter-ring").classList.remove("winner-ring", "loser-ring");

  let outcome;
  if (userChoice === computerChoice) {
    outcome = "draw";
  } else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    outcome = "win";
    userScore += 1;
  } else {
    outcome = "lose";
    computerScore += 1;
  }

  window.setTimeout(() => {
    showOutcome(outcome, userChoice, computerChoice);
    updateScores(outcome);
  }, 260);
}

function showOutcome(outcome, userChoice, computerChoice) {
  resultBadge.className = "result-badge";
  clearConfetti();

  if (outcome === "win") {
    resultBadge.classList.add("result-win");
    resultIcon.textContent = "🏆";
    resultMessage.textContent = "You win!";
    moveSummary.innerHTML = `You chose <strong>${userChoice}</strong> · Computer chose <strong>${computerChoice}</strong>`;
    userFighter.querySelector(".fighter-ring").classList.add("winner-ring");
    computerFighter.querySelector(".fighter-ring").classList.add("loser-ring");
    userStatus.textContent = "ROUND WINNER";
    computerStatus.textContent = "TRY AGAIN";
    launchConfetti();
  } else if (outcome === "lose") {
    resultBadge.classList.add("result-lose");
    resultIcon.textContent = "⚡";
    resultMessage.textContent = "Computer wins!";
    moveSummary.innerHTML = `You chose <strong>${userChoice}</strong> · Computer chose <strong>${computerChoice}</strong>`;
    computerFighter.querySelector(".fighter-ring").classList.add("winner-ring");
    userFighter.querySelector(".fighter-ring").classList.add("loser-ring");
    userStatus.textContent = "NEXT ROUND";
    computerStatus.textContent = "ROUND WINNER";
  } else {
    resultBadge.classList.add("result-draw");
    resultIcon.textContent = "🤝";
    resultMessage.textContent = "It's a draw!";
    moveSummary.innerHTML = `Both chose <strong>${userChoice}</strong> · No points this round`;
    userStatus.textContent = "DRAW ROUND";
    computerStatus.textContent = "DRAW ROUND";
  }
}

function updateScores(outcome) {
  userScoreDisplay.textContent = userScore;
  computerScoreDisplay.textContent = computerScore;

  const changedScore = outcome === "win" ? userScoreDisplay : outcome === "lose" ? computerScoreDisplay : null;
  if (changedScore) {
    changedScore.classList.remove("bump");
    void changedScore.offsetWidth;
    changedScore.classList.add("bump");
  }
}

function launchConfetti() {
  const colors = ["#ffbf3f", "#45c7ff", "#bd6bff", "#38e99a", "#ff4e70", "#ffffff"];
  for (let i = 0; i < 34; i += 1) {
    const piece = document.createElement("span");
    const angle = (Math.PI * 2 * i) / 34;
    const distance = 65 + Math.random() * 170;
    piece.className = "confetti-piece";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--y", `${Math.sin(angle) * distance - 35}px`);
    piece.style.setProperty("--rotate", `${Math.random() * 720 - 360}deg`);
    piece.style.animationDelay = `${Math.random() * 100}ms`;
    confettiLayer.appendChild(piece);
  }
  window.setTimeout(clearConfetti, 1300);
}

function clearConfetti() {
  confettiLayer.replaceChildren();
}

resetButton.addEventListener("click", () => {
  userScore = 0;
  computerScore = 0;
  round = 0;

  userScoreDisplay.textContent = "0";
  computerScoreDisplay.textContent = "0";
  roundLabel.textContent = "ROUND 01";
  userEmoji.textContent = "?";
  computerEmoji.textContent = "?";
  resultBadge.className = "result-badge result-idle";
  resultIcon.textContent = "✦";
  resultMessage.textContent = "Make your move!";
  moveSummary.textContent = "Your next win is one move away.";
  userStatus.textContent = "READY TO PLAY";
  computerStatus.textContent = "READY TO PLAY";
  choiceButtons.forEach((button) => button.classList.remove("selected"));
  [userFighter, computerFighter].forEach((fighter) => {
    fighter.classList.remove("shake");
    fighter.querySelector(".fighter-ring").classList.remove("winner-ring", "loser-ring");
  });
  [userScoreDisplay, computerScoreDisplay].forEach((score) => score.classList.remove("bump"));
  clearConfetti();
});
