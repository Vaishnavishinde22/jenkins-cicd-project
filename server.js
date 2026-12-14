
const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>My Jenkins CI/CD Project</title>
        </head>

        <body style="font-family: Arial; text-align: center; padding: 50px;">

            <h1>Welcome to My Jenkins CI/CD Project!</h1>

            <h2>Node.js Application</h2>

            <p>Successfully built and tested using Jenkins.</p>

            <p>Docker integration is ready.</p>

        </body>
        </html>
    `);
});

server.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
