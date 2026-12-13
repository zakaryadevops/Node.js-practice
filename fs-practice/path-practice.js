const path = require("path");

console.log("Current Working Directory:");
console.log(process.cwd());

console.log("----------------");

console.log("__dirname:");
console.log(__dirname);

console.log("----------------");

console.log("__filename:");
console.log(__filename);

console.log("----------------");

const filePath = path.join(__dirname, "message.txt");

console.log(filePath);