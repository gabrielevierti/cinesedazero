#!/usr/bin/env node
// Anteprima locale del sito, servito nella stessa sottocartella che avrà su GitHub Pages.
//   npm run anteprima            poi apri http://localhost:8080/cinese-da-zero/
//   npm run anteprima -- 3000    per usare un'altra porta
// Serve perché, aperta dal disco con un doppio clic, la pagina non può leggere i file in data/.
const http = require("http");
const fs = require("fs");
const path = require("path");

const DOCS = path.join(__dirname, "..", "docs");
const BASE = "/cinese-da-zero/";
const porta = Number(process.argv[2]) || 8080;
const TIPI = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8",
};

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, "http://localhost").pathname); } catch (e) { res.writeHead(400); res.end(); return; }
  if (p === "/" || p === BASE.slice(0, -1)) { res.writeHead(302, { Location: BASE }); res.end(); return; }
  if (!p.startsWith(BASE)) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); res.end("Non trovato"); return; }
  let file = path.join(DOCS, p.slice(BASE.length));
  if (file !== DOCS && !file.startsWith(DOCS + path.sep)) { res.writeHead(403); res.end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  fs.readFile(file, (err, dati) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); res.end("Non trovato"); return; }
    res.writeHead(200, { "Content-Type": TIPI[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(dati);
  });
}).listen(porta, () => console.log("Anteprima: http://localhost:" + porta + BASE + "  (Ctrl+C per chiudere)"));
