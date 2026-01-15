// Array com objetos representando "clientes"
clientes = [
  { id: 1, name: "Linkedin", site: "https://www.linkedin.com" },
  { id: 2, name: "Google", site: "https://www.google.com" },
  { id: 3, name: "Github", site: "https://github.com/sandrobrumsb" },
];

class clientesControlle {

  //listagem dos cliente
  index(req, res) {
    return res.json(clientes);
  }

  //recupera um cliente
  show(req, res) {
    // Recupera o parâmetro "id" da URL e converte para número:
    const id = parseInt(req.params.id);
    // Busca o cliente dentro do array com o ID correspondente:
    const cliente = clientes.find((item) => item.id === id);

    //construindo o status.
    // Se o cliente foi encontrado, status = 200 (OK), Caso contrário, status = 404 (Não encontrado):
    const status = clientes ? 200 : 404;

    // IMPRIMINDO  MSG COM O NOME DA ROTA E O CLIENTE, posso usar o console.log ou o debug:
    console.debug("GET::/clientes/:id", JSON.stringify(cliente));

    // Retorna a resposta com o status e o cliente encontrado
    return res.status(status).json(cliente);
  }

  // Cria um novo cliente
  create(req, res) {
    // Desestrutura os campos 'name' e 'site' enviados no corpo da requisiçã:
    const { name, site } = req.body;

    // Gera um novo ID automaticamente com base no último cliente da lista:
    const id = clientes[clientes.length - 1].id + 1;

    //Cria um novo objeto cliente
    const novoCliente = { id, name, site };

    // Adiciona o novo cliente ao array:
    clientes.push(novoCliente);

    //Retorna o novo cliente criado com status 201 (Created):
    return res.status(201).json(novoCliente);
  }

  //atualiza um cliente
  update(req, res) {
    // Recupera o parâmetro "id" da URL e converte para número:
    const id = parseInt(req.params.id);

    // Recuperando os parametros do request body:
    const { name, site } = req.body;
    // localizando o cliente pelo id e alterando os valores dele:
    const index = clientes.findIndex((item) => item.id === id);

    //retornado o status:
    const status = index >= 0 ? 200 : 404;

    // Alterando o array:
    if (index >= 0) {
      clientes[index] = { id: parseInt(id), name, site };
    }

    //retorando a  Resposta do servidor:
    return res.status(status).json(clientes[index]);
  }

  //exclui um cliente
  destroy(req, res) {
    // Recupera o parâmetro "id" da URL e converte para número:
    const id = parseInt(req.params.id);
    // localizando o cliente pelo id e alterando os valores dele:
    const index = clientes.findIndex((item) => item.id === id);
    //retornado o status:
    const status = index >= 0 ? 200 : 404;
    //Removendo o objeto em uma posição especifica a ser apagada:
    if (index >= 0) {
      clientes.splice(index, 1);
    }

    return res.status(status).json("Deletado"); //retorna o json vazio se quiser.
  }
}

module.exports = new clientesControlle();
