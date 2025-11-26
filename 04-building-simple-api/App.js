const http = require("http");
const fs = require("fs");
const url = require("url");

const data = fs.readFileSync(`${__dirname}/data.json`, "utf-8");
const productData = JSON.parse(data);

const server = http.createServer((req, res) => {
  const pathName = req.url;
  if (pathName === "/") {
    res.writeHead(200, {
      "Content-Type": "text/html",
    });
    res.end("<h1>This is the home page</h1>");
  } else if (pathName === "/api") {
    // fs.readFile(`${__dirname}/data.json`, "utf-8", (err, data) => {
    //   if (err) {
    //     res.writeHead(500, {
    //       "Content-Type": "text/html",
    //     });
    //     res.end("Error reading file");
    //   }
    //   const productData = JSON.parse(data);
    //   res.writeHead(200, {
    //     "Content-Type": "application/json",
    //   });
    //   res.end(data);
    // });

    res.writeHead(200, {
      "Content-Type": "application/json",
    });
    res.end(data);
  } else {
    res.writeHead(404, {
      "Content-Type": "text/html",
    });
    res.end("<h1>404 - Page not found</h1>");
  }
});

server.listen(3000, () => {
  console.log("Listening to requests on http://localhost:3000");
});
