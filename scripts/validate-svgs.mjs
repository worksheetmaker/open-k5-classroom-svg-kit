#!/usr/bin/env node
/**
 * Validates all SVG assets, catalog.json parity, XSS safety, and README image paths
 * for worksheetmaker/open-k5-classroom-svg-kit.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "catalog.json"), "utf8"));
const errors = [];

function checkSvg(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) {
    errors.push(`Missing file: ${relPath}`);
    return;
  }
  const content = fs.readFileSync(full, "utf8");
  if (!/<svg\b[^>]*>/i.test(content) || !/<\/svg>/i.test(content)) {
    errors.push(`Invalid SVG structure: ${relPath}`);
  }
  if (!/viewBox\s*=\s*["'][^"']+["']/i.test(content)) {
    errors.push(`Missing viewBox: ${relPath}`);
  }
  if (/<script\b/i.test(content) || /\son[a-z]+\s*=/i.test(content) || /javascript:/i.test(content)) {
    errors.push(`Potential XSS vector in SVG: ${relPath}`);
  }
  if (/https?:\/\/fonts\.|@import/i.test(content)) {
    errors.push(`External font/CSS reference in SVG: ${relPath}`);
  }
}

for (const icon of catalog.icons) {
  checkSvg(icon.bwPath);
  checkSvg(icon.colorPath);
}

// Verify every local image/link src in README.md exists
const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
const imgSrcs = [...readme.matchAll(/src="([^"]+)"/g)].map((m) => m[1]);
for (const src of imgSrcs) {
  if (/^https?:\/\//i.test(src)) continue;
  const full = path.join(ROOT, src);
  if (!fs.existsSync(full)) {
    errors.push(`Broken local README image path: ${src}`);
  }
}

if (errors.length > 0) {
  console.error("SVG validation FAILED:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log(
  `PASS: Validated ${catalog.icons.length} icons (${catalog.icons.length * 2} dual-state SVGs) and ${imgSrcs.length} README visual preview paths with zero errors.`
);
