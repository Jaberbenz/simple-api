const request = require("supertest");
const express = require("express");

// Configuration de l'app Express pour les tests
const app = express();
app.use(express.json());

// Route à tester
app.get("/to_uppercase/:text", (req, res) => {
  const text = req.params.text;
  const uppercased = toUpperCase(text);
  res.json({ original: text, uppercased });
});

function toUpperCase(text) {
  return text.toUpperCase();
}

// Tests
describe("GET /to_uppercase/:text", () => {
  it("devrait convertir le texte en majuscules", async () => {
    const response = await request(app)
      .get("/to_uppercase/hello")
      .expect(200);

    expect(response.body.original).toBe("hello");
    expect(response.body.uppercased).toBe("HELLO");
  });

  it("devrait gérer les textes avec espaces et caractères spéciaux", async () => {
    const response = await request(app)
      .get("/to_uppercase/hello%20world")
      .expect(200);

    expect(response.body.original).toBe("hello world");
    expect(response.body.uppercased).toBe("HELLO WORLD");
  });

  it("devrait fonctionner avec du texte vide", async () => {
    const response = await request(app)
      .get("/to_uppercase/")
      .expect(404);
  });

  it("devrait retourner une structure JSON valide", async () => {
    const response = await request(app)
      .get("/to_uppercase/test")
      .expect(200);

    expect(response.body).toHaveProperty("original");
    expect(response.body).toHaveProperty("uppercased");
  });
});
