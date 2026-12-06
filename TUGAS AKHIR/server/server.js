const http = require("http");
const fs = require("fs");
const path = require("path");

const host = "127.0.0.1";
const port = Number(process.env.PORT) || 5500;
const publicDirectory = path.resolve(__dirname, "..", "public");

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

const server = http.createServer((request, response) => {
  const requestPath = request.url === "/" ? "/index.html" : request.url.split("?")[0];
  const filePath = path.resolve(publicDirectory, `.${requestPath}`);

  if (!filePath.startsWith(publicDirectory + path.sep)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, content) => {
    if (error) {
      response.writeHead(error.code === "ENOENT" ? 404 : 500);
      response.end(error.code === "ENOENT" ? "Not Found" : "Server Error");
      return;
    }

    response.writeHead(200, {
      "Content-Type": contentTypes[path.extname(filePath).toLowerCase()] ||
        "application/octet-stream"
    });
    response.end(content);
  });
});

function listen(portToUse) {
  server.once("error", error => {
    if (error.code === "EADDRINUSE" && portToUse < port + 10) {
      listen(portToUse + 1);
      return;
    }

    console.error(`Gagal menjalankan server: ${error.message}`);
    process.exitCode = 1;
  });

  server.listen(portToUse, host, () => {
    console.log(`KuliahKu berjalan di http://127.0.0.1:${portToUse}`);
  });
}

listen(port);
