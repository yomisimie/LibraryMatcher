#!/usr/bin/env node
// Turns dist/release-notes.txt (the plain-text notes described in AGENTS.md)
// into dist/amo-metadata.json for `web-ext sign --amo-metadata`, so
// npm run publish submits the version with its release notes. Refuses to
// continue without notes: a listed version can't be submitted twice.

const fs = require("fs");
const path = require("path");

const distDir = path.resolve(__dirname, "..", "dist");
const notesPath = path.join(distDir, "release-notes.txt");

if (!fs.existsSync(notesPath)) {
  console.error(`Missing ${path.relative(process.cwd(), notesPath)}: write the release notes first.`);
  process.exit(1);
}
const notes = fs.readFileSync(notesPath, "utf8").trim();
if (!notes) {
  console.error("dist/release-notes.txt is empty.");
  process.exit(1);
}

fs.writeFileSync(
  path.join(distDir, "amo-metadata.json"),
  JSON.stringify({ version: { release_notes: { "en-US": notes } } }, null, 2),
);
console.log("Wrote dist/amo-metadata.json");
