import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { routes, localPath, load } from "../src/cache.js";

// No remote requests unless the user explicitly asks to populate missing pages.
const sync = process.argv.includes("--sync");
const results = [];
for (const path of routes) {
  try {
    const bytes = sync ? await load(path) : await readFile(localPath(path));
    const html = bytes.toString();
    const title = html.match(/<title[^>]*>(.*?)<\/title>/i)?.[1];
    results.push({
      path,
      title,
      sha256: createHash("sha256").update(bytes).digest("hex"),
    });
  } catch (error) {
    results.push({
      path,
      error:
        error.code === "ENOENT"
          ? "not cached"
          : String(error.code || "unavailable"),
    });
  }
}
await mkdir("reports", { recursive: true });
await writeFile("reports/pages.json", JSON.stringify(results, null, 2) + "\n");
console.log(
  results.filter((item) => item.sha256).length,
  "/",
  routes.size,
  "HTML files available",
);
