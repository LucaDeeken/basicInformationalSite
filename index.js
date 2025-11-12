// const http = require("node:http");
// const url = require("url");
// const fs = require("fs");
// const path = require("path");

// // Create a local server to receive data from
// const server = http.createServer((req, res) => {
//   let pathname = req.url;

//   // Removes / from path
//   if (pathname.startsWith("/")) {
//     pathname = pathname.slice(1);
//   }

//   // If the user keeps the URL empty, the index.html gets read
//   if (pathname === "") pathname = "index.html";

//   // Creates a pathName from the written URL
//   const filePath = path.join(__dirname, "public", pathname);

//   // Reads the written file.
//   // If the searchteam has no htmlFile, the 404.html page gets opened
//   fs.readFile(filePath, (err, data) => {
//     if (err) {
//       const errorPage = path.join(__dirname, "public", "404.html");
//       fs.readFile(errorPage, (err404, data404) => {
//         res.writeHead(404, { "Content-Type": "text/html" });
//         res.end(err404 ? "404 not found" : data404);
//       });
//       return;
//     }
//     res.writeHead(200, { "Content-Type": "text/html" });
//     res.end(data);
//   });
// });

// server.listen(8080, () => {
//   console.log("Server läuft auf http://localhost:8080");
// });

const express = require("express");
const app = express();
const path = require("path");

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
})

app.get("/:page", (req, res) => {
  let page = req.params.page; // z.B. "about" für /about
  if(!page.endsWith(".html")) {
    page += ".html";
  }
  res.sendFile(path.join(__dirname, "public", `${page}`), (error) => {
    if(error) {
      res.status(404).sendFile(path.join(__dirname, "public", "404.html"));
    }
  });
});

const PORT = 8080;

app.listen(PORT, (error) => {

  if(error) {
    throw error;
  }
})