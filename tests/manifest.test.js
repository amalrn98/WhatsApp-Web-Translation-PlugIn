const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
for (const name of ["manifest.json", "manifest.firefox.json"]) {
  test(name + " is a valid Manifest V3 extension", () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(root, "extension", name), "utf8"));
    assert.equal(manifest.manifest_version, 3);
    assert.ok(manifest.permissions.includes("storage"));
    assert.ok(manifest.host_permissions.includes("https://libretranslate.de/*"));
    assert.ok(manifest.host_permissions.includes("https://api.mymemory.translated.net/*"));
    assert.equal(manifest.content_scripts[0].js[0], "src/core.js");
    assert.equal(manifest.content_scripts[0].js[1], "src/content.js");
    assert.ok(manifest.content_scripts[0].css.includes("src/content.css"));
    if (name === "manifest.json") assert.equal(manifest.background.service_worker, "src/background.js");
    else assert.ok(manifest.background.scripts.includes("src/background.js"));
  });
}
