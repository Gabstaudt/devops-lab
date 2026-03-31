const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  const log = `[${new Date().toISOString()}] ${req.method} ${req.url}\n`;
  console.log(log);
  fs.appendFileSync("app.log", log);
  res.end("DevOps Lab rodando!");
});

server.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});