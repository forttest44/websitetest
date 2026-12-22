
const library = document.getElementById("games");
const player = document.getElementById("player");
const container = document.getElementById("game-container");

let activeGame = null;
let currentGame = null;

function renderGames(query = "") {
  library.innerHTML = "";

  GAME_LIST.filter(game =>
    (game.name + game.category).toLowerCase()
      .includes(query.toLowerCase())
  ).forEach(game => {
    const card = document.createElement("article");
    card.className = "game-card";

    const title = document.createElement("h3");
    title.textContent = game.name;

    const description = document.createElement("p");
    description.textContent = game.description;

    const category = document.createElement("small");
    category.textContent = game.category;

    const button = document.createElement("button");
    button.textContent = "Play now";
    button.onclick = () => openGame(game);

    card.append(title, description, category, button);
    library.appendChild(card);
  });
}

function openGame(game) {
  if (activeGame) activeGame.destroy();

  currentGame = game;
  document.getElementById("game-title").textContent = game.name;

  document.querySelector(".library").hidden = true;
  document.querySelector(".hero").hidden = true;
  player.hidden = false;

  activeGame = game.start(container);
}

function closeGame() {
  if (activeGame) activeGame.destroy();

  activeGame = null;
  currentGame = null;
  container.innerHTML = "";

  player.hidden = true;
  document.querySelector(".library").hidden = false;
  document.querySelector(".hero").hidden = false;
}

document.getElementById("back").onclick = closeGame;

document.getElementById("restart").onclick = () => {
  if (activeGame) activeGame.restart();
};

document.getElementById("search").addEventListener("input", e => {
  renderGames(e.target.value);
});

renderGames();
