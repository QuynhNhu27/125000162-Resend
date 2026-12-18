import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import { load, routes, localPath } from "./cache.js";

const navigation = await readFile(
  new URL("navigation.js", import.meta.url),
  "utf8",
);
const head =
  '<script type="application/json" id="local-routes">' +
  JSON.stringify([...routes]) +
  "</script><script>" +
  navigation +
  "</script>";
const types = {
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".wasm": "application/wasm",
  ".json": "application/json",
};
for (const ext of ["png", "webp", "avif", "gif"])
  types["." + ext] = "image/" + ext;

export async function handle(req, res) {
  const fail = (status, message) => {
    res.writeHead(status);
    res.end(message);
  };
  if (!["GET", "HEAD"].includes(req.method)) return fail(405, "Read only");
  try {
    const url = new URL(req.url, "http://localhost");
    if (url.searchParams.has("_rsc")) return fail(204);
    let path = url.pathname;
    if (path === "/_next/image") {
      path = url.searchParams.get("url") || "";
      if (!path.startsWith("/static/")) return fail(404);
      path = path.split("?")[0];
    }
    if (!localPath(path)) return fail(404, "Outside public preview");
    let data = await load(path);
    res.setHeader(
      "Content-Security-Policy",
      "connect-src 'self' blob: data:; form-action 'none'; object-src 'none'; frame-ancestors 'none'",
    );
    res.setHeader("Referrer-Policy", "no-referrer");
    if (routes.has(path)) {
      data = Buffer.from(
        data.toString().replace(/<head[^>]*>/i, (match) => match + head),
      );
      res.setHeader("Content-Type", "text/html; charset=utf-8");
    } else {
      res.setHeader(
        "Content-Type",
        types[extname(path)] || "application/octet-stream",
      );
      res.setHeader("Cache-Control", "public, max-age=3600");
    }
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
    if (range) {
      const start = Number(range[1]);
      const end = Math.min(
        Number(range[2] || data.length - 1),
        data.length - 1,
      );
      if (start > end) return fail(416);
      res.statusCode = 206;
      res.setHeader("Content-Range", `bytes ${start}-${end}/${data.length}`);
      data = data.subarray(start, end + 1);
    }
    res.setHeader("Accept-Ranges", "bytes");
    res.setHeader("Content-Length", data.length);
    res.end(data);
  } catch (error) {
    console.warn(req.url.split("?")[0], error.message);
    fail(502, "Cannot load public resource. Check curl and network access.");
  }
}
const port = Number(process.env.PORT || 3000);
createServer(handle).listen(port, "127.0.0.1", () =>
  console.log("http://127.0.0.1:" + port),
);
