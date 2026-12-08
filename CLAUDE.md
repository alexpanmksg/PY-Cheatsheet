# CLAUDE.md

Guidance for Claude Code in this repository. README.md is the human-facing guide.

## What this is

**PY Cheatsheet**: a 15-section Python fundamentals cheatsheet plus a Pyodide playground. React 19 + Vite, plain JSX and CSS, same structure and design system as `alexpanmksg/Bit-Lab`. Deployed to GitHub Pages at https://alexpanmksg.github.io/PY-Cheatsheet/ from `alexpanmksg/PY-Cheatsheet`, branch `main`.

## Commands

```bash
npm run dev              # http://localhost:5173/PY-Cheatsheet/
npm test                 # Vitest: content shape
npm run check:snippets   # every example's `out` vs real Python (needs python3 / python)
npm run build
```

## Architecture

- `src/content/sections.js`: all content. `SECTION_GROUPS` order the sidebar; `PLAYGROUND` is the extra tab.
- `src/App.jsx`: hash routing (`#/<section id>`). The playground stays mounted (`hidden`) so Python stays loaded and code/output survive tab switches. Keep it that way.
- `src/playground/pyodide.worker.js`: Pyodide in a module Web Worker. Stop = terminate the worker and start a new one (no SharedArrayBuffer on GitHub Pages). matplotlib uses Agg; figures are collected after each run and sent as PNGs.
- Syntax colours use lezer's `classHighlighter` (`.tok-*` classes in `global.css`) for both the editor and the static code blocks.

## Conventions

- Bit Lab rules: dark only, square corners, no shadows. Orange is only for output (the "answer"). Sage is structure and selection. Text on orange/sage is `--ink-dark`.
- Reuse Bit Lab class names (`.tab .pill .chip .lbl .cap .error .panel-header .section-intro`).
- After changing an example, run `npm run check:snippets`.
- Check layouts at 375×812 and 1440×900 with no horizontal overflow.
- Pushing to `main` is a production deploy: confirm with the user first.
