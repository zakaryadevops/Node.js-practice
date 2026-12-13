const fs = require('fs');

const operation = process.argv[2];

if (operation === 'create') {
    fs.writeFile(process.argv[3], "", 'utf8', (err) => {
        if (err) {
            console.log("Error:", err);
            return;
        }
        console.log("File created successfully!");
    });
} else if (operation === 'read') {
    fs.readFile(process.argv[3], 'utf8', (err, data) => {
        if (err) {
            console.log("Error:", err);
            return;
        }
        console.log(data);
    });
} else if (operation === 'append') {
    fs.appendFile(process.argv[3], process.argv[4], 'utf8', (err) => {
        if (err) {
            console.log("Error:", err);
            return;
        }
        console.log("Content appended successfully!");
    });
} else if (operation === 'delete') {
    fs.unlink(process.argv[3], (err) => {
        if (err) {
            console.log("Error:", err);
            return;
        }
        console.log("File deleted successfully!");
    });
}