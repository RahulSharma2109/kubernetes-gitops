const http = require("http");

http.createServer((req, res) => {
  res.end("GitOps App Running Successfully!");
}).listen(3000);