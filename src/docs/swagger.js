import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Tarefas",
      version: "1.0.0",
      description: "CRUD completo com autenticação JWT"
    },
  },
  apis: ["./src/routes/*.js"],
};

export default swaggerJSDoc(options);
