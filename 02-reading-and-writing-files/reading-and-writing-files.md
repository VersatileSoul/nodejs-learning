# Reading and Writing Files in Node.js

## Overview

This directory demonstrates how to read and write files in Node.js using the built-in `fs` (File System) module. It includes examples of both synchronous (blocking) and asynchronous (non-blocking) file operations.

## Files in This Directory

- `sync-way.js` - Demonstrates synchronous file operations
- `async-way.js` - Demonstrates asynchronous file operations
- `input.txt` - Input file used by both examples
- `sync-output.txt` - Output file created by `sync-way.js`
- `async-output.txt` - Output file created by `async-way.js`

## Synchronous File Operations

### File: `sync-way.js`

This example demonstrates **synchronous** (blocking) file operations using `readFileSync()` and `writeFileSync()`.

```javascript
const fs = require("fs");
const { text } = require("stream/consumers");

// Reading a file
const textIn = fs.readFileSync("./input.txt", "utf-8");

console.log(`textIn: ${textIn}`);

// Writing to a file
const textOut = `This is what we know what is inside the file \nText data: ${textIn}`;
fs.writeFileSync("./sync-output.txt", textOut);
console.log("File Written!");
```

### How It Works

1. **Reading**: `fs.readFileSync("./input.txt", "utf-8")` reads the entire file synchronously

   - Blocks execution until the file is completely read
   - Returns the file content as a string (due to `"utf-8"` encoding)
   - Stores the result in `textIn`

2. **Writing**: `fs.writeFileSync("./sync-output.txt", textOut)` writes data to a file synchronously
   - Blocks execution until the file is completely written
   - Creates the file if it doesn't exist
   - Replaces the entire file content if it already exists

### Characteristics of Synchronous Operations

- ✅ **Simple**: Easy to understand and use
- ✅ **Straightforward**: Code executes line by line
- ⚠️ **Blocking**: Blocks the main thread until operation completes
- ⚠️ **Not Scalable**: Can slow down applications with multiple users/requests

### Running the Example

```bash
node sync-way.js
```

**Output:**

```
textIn: Reading the File
File Written!
```

**Result:** Creates `sync-output.txt` with the content:

```
This is what we know what is inside the file
Text data: Reading the File
```

## Asynchronous File Operations

### File: `async-way.js`

This example demonstrates **asynchronous** (non-blocking) file operations using `readFile()` and `writeFile()` with callbacks.

```javascript
const fs = require("fs");

console.log("Reading file...");
fs.readFile("./input.txt", "utf-8", (err, data) => {
  if (err) {
    console.log(err);
    return;
  } else {
    console.log(`Text data: ${data}`);
    const textOut = `This is what we know what is inside the file \nText data: ${data}`;
    fs.writeFile("./async-output.txt", textOut, (err) => {
      if (err) console.log(err);
      else {
        console.log("File written successfully");
      }
    });
    console.log("File read successfully");
  }
});
console.log("Will read file...");
```

### How It Works

1. **Reading**: `fs.readFile("./input.txt", "utf-8", callback)` reads the file asynchronously

   - Does NOT block execution
   - Uses a callback function to handle the result
   - Callback receives `(err, data)` - error first, then data

2. **Writing**: `fs.writeFile("./async-output.txt", textOut, callback)` writes data asynchronously
   - Does NOT block execution
   - Uses a callback function to handle completion
   - Callback receives `(err)` - error if something went wrong

### Understanding the Execution Order

Notice the console.log statements and their execution order:

```javascript
console.log("Reading file...");           // Executes FIRST
fs.readFile(..., (err, data) => {        // Starts reading (non-blocking)
  // ... callback executes LATER
  console.log("File read successfully");  // Executes AFTER file is read
});
console.log("Will read file...");         // Executes SECOND (immediately)
```

**Output Order:**

```
Reading file...
Will read file...
Text data: Reading the File
File read successfully
File written successfully
```

### Characteristics of Asynchronous Operations

- ✅ **Non-blocking**: Doesn't block the main thread
- ✅ **Scalable**: Can handle multiple operations concurrently
- ✅ **Efficient**: Better for production applications
- ⚠️ **Callback-based**: Requires understanding of callbacks
- ⚠️ **Error handling**: Must check for errors in callbacks

### Running the Example

```bash
node async-way.js
```

**Output:**

```
Reading file...
Will read file...
Text data: Reading the File
File read successfully
File written successfully
```

**Result:** Creates `async-output.txt` with the content:

```
This is what we know what is inside the file
Text data: Reading the File
```

## Key Differences: Synchronous vs Asynchronous

### Synchronous (`*Sync` methods)

| Aspect             | Description                                         |
| ------------------ | --------------------------------------------------- |
| **Execution**      | Blocks until operation completes                    |
| **Thread**         | Blocks the main thread                              |
| **Use Case**       | Simple scripts, initialization, one-time operations |
| **Error Handling** | Try-catch blocks                                    |
| **Code Flow**      | Linear, easy to follow                              |

### Asynchronous (Callback-based methods)

| Aspect             | Description                                              |
| ------------------ | -------------------------------------------------------- |
| **Execution**      | Non-blocking, continues immediately                      |
| **Thread**         | Doesn't block the main thread                            |
| **Use Case**       | Web servers, APIs, production applications               |
| **Error Handling** | Error-first callbacks                                    |
| **Code Flow**      | Callback-based, requires understanding of async patterns |

## Why Asynchronous Matters

### The Problem with Synchronous Operations

Imagine a web server handling multiple users:

**Synchronous Approach:**

```
User 1 requests file → Server reads file (blocks) → User 1 gets response
User 2 requests file → Waits... → Waits... → Finally gets response
User 3 requests file → Waits... → Waits... → Finally gets response
```

**Asynchronous Approach:**

```
User 1 requests file → Server starts reading (non-blocking) → Continues
User 2 requests file → Server starts reading (non-blocking) → Continues
User 3 requests file → Server starts reading (non-blocking) → Continues
All users get responses as files are read
```

### Node.js Architecture

- **Single-threaded**: Uses one main thread
- **Event-driven**: Uses an event loop to manage operations
- **Non-blocking I/O**: I/O operations don't block the thread
- **Callbacks**: Used to handle asynchronous results

## Best Practices

### 1. Always Handle Errors

**Synchronous:**

```javascript
try {
  const data = fs.readFileSync("./input.txt", "utf-8");
} catch (err) {
  console.error("Error:", err);
}
```

**Asynchronous:**

```javascript
fs.readFile("./input.txt", "utf-8", (err, data) => {
  if (err) {
    console.error("Error:", err);
    return;
  }
  // Process data
});
```

### 2. Choose the Right Method

- **Use Synchronous** for:

  - Simple scripts
  - Command-line tools
  - Application initialization
  - One-time operations

- **Use Asynchronous** for:
  - Web servers
  - APIs
  - Production applications
  - Handling multiple requests

### 3. Specify Encoding

Always specify encoding for text files:

```javascript
fs.readFile("./file.txt", "utf-8", callback); // ✅ Good
fs.readFile("./file.txt", callback); // ⚠️ Returns Buffer
```

## Summary

- **Synchronous methods** (`readFileSync`, `writeFileSync`): Block execution, simple to use
- **Asynchronous methods** (`readFile`, `writeFile`): Non-blocking, better for scalability
- **Callbacks**: Used to handle asynchronous results (error-first pattern)
- **Production**: Prefer asynchronous methods for production applications
- **Error handling**: Always handle errors in both approaches

---

**Happy Coding! 📁**
