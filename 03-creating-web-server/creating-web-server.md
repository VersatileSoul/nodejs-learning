# Creating a Web Server in Node.js

## Overview

Node.js provides a built-in `http` module that allows you to create web servers without any external dependencies. This module enables you to build HTTP servers that can handle requests and send responses.

## Files in This Directory

- `App.js` - HTTP server with routing example

## The HTTP Module

To create a web server, you need to require the `http` module:

```javascript
const http = require("http");
```

## Web Server with Routing Example

### File: `App.js`

```javascript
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
```

## How It Works

### 1. Require the HTTP Module

```javascript
const http = require("http");
```

- Imports Node.js's built-in HTTP module
- Provides functionality to create HTTP servers and make HTTP requests

### 2. Create the Server

```javascript
const server = http.createServer((req, res) => {
  // Request handler
});
```

**Parameters:**

- `req` (Request object): Contains information about the incoming HTTP request

  - `req.url`: The URL path requested (e.g., "/", "/about")
  - `req.method`: HTTP method (GET, POST, etc.)
  - `req.headers`: Request headers
  - `req.body`: Request body (for POST requests)

- `res` (Response object): Used to send a response back to the client
  - `res.write()`: Write data to the response
  - `res.end()`: End the response and send it
  - `res.writeHead()`: Set status code and headers in one call
  - `res.statusCode`: Set the HTTP status code
  - `res.setHeader()`: Set response headers

### 3. Extract the URL Path

```javascript
const pathName = req.url;
```

- Stores the requested URL path in a variable for easier use
- `req.url` contains the path portion of the URL (e.g., "/", "/about", "/contact")

### 4. Handle Different Routes

The server uses conditional statements to handle different routes:

#### Home Route ("/")

```javascript
if (pathName === "/") {
  res.end("This is the home page");
}
```

- When user visits the root URL (`http://localhost:3000/`)
- Sends "This is the home page" as the response
- Default status code is 200 (OK)

#### About Route ("/about")

```javascript
else if (pathName === "/about") {
  res.end("This is the about page");
}
```

- When user visits `/about` (`http://localhost:3000/about`)
- Sends "This is the about page" as the response
- Default status code is 200 (OK)

#### 404 - Page Not Found

```javascript
else {
  res.writeHead(404, {
    "Content-Type": "text/html",
  });
  res.end("<h1>404 - Page not found</h1>");
}
```

- Handles any route that doesn't match "/" or "/about"
- Uses `res.writeHead()` to set both status code (404) and headers
- Sets `Content-Type` header to `text/html` to render HTML properly
- Sends an HTML response with a styled heading

### 5. Start Listening

```javascript
server.listen(3000, () => {
  console.log("Listening to requests on http://localhost:3000");
});
```

**Parameters:**

- `3000`: Port number (can be any available port)
- Callback function: Executes when the server starts listening

## Running the Server

1. Navigate to the directory:

   ```bash
   cd 03-Creating-web-server
   ```

2. Run the server:

   ```bash
   node App.js
   ```

3. You should see:

   ```
   Listening to requests on http://localhost:3000
   ```

4. Test different routes in your browser:
   - **Home page**: `http://localhost:3000/` → "This is the home page"
   - **About page**: `http://localhost:3000/about` → "This is the about page"
   - **Invalid route**: `http://localhost:3000/anything` → "404 - Page not found" (as HTML heading)

## Understanding the Request Object

When you access the server, the `req` object contains useful information:

```javascript
const server = http.createServer((req, res) => {
  console.log("URL:", req.url); // e.g., "/" or "/about"
  console.log("Method:", req.method); // e.g., "GET", "POST"
  console.log("Headers:", req.headers); // Request headers
});
```

**Example Output:**

```
URL: /
Method: GET
Headers: {
  host: 'localhost:3000',
  connection: 'keep-alive',
  'user-agent': 'Mozilla/5.0...',
  ...
}
```

## Key Concepts

### HTTP Server Lifecycle

1. **Create Server**: `http.createServer()` creates a server instance
2. **Request Handler**: Callback function handles each incoming request
3. **Listen**: `server.listen()` starts the server on a specific port
4. **Handle Requests**: Server processes requests and sends responses
5. **Keep Running**: Server continues to listen until stopped (Ctrl+C)

### Request-Response Cycle

```
Client (Browser) → HTTP Request → Server
                                    ↓
                              Process Request
                                    ↓
Client (Browser) ← HTTP Response ← Server
```

### Port Numbers

- **Port**: A number that identifies a specific process or service
- **Common Ports**:
  - `3000`: Often used for development
  - `8000`: Alternative development port
  - `80`: Default HTTP port (requires admin privileges)
  - `443`: Default HTTPS port

### Localhost

- `localhost`: Refers to your own computer
- `127.0.0.1`: IP address equivalent of localhost
- Used for local development and testing

## Response Methods

### `res.end()`

Ends the response and sends it to the client:

```javascript
res.end("Hello World"); // Sends text
res.end(); // Sends empty response
```

**Note:** Must be called to send the response. Can include data to send.

### `res.write()`

Writes data to the response without ending it:

```javascript
res.write("Hello ");
res.write("World");
res.end(); // Must call end() to send the response
```

**Note:** Can be called multiple times, but must call `res.end()` to actually send the response.

### `res.writeHead()`

Sets status code and headers in one call (used in the 404 handler):

```javascript
res.writeHead(404, {
  "Content-Type": "text/html",
});
```

**Parameters:**

- Status code (number): HTTP status code (200, 404, 500, etc.)
- Headers (object): Object containing header key-value pairs

**Example:**

```javascript
res.writeHead(200, {
  "Content-Type": "text/html",
  "X-Custom-Header": "value",
});
```

### Setting Status Codes Separately

```javascript
res.statusCode = 200; // OK
res.statusCode = 404; // Not Found
res.statusCode = 500; // Internal Server Error
```

### Setting Headers Separately

```javascript
res.setHeader("Content-Type", "text/html");
res.setHeader("Content-Type", "application/json");
```

**Note:** `res.writeHead()` must be called before `res.write()` or `res.end()`. If you use `res.write()` or `res.end()` first, headers are sent automatically.

## Common HTTP Status Codes

| Code | Name                  | Description                   |
| ---- | --------------------- | ----------------------------- |
| 200  | OK                    | Request successful            |
| 201  | Created               | Resource created successfully |
| 404  | Not Found             | Resource not found            |
| 500  | Internal Server Error | Server error                  |
| 400  | Bad Request           | Invalid request               |

## Stopping the Server

To stop the server:

- Press `Ctrl + C` in the terminal
- Or close the terminal window

## Best Practices

### 1. Use `const` for HTTP Module

```javascript
const http = require("http"); // ✅ Good
http = require("http"); // ⚠️ Avoid (creates global variable)
```

### 2. Handle Different Routes

Store the URL in a variable for cleaner code:

```javascript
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
```

**Benefits:**

- Cleaner, more readable code
- Easier to maintain
- Can reuse the variable if needed

### 3. Set Appropriate Headers

```javascript
res.setHeader("Content-Type", "text/html; charset=utf-8");
```

### 4. Handle Errors

```javascript
server.on("error", (err) => {
  console.error("Server error:", err);
});
```

### 5. Use Environment Variables for Port

```javascript
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

## Testing the Server

### Using Browser

1. Start the server
2. Open browser
3. Test different routes:
   - **Home**: `http://localhost:3000/`
   - **About**: `http://localhost:3000/about`
   - **404 Test**: `http://localhost:3000/invalid-route`

### Using curl (Command Line)

```bash
# Test home page
curl http://localhost:3000/

# Test about page
curl http://localhost:3000/about

# Test 404 page
curl http://localhost:3000/invalid
```

### Using Postman

1. Create a new GET request
2. Test different URLs:
   - `http://localhost:3000/`
   - `http://localhost:3000/about`
   - `http://localhost:3000/any-other-path` (should return 404)
3. Send request and check the response

## Next Steps

After understanding basic HTTP servers, you can:

1. **Handle Different HTTP Methods**: GET, POST, PUT, DELETE
2. **Parse Request Bodies**: Handle form data, JSON
3. **Use Frameworks**: Express.js, Fastify, Koa.js
4. **Add Middleware**: Request logging, authentication
5. **Serve Static Files**: HTML, CSS, JavaScript files
6. **Create REST APIs**: Build API endpoints

## Summary

- **HTTP Module**: Built-in module for creating web servers
- **createServer()**: Creates a server instance with a request handler
- **Request Object (`req`)**: Contains information about the incoming request
  - `req.url`: The URL path requested
- **Response Object (`res`)**: Used to send responses back to clients
  - `res.end()`: Ends and sends the response
  - `res.writeHead()`: Sets status code and headers in one call
- **Routing**: Handle different URL paths using conditional statements
- **Error Handling**: Use 404 status code for invalid routes
- **listen()**: Starts the server on a specific port
- **Port**: Number that identifies the server process (3000 in this example)
- **localhost**: Your own computer (127.0.0.1)

---

**Happy Coding! 🌐**
