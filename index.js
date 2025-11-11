const http = require("node:http");
const url = require("url");
const fs = require("fs");
const path = require("path");

// Create a local server to receive data from
const server = http.createServer((req, res) => {
  let pathname = req.url;
  console.log(pathname);
  // führendes / entfernen
  if (pathname.startsWith("/")) {
    pathname = pathname.slice(1);
  }

  // default index.html
  if (pathname === "") pathname = "index.html";
  const filePath = path.join(__dirname, "public", pathname);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      const errorPage = path.join(__dirname, "public", "404.html");
      fs.readFile(errorPage, (err404, data404) => {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end(err404 ? "404 not found" : data404);
      });
      return;
    }
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(data);
  });
});

server.listen(8080, () => {
  console.log("Server läuft auf http://localhost:8080");
});
