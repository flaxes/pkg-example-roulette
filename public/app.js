const MAX_BULLETS = 1;
const CYLINDER_SIZE = 6;
// const PLAYERS_NAMES = [];
const PLAYERS_NAMES = ["Flaks", "Oleg"];

const setupGameDom = q("#setup-game");
const playersDom = q("#players .list");

/**
 *
 * @param {string} sel
 * @returns {HTMLElement}
 */
function q(sel) {
    return document.querySelector(sel);
}

/**
 *
 * @param {string} sel
 * @returns {HTMLElement[]}
 */
function qq(sel) {
    return document.querySelectorAll(sel);
}

function refreshPlayers() {
    playersDom.innerText = PLAYERS_NAMES.join(", ");
}

function addPlayer() {
    const playerName = setupGameDom.querySelector("input.playername").value.trim();

    if (PLAYERS_NAMES.includes(playerName)) {
        alert("Duplicate name!");

        return;
    }

    PLAYERS_NAMES.push(playerName);
    setupGameDom.querySelector("input.playername").value = "";

    refreshPlayers();
}

function initSetup() {
    refreshPlayers();

    /** @type {HTMLButtonElement} */
    const addButton = setupGameDom.querySelector("button.add");
    addButton.addEventListener("click", addPlayer);

    const startButton = setupGameDom.querySelector("button.start");
    startButton.addEventListener("click", initGame);
}

function initGame() {
    if (PLAYERS_NAMES.length < 2) {
        alert("At least 2 players for game!");

        return;
    }

    setupGameDom.hidden = true;

    const gameDom = q("#game");
    gameDom.hidden = false;

    playBackground();

    const game = new Game(PLAYERS_NAMES, gameDom);
}

function play() {}

document.addEventListener("DOMContentLoaded", () => {
    initSetup();
});
