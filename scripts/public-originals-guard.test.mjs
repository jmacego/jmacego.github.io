import test from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { assertNoPublicOriginals } from "../src/integrations/public-originals-guard.mjs";

function publicDir(dirs) {
  const root = mkdtempSync(join(tmpdir(), "public-originals-"));
  for (const dir of dirs) mkdirSync(join(root, dir), { recursive: true });
  return root;
}

test("an originals directory anywhere under public/ fails", (t) => {
  const root = publicDir(["assets/images/posts/originals"]);
  t.after(() => rmSync(root, { recursive: true, force: true }));
  assert.throws(() => assertNoPublicOriginals(root), /assets\/images\/posts\/originals/);
});

test("public/ without an originals directory passes", (t) => {
  const root = publicDir(["assets/images/posts/thumbnails"]);
  t.after(() => rmSync(root, { recursive: true, force: true }));
  assert.doesNotThrow(() => assertNoPublicOriginals(root));
});
