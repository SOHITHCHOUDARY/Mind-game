// Available button colors
const buttonColors = ["red", "blue", "green", "yellow"];

// Game pattern & user pattern
let gamePattern = [];
let userClickedPattern = [];

// Game state
let started = false;
let level = 0;

// Start the game when any key is pressed
document.addEventListener("keydown", function () {
  if (!started) {
    startGame();
  }
});

function startGame() {
  level = 0;
  gamePattern = [];
  started = true;
  nextSequence();
}

// When user clicks a button
const buttons = document.querySelectorAll(".btn");
buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    if (!started) return;

    const userColor = this.id;
    userClickedPattern.push(userColor);

    playSound(userColor);
    animatePress(userColor);
    checkAnswer(userClickedPattern.length - 1);
  });
});

// Generate next sequence
function nextSequence() {
  userClickedPattern = [];
  level++;
  document.getElementById("level-title").textContent = "Level " + level;

  const randomNumber = Math.floor(Math.random() * 4);
  const randomColor = buttonColors[randomNumber];
  gamePattern.push(randomColor);

  const btn = document.getElementById(randomColor);

  btn.classList.add("pressed");
  setTimeout(() => btn.classList.remove("pressed"), 200);

  playSound(randomColor);
}

// 🔊 PLAY SOUND FUNCTION
function playSound(name) {
  const audio = new Audio("sounds/sounds_" +name+ ".mp3");
  audio.play();
}

// Checking user answer
function checkAnswer(currentLevel) {
  if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(() => nextSequence(), 800);
    }
  } else {
    // Wrong move sound
    playSound("wrong");

    document.body.classList.add("game-over");
    document.getElementById("level-title").textContent =
      "Game Over! Press Any Key to Restart";

    setTimeout(() => {
      document.body.classList.remove("game-over");
    }, 200);

    startOver();
  }
}

// Button press animation
function animatePress(color) {
  const btn = document.getElementById(color);
  btn.classList.add("pressed");
  setTimeout(() => btn.classList.remove("pressed"), 100);
}

// Reset game
function startOver() {
  started = false;
  level = 0;
  userClickedPattern = [];
  gamePattern = [];
}
