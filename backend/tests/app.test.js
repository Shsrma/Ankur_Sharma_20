import request from "supertest";
import app from "../src/app.js";

describe("API", () => {
  it("reports that the server is running", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it("returns 404 for an unknown route", async () => {
    const res = await request(app).get("/does-not-exist");
    expect(res.status).toBe(404);
  });

  it("rejects an invalid contact form before it reaches the database", async () => {
    const res = await request(app)
      .post("/api/contact")
      .send({ name: "A", email: "not-an-email", message: "short" });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });
});
