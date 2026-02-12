const request = require("supertest");
const app = require("../src/app");

describe("Negative Test - Endpoint Terproteksi", () => {
  test("GET /api/produk tanpa token", async () => {
    const res = await request(app).get("/api/produk");

    expect(res.statusCode).toBe(401);
    expect(res.body.message).toBe("Token tidak ditemukan");
  });
});
