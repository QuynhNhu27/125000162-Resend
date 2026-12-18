(function configureDemo(base, paths) {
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
})("/125000162-Resend",["/about","/agent-skills","/agents","/blog","/brand","/careers","/changelog","/claude-code","/clubs","/codex","/cursor","/customers","/docs/introduction","/enterprise","/events","/features/audiences","/features/automations","/features/broadcasts","/features/cli","/features/dedicated-ips","/features/email-api","/features/forge","/features/inbound","/features/smtp-service","/features/templates","/features/webhooks","/gemini","/grokbot","/guides","/handbook","/home","/humans","/","/insiders","/legal","/mcp","/migrate","/open-source","/philosophy","/pricing","/products/inboxes","/security/gdpr","/security/soc-2","/security","/support","/wallpapers"])