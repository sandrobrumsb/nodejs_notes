const { Router } = require("express");
const routes = new Router();

const clientes = require("./app/controllers/ClientesController");

routes.get("/clientes", clientes.index);
routes.get("/clientes/:id", clientes.index);
routes.post("/clientes", clientes.index);
routes.put("/clientes/:id", clientes.index);
routes.delete("/clientes/:id", clientes.index);

module.exports = routes;
