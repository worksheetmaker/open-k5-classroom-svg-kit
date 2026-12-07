#!/usr/bin/env node
/**
 * Regenerates the visual SVG icon gallery README.md from catalog.json.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, "catalog.json"), "utf8"));
const byCat = new Map();
for (const c of catalog.categories) byCat.set(c.slug, { ...c, icons: [] });
for (const icon of catalog.icons) byCat.get(icon.category).icons.push(icon);

const totalBwKb = (catalog.icons.reduce((s, i) => s + i.bwBytes, 0) / 1024).toFixed(1);
const totalColKb = (catalog.icons.reduce((s, i) => s + i.colorBytes, 0) / 1024).toFixed(1);

let galleryMd = "";
for (const cat of byCat.values()) {
  galleryMd += `### ${cat.title} (\`${cat.slug}\`)\n\n`;
  galleryMd += `| Ink-Saver B&W | Color | Icon | Ink-Saver B&W | Color | Icon |\n`;
  galleryMd += `|:---:|:---:|---|:---:|:---:|---|\n`;
  for (let i = 0; i < cat.icons.length; i += 2) {
    const a = cat.icons[i];
    const b = cat.icons[i + 1];
    const cellA = `<img src="${a.bwPath}" alt="${a.label} B&W" width="52" height="52"> | <img src="${a.colorPath}" alt="${a.label} Color" width="52" height="52"> | **${a.label}**<br>[\`B&W\`](${a.bwPath}) · [\`Color\`](${a.colorPath})`;
    const cellB = b
      ? `<img src="${b.bwPath}" alt="${b.label} B&W" width="52" height="52"> | <img src="${b.colorPath}" alt="${b.label} Color" width="52" height="52"> | **${b.label}**<br>[\`B&W\`](${b.bwPath}) · [\`Color\`](${b.colorPath})`
      : " | | ";
    galleryMd += `| ${cellA} | ${cellB} |\n`;
  }
  galleryMd += `\n<details>\n<summary>View full high-resolution contact sheet (${cat.title} — B&amp;W &amp; Color)</summary>\n\n`;
  galleryMd += `| Ink-Saver B&W Sheet | Color Sheet |\n|:---:|:---:|\n`;
  galleryMd += `| <img src="previews/${cat.slug}-bw.png" alt="${cat.title} B&W Contact Sheet" width="420"> | <img src="previews/${cat.slug}-color.png" alt="${cat.title} Color Contact Sheet" width="420"> |\n\n</details>\n\n`;
}

const readme = [
  "# Open K-5 Classroom SVG Kit (Ink-Saver B&W + Color)",
  "",
  "[![Validate SVG Kit](https://github.com/worksheetmaker/open-k5-classroom-svg-kit/actions/workflows/validate-svgs.yml/badge.svg)](https://github.com/worksheetmaker/open-k5-classroom-svg-kit/actions/workflows/validate-svgs.yml)",
  "[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)",
  "[![Pure Vector: 48 Icons x 2 Modes](https://img.shields.io/badge/Pure%20Vector-48%20Icons%20%C3%97%202%20Modes%20(96%20SVGs)-green.svg)](catalog.json)",
  "",
  "A free, copyright-free, **MIT-licensed** pure-vector SVG icon kit crafted specifically for **K-5 teachers, homeschool parents, printable worksheet creators, and edtech developers**. Every icon ships in **two matched vector states**:",
  "",
  "1. **Ink-Saver B&W (`svg-bw/`)** — High-contrast monochrome line art engineered for school photocopiers, monochrome laser printers, US Letter handouts, and student coloring pages (zero muddy gray shading, zero heavy black ink blocks).",
  "2. **Classroom Color (`svg-color/`)** — Friendly flat-vector illustrations for digital slides, flashcards, interactive classroom apps, and color handouts.",
  "",
  "- **Want ready-to-print US Letter PDFs without coding?** Generate free, zero-login, watermark-free classroom worksheets, bingo cards, scavenger hunts, and puzzles at **[WorksheetMaker.app](https://worksheetmaker.app)**:",
  "  - [Printable Classroom Bingo Cards (30 Unique Cards)](https://worksheetmaker.app/printable-bingo-cards)",
  "  - [Printable Scavenger Hunt & Riddles Generator](https://worksheetmaker.app/printable-scavenger-hunt)",
  "  - [Printable Maze Generator](https://worksheetmaker.app/maze-generator)",
  "  - [Easy Printable Sudoku (4x4 Kids & 9x9 Large Print)](https://worksheetmaker.app/easy-sudoku-printable)",
  "",
  "---",
  "",
  "## Visual Icon Gallery (48 Icons × 2 States = 96 SVGs)",
  "",
  "All icons below render live directly from the repository SVG files — click `B&W` or `Color` under any icon to open or download the raw vector file.",
  "",
  galleryMd + "---",
  "",
  "## Photocopier & Ink-Saver B&W Engineering Spec",
  "",
  "School toner budgets and classroom copiers punish icons with gradients, thin hairline strokes, or large dark fills. Every file in `svg-bw/` follows strict print-first rules:",
  "",
  "| Property | Specification |",
  "|---|---|",
  `| **Total Kit Size** | 48 B&W SVGs (**${totalBwKb} KB** total) + 48 Color SVGs (**${totalColKb} KB** total) |`,
  "| **Print Contrast** | Pure dark outlines on transparent/white background — no muddy gray fills or heavy solid-black toner blocks |",
  "| **Resolution** | Resolution-independent pure SVG (`viewBox` defined on every file); prints crisp at 300–600 DPI on US Letter & A4 |",
  "| **Classroom Safety** | Public-school inclusive, child-safe subjects only — zero third-party characters, zero trademarked curriculum names, zero watermarks |",
  "| **Security Hygiene** | Validated by CI (`scripts/validate-svgs.mjs`) for valid XML, explicit `viewBox`, zero `<script>` tags, zero inline event handlers, and zero external font/network requests |",
  "",
  "---",
  "",
  "## Quick Usage for Teachers & Developers",
  "",
  "### 1. Direct Download / Drop into Slides, Word, Canva, or Google Docs",
  "Browse any category folder under [`svg-bw/`](svg-bw/) or [`svg-color/`](svg-color/) and download the `.svg` file directly.",
  "",
  "### 2. Machine-Readable Catalog (`catalog.json` & `catalog.csv`)",
  "- [`catalog.json`](catalog.json) — Structured metadata (`id`, `label`, `category`, `bwPath`, `colorPath`, byte sizes, MIT license)",
  "- [`catalog.csv`](catalog.csv) — Spreadsheet-ready icon index; import directly into Google Sheets:",
  "",
  "```excel",
  '=IMPORTDATA("https://raw.githubusercontent.com/worksheetmaker/open-k5-classroom-svg-kit/main/catalog.csv")',
  "```",
  "",
  "### 3. Embed Directly in HTML / React / Educational Web Apps",
  "```html",
  "<!-- Ink-Saver B&W printable handout icon -->",
  "<img",
  '  src="https://raw.githubusercontent.com/worksheetmaker/open-k5-classroom-svg-kit/main/svg-bw/back-to-school/book-stack.svg"',
  '  alt="Book stack classroom icon"',
  '  width="64"',
  '  height="64"',
  "/>",
  "```",
  "",
  "---",
  "",
  "## Contributing & License",
  "",
  "Contributions of clean, child-safe, dual-state (Ink-Saver B&W + Color) classroom SVGs are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).",
  "",
  "Released under the [MIT License](LICENSE) — free for personal, classroom, homeschool, open-source, and commercial educational projects with zero attribution requirements (links to [https://worksheetmaker.app](https://worksheetmaker.app) are always appreciated).",
  "",
].join("\n");

fs.writeFileSync(path.join(ROOT, "README.md"), readme, "utf8");
console.log(`Generated visual gallery README.md (${readme.length} bytes)`);
