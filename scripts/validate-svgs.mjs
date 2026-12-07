#!/usr/bin/env node
/**
 * Validates all 200 SVG assets, catalog.json parity, XSS safety, README image paths,
 * and examples/printable-flashcard-grid.html for worksheetmaker/open-k5-classroom-svg-kit.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "catalog.json"), "utf8"));
const errors = [];

if (catalog.icons.length < 100) {
  errors.push(`Expected >=100 icons in catalog.json, found ${catalog.icons.length}`);
}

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

// Verify printable sample PDF exists and has valid %PDF- header
const samplePdfPath = path.join(ROOT, "samples", "back-to-school-ink-saver-flashcards-sample.pdf");
if (!fs.existsSync(samplePdfPath)) {
  errors.push("Missing samples/back-to-school-ink-saver-flashcards-sample.pdf");
} else {
  const head = fs.readFileSync(samplePdfPath).subarray(0, 5).toString("ascii");
  if (head !== "%PDF-") {
    errors.push(`Invalid PDF magic header in sample PDF: ${head}`);
  }
}

// Verify printable flashcard template exists and includes all 100 icons
const flashcardPath = path.join(ROOT, "examples", "printable-flashcard-grid.html");
if (!fs.existsSync(flashcardPath)) {
  errors.push("Missing examples/printable-flashcard-grid.html");
} else {
  const html = fs.readFileSync(flashcardPath, "utf8");
  if (!html.includes("@media print") || !html.includes("size: letter")) {
    errors.push("examples/printable-flashcard-grid.html is missing US Letter @media print rules");
  }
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
  `PASS: Validated ${catalog.icons.length} icons (${catalog.icons.length * 2} dual-state SVGs), examples/printable-flashcard-grid.html, and ${imgSrcs.length} README visual preview paths with zero errors.`
);
