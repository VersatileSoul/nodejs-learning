const http = require("http");

const server = http.createServer((req, res) => {
  // console.log(req);
  const pathName = req.url;

  if (pathName === "/") {
    res.end("This is the home page");
  } else if (pathName === "/about") {
    res.end("This is the about page");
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
