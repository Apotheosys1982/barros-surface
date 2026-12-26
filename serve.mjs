import { execFile } from "node:child_process";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const types = {
  ".webp": "image/webp",
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".txt": "text/plain",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
};
const headers = Object.fromEntries(
  fs
    .readFileSync("dist/_headers", "utf8")
    .trim()
    .split("\n")
    .slice(1)
    .map((l) => [l.trim().split(":")[0], l.slice(l.indexOf(":") + 1).trim()]),
);
const port = 4186;
http
  .createServer((req, res) => {
    const url = req.url === "/" ? "/index.html" : req.url;
    const type = types[path.extname(url)];
    if (
      !type ||
      !["GET", "HEAD"].includes(req.method) ||
      req.headers.host !== "127.0.0.1:" + port ||
      !/^\/(assets\/)?[\w.-]+$/.test(url) ||
      !fs.existsSync("dist" + url)
    )
      return res.writeHead(404).end();
    res.writeHead(200, { ...headers, "Content-Type": type });
    fs.createReadStream("dist" + url).pipe(res);
  })
  .listen(port, "127.0.0.1", () => {
    const url = "http://127.0.0.1:" + port;
    console.log("Surface · " + url + " · Press Ctrl+C to stop");
    if (process.platform === "darwin" && process.argv.includes("--open")) {
      execFile("/usr/bin/open", [url], (err) => {
        if (err) console.error("Open " + url + " in your browser.");
      });
    }
  });
