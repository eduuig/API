# API de Usuários — Express + Swagger

API REST simples para gerenciamento de usuários (CRUD), feita com **Express** e documentada com **Swagger**.

## Tecnologias

- Node.js
- Express
- Swagger (swagger-ui-express + swagger-jsdoc)

## Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Inicie o servidor:

```bash
npm start
```

3. Acesse no navegador:

- API: http://localhost:3000/usuarios
- Documentação Swagger: http://localhost:3000/api-docs

## Rotas disponíveis

| Método | Rota             | Descrição                  |
|--------|------------------|----------------------------|
| GET    | /usuarios        | Lista todos os usuários    |
| GET    | /usuarios/{id}   | Busca um usuário pelo ID   |
| POST   | /usuarios        | Cria um novo usuário       |
| PUT    | /usuarios/{id}   | Atualiza um usuário        |
| DELETE | /usuarios/{id}   | Remove um usuário          |
