import test from "node:test";
import assert from "node:assert/strict";
import { routes, localPath } from "../src/cache.js";
import { relative } from "node:path";

test("Public pages map to isolated HTML files", () => {
  assert(routes.has("/pricing"));
  assert(routes.has("/"));
  assert.equal(new Set([...routes].map(localPath)).size, routes.size);
  for (const route of routes)
    assert(!relative("pages", localPath(route)).startsWith(".."));
});
test("Private pages, APIs and filesystem paths are unavailable", () => {
  for (const path of [
    "/login",
    "/signup",
    "/dashboard",
    "/api/test",
    "/static/../src/server.js",
    "/static/%2e%2e/test.js",
    "/server.js",
    "//example.org/a.js",
  ])
    assert.equal(localPath(path), undefined);
});
test("Fonts, chunks, nested images and 3D resources are supported", () => {
  for (const path of [
    "/fonts/inter.woff2",
    "/_next/static/chunks/test.js",
    "/static/about/hero.avif",
    "/static/cube.splinecode",
  ])
    assert(localPath(path));
});
