const http = require('node:http');
const url = require('url');
const fs = require('fs');


// Create a local server to receive data from
const server = http.createServer((req, res) => {

const path = url.parse(req.url).pathname;
console.log(path);

fs.readFile('index.html', (err, data) => {
    if (err) {
        res.writeHead(404);
        res.end ("data not found");
        return;
    }
    res.writeHead(200, {"Content-Type": "text/html"});
    res.end(data);
})


});

server.listen(8080, () => {
  console.log('Server läuft auf http://localhost:8080');
});


