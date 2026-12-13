// Serves the built website (compressed and cached) and passes the chat to Royalman Cloud's assistant.
// Chats show up in Royalman Cloud: Admin → Live chat. No packages needed.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const DIST = path.join(path.dirname(fileURLToPath(import.meta.url)), "Royalman-Website", "dist");
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "127.0.0.1";
const CHAT = process.env.CHAT_API || "https://royalmancloud.com/api/public/chat";

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon",
};

// Read and compress every file once, at start.
const files = new Map();
const load = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) { load(full); continue; }
    const ext = path.extname(entry.name);
    const body = fs.readFileSync(full);
    const text = /^\.(html|js|css|json|xml|txt|svg)$/.test(ext);
    files.set("/" + path.relative(DIST, full).replaceAll("\\", "/"), {
      body,
      br: text ? zlib.brotliCompressSync(body) : null,
      gzip: text ? zlib.gzipSync(body) : null,
      type: TYPES[ext] || "application/octet-stream",
    });
  }
};
load(DIST);

const json = (res, status, data) => {
  res.writeHead(status, { "content-type": "application/json", "cache-control": "no-store" });
  res.end(typeof data === "string" ? data : JSON.stringify(data));
};

const readBody = async (req) => {
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 8000) throw new Error("too large");
  }
  return body;
};

async function chat(req, res, route) {
  const allowed = (req.method === "GET" && route === "") || (req.method === "POST" && (route === "/messages" || route === "/human"));
  if (!allowed) return json(res, 404, { error: "not found" });
  let body;
  try { body = req.method === "POST" ? await readBody(req) : undefined; } catch { return json(res, 413, { error: "that message is too long" }); }
  try {
    const visitor = String(req.headers["cf-connecting-ip"] || req.socket.remoteAddress || "");
    const reply = await fetch(CHAT + route, {
      method: req.method,
      body,
      headers: {
        "x-chat-token": String(req.headers["x-chat-token"] || ""),
        "x-forwarded-for": visitor, // so the assistant's limits count each visitor, not this server
        ...(body ? { "content-type": "application/json" } : {}),
      },
      signal: AbortSignal.timeout(70_000),
    });
    json(res, reply.status, await reply.text());
  } catch {
    json(res, 502, { error: "the assistant can't be reached just now" });
  }
}

http.createServer((req, res) => {
  res.setHeader("strict-transport-security", "max-age=31536000");
  res.setHeader("x-frame-options", "SAMEORIGIN");
  res.setHeader("x-content-type-options", "nosniff");
  res.setHeader("referrer-policy", "strict-origin-when-cross-origin");
  res.setHeader("permissions-policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("content-security-policy", "frame-ancestors 'self'; base-uri 'self'; object-src 'none'");
  const url = req.url.split("?")[0];
  if (url === "/api/chat" || url.startsWith("/api/chat/")) return chat(req, res, url.slice("/api/chat".length));
  if (req.method !== "GET" && req.method !== "HEAD") return json(res, 405, { error: "method not allowed" });

  // Each page was written out by the build. Any other address without a file extension gets the
  // empty app, which shows "page not found", with a real 404 so Google doesn't list it.
  const page = files.get(url) || files.get(url.replace(/\/$/, "") + "/index.html");
  const file = page || (path.extname(url) ? null : files.get("/app.html"));
  if (!file) { res.writeHead(404, { "content-type": "text/plain" }); return res.end("Not found"); }
  const accepts = String(req.headers["accept-encoding"] || "");
  const encoding = file.br && /\bbr\b/.test(accepts) ? "br" : file.gzip && /\bgzip\b/.test(accepts) ? "gzip" : null;
  const body = encoding ? file[encoding] : file.body;
  res.writeHead(page ? 200 : 404, {
    "content-type": file.type,
    "content-length": body.length,
    "cache-control": url.startsWith("/assets/") ? "public, max-age=31536000, immutable" : /\.(png|jpg)$/.test(url) ? "public, max-age=86400" : "no-cache",
    vary: "accept-encoding",
    ...(encoding ? { "content-encoding": encoding } : {}),
  });
  res.end(req.method === "HEAD" ? undefined : body);
}).listen(PORT, HOST, () => console.log(`website on http://${HOST}:${PORT}`));
