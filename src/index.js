const { openUrl } = require("./browser");
const config = require("./config");
const { isDebug, configServer, configBrowser } = config;

const PATHES = require("./pathes");
const { server } = require("./server");

async function main() {
    console.log(`Server configurated to: ${configServer.port}`);

    if (isDebug) {
        console.debug(configServer);
        console.debug(PATHES);
    }

    const url = `http://localhost:${configServer.port}`;

    server.listen(configServer.port, () => {
        console.info(url);
        openUrl(url, configBrowser.pathToExe);
    });
}

main();
