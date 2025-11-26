const http = require("http");
const { exec } = require("child_process");

const server = http.createServer((req, res) => {
    const requestTime = new Date().toISOString();

    exec("hostname && uptime && lsb_release -d", (error, stdout, stderr) => {
        const responseObject = {
            output: stdout.trim(),   // הפלט של הפקודה
            error: stderr.trim(),    // שגיאות אם יש
            timestamp: requestTime   // הזמן שבו התקבלה הבקשה
        };

        res.writeHead(error ? 500 : 200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(responseObject, null, 2));
    });
});

server.listen(4000, () => {
    console.log("SERVER_2 is running on port 4000");
});

