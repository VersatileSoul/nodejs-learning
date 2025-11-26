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

// console result:
// Reading file...
// Will read file...
// Text data: Reading the File
// File read successfully
// File written successfully
