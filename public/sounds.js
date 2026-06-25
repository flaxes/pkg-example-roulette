const sounds = {
    background: new Audio("sounds/background.mp3"),
    click: new Audio("sounds/click.mp3"),
    spin: new Audio("sounds/spin.mp3"),
    shot: new Audio("sounds/shot.mp3"),
};

// settings
sounds.background.loop = true;
sounds.background.volume = 0.3;

sounds.click.volume = 0.6;
sounds.spin.volume = 0.6;
sounds.shot.volume = 0.8;

// helper function
function playSound(name) {
    const s = sounds[name];
    if (!s) return;
    s.currentTime = 0;
    s.play().catch(() => {});
}

function playBackground() {
    const bgMusic = sounds.background;

    bgMusic.loop = true; // 🔁 infinite
    bgMusic.volume = 0.3; // optional

    bgMusic.play().catch(() => {});
}
