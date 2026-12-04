// Minimal static server for ./out that mimics Cloudflare's html_handling (clean URLs).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const root = path.resolve("out");
const port = Number(process.env.PORT ?? 4173);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".txt": "text/plain", ".xml": "application/xml", ".png": "image/png", ".ico": "image/x-icon" };
http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const cands = [p, p + ".html", path.join(p, "index.html")];
  for (const c of cands) {
    const f = path.join(root, c);
    if (f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile()) {
      res.writeHead(200, { "content-type": types[path.extname(f)] ?? "application/octet-stream" });
      return fs.createReadStream(f).pipe(res);
    }
  }
  res.writeHead(404, { "content-type": "text/html" });
  fs.createReadStream(path.join(root, "404.html")).pipe(res);
}).listen(port, () => console.log(`Serving ./out on http://localhost:${port}`));
