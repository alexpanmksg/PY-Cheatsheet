# PY Cheatsheet: Python Fundamentals

**Live site:** https://alexpanmksg.github.io/PY-Cheatsheet/

A Python cheatsheet for beginners, one page per topic, with a Python playground that runs in the browser. It uses the [Bit Lab](https://github.com/alexpanmksg/Bit-Lab) design system and layout: pick a section in the left menu, read it in the main panel.

## What's in it

| # | Section | # | Section |
|---|---------|---|---------|
| 01 | Variables & print | 09 | Lists & list methods |
| 02 | Data types & type() | 10 | Dictionaries |
| 03 | Numbers & arithmetic | 11 | Built-in functions |
| 04 | Comparisons & booleans | 12 | Loops |
| 05 | Casting | 13 | Functions |
| 06 | Strings | 14 | File I/O |
| 07 | Indexing & slicing | 15 | Modules (os, subprocess, time, random, string, hashlib) |
| 08 | String methods | ▶ | **Playground** |

Each section has a quick-reference table, worked examples with their output (in orange), and a "Watch out" list of common mistakes. The content follows the XE105 Python Fundamentals course workbooks; Functions and File I/O were added on top.

**Playground:** real Python 3.14 via [Pyodide](https://pyodide.org/), in a Web Worker.

- File tabs (`main.py`, `plot.py`, add your own with **+**). Every tab is written to Python's working folder, so `import helper` and `open('data.txt')` work. Tabs are saved in your browser.
- **Run** or **Ctrl + Enter** runs the tab you're on. **Stop** ends a loop that never finishes.
- **Terminal** shows output and errors. **Plots** shows every matplotlib figure, with a PNG download.
- numpy, matplotlib and other Pyodide packages download the first time you import them.
- `input()` reads from the **Input** box, one line per call.
- Every cheatsheet example has a **Try it** button that opens it in the playground as `example.py` and runs it.

It works on desktop and phones. Below 760px the layout is one column with a swipeable section strip pinned to the top.

## Quick start

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
npm install
npm run dev              # http://localhost:5173/PY-Cheatsheet/
npm test                 # content shape tests (Vitest)
npm run check:snippets   # runs every example with your local Python and compares the output
npm run build            # production build into dist/
npm run preview          # serve the production build
```

## Project structure

```
index.html                  Page shell, fonts, #root
vite.config.js              Vite + Vitest config (base path /PY-Cheatsheet/)
src/
  main.jsx                  Entry point
  App.jsx                   Layout (sidebar + main panel), hash routing (#/loops)
  content/sections.js       ALL cheatsheet text and examples: edit this to change content
  content/sections.test.js  Shape tests for the content
  components/
    Sidebar.jsx               Logo, section tabs in groups, credits
    SectionView.jsx           Quick reference, examples, "Watch out"
    CodeBlock.jsx             Read-only highlighted Python (lezer)
    RichText.jsx              `backticks` → inline code
    Icon.jsx                  One-path stroke icon
  playground/
    Playground.jsx            File tabs, Run/Stop, Input, Terminal and Plots
    Editor.jsx                CodeMirror 6 with a Bit Lab theme
    pyodide.worker.js         Loads Pyodide from jsDelivr and runs code
  styles/
    global.css                Bit Lab tokens and classes, then this site's additions
    mobile.css                Phone layout (≤ 760px)
scripts/check-snippets.mjs  Checks every example's output against real Python
.github/workflows/deploy.yml  Builds and publishes to GitHub Pages on push to main
```

## Editing content

Everything the cheatsheet says is in [`src/content/sections.js`](src/content/sections.js). Each example's `out` must be exactly what the code prints: run `npm run check:snippets` after an edit. Mark examples whose output changes every run (random, time) or that can't run in a browser (subprocess) with `check: false`.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: `npm ci` → `npm test` → `npm run build` → deploy `dist/` to GitHub Pages. In the repo settings, **Pages → Source** must be **GitHub Actions**.

The Pyodide version is pinned in `src/playground/pyodide.worker.js` (`PYODIDE_VERSION`).
