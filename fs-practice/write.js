const fs = require('fs');

fs.writeFile("notes.txt" , "I am learning Node.js File System Module.", "utf8", (err) => {
    if (err) {
        console.log("Error:", err);
        return;
    } 
    console.log("File created successfully!");
});