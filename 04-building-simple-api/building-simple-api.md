# Building a Simple API in Node.js

## Overview

This directory demonstrates how to build a simple REST API using Node.js's built-in `http` module. The API serves JSON data from a file and handles different routes, including a dedicated API endpoint.

## Files in This Directory

- `App.js` - Simple API server with JSON data endpoint
- `data.json` - JSON data file containing product information

## The Complete Code

### File: `App.js`

```javascript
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
```

### File: `data.json`

```json
{
  "products": [
    {
      "name": "Product 1",
      "price": 100,
      "description": "This is the first product",
      "image": "https://via.placeholder.com/150",
      "rating": {
        "stars": 4.5,
        "count": 100
      },
      "category": "Electronics",
      "stock": 100,
      "brand": "Brand 1",
      "color": "Red",
      "size": "M",
      "material": "Leather",
      "style": "Casual",
      "type": "Shirt"
    },
    {
      "name": "Product 2",
      "price": 200,
      "description": "This is the second product",
      "image": "https://via.placeholder.com/150",
      "rating": {
        "stars": 4.5,
        "count": 100
      },
      "category": "Electronics",
      "stock": 100,
      "brand": "Brand 2",
      "color": "Blue",
      "size": "L",
      "material": "Cotton",
      "style": "Formal",
      "type": "T-Shirt"
    }
  ]
}
```

## How It Works

### 1. Import Required Modules

```javascript
const http = require("http");
const fs = require("fs");
const url = require("url");
```

- **`http`**: Creates the HTTP server
- **`fs`**: Reads the JSON data file
- **`url`**: Parses URLs (imported but can be used for more advanced routing)

### 2. Load Data at Startup

```javascript
const data = fs.readFileSync(`${__dirname}/data.json`, "utf-8");
const productData = JSON.parse(data);
```

**Key Points:**

- **`__dirname`**: Node.js global variable that contains the directory path of the current module
- **`fs.readFileSync()`**: Synchronously reads the JSON file at server startup
- **`JSON.parse()`**: Converts the JSON string into a JavaScript object
- **Why at startup?**: Data is loaded once when the server starts, not on every request (more efficient)

**Benefits of Loading Data at Startup:**

- ✅ Faster response times (no file I/O on each request)
- ✅ Data is cached in memory
- ✅ Better performance for frequently accessed data

### 3. Create the Server

```javascript
const server = http.createServer((req, res) => {
  const pathName = req.url;
  // Route handling
});
```

### 4. Handle Routes

#### Home Route ("/")

```javascript
if (pathName === "/") {
  res.writeHead(200, {
    "Content-Type": "text/html",
  });
  res.end("<h1>This is the home page</h1>");
}
```

- Returns HTML content
- Sets `Content-Type` to `text/html`
- Status code: 200 (OK)

#### API Route ("/api")

```javascript
else if (pathName === "/api") {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });
  res.end(data);
}
```

**Important Points:**

- **`Content-Type: application/json`**: Tells the client that the response is JSON
- **`res.end(data)`**: Sends the raw JSON string (already loaded from file)
- **Status code**: 200 (OK)
- This is the **API endpoint** that returns JSON data

#### 404 Route (Not Found)

```javascript
else {
  res.writeHead(404, {
    "Content-Type": "text/html",
  });
  res.end("<h1>404 - Page not found</h1>");
}
```

- Handles any route that doesn't match "/" or "/api"
- Returns 404 status code
- Sends HTML error message

### 5. Start the Server

```javascript
server.listen(3000, () => {
  console.log("Listening to requests on http://localhost:3000");
});
```

## Understanding `__dirname`

`__dirname` is a Node.js global variable that contains the absolute path of the directory containing the currently executing file.

**Example:**
```javascript
console.log(__dirname);
// Output: F:\MERN\Node.js\Day-01 Learning\04-Building-simple-api
```

**Why use it?**
- Makes file paths relative to your script's location
- Works regardless of where you run the script from
- More reliable than relative paths like `"./data.json"`

**Alternative:**
```javascript
// Without __dirname (relative path)
fs.readFileSync("./data.json", "utf-8");

// With __dirname (absolute path)
fs.readFileSync(`${__dirname}/data.json`, "utf-8");
```

## API Endpoint Details

### Endpoint: `/api`

**Method:** GET

**Response:**
- **Status Code:** 200
- **Content-Type:** `application/json`
- **Body:** JSON data from `data.json`

**Example Request:**
```bash
curl http://localhost:3000/api
```

**Example Response:**
```json
{
  "products": [
    {
      "name": "Product 1",
      "price": 100,
      "description": "This is the first product",
      ...
    },
    {
      "name": "Product 2",
      "price": 200,
      "description": "This is the second product",
      ...
    }
  ]
}
```

## Running the API

1. Navigate to the directory:

   ```bash
   cd 04-Building-simple-api
   ```

2. Run the server:

   ```bash
   node App.js
   ```

3. You should see:

   ```
   Listening to requests on http://localhost:3000
   ```

4. Test the endpoints:

   - **Home page**: `http://localhost:3000/`
   - **API endpoint**: `http://localhost:3000/api`
   - **Invalid route**: `http://localhost:3000/invalid` (returns 404)

## Testing the API

### Using Browser

1. Open your browser
2. Navigate to `http://localhost:3000/api`
3. You should see the JSON data displayed (browser may format it nicely)

### Using curl

```bash
# Get API data
curl http://localhost:3000/api

# Get formatted output
curl http://localhost:3000/api | json_pp
```

### Using Postman

1. Create a new GET request
2. Enter URL: `http://localhost:3000/api`
3. Send request
4. View the JSON response in the response body

### Using JavaScript (Fetch API)

```javascript
fetch("http://localhost:3000/api")
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.error("Error:", error));
```

## Alternative: Asynchronous File Reading

The code includes commented-out code showing an asynchronous approach:

```javascript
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
```

### Synchronous vs Asynchronous Approach

**Current Approach (Synchronous at Startup):**

```javascript
// Load once at startup
const data = fs.readFileSync(`${__dirname}/data.json`, "utf-8");

// Use in route handler
res.end(data);
```

**Advantages:**
- ✅ Fast response times (data already in memory)
- ✅ No file I/O on each request
- ✅ Simple and straightforward

**Disadvantages:**
- ⚠️ Data is static (changes require server restart)
- ⚠️ Uses more memory (data always loaded)

**Alternative Approach (Asynchronous per Request):**

```javascript
// Read file on each request
fs.readFile(`${__dirname}/data.json`, "utf-8", (err, data) => {
  if (err) {
    // Handle error
  }
  res.end(data);
});
```

**Advantages:**
- ✅ Always serves latest data (no restart needed)
- ✅ Uses less memory (data loaded only when needed)

**Disadvantages:**
- ⚠️ Slower response times (file I/O on each request)
- ⚠️ More complex error handling

**When to use each:**

- **Synchronous at startup**: Static data that doesn't change often
- **Asynchronous per request**: Dynamic data that changes frequently

## Key Concepts

### REST API

- **REST**: Representational State Transfer
- **API**: Application Programming Interface
- **Endpoint**: A specific URL that provides data or functionality
- **JSON**: JavaScript Object Notation - common data format for APIs

### Content-Type Headers

Different content types for different responses:

- **`text/html`**: HTML content (for web pages)
- **`application/json`**: JSON data (for APIs)
- **`text/plain`**: Plain text

Setting the correct `Content-Type` is important so clients know how to interpret the response.

### JSON Data Structure

The `data.json` file contains:

- **Root object**: Contains a `products` array
- **Product objects**: Each product has multiple properties
- **Nested objects**: Like `rating` with `stars` and `count`

## Best Practices

### 1. Use `__dirname` for File Paths

```javascript
// ✅ Good
fs.readFileSync(`${__dirname}/data.json`, "utf-8");

// ⚠️ Avoid (relative paths can break)
fs.readFileSync("./data.json", "utf-8");
```

### 2. Set Correct Content-Type

```javascript
// For JSON responses
res.writeHead(200, {
  "Content-Type": "application/json",
});

// For HTML responses
res.writeHead(200, {
  "Content-Type": "text/html",
});
```

### 3. Handle Errors

```javascript
try {
  const data = fs.readFileSync(`${__dirname}/data.json`, "utf-8");
} catch (err) {
  console.error("Error reading file:", err);
  // Handle error appropriately
}
```

### 4. Parse JSON Safely

```javascript
try {
  const productData = JSON.parse(data);
} catch (err) {
  console.error("Error parsing JSON:", err);
  // Handle invalid JSON
}
```

### 5. Use Environment Variables for Port

```javascript
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Listening to requests on http://localhost:${PORT}`);
});
```

## Extending the API

### Add More Endpoints

```javascript
else if (pathName === "/api/products") {
  res.writeHead(200, {
    "Content-Type": "application/json",
  });
  res.end(JSON.stringify(productData.products));
} else if (pathName === "/api/product/1") {
  // Return specific product
  const product = productData.products[0];
  res.writeHead(200, {
    "Content-Type": "application/json",
  });
  res.end(JSON.stringify(product));
}
```

### Query Parameters

You can use the `url` module (already imported) to parse query parameters:

```javascript
const parsedUrl = url.parse(req.url, true);
const query = parsedUrl.query;

// Example: /api?limit=1
if (query.limit) {
  const limited = productData.products.slice(0, parseInt(query.limit));
  res.end(JSON.stringify({ products: limited }));
}
```

## Summary

- **API Endpoint**: `/api` returns JSON data
- **Data Loading**: JSON file loaded synchronously at server startup
- **Content-Type**: Set to `application/json` for API responses
- **`__dirname`**: Used for reliable file paths
- **Routes**: Home page ("/"), API endpoint ("/api"), and 404 handler
- **JSON**: Data stored in `data.json` and served as JSON response

---

**Happy Coding! 🚀**

