# O que é o Node.js:

- O Node.js é uma plataforma de desenvolvimento que permite rodar JavaScript no lado do servidor.

- O frontend faz requisições, através de rotas dentro do Node.js.  
  Ex: método + rota + parâmetros:  
  GET http://api.com/clientes/1 (recebo informações somente sobre clientes)

# Métodos:

1. GET - Ler dados.
2. POST - Criar dados.
3. PUT - Substituir dados.
4. PATCH - Atualizar dados.
5. DELETE - Excluir dados.

- **GET**: Capturar a informação.  
  GET http://api.com/clientes

- **POST**: Inserir/inputar informações no serviço ou BD.  
  POST http://api.com/clientes

- **PUT**: Editar, ajustar o cliente/1, por exemplo.  
  PUT http://api.com/clientes/1

- **DELETE**: Excluir o cliente/1, por exemplo.  
  DELETE http://api.com/clientes/1

  ```
  GET http://api.com/clientes       - Lista todos os recursos.
  GET http://api.com/clientes/1     - Lista um recurso especifico.
  POST http://api.com/clientes      - Cria um novo recurso.
  PUT http://api.com/clientes/1     - Atualiza um recurso existente.
  DELETE http://api.com/clientes/1  - Exclui um recurso existente
  ```

# Principais características:

- Utiliza o **npm** (gerenciador de pacotes ou bibliotecas de terceiros).
- Utiliza o **yarn** (gerencia também pacotes, melhor na velocidade de execução/desenvolvimento).
- Principais características: Call stack (pilha de execução), event loop (processa a camada de pilha em loop até zerar a pilha).
- Event loop: Executa em **single thread**.
- Frameworks:  
  **Express.js** (básico, flexível, microserviços) | **Adonis.js** (opinativo, situações mais complexas).

- **APIs**: Interfaces de Programação de Aplicativos.
- **JSON**: Linguagem de comunicação entre serviços.
- **Microserviços**: O Node.js é muito usado em arquiteturas de microserviços, onde a aplicação é dividida em partes menores que se comunicam entre si.
- **V8 Engine**: O Node.js usa o motor V8 do Google Chrome para executar código JavaScript, que é super rápido.

# Requisitos:

- `Instalar o nodejs`.
- `Instalar o Yarn`.

# Criando aplicação e Instalando os pacotes:

- No terminal do diretorio do projeto execute os comandos:
  ```
  yarn init -y
  ```
  ```
  yarn add express
  ```

# Ferramentas auxiliares:

- instalando o nodemon: debug do servidor.
  ```
  yarn add nodemon -D
  ```
- Rodando o nodemon:
  ```
  npx nodemon index.js
  ou
  yarn dev (apos adicionar scripts no package.json)
  ```
