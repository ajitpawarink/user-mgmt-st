const request = require("supertest");
const Ajv = require("ajv");
const addFormats = require("ajv-formats");

const app = require("../../src/app");
const userSchema = require("../schemas/user.schema.json");
const testData = require("../data/users.data");

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

const validateUser = ajv.compile(userSchema);

let userId;

describe("User Management API", () => {

  // ========================
  // CREATE USER
  // ========================
  describe("POST /api/users", () => {

    test("should create a user with valid payload", async () => {
      const res = await request(app)
        .post("/api/users")
        .send(testData.validUser);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);

      const user = res.body.data;
      expect(validateUser(user)).toBe(true);

      userId = user.id;
    });

    test.each(testData.invalidUsers)(
      "should fail validation for invalid payload %o",
      async (payload) => {
        const res = await request(app)
          .post("/api/users")
          .send(payload);

        expect(res.status).toBe(400);
        expect(res.body.success).toBe(false);
      }
    );

  });

  // ========================
  // GET USERS
  // ========================
  describe("GET /api/users", () => {
    test("should get all users", async () => {
      const res = await request(app).get("/api/users");

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);
    });
  });

  describe("GET /api/users/:id", () => {
    test("should get user by id", async () => {
      const res = await request(app).get(`/api/users/${userId}`);

      expect(res.status).toBe(200);
      expect(validateUser(res.body.data)).toBe(true);
    });

    test("should return 404 for invalid id", async () => {
      const res = await request(app).get("/api/users/invalid-id");
      expect(res.status).toBe(404);
    });
  });

  // ========================
  // UPDATE USER
  // ========================
  describe("PUT /api/users/:id", () => {

    test.each(testData.updatePayloads)( "should update user with payload %o",
      async (payload) => {
        const res = await request(app)
          .put(`/api/users/${userId}`)
          .send(payload);

        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
      }
    );

    test.each(testData.invalidUpdatePayloads)( "should fail update with invalid password %o",
      async (payload) => {
        const res = await request(app)
          .put(`/api/users/${userId}`)
          .send(payload);

        expect(res.status).toBe(400);
        expect(res.body.success).toBe(false);
      }
    );

    test("should return 404 for non-existing user", async () => {
      const res = await request(app)
        .put("/api/users/non-existing-id")
        .send({ name: "XXX" });

      expect(res.status).toBe(404);
    });

    test("should return 400 if empty payload", async () => {
      const res = await request(app)
        .put(`/api/users/${userId}`)
        .send({});

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  // ========================
  // DELETE USER
  // ========================
  describe("DELETE /api/users/:id", () => {

    test("should delete user", async () => {
      const res = await request(app)
        .delete(`/api/users/${userId}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });

    test("should return 404 for already deleted user", async () => {
      const res = await request(app)
        .delete(`/api/users/${userId}`);

      expect(res.status).toBe(404);
    });
  });

});
