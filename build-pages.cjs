// Node.js 20+, no packages. Place next to package.json and run node build-pages.cjs
const fs = require("node:fs");
const path = require("node:path");
const base = process.argv[2] || "resend-demo";
if (!/^[A-Za-z0-9_-]+$/.test(base)) throw Error("Invalid repository name");
const prefix = "/" + base;
const project = __dirname;
const pages = path.join(project, "pages");
const assets = path.join(project, "public");
const out = path.join(project, "docs");
const destination = (...parts) => path.join(out, ...parts);
if (
  !fs.existsSync(path.join(pages, "index.html")) ||
  !fs.existsSync(path.join(assets, "_next"))
) {
  throw Error(
    "Place build-pages.cjs next to package.json in the full project.",
  );
}
if (fs.existsSync(out) && !fs.existsSync(destination("resend-demo.json"))) {
  throw Error("docs already exists. Move it aside before exporting.");
}
function htmlFiles(folder) {
  return fs.readdirSync(folder, { withFileTypes: true }).flatMap((e) => {
    const file = path.join(folder, e.name);
    return e.isDirectory()
      ? htmlFiles(file)
      : e.isFile() && file.endsWith(".html")
        ? [file]
        : [];
  });
}
const routes = new Map(
  htmlFiles(pages).map((file) => {
    const slug = path
      .relative(pages, file)
      .split(path.sep)
      .join("/")
      .slice(0, -5);
    if (!/^[\w./-]+$/.test(slug)) throw Error("Unexpected page name");
    return [slug === "index" ? "/" : "/" + slug, file];
  }),
);

// Give dynamic assets the same path prefix as the initial document.
function configureDemo(base, paths) {
  // The compiled loader uses root-relative src values as module IDs.
  const get = HTMLScriptElement.prototype.getAttribute;
  HTMLScriptElement.prototype.getAttribute = function (key) {
    const v = get.call(this, key);
    return key === "src" && v?.startsWith(base + "/_next/static/")
      ? v.slice(base.length)
      : v;
  };
  const routes = new Set(paths);
  function asset(value) {
    if (typeof value !== "string") return value;
    let p = value.startsWith(location.origin + "/")
      ? value.slice(location.origin.length)
      : value;
    if (p.startsWith("/_next/image?"))
      p = new URL(p, location.origin).searchParams.get("url") || p;
    if (/^\/(?:static|fonts|_next\/static)\//.test(p)) return base + p;
    if (p.startsWith(base + "/static/")) return p;
    return value;
  }
  function mapSet(str) {
    if (typeof str !== "string" || str.startsWith("data:")) return str;
    return str.replace(
      /(^|,\s*)(\/[^\s,]+)/g,
      (_, sep, url) => sep + asset(url),
    );
  }
  const set = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, val) {
    const key = name.toLowerCase();
    if (key === "srcset" || key === "imagesrcset") val = mapSet(val);
    else if (["src", "href", "poster"].includes(key)) val = asset(val);
    return set.call(this, name, val);
  };
  for (const [type, key] of [
    [HTMLImageElement, "src"],
    [HTMLImageElement, "srcset"],
    [HTMLVideoElement, "poster"],
    [HTMLMediaElement, "src"],
    [HTMLSourceElement, "src"],
    [HTMLSourceElement, "srcset"],
    [HTMLScriptElement, "src"],
    [HTMLLinkElement, "href"],
  ]) {
    const d = Object.getOwnPropertyDescriptor(type.prototype, key);
    if (d?.configurable && d.set)
      Object.defineProperty(type.prototype, key, {
        ...d,
        set(val) {
          d.set.call(this, key === "srcset" ? mapSet(val) : asset(val));
        },
      });
  }
  const request = window.fetch.bind(window);
  window.fetch = (input, init) => {
    const url = typeof input === "string" ? input : input.url || input.href;
    const mapped = asset(url);
    if (mapped !== url) return request(mapped, init);
    return request(input, init);
  };
  function linkTo(url) {
    if (![location.origin, "https://resend.com"].includes(url.origin))
      return url.href;
    let p = url.pathname;
    if (p === base || p.startsWith(base + "/")) p = p.slice(base.length);
    p = p.replace(/\/$/, "") || "/";
    if (routes.has(p))
      return base + (p === "/" ? "/" : p + "/") + url.search + url.hash;
    if (p.startsWith("/static/")) return asset(p) + url.search;
    return "https://resend.com" + p + url.search + url.hash;
  }
  document.addEventListener(
    "click",
    (e) => {
      const a = e.target.closest("a[href]");
      if (
        !a ||
        a.id === "source-demo" ||
        a.hasAttribute("download") ||
        a.getAttribute("href").startsWith("#")
      )
        return;
      const url = new URL(a.getAttribute("href"), location.href);
      if (![location.origin, "https://resend.com"].includes(url.origin)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const next = linkTo(url);
      if (
        e.ctrlKey ||
        e.metaKey ||
        a.target === "_blank" ||
        next.startsWith("https:")
      )
        window.open(next, "_blank", "noopener,noreferrer");
      else location.assign(next);
    },
    true,
  );
  document.addEventListener(
    "submit",
    (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    true,
  );
  // Keep the class project clearly identifiable on desktop and mobile.
  document.addEventListener("DOMContentLoaded", () => {
    const badge = document.createElement("a");
    badge.textContent = "Bài thực hành · Nguồn Resend ↗";
    badge.href = "https://resend.com/";
    badge.target = "_blank";
    badge.rel = "noopener noreferrer";
    badge.style.cssText =
      "position:fixed;bottom:8px;left:8px;z-index:2147483647;background:#111e;color:white;border:1px solid #555;padding:5px 10px;border-radius:18px;font:12px/18px system-ui";
    badge.id = "source-demo";
    document.body.append(badge);
    new MutationObserver(() => {
      if (!badge.isConnected) document.body.append(badge);
    }).observe(document.body, { childList: true });
  });
}
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(
  destination("resend-demo.json"),
  JSON.stringify({ base, routes: [...routes.keys()] }, null, 2),
);
fs.writeFileSync(destination(".nojekyll"), "");
for (const folder of ["static", "_next", "fonts"]) {
  if (fs.existsSync(path.join(assets, folder)))
    fs.cpSync(path.join(assets, folder), destination(folder), {
      recursive: true,
    });
}
function fixCSS(text) {
  return text.replace(
    /(url\(["']?)\/(static|fonts|_next\/static)\//g,
    "$1" + prefix + "/$2/",
  );
}
for (const name of fs.readdirSync(destination("_next"), { recursive: true })) {
  if (name.endsWith(".css")) {
    const file = destination("_next", name);
    fs.writeFileSync(file, fixCSS(fs.readFileSync(file, "utf8")));
  }
}
fs.writeFileSync(
  destination("demo.js"),
  "(" +
    configureDemo.toString() +
    ")(" +
    JSON.stringify(prefix) +
    "," +
    JSON.stringify([...routes.keys()]) +
    ")",
);
const header =
  '<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer">' +
  "<meta http-equiv=\"Content-Security-Policy\" content=\"connect-src 'self' blob: data:; form-action 'none'; object-src 'none'\">" +
  '<script src="' +
  prefix +
  '/demo.js"></script>';
for (const [route, file] of routes) {
  const folder = destination(route.slice(1));
  fs.mkdirSync(folder, { recursive: true });
  const html = fs
    .readFileSync(file, "utf8")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>|<[^>]+>/gi, (tag) => {
      if (/^<script\b/i.test(tag) && !/^<script\b[^>]+\bsrc=/i.test(tag))
        return tag;
      return tag
        .replace(
          /\/_next\/image\?url=(%2Fstatic[^&"\s]+)(?:&(?:amp;)?[\w-]+=[^&,\s"]*)*/gi,
          (_, url) => decodeURIComponent(url),
        )
        .replace(
          /(["'(,\s])\/(static|fonts|_next\/static)\//g,
          "$1" + prefix + "/$2/",
        );
    })
    .replaceAll("url(/fonts/website/", "url(" + prefix + "/fonts/website/")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, fixCSS)
    .replace(/<head\b[^>]*>/i, (tag) => tag + header);
  fs.writeFileSync(path.join(folder, "index.html"), html);
}
console.log("OK:", routes.size, "pages in docs/ | GitHub repository:", base);
