#!/usr/bin/env node
/**
 * Regenerates:
 *   1. README.md (visual 100-icon Ink-Saver B&W + Color SVG gallery)
 *   2. examples/printable-flashcard-grid.html (zero-dependency offline US Letter 3x3 printable flashcard grid)
 * from catalog.json.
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

const totalIcons = catalog.icons.length;
const totalSvgs = totalIcons * 2;
const totalBwKb = (catalog.icons.reduce((s, i) => s + i.bwBytes, 0) / 1024).toFixed(1);
const totalColKb = (catalog.icons.reduce((s, i) => s + i.colorBytes, 0) / 1024).toFixed(1);

let galleryMd = "";
for (const cat of byCat.values()) {
  galleryMd += `### ${cat.title} (\`${cat.slug}\` — ${cat.icons.length} icons)\n\n`;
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
  "# 100 Free Ink-Saver B&W + Color Classroom SVGs (K-5 Open Vector Kit)",
  "",
  "[![Validate SVG Kit](https://github.com/worksheetmaker/open-k5-classroom-svg-kit/actions/workflows/validate-svgs.yml/badge.svg)](https://github.com/worksheetmaker/open-k5-classroom-svg-kit/actions/workflows/validate-svgs.yml)",
  "[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)",
  `[![Pure Vector: ${totalIcons} Icons x 2 Modes](https://img.shields.io/badge/Pure%20Vector-${totalIcons}%20Icons%20%C3%97%202%20Modes%20(${totalSvgs}%20SVGs)-green.svg)](catalog.json)`,
  "",
  `A free, copyright-free, **MIT-licensed** pure-vector SVG icon kit (**${totalIcons} unique icons × 2 states = ${totalSvgs} SVGs**) crafted specifically for **K-5 teachers, homeschool parents, printable worksheet creators, and edtech developers**. Every icon ships in **two matched vector states**:`,
  "",
  "1. **Ink-Saver B&W (`svg-bw/`)** — High-contrast monochrome line art engineered for school photocopiers, monochrome laser printers, US Letter handouts, and student coloring pages (zero muddy gray shading, zero heavy black ink blocks).",
  "2. **Classroom Color (`svg-color/`)** — Friendly flat-vector illustrations for digital slides, flashcards, interactive classroom apps, and color handouts.",
  "3. **1-Click Printable Sample PDF ([`samples/back-to-school-ink-saver-flashcards-sample.pdf`](samples/back-to-school-ink-saver-flashcards-sample.pdf))** — Ready-to-print **2-page US Letter 3×3 Ink-Saver B&W flashcard PDF (172 KB pure vector)** built directly from this kit — zero login, zero watermarks, prints razor-sharp on school photocopiers.",
  "4. **Customizable Offline Flashcard Grid ([`examples/printable-flashcard-grid.html`](examples/printable-flashcard-grid.html))** — Zero-dependency offline HTML sheet! Download or clone this repo, double-click `examples/printable-flashcard-grid.html` in any browser, toggle **Ink-Saver B&W / Color** + classroom theme + cut lines, and press **`Cmd/Ctrl + P`** to print US Letter 3×3 flashcards immediately.",
  "",
  "- **Want ready-to-print US Letter PDFs without coding?** Generate free, zero-login, watermark-free classroom worksheets, bingo cards, scavenger hunts, and puzzles at **[WorksheetMaker.app](https://worksheetmaker.app)**:",
  "  - [Printable Classroom Bingo Cards (30 Unique Cards)](https://worksheetmaker.app/printable-bingo-cards)",
  "  - [Printable Scavenger Hunt & Riddles Generator](https://worksheetmaker.app/printable-scavenger-hunt)",
  "  - [Printable Maze Generator](https://worksheetmaker.app/maze-generator)",
  "  - [Easy Printable Sudoku (4x4 Kids & 9x9 Large Print)](https://worksheetmaker.app/easy-sudoku-printable)",
  "",
  "---",
  "",
  `## Visual Icon Gallery (${totalIcons} Icons × 2 States = ${totalSvgs} SVGs)`,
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
  `| **Total Kit Size** | ${totalIcons} B&W SVGs (**${totalBwKb} KB** total) + ${totalIcons} Color SVGs (**${totalColKb} KB** total) |`,
  "| **Print Contrast** | Pure dark outlines on transparent/white background — no muddy gray fills or heavy solid-black toner blocks |",
  "| **Resolution** | Resolution-independent pure SVG (`viewBox` defined on every file); prints crisp at 300–600 DPI on US Letter & A4 |",
  "| **Classroom Safety** | Public-school inclusive, child-safe subjects only — zero third-party characters, zero trademarked curriculum names, zero watermarks |",
  "| **Security Hygiene** | Validated by CI (`scripts/validate-svgs.mjs`) for valid XML, explicit `viewBox`, zero `<script>` tags, zero inline event handlers, and zero external font/network requests |",
  "",
  "---",
  "",
  "## Quick Usage for Teachers & Developers",
  "",
  "### 1. 1-Click Printable Sample PDF (2-Page US Letter 3×3 Flashcards, 172 KB Pure Vector B&W)",
  "- **Direct Download / Preview**: [`samples/back-to-school-ink-saver-flashcards-sample.pdf`](samples/back-to-school-ink-saver-flashcards-sample.pdf) — open directly in GitHub or print on US Letter paper at 100% scale with zero gray toner bleed.",
  "",
  "### 2. Offline US Letter Flashcard Grid Generator (All 100 Icons, Zero Coding)",
  "1. Download this repository ZIP (`Code → Download ZIP`) and unzip it.",
  "2. Double-click [`examples/printable-flashcard-grid.html`](examples/printable-flashcard-grid.html) to open it in Chrome, Safari, Edge, or Firefox.",
  "3. Pick **Ink-Saver B&W** or **Color**, choose any of the 6 themes (or All 100 icons), toggle dotted scissor cut-lines, and press **`Cmd/Ctrl + P`** (US Letter, 9 cards per page).",
  "",
  "### 3. Machine-Readable Catalog (`catalog.json` & `catalog.csv`)",
  "- [`catalog.json`](catalog.json) — Structured metadata (`id`, `label`, `category`, `bwPath`, `colorPath`, byte sizes, MIT license)",
  "- [`catalog.csv`](catalog.csv) — Spreadsheet-ready icon index; import directly into Google Sheets:",
  "",
  "```excel",
  '=IMPORTDATA("https://raw.githubusercontent.com/worksheetmaker/open-k5-classroom-svg-kit/main/catalog.csv")',
  "```",
  "",
  "### 4. Embed Directly in HTML / React / Educational Web Apps",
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

// Generate zero-dependency offline US Letter 3x3 printable flashcard HTML
const flashcardHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Printable K-5 Classroom Flashcards (100 MIT SVGs — US Letter 3x3)</title>
  <style>
    :root {
      --ink: #111827;
      --muted: #4b5563;
      --accent: #1b4d3e;
      --border: #9ca3af;
      --bg: #f8fafc;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: var(--ink);
      background: var(--bg);
    }
    .toolbar {
      position: sticky;
      top: 0;
      z-index: 10;
      background: #ffffff;
      border-bottom: 1px solid #e5e7eb;
      padding: 12px 20px;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: center;
      justify-content: space-between;
    }
    .toolbar-group {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
    }
    .brand {
      font-weight: 700;
      font-size: 15px;
      color: var(--accent);
    }
    select, button, label {
      font-size: 13px;
    }
    select {
      padding: 6px 10px;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      background: #fff;
    }
    button.print-btn {
      background: var(--accent);
      color: #fff;
      border: none;
      border-radius: 6px;
      padding: 7px 14px;
      font-weight: 600;
      cursor: pointer;
    }
    button.print-btn:hover { opacity: 0.92; }
    .meta-note {
      max-width: 8.5in;
      margin: 12px auto 0;
      padding: 0 12px;
      font-size: 12px;
      color: var(--muted);
      display: flex;
      justify-content: space-between;
    }
    .meta-note a { color: var(--accent); text-decoration: none; }
    .sheet {
      width: 8.5in;
      min-height: 11in;
      margin: 14px auto 24px;
      padding: 0.45in;
      background: #ffffff;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(3, 1fr);
      gap: 0.16in;
      page-break-after: always;
      break-after: page;
    }
    .sheet:last-of-type {
      page-break-after: auto;
      break-after: auto;
    }
    .card {
      border: 1.5px dashed var(--border);
      border-radius: 10px;
      padding: 14px 10px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      text-align: center;
      background: #ffffff;
    }
    .card.no-cut {
      border-style: solid;
      border-color: #d1d5db;
    }
    .card img {
      width: 1.65in;
      height: 1.65in;
      object-fit: contain;
    }
    .card-label {
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 0.01em;
      color: var(--ink);
      margin-top: 8px;
    }
    .card-cat {
      font-size: 10px;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .hide-labels .card-label,
    .hide-labels .card-cat { display: none; }

    @page {
      size: letter portrait;
      margin: 0;
    }
    @media print {
      body { background: #ffffff; }
      .toolbar, .meta-note { display: none !important; }
      .sheet {
        margin: 0;
        box-shadow: none;
        width: 8.5in;
        height: 11in;
      }
    }
  </style>
</head>
<body>
  <header class="toolbar">
    <div class="toolbar-group">
      <span class="brand">K-5 Printable Flashcard Grid (US Letter 3×3)</span>
      <label>
        Mode:
        <select id="modeSelect">
          <option value="bw" selected>Ink-Saver B&amp;W (Photocopier Ready)</option>
          <option value="color">Classroom Color</option>
        </select>
      </label>
      <label>
        Theme:
        <select id="catSelect">
          <option value="back-to-school" selected>Back to School (17)</option>
          <option value="autumn-harvest">Autumn &amp; Harvest (17)</option>
          <option value="winter-cozy">Winter &amp; Cozy (17)</option>
          <option value="earth-science">Earth Day &amp; Science (17)</option>
          <option value="spring-garden">Spring Garden (16)</option>
          <option value="discovery-hunt">Discovery &amp; Hunt (16)</option>
          <option value="all">All 100 Icons (12 Pages)</option>
        </select>
      </label>
      <label><input type="checkbox" id="labelsToggle" checked /> Word Labels</label>
      <label><input type="checkbox" id="cutToggle" checked /> Scissor Cut Lines</label>
    </div>
    <button class="print-btn" onclick="window.print()">Print / Save US Letter PDF</button>
  </header>

  <div class="meta-note">
    <span id="statusText">Showing 17 flashcards (2 US Letter pages)</span>
    <span>MIT Open SVG Kit · More free printables at <a href="https://worksheetmaker.app" target="_blank" rel="noopener">WorksheetMaker.app</a></span>
  </div>

  <main id="sheetsRoot"></main>

  <script>
    const ICONS = ${JSON.stringify(catalog.icons.map(({ id, label, category, bwPath, colorPath }) => ({ id, label, category, bwPath, colorPath })))};
    const root = document.getElementById("sheetsRoot");
    const modeSelect = document.getElementById("modeSelect");
    const catSelect = document.getElementById("catSelect");
    const labelsToggle = document.getElementById("labelsToggle");
    const cutToggle = document.getElementById("cutToggle");
    const statusText = document.getElementById("statusText");

    function render() {
      const mode = modeSelect.value;
      const cat = catSelect.value;
      const showLabels = labelsToggle.checked;
      const showCut = cutToggle.checked;

      const list = cat === "all" ? ICONS : ICONS.filter((i) => i.category === cat);
      const pages = Math.ceil(list.length / 9);
      statusText.textContent = "Showing " + list.length + " flashcards (" + pages + " US Letter " + (pages === 1 ? "page" : "pages") + ")";

      root.className = showLabels ? "" : "hide-labels";
      root.innerHTML = "";

      for (let p = 0; p < list.length; p += 9) {
        const sheet = document.createElement("section");
        sheet.className = "sheet";
        const slice = list.slice(p, p + 9);
        for (const icon of slice) {
          const card = document.createElement("div");
          card.className = showCut ? "card" : "card no-cut";
          const img = document.createElement("img");
          img.src = "../" + (mode === "bw" ? icon.bwPath : icon.colorPath);
          img.alt = icon.label;
          const lbl = document.createElement("div");
          lbl.className = "card-label";
          lbl.textContent = icon.label;
          const catEl = document.createElement("div");
          catEl.className = "card-cat";
          catEl.textContent = icon.category.replace(/-/g, " ");
          card.appendChild(img);
          card.appendChild(lbl);
          card.appendChild(catEl);
          sheet.appendChild(card);
        }
        root.appendChild(sheet);
      }
    }

    modeSelect.addEventListener("change", render);
    catSelect.addEventListener("change", render);
    labelsToggle.addEventListener("change", render);
    cutToggle.addEventListener("change", render);
    render();
  </script>
</body>
</html>
`;

fs.mkdirSync(path.join(ROOT, "examples"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "examples", "printable-flashcard-grid.html"), flashcardHtml, "utf8");
console.log(`Generated README.md (${readme.length} bytes) & examples/printable-flashcard-grid.html (${flashcardHtml.length} bytes)`);
