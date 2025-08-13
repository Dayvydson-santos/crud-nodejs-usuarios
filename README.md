# API CRUD Usuários

Projeto simples de API REST para gerenciar usuários com Node.js, Express, Sequelize e MySQL.

## Como rodar

1. Instale as dependências:
```bash
npm install

Configure o banco em database/database.js (usuário, senha e database).

Rode o servidor:

```bash
node app.js


Rotas
POST /usuarios — criar usuário

GET /usuarios — listar usuários

PUT /usuarios/:id — atualizar usuário

DELETE /usuarios/:id — deletar usuário