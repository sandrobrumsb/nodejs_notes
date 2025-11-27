// Parte de Importação do requires:
const express = require("express");
const routes = require("./routes");

//Logica do codigo
class App {
  constructor() {
    this.server = express();
    this.middlewares();
    this.routes();
  }
  middlewares() {
    this.server.use(express.json());
  }
  routes() {
    this.server.use(routes);
  }
}

// Parte a ser exportada:
module.exports = new App().server;
