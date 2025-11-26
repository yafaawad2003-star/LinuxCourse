const http = require("http");

const server = http.createServer((req, res) => {
    const responseObject = {
        message: "Hello from Linux server",
        timestamp: new Date().toISOString(),
        random: Math.floor(Math.random() * 100) + 1
    };

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(responseObject, null, 2));
});

server.listen(3000, () => {
    console.log("SERVER_1 is running on port 3000");
});
