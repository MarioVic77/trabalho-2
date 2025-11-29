import request from "supertest";
import app from "../src/app.js";

describe("Testes da API de Tarefas", () => {
  it("GET /api/tasks deve retornar status 200", async () => {
    const res = await request(app).get("/api/tasks");
    expect(res.statusCode).toBe(200);
  });
});
