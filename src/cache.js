import { readFile, mkdir, rename, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
export const root = fileURLToPath(new URL("../", import.meta.url));
export const routes = new Set(
  JSON.parse(await readFile(join(root, "routes.json"))),
);
const pending = new Map();

export function localPath(path) {
  if (routes.has(path))
    return join(root, "pages", path === "/" ? "index.html" : path + ".html");
  if (
    /^\/(?:_next\/static|static|fonts)\/[\w./@~-]+\.(?:css|js|woff2?|svg|png|gif|webp|avif|jpe?g|mp4|webm|ico|splinecode|wasm|json|glb)$/i.test(
      path,
    ) &&
    !path.includes("..") &&
    !path.includes("//")
  )
    return join(root, "public", path);
}

async function download(path, file) {
  await mkdir(dirname(file), { recursive: true });
  const temp = file + ".part";
  try {
    // Public GET only. No redirects, browser headers, cookies or credentials.
    const { stdout } = await run("curl", [
      "-q",
      "-fsS",
      "--max-time",
      "40",
      "--max-filesize",
      "48000000",
      "-w",
      "%{http_code}",
      "-o",
      temp,
      "https://resend.com" + path,
    ]);
    if (stdout !== "200") throw Error("HTTP " + stdout);
    if (
      routes.has(path) &&
      !/<html\b/i.test((await readFile(temp, "utf8")).slice(0, 1000))
    )
      throw Error("Expected HTML");
    await rename(temp, file);
  } finally {
    await rm(temp, { force: true });
  }
}

export async function load(path) {
  const file = localPath(path);
  if (!file) return;
  try {
    return await readFile(file);
  } catch (error) {
    if (error.code !== "ENOENT" || process.env.OFFLINE === "1") throw error;
  }
  if (!pending.has(file))
    pending.set(
      file,
      download(path, file).finally(() => pending.delete(file)),
    );
  await pending.get(file);
  return readFile(file);
}
