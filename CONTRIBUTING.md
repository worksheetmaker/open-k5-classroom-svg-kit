# Contributing to Open K-5 Classroom SVG Kit

Thank you for contributing copyright-free classroom vector artwork for teachers, parents, and educational app developers.

## Design & Safety Standards

1. **Public-school inclusive & child-safe**: No violence, horror, sharp/hazardous tools, open flames, alcohol, religious symbols, or third-party trademarks/characters.
2. **Dual-state parity required**: Every icon must provide both an **Ink-Saver B&W** outline SVG (`svg-bw/`) and a matching **Color** SVG (`svg-color/`).
3. **Photocopier-friendly B&W**: Keep B&W icons crisp vector line art with clear strokes on transparent/white backgrounds and zero heavy solid black fills.
4. **Clean, XSS-safe SVG**: Include an explicit `viewBox`, no `<script>` elements, no inline `on*` event handlers, and no external `<image>` / font requests.
5. **Run validation**: Execute `node scripts/validate-svgs.mjs` before opening a pull request.
