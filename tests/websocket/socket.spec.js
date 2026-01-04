const request = require("supertest");
const ioClient = require("socket.io-client");
const app = require("../../src/app");
const http = require("http");
const { initSocket } = require("../../src/websocket/socket");

let server;
let socket;
let port;

beforeAll((done) => {
  server = http.createServer(app);
  initSocket(server);

  server.listen(() => {
    port = server.address().port;

    socket = ioClient(`http://localhost:${port}`, {
      transports: ["websocket"],
      forceNew: true
    });

    socket.on("connect", done);
  });
});

afterAll((done) => {
  if (socket.connected) {
    socket.once("disconnect", () => {
      server.close(done);
    });
    socket.disconnect();
  } else {
    server.close(done);
  }
});

describe("WebSocket Events", () => {

  test("should emit user.created event", (done) => {
    const payload = {
      name: "Socket User",
      email: "socket@test.com",
      age: 30,
      password: "Abcd1234!" // must match schema
    };

    socket.once("user.created", (data) => {
      try {
        expect(data.email).toBe(payload.email);
        expect(data.id).toBeDefined();
        done();
      } catch (err) {
        done(err);
      }
    });

    request(server)
      .post("/api/users")
      .send(payload)
      .expect(201)
      .end(() => {});
  });

  test("should emit order.status.changed event", (done) => {
  socket.once("order.status.changed", (data) => {
    try {
      expect(data.orderId).toBe("ORD123");
      expect(data.status).toBe("SHIPPED");
      done();
    } catch (err) {
      done(err);
    }
  });

  const { emitEvent } = require("../../src/websocket/socket");
  emitEvent("order.status.changed", {
    orderId: "ORD123",
    status: "SHIPPED"
  });

});


});
