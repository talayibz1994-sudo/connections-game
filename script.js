const words = [
  "Clock", "Mouse", "Drive", "Folder",
  "Server", "Patch", "Calendar", "Template",
  "Batch", "Thread", "Router", "Archive",
  "Password", "Channel", "Bridge", "Cabinet"
];

// ✅ EDIT GROUPS HERE IF YOU WANT DIFFERENT ANSWERS
const groups = [
  ["Mouse", "Drive", "Server", "Router"],
  ["Folder", "Archive", "Cabinet", "Template"],
  ["Batch", "Thread", "Patch", "Channel"],
  ["Clock", "Calendar", "Password", "Bridge"]
];

let selected = [];

const board = document.getElementById("game-board");
const message = document.getElementById("message");

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function renderBoard() {
  board.innerHTML = "";
  shuffle(words).forEach(word => {
    const tile = document.createElement("div");
    tile.className = "word";
    tile.textContent = word;
    tile.addEventListener("click", () => toggleWord(tile, word));
    board.appendChild(tile);
  });
}

function toggleWord(tile, word) {
  if (tile.classList.contains("correct")) return;

  if (tile.classList.contains("selected")) {
    tile.classList.remove("selected");
    selected = selected.filter(w => w !== word);
  } else if (selected.length < 4) {
    tile.classList.add("selected");
    selected.push(word);
  }
}

document.getElementById("submit").addEventListener("click", () => {
  if (selected.length !== 4) {
    message.textContent = "Please select exactly four words.";
    return;
  }

  const isCorrect = groups.some(group =>
    selected.every(word => group.includes(word))
  );

  const selectedTiles = document.querySelectorAll(".word.selected");

  if (isCorrect) {
    selectedTiles.forEach(tile => {
      tile.classList.remove("selected");
      tile.classList.add("correct");
    });
    message.textContent = "✅ Correct group!";
  } else {
    selectedTiles.forEach(tile => {
      tile.classList.add("incorrect");
      setTimeout(() => tile.classList.remove("incorrect", "selected"), 400);
    });
    message.textContent = "❌ Not a match — try again.";
  }

  selected = [];
});

document.getElementById("reset").addEventListener("click", () => {
  selected = [];
  message.textContent = "";
  renderBoard();
});

renderBoard();
