const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Usuários",
      version: "1.0.0",
      description: "Uma API REST simples feita com Express e documentada com Swagger",
    },
    servers: [
      { url: "http://localhost:3000" },
    ],
  },
  apis: ["./index.js"], // onde o Swagger vai ler os comentários das rotas
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
