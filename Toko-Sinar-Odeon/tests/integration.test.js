const request = require("supertest");
const app = require("../src/app");

describe("Integration Test - Endpoint Terproteksi", () => {
  let token;

  beforeAll(async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({
        username: "jeje",
        password: "ti24m"
      });

    token = res.body.token;
  });

  test("GET /api/produk dengan token valid", async () => {
    const res = await request(app)
      .get("/api/produk")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Data produk berhasil diakses");
  });
});
