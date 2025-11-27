// Requisitando o módulo 'express':
const express = require("express");
// Aqui criamos uma instância do Express, que representará o nosso servidor.
const app = express();
// porta que irei usar: acessível em http://localhost:3000
const port = 3000;

// query Params = ?nomeparametro/valorDele&passandoMaisParametros
// EX:  http://localhost:3000/hello?nome=Sandro&idade=37
app.get("/hello", (req, res) => {
  const { nome, idade } = req.query;

  // Exibe no console uma mensagem informando que o servidor está rodando.
  return res.json({
    title: "Hello World!!",
    message: `Ola, ${nome} tudo bem?`,
    idade: idade,
  });
});

// Route Params: sao parametros obirgadorios [/hello/:nomeParametro].
// EX:  http://localhost:3000/hello/sandro/37
app.get("/hello/:nome/:idade", (req, res) => {
  const { nome, idade } = req.params;
  return res.json({
    title: "Hello World!",
    message: `Ola, ${nome} tudo bem?`,
    idade: idade,
  });
});

app.listen(port, () => {
  console.log(`Crud escutando na porta: >> ${port}`);
});
