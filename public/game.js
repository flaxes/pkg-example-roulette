// @ts-check

/**
 * @typedef {{
 *      name: string;
 *      wonTimes: number;
 *      loseTimes: number;
 *      hasUsedSkip?: boolean;
 * }} Player
 */

const GAME_BUTTONS = [
    {
        /** @type {'click'} */
        action: "click",
        label: "Click",
        class: "",
        sound: "click",
    },
    {
        /** @type {'rollAndClick'} */
        action: "rollAndClick",
        label: "Roll and click",
        class: "",
        sound: "spin",
    },
    {
        /** @type {'skipTurn'} */
        action: "skipTurn",
        label: "Skip turn",
        class: "",
        /** @type {keyof Pick<Player, 'hasUsedSkip'>} */
        restrictIf: "hasUsedSkip",
        restrictMessage: "Cannot use skip twice!",
    },
    // { index: 0, label: 'Click', class: ''},
];

class Game {
    /**
     *
     * @param {string[]} playerNames
     * @param {HTMLElement} gameDom
     */
    constructor(playerNames, gameDom) {
        /** @type {Record<string, (typeof GAME_BUTTONS)[number]>} */
        this.gameActions = {};
        this.gameDom = gameDom;

        /** @type {HTMLElement | null} */
        const playerLabel = gameDom.querySelector(".current-player");

        if (!playerLabel) {
            throw new TypeError("Current player label not exists");
        }

        /** @type {HTMLElement} */
        this.currentPlayerLabel = playerLabel;

        this.currentPlayerIndex = 0;

        this.currentCylinderIndex = 0;
        this.cylinder = this.getCylinder();

        this.players = this.getPlayers(playerNames);

        this.createButtons();
        this.setLabel();
    }

    resetCylinder() {
        this.currentCylinderIndex = 0;
        this.cylinder = this.getCylinder();
    }

    setLabel() {
        const { name, loseTimes, wonTimes } = this.players[this.currentPlayerIndex];

        const txt = `${name} (W:${wonTimes} L:${loseTimes})`;

        this.currentPlayerLabel.innerText = txt;
    }

    /**
     *
     * @param {PointerEvent} e
     */
    async makeTurn(e) {
        if (!(e.target instanceof HTMLElement)) {
            return;
        }

        const currentPlayer = this.players[this.currentPlayerIndex];

        if (!currentPlayer) {
            throw new Error("Impossible to have no player!");
        }

        const eventAction = e.target.dataset.action;

        if (!eventAction) {
            console.warn(`Unknown event action ${eventAction}`, e.target);
            return;
        }

        const actionOptions = this.gameActions[eventAction];
        const { action, restrictIf } = actionOptions;

        if (restrictIf) {
            if (currentPlayer[restrictIf]) {
                alert(actionOptions.restrictMessage || "Restricted action");

                return;
            }

            currentPlayer[restrictIf] = true;
        }

        const rollOnce = () => {
            this.currentCylinderIndex++;

            if (this.currentCylinderIndex >= CYLINDER_SIZE) {
                this.currentCylinderIndex = 0;
            }
        };

        const click = () => {
            const hasBullet = this.cylinder[this.currentCylinderIndex];

            rollOnce();

            return { hasBullet, action };
        };

        const rollAndClick = () => {
            const rand = Math.floor(Math.random() * CYLINDER_SIZE);
            this.currentCylinderIndex = rand;

            return click();
        };

        const skipTurn = () => {
            currentPlayer.hasUsedSkip = true;

            return { hasBullet: false, action };
        };

        if (actionOptions.action === "click") {
            return click();
        }

        if (actionOptions.action === "rollAndClick") {
            return rollAndClick();
        }

        if (actionOptions.action === "skipTurn") {
            return skipTurn();
        }

        throw new Error("IMPOSSIBLE ACTION");
    }

    /**
     *
     * @param {Awaited<ReturnType<Game['makeTurn']>>} result
     */
    afterTurnScene(result) {
        if (!result) return;

        const currentPlayer = this.players[this.currentPlayerIndex];

        const sound = this.gameActions[result.action].sound;

        if (sound) {
            playSound(sound);
        }

        if (result.hasBullet) {
            playSound("shot");
            alert(`BOOM! ${currentPlayer.name} is dead!`);

            currentPlayer.loseTimes++;

            for (const player of this.players) {
                if (player.name === currentPlayer.name) continue;

                player.wonTimes++;
            }

            this.resetCylinder();
        }

        this.currentPlayerIndex++;
        if (this.currentPlayerIndex >= this.players.length) {
            this.currentPlayerIndex = 0;
        }

        this.setLabel();
    }

    createButtons() {
        const actionsMenuDom = this.gameDom.querySelector(".actions-menu");

        if (!actionsMenuDom) {
            alert("WRONG HTML PAGE");

            return;
        }

        /**
         * @param {PointerEvent} e
         */
        const clickHandler = async (e) => {
            const result = await this.makeTurn(e);

            this.afterTurnScene(result);
        };

        for (const buttonSettings of GAME_BUTTONS) {
            const button = document.createElement("button");

            button.innerText = buttonSettings.label;
            button.className = buttonSettings.class;
            button.dataset.action = buttonSettings.action;

            button.addEventListener("click", clickHandler);

            actionsMenuDom.append(button);

            this.gameActions[buttonSettings.action] = buttonSettings;
        }
    }

    getCylinder() {
        const cylinder = [];

        for (let i = 0; i < CYLINDER_SIZE; i++) {
            cylinder[i] = false;
        }

        let currentBulletCount = 0;
        while (currentBulletCount++ < MAX_BULLETS) {
            const rand = Math.floor(Math.random() * CYLINDER_SIZE);

            if (cylinder[rand]) {
                currentBulletCount--;
                continue;
            }

            cylinder[rand] = true;
        }

        return cylinder;
    }

    /**
     *
     * @param {string[]} playerNames
     */
    getPlayers(playerNames) {
        const players = [];

        /**
         * @param {string} name
         * @returns {Player}
         */
        const createPlayer = (name) => {
            return {
                name: name,
                wonTimes: 0,
                loseTimes: 0,
                hasUsedSkip: false,
            };
        };

        for (const name of playerNames) {
            const player = createPlayer(name);

            players.push(player);
        }

        return players;
    }
}
