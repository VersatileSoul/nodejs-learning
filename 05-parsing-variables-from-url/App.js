const http = require("http");

const server = http.createServer((req, res) => {
  // Use modern WHATWG URL API instead of deprecated url.parse()
  const baseURL = `http://${req.headers.host}`;
  const parsedUrl = new URL(req.url, baseURL);

  const pathName = parsedUrl.pathname; // Get pathname
  const query = parsedUrl.searchParams; // Get query parameters (URLSearchParams object)

  console.log("Full URL:", req.url);
  console.log("Pathname:", pathName);
  console.log("Query params:", query);
  console.log("Query as object:", Object.fromEntries(query));

  switch (pathName) {
    case "/":
      res.writeHead(200, {
        "Content-Type": "text/html",
      });
      res.end("<h1>This is the home page</h1>");
      break;
    case "/api":
      res.writeHead(200, {
        "Content-Type": "application/json",
      });
      // Access query parameters using .get() method
      const response = {
        message: "API endpoint",
        test: query.get("test") || "No test parameter",
        // Convert URLSearchParams to object
        allQueryParams: Object.fromEntries(query),
      };
      res.end(JSON.stringify(response, null, 2));
      break;
    case "/api/products/123":
      res.writeHead(200, {
        "Content-Type": "application/json",
      });
      res.end("<h1>This is the product page for product 123</h1>");
      break;
    default:
      res.writeHead(404, {
        "Content-Type": "text/html",
      });
      res.end("<h1>404 - Page not found</h1>");
  }
});

server.listen(3000, () => {
  console.log("Listening to requests on http://localhost:3000");
});
