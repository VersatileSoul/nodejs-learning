const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  const baseURL = `http://${req.headers.host}`;
  const parsedUrl = new URL(req.url, baseURL);
  const pathName = parsedUrl.pathname;

  if (pathName === "/") {
    res.writeHead(200, {
      "Content-Type": "text/html",
    });
    res.end(
      "<h1>Welcome to NPM Introduction</h1><p>This server is running with Node.js and NPM!</p>"
    );
  } else if (pathName === "/package") {
    // Read and display package.json
    const packagePath = path.join(__dirname, "package.json");
    fs.readFile(packagePath, "utf-8", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Could not read package.json" }));
      } else {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(data);
      }
    });
  } else {
    res.writeHead(404, {
      "Content-Type": "text/html",
    });
    res.end("<h1>404 - Page not found</h1>");
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log("Visit http://localhost:3000 to see the home page");
  console.log("Visit http://localhost:3000/package to see package.json");
});
