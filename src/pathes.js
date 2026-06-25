const path = require("node:path");

// detect pkg runtime
const isPkg = typeof process.pkg !== "undefined";

// base for external data (config/cache)
const baseExternalDir = process.cwd();

// public is INSIDE exe (pkg virtual FS)
const publicDir = path.join(__dirname, "..", "public");

// external files (next to exe)
const cacheDir = path.join(baseExternalDir, "cache");
const configPath = path.join(baseExternalDir, "config.js");

module.exports = {
    publicDir,
    cacheDir,
    configPath,
};
