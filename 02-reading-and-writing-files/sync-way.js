const fs = require("fs");
const { text } = require("stream/consumers");

// Reading a file
console.log("Reading file...");
const textIn = fs.readFileSync("./input.txt", "utf-8");

console.log(`textIn: ${textIn}`);

// Writing to a file
const textOut = `This is what we know what is inside the file \nText data: ${textIn}`;
fs.writeFileSync("./sync-output.txt", textOut);
console.log("File Written!");

// console result:
// Reading file...
// textIn: Reading the File
// File Written!
