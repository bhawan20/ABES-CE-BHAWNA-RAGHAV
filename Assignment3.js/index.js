
const http = require("http");
const fs = require("fs");

// Read all pages
const home = fs.readFileSync("./Home.html");
const login = fs.readFileSync("./login.html");
const course = fs.readFileSync("./course.html");

const myserver = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");

    if (req.url === "/Home.html") {
        res.end(home);
    }
    else if (req.url === "/login.html") {
        res.end(login);
    }
    else if (req.url === "/Course.html") {
        res.end(course);
    }
    else {
        res.end("<h1>404 Page Not Found</h1>");
    }
});

myserver.listen(1000, () =>
    console.log("Server is running on port 1000")
);
