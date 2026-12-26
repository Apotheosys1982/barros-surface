import { readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
const root = new URL("../", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL("manifest.json", root)));
assert.deepEqual(
  readdirSync(new URL("src", root)).sort(),
  Object.keys(manifest.files).sort(),
);
for (const [name, digest] of Object.entries(manifest.files)) {
  assert.equal(
    createHash("sha256")
      .update(readFileSync(new URL("src/" + name, root)))
      .digest("hex"),
    digest,
    name,
  );
}
console.log(manifest.tag, Object.keys(manifest.files).length, "files matched");
