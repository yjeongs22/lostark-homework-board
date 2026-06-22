const http = require("node:http");
const https = require("node:https");
const fs = require("node:fs");
const path = require("node:path");

const PORT = Number(process.env.PORT || 4173);
const ROOT = __dirname;
const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

function send(res, status, body, contentType = "text/plain; charset=utf-8") {
  res.writeHead(status, {
    "content-type": contentType,
    "cache-control": "no-store",
  });
  res.end(body);
}

function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const rawPath = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
  const filePath = path.normalize(path.join(ROOT, rawPath));

  if (!filePath.startsWith(ROOT)) {
    send(res, 403, "Forbidden");
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      send(res, 404, "Not found");
      return;
    }

    send(res, 200, data, MIME_TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream");
  });
}

function proxyLostArkProfile(req, res, characterName) {
  const authorization = req.headers.authorization || "";

  if (!authorization.toLowerCase().startsWith("bearer ")) {
    send(res, 401, JSON.stringify({ message: "Missing bearer token" }), "application/json; charset=utf-8");
    return;
  }

  const apiReq = https.request(
    {
      hostname: "developer-lostark.game.onstove.com",
      path: `/armories/characters/${encodeURIComponent(characterName)}/profiles`,
      method: "GET",
      headers: {
        accept: "application/json",
        authorization,
      },
    },
    (apiRes) => {
      let body = "";
      apiRes.setEncoding("utf8");
      apiRes.on("data", (chunk) => {
        body += chunk;
      });
      apiRes.on("end", () => {
        send(res, apiRes.statusCode || 502, body, "application/json; charset=utf-8");
      });
    },
  );

  apiReq.on("error", () => {
    send(res, 502, JSON.stringify({ message: "Lost Ark API proxy failed" }), "application/json; charset=utf-8");
  });

  apiReq.end();
}

const server = http.createServer((req, res) => {
  if (req.method === "GET") {
    const match = req.url.match(/^\/api\/lostark\/characters\/([^/]+)\/profile(?:\?.*)?$/);
    if (match) {
      proxyLostArkProfile(req, res, decodeURIComponent(match[1]));
      return;
    }

    serveStatic(req, res);
    return;
  }

  send(res, 405, "Method not allowed");
});

server.listen(PORT, () => {
  console.log(`로아 숙제 보드가 열렸습니다: http://localhost:${PORT}`);
});
