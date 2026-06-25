const express = require("express");
const { publicDir } = require("./pathes");

const server = express();

server.use(express.static(publicDir));

module.exports = { server };
