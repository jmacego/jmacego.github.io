import test from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { normalizeImagePath, normalizeThumbnailPath } from "../src/utils/content.ts";

function site(files) {
  const root = mkdtempSync(join(tmpdir(), "content-images-"));
  for (const file of files) {
    const full = join(root, "public", file);
    mkdirSync(join(full, ".."), { recursive: true });
    writeFileSync(full, "");
  }
  const cwd = process.cwd();
  process.chdir(root);
  return () => {
    process.chdir(cwd);
    rmSync(root, { recursive: true, force: true });
  };
}

test("thumbnail lookup accepts a legacy double-suffixed name", (t) => {
  t.after(site(["img/photo-1536x1152.jpg", "img/thumbnails/photo-1536x1152-400x300.jpg"]));
  assert.equal(normalizeThumbnailPath("/img/photo-1536x1152.jpg", true), "/img/thumbnails/photo-1536x1152-400x300.jpg");
});

test("thumbnail lookup prefers the canonical name, then webp", (t) => {
  t.after(site([
    "img/photo-1536x1152.webp",
    "img/thumbnails/photo-1536x1152-400x300.webp",
    "img/thumbnails/photo-400x300.jpg",
    "img/thumbnails/photo-400x300.webp",
  ]));
  assert.equal(normalizeThumbnailPath("img/photo-1536x1152.webp", true), "/img/thumbnails/photo-400x300.webp");
});

test("thumbnail lookup ignores another asset sharing a prefix", (t) => {
  t.after(site(["img/photo-1536x1152.jpg", "img/thumbnails/photo-two-400x300.jpg"]));
  assert.throws(() => normalizeThumbnailPath("/img/photo-1536x1152.jpg", true), /Missing thumbnail for \/img\/photo-1536x1152.jpg/);
});

test("strict mode throws on a missing image", (t) => {
  t.after(site([]));
  assert.throws(() => normalizeImagePath("/img/gone.jpg", true), /Missing image \/img\/gone.jpg/);
});

test("non-strict mode warns and falls back to the image", (t) => {
  t.after(site(["img/photo-1536x1152.jpg"]));
  const warn = t.mock.method(console, "warn", () => {});
  assert.equal(normalizeImagePath("/img/gone.jpg", false), "/img/gone.jpg");
  assert.equal(normalizeThumbnailPath("/img/photo-1536x1152.jpg", false), "/img/photo-1536x1152.jpg");
  assert.equal(warn.mock.callCount(), 2);
});
