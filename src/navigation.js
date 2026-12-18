// Use full page loads so navigation also works without a Next.js backend.
const publicRoutes = new Set(
  JSON.parse(document.getElementById("local-routes").textContent),
);
document.addEventListener(
  "click",
  (event) => {
    const link = event.target.closest("a[href]");
    if (!link || link.hasAttribute("download")) return;
    const url = new URL(link.href, location.href);
    if (![location.origin, "https://resend.com"].includes(url.origin)) return;
    if (url.pathname === location.pathname && url.hash) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const local = publicRoutes.has(url.pathname);
    const destination =
      (local ? location.origin : "https://resend.com") +
      url.pathname +
      url.search +
      url.hash;
    if (!local || event.ctrlKey || event.metaKey || link.target === "_blank") {
      window.open(destination, "_blank", "noopener,noreferrer");
    } else location.assign(destination);
  },
  true,
);
document.addEventListener(
  "submit",
  (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
  },
  true,
);
