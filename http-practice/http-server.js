const http = require("http");

const server = http.createServer((req, res) => {

    if (req.url === "/") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/plain");
        res.end("Welcome to my server");
    }

    else if (req.url === "/user") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");

        res.end(JSON.stringify({
            name: "Zakarya",
            role: "Student"
        }));
    }

    else {
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/plain");
        res.end("404 - Page Not Found");
    }

});

server.listen(3000, () => {
    console.log("Server running on port http://localhost:3000");
});