const { execFile, exec } = require("node:child_process");
const fs = require("node:fs");

let cachedBrowser = null;

/**
 * Detect system browser if not provided in config
 */
function detectBrowser(configPath) {
    if (cachedBrowser) return cachedBrowser;

    if (configPath) {
        cachedBrowser = configPath;
        return cachedBrowser;
    }

    const platform = process.platform;

    try {
        if (platform === "win32") {
            const candidates = [
                `${process.env.PROGRAMFILES}\\Google\\Chrome\\Application\\chrome.exe`,
                `${process.env["PROGRAMFILES(X86)"]}\\Google\\Chrome\\Application\\chrome.exe`,
                `${process.env.PROGRAMFILES}\\Microsoft\\Edge\\Application\\msedge.exe`,
                `${process.env["PROGRAMFILES(X86)"]}\\Microsoft\\Edge\\Application\\msedge.exe`,
            ];

            for (const p of candidates) {
                if (p && fs.existsSync(p)) {
                    cachedBrowser = p;
                    return p;
                }
            }
        }

        if (platform === "darwin") {
            cachedBrowser = "open";
            return cachedBrowser;
        }

        if (platform === "linux") {
            const candidates = ["google-chrome", "google-chrome-stable", "chromium", "firefox"];

            for (const cmd of candidates) {
                try {
                    exec(`which ${cmd}`, () => {});
                    cachedBrowser = cmd;
                    return cmd;
                } catch {}
            }
        }
    } catch {}

    cachedBrowser = null;
    return null;
}

/**
 * Final openUrl function
 */
function openUrl(url, configPath) {
    const browser = detectBrowser(configPath);
    const platform = process.platform;

    try {
        // 1. macOS (always use open)
        if (platform === "darwin") {
            execFile("open", [url]);
            return;
        }

        // 2. Windows / Linux with detected browser
        if (browser && browser !== "open") {
            execFile(browser, [`--app=${url}`, "--new-window"]);
            return;
        }

        // 3. fallback system opener
        if (platform === "win32") {
            exec(`start "" "${url}"`);
            return;
        }

        if (platform === "darwin") {
            exec(`open "${url}"`);
            return;
        }

        if (platform === "linux") {
            exec(`xdg-open "${url}"`);
            return;
        }

        throw new Error("No method available to open URL");
    } catch (err) {
        console.error("openUrl failed:", err);
    }
}

module.exports = { openUrl };
