import { readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Archived originals keep EXIF and GPS; they belong in image-originals/, never under public/. */
export function assertNoPublicOriginals(publicDir) {
  const found = readdirSync(publicDir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name === "originals")
    .map((entry) => path.relative(publicDir, path.join(entry.parentPath, entry.name)));
  if (found.length) {
    throw new Error(`Archived originals belong in image-originals/, not under public/:\n${found.join("\n")}`);
  }
}

export default function publicOriginalsGuard() {
  return {
    name: "public-originals-guard",
    hooks: {
      "astro:config:setup": ({ config }) => assertNoPublicOriginals(fileURLToPath(config.publicDir)),
    },
  };
}
