const http = require("http");
const { URL } = require("url");

const PORT = 8080;

const students = [
  { id: 1, name: "Raghav", class: "BCA" },
  { id: 2, name: "Bhawna", class: "BCA" },
  { id: 3, name: "Aman", class: "BCA" },
];

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(payload));
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "OPTIONS") {
    return sendJson(res, 200, { ok: true });
  }

  if (req.method === "GET" && reqUrl.pathname === "/api/about") {
    return sendJson(res, 200, students);
  }

  return sendJson(res, 404, { message: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`ABES backend is running on http://localhost:${PORT}`);
});
