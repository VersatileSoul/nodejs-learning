# Parsing Variables from URL in Node.js

## Overview

This directory demonstrates how to extract and parse variables from URLs in Node.js using the modern **WHATWG URL API**. This includes:

- **Query Strings**: Parameters after `?` (e.g., `?name=John&age=30`)
- **URL Parameters**: Dynamic segments in the path (e.g., `/user/123`)
- **Combined**: Both query strings and URL parameters together

## Files in This Directory

- `App.js` - Server with examples of parsing query strings and URL parameters using modern URL API

## The Complete Code

### File: `App.js`

```javascript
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
```

## Understanding the Modern URL API

### Why Use WHATWG URL API?

**Old Way (Deprecated):**

```javascript
const url = require("url");
const parsedUrl = url.parse(req.url, true);
// ⚠️ Deprecated: Shows deprecation warning
```

**New Way (Modern):**

```javascript
const baseURL = `http://${req.headers.host}`;
const parsedUrl = new URL(req.url, baseURL);
// ✅ Modern, standardized, no warnings
```

**Benefits:**

- ✅ No deprecation warnings
- ✅ Standardized API (WHATWG standard)
- ✅ Better security
- ✅ More features and methods
- ✅ Works in both Node.js and browsers

### Creating a URL Object

```javascript
const baseURL = `http://${req.headers.host}`;
const parsedUrl = new URL(req.url, baseURL);
```

**Parameters:**

- `req.url`: The relative URL path (e.g., `/api?test=123`)
- `baseURL`: The base URL to resolve relative URLs (e.g., `http://localhost:3000`)

**Why baseURL is needed:**

- `req.url` is a relative path (starts with `/`)
- `URL` constructor needs an absolute URL
- We construct it from `req.headers.host` (e.g., `localhost:3000`)

### Accessing URL Components

```javascript
const parsedUrl = new URL(req.url, baseURL);

// Pathname (path without query string)
const pathName = parsedUrl.pathname; // "/api"

// Query parameters (URLSearchParams object)
const query = parsedUrl.searchParams; // URLSearchParams object

// Other useful properties
parsedUrl.href; // Full URL
parsedUrl.origin; // Protocol + host
parsedUrl.search; // Query string with "?"
parsedUrl.hash; // Hash fragment
```

## Working with Query Parameters

### URLSearchParams Object

The `searchParams` property returns a `URLSearchParams` object, not a plain JavaScript object.

**Example URL:** `http://localhost:3000/api?test=123&name=John`

```javascript
const query = parsedUrl.searchParams;

// Get a single parameter
const test = query.get("test"); // "123"

// Check if parameter exists
if (query.has("test")) {
  console.log("test parameter exists");
}

// Get all parameters as object
const allParams = Object.fromEntries(query);
// { test: "123", name: "John" }
```

### URLSearchParams Methods

#### `.get(name)`

Get the value of a query parameter:

```javascript
const name = query.get("name"); // "John"
const missing = query.get("missing"); // null (if not present)
```

#### `.has(name)`

Check if a parameter exists:

```javascript
if (query.has("name")) {
  console.log("name parameter exists");
}
```

#### `.getAll(name)`

Get all values for a parameter (useful for arrays):

```javascript
// URL: /api?tag=js&tag=node
const tags = query.getAll("tag"); // ["js", "node"]
```

#### `.keys()` and `.values()`

Iterate over parameters:

```javascript
// Get all keys
for (const key of query.keys()) {
  console.log(key);
}

// Get all values
for (const value of query.values()) {
  console.log(value);
}
```

#### `.entries()` or `for...of`

Iterate over key-value pairs:

```javascript
// Method 1: Using entries()
for (const [key, value] of query.entries()) {
  console.log(key, value);
}

// Method 2: Direct iteration
for (const [key, value] of query) {
  console.log(key, value);
}
```

#### Convert to Object

```javascript
// Convert URLSearchParams to plain object
const paramsObject = Object.fromEntries(query);
// { test: "123", name: "John" }
```

## Route Examples

### Route 1: Query String Parameters

**URL:** `http://localhost:3000/api?test=123&name=John`

**Code:**

```javascript
case "/api":
  const test = query.get("test"); // "123"
  const name = query.get("name"); // "John"
  const allParams = Object.fromEntries(query);
  // { test: "123", name: "John" }
```

**Response:**

```json
{
  "message": "API endpoint",
  "test": "123",
  "allQueryParams": {
    "test": "123",
    "name": "John"
  }
}
```

### Route 2: URL Parameters (Path Parameters)

**URL:** `http://localhost:3000/api/products/123`

**Code:**

```javascript
case "/api/products/123":
  // Hardcoded for now, but we can make it dynamic
```

**To make it dynamic:**

```javascript
if (pathName.startsWith("/api/products/")) {
  const productId = pathName.split("/")[3]; // "123"
  // Use productId
}
```

### Route 3: Combined (URL Parameter + Query String)

**URL:** `http://localhost:3000/api/products/123?category=electronics&sort=price`

**Code:**

```javascript
if (pathName.startsWith("/api/products/")) {
  const productId = pathName.split("/")[3]; // "123"
  const category = query.get("category"); // "electronics"
  const sort = query.get("sort"); // "price"
}
```

## Extracting URL Parameters from Path

### Single Parameter

```javascript
// URL: /user/123
if (pathName.startsWith("/user/")) {
  const userId = pathName.split("/")[2]; // "123"
}
```

**Breaking down `pathName.split("/")`:**

- Input: `"/user/123"`
- Split by `/`: `["", "user", "123"]`
- Index 0: `""` (empty string before first `/`)
- Index 1: `"user"`
- Index 2: `"123"` ← This is what we want

### Multiple Parameters

```javascript
// URL: /api/users/123/posts/456
if (pathName.startsWith("/api/users/") && pathName.includes("/posts/")) {
  const parts = pathName.split("/");
  // ["", "api", "users", "123", "posts", "456"]
  const userId = parts[3]; // "123"
  const postId = parts[5]; // "456"
}
```

### Using Array Destructuring

```javascript
// More elegant way
const [, , , userId, , postId] = pathName.split("/");
```

### Filter Empty Strings

```javascript
// More reliable approach
const parts = pathName.split("/").filter(Boolean);
// Removes empty strings: ["api", "users", "123", "posts", "456"]
const userId = parts[2]; // "123"
const postId = parts[4]; // "456"
```

## Testing the Routes

### 1. Query String Only

```bash
# Basic query string
curl "http://localhost:3000/api?test=123"

# Multiple parameters
curl "http://localhost:3000/api?test=123&name=John&age=30"

# Array parameters
curl "http://localhost:3000/api?tag=js&tag=node"
```

### 2. URL Parameter Only

```bash
# Single parameter
curl "http://localhost:3000/api/products/123"
```

### 3. Combined

```bash
# URL parameter + query string
curl "http://localhost:3000/api/products/123?category=electronics&sort=price"
```

## Common Patterns

### Pattern 1: Extract Single Query Parameter

```javascript
// URL: /api?name=John
const name = query.get("name") || "Guest";
```

### Pattern 2: Extract Multiple Query Parameters

```javascript
// URL: /api?name=John&age=30
const name = query.get("name");
const age = query.get("age");
const allParams = Object.fromEntries(query);
```

### Pattern 3: Extract URL Parameter

```javascript
// URL: /user/123
if (pathName.startsWith("/user/")) {
  const userId = pathName.split("/")[2];
}
```

### Pattern 4: Extract Multiple URL Parameters

```javascript
// URL: /api/users/123/posts/456
const parts = pathName.split("/").filter(Boolean);
const userId = parts[2];
const postId = parts[4];
```

### Pattern 5: Check if Parameter Exists

```javascript
if (query.has("category")) {
  const category = query.get("category");
  // Use category
} else {
  // Handle missing parameter
}
```

### Pattern 6: Convert Query to Object

```javascript
// Get all query parameters as object
const params = Object.fromEntries(query);
// Use params.name, params.age, etc.
```

## Best Practices

### 1. Always Use Modern URL API

```javascript
// ✅ Good - Modern API
const parsedUrl = new URL(req.url, baseURL);

// ⚠️ Avoid - Deprecated
const parsedUrl = url.parse(req.url, true);
```

### 2. Use `pathname` for Routing

```javascript
// ✅ Good - uses pathname (without query string)
if (pathName === "/api") {
}

// ⚠️ Avoid - includes query string
if (req.url === "/api") {
} // Won't match /api?test=123
```

### 3. Handle Missing Parameters

```javascript
// ✅ Good - provides default value
const name = query.get("name") || "Guest";

// ⚠️ Avoid - may be null
const name = query.get("name"); // Could be null
```

### 4. Validate Parameter Types

```javascript
// Convert string to number
const userId = parseInt(pathName.split("/")[2]);

// Check if valid number
if (isNaN(userId)) {
  res.writeHead(400, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Invalid user ID" }));
  return;
}
```

### 5. Use URLSearchParams Methods

```javascript
// ✅ Good - Use built-in methods
const value = query.get("param");
const exists = query.has("param");

// ⚠️ Avoid - Don't treat it like a plain object
const value = query.param; // Won't work
```

## Advanced Examples

### Example 1: Search with Filters

```javascript
// URL: /search?q=nodejs&category=tutorials&sort=date&limit=10
else if (pathName === "/search") {
  const searchQuery = query.get("q") || "";
  const category = query.get("category") || "all";
  const sort = query.get("sort") || "relevance";
  const limit = parseInt(query.get("limit")) || 10;

  // Use these parameters for search logic
  res.end(JSON.stringify({
    query: searchQuery,
    category: category,
    sort: sort,
    limit: limit
  }));
}
```

### Example 2: RESTful API Pattern

```javascript
// GET /api/products/123
// GET /api/products/123?include=reviews
else if (pathName.startsWith("/api/products/")) {
  const productId = pathName.split("/")[3];
  const includeReviews = query.get("include") === "reviews";

  // Fetch product data
  // Include reviews if requested
}
```

### Example 3: Pagination

```javascript
// URL: /api/posts?page=2&limit=20
else if (pathName === "/api/posts") {
  const page = parseInt(query.get("page")) || 1;
  const limit = parseInt(query.get("limit")) || 10;
  const offset = (page - 1) * limit;

  // Use page and limit for pagination
}
```

### Example 4: Array Parameters

```javascript
// URL: /api?tags=js&tags=node&tags=express
else if (pathName === "/api") {
  const tags = query.getAll("tags"); // ["js", "node", "express"]

  // Process array of tags
}
```

## Common Issues and Solutions

### Issue 1: Query Parameters are Strings

**Problem:**

```javascript
const age = query.get("age"); // "30" (string, not number)
```

**Solution:**

```javascript
const age = parseInt(query.get("age")) || 0; // Convert to number
```

### Issue 2: URL Parameters Include Query String

**Problem:**

```javascript
const path = req.url; // "/user/123?name=John" (includes query)
```

**Solution:**

```javascript
const parsedUrl = new URL(req.url, baseURL);
const path = parsedUrl.pathname; // "/user/123" (without query)
```

### Issue 3: Missing Parameters

**Problem:**

```javascript
const userId = pathName.split("/")[2]; // undefined if path is "/user/"
```

**Solution:**

```javascript
const parts = pathName.split("/").filter(Boolean); // Remove empty strings
const userId = parts[1]; // More reliable
```

### Issue 4: URLSearchParams is Not a Plain Object

**Problem:**

```javascript
const query = parsedUrl.searchParams;
console.log(query.test); // undefined (not a plain object)
```

**Solution:**

```javascript
const test = query.get("test"); // Use .get() method
// Or convert to object
const queryObj = Object.fromEntries(query);
console.log(queryObj.test); // Works now
```

## Old vs New API Comparison

| Feature          | Old (`url.parse()`)           | New (`URL` API)        |
| ---------------- | ----------------------------- | ---------------------- |
| **Status**       | ⚠️ Deprecated                 | ✅ Modern standard     |
| **Module**       | Requires `url` module         | Built-in global        |
| **Query Object** | Plain object (null prototype) | URLSearchParams object |
| **Access Query** | `query.name`                  | `query.get("name")`    |
| **Security**     | ⚠️ Security concerns          | ✅ More secure         |
| **Standard**     | Node.js specific              | WHATWG standard        |

## Summary

- **Modern URL API**: Use `new URL(req.url, baseURL)` instead of deprecated `url.parse()`
- **Query Strings**: Use `parsedUrl.searchParams` (URLSearchParams object)
- **Access Query**: Use `.get()` method: `query.get("param")`
- **URL Parameters**: Use `pathName.split("/")` to extract segments from the path
- **Combined**: Parse both `pathname` and `searchParams` to get all parameters
- **Convert to Object**: Use `Object.fromEntries(query)` if you need a plain object
- **Always validate**: Check if parameters exist and convert types when needed

---

**Happy Coding! 🔗**
