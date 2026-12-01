const jsonServer = require("json-server");

const server = jsonServer.create();
const router = jsonServer.router("db.json");

server.use(jsonServer.defaults());   // enables CORS, logging
server.use(router);

const port = process.env.PORT || 3000;
server.listen(port, "0.0.0.0", () => {
  console.log(`json-server running on port ${port}`);
});