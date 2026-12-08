// Runs Python with Pyodide in a Web Worker, so a long loop never freezes the page.
// Stop = the page terminates this worker and starts a fresh one.
//
// Messages in:   { type: 'run', id, files: {name: text}, entry, stdin: [lines] }
// Messages out:  { type: 'status', text }           loading progress
//                { type: 'ready', version }          Python is ready
//                { type: 'stdout' | 'stderr', text } program output, as it happens
//                { type: 'plot', png }               one matplotlib figure (base64 PNG)
//                { type: 'done', id, ok, ms }        the run finished

// Pinned Pyodide release (Python 3.14). Change both numbers together.
const PYODIDE_VERSION = '314.0.8';
const INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
const HOME = '/home/pyodide';

let pyodide = null;
let stdinLines = [];
const decoder = { out: new TextDecoder(), err: new TextDecoder() };

const post = (msg) => self.postMessage(msg);

// Python code run once after loading: send matplotlib figures back to the page
// instead of trying to open a window.
const SETUP = `
import os, sys
os.environ['MPLBACKEND'] = 'Agg'

def __collect_figures():
    if 'matplotlib.pyplot' not in sys.modules:
        return []
    import io, base64
    plt = sys.modules['matplotlib.pyplot']
    pngs = []
    for n in plt.get_fignums():
        buf = io.BytesIO()
        plt.figure(n).savefig(buf, format='png', dpi=110, bbox_inches='tight')
        pngs.append(base64.b64encode(buf.getvalue()).decode())
    plt.close('all')
    return pngs

def __patch_show():
    # plt.show() does nothing here: figures are collected when the run ends.
    if 'matplotlib.pyplot' in sys.modules:
        sys.modules['matplotlib.pyplot'].show = lambda *a, **k: None

def __forget_modules(names):
    # So an edited helper.py is imported fresh on the next run.
    for n in names:
        sys.modules.pop(n, None)
`;

async function init() {
  post({ type: 'status', text: 'Loading Python…' });
  const { loadPyodide } = await import(/* @vite-ignore */ `${INDEX_URL}pyodide.mjs`);
  pyodide = await loadPyodide({ indexURL: INDEX_URL });

  pyodide.setStdout({
    write: (buf) => {
      post({ type: 'stdout', text: decoder.out.decode(buf, { stream: true }) });
      return buf.length;
    },
  });
  pyodide.setStderr({
    write: (buf) => {
      post({ type: 'stderr', text: decoder.err.decode(buf, { stream: true }) });
      return buf.length;
    },
  });
  // input() reads the next line of the Input box, and echoes it like a terminal would.
  pyodide.setStdin({
    stdin: () => {
      if (stdinLines.length === 0) return null; // no more input → EOFError
      const line = stdinLines.shift();
      post({ type: 'stdin', text: `${line}\n` });
      return `${line}\n`;
    },
  });

  pyodide.FS.mkdirTree(HOME);
  pyodide.FS.chdir(HOME);
  await pyodide.runPythonAsync(SETUP);

  const version = pyodide.runPython('import sys; sys.version.split()[0]');
  post({ type: 'ready', version });
}

const ready = init().catch((err) => {
  post({ type: 'stderr', text: `Python couldn't load: ${err.message}\nCheck your connection and reload the page.\n` });
  post({ type: 'failed' });
  throw err;
});

/** Keep only the traceback lines that point at the user's own files. */
function cleanTraceback(message) {
  const lines = message.split('\n');
  const first = lines.findIndex((l) => /^\s*File "(?!\/lib\/|<frozen)/.test(l));
  if (first === -1) return message;
  return ['Traceback (most recent call last):', ...lines.slice(first)].join('\n');
}

async function run({ id, files, entry, stdin }) {
  await ready;
  const started = performance.now();
  stdinLines = [...stdin];

  // Write every editor tab to the working folder, so `import helper` and open('data.txt') work.
  const pyNames = [];
  for (const [name, text] of Object.entries(files)) {
    pyodide.FS.writeFile(`${HOME}/${name}`, text);
    if (name.endsWith('.py')) pyNames.push(name.slice(0, -3));
  }
  pyodide.globals.get('__forget_modules')(pyodide.toPy(pyNames));

  const code = files[entry];
  let ok = true;
  try {
    // numpy, matplotlib, … are downloaded the first time they're imported. Look at
    // the file being run plus any of the user's own modules it imports.
    const mine = Object.keys(files).filter((n) => n.endsWith('.py') && n !== entry);
    const used = mine.filter((n) => new RegExp(`\\b(import|from)\\s+${n.slice(0, -3)}\\b`).test(code));
    const allCode = [code, ...used.map((n) => files[n])].join('\n');
    await pyodide.loadPackagesFromImports(allCode, {
      messageCallback: (m) => post({ type: 'status', text: m }),
      errorCallback: (m) => post({ type: 'status', text: m }),
    });
    post({ type: 'status', text: `Running ${entry}…` });
    if (/\bmatplotlib\b/.test(allCode)) {
      // Import pyplot first so plt.show() can be swapped out before the user's code calls it.
      try {
        pyodide.runPython("import matplotlib\nmatplotlib.use('Agg')\nimport matplotlib.pyplot\n__patch_show()");
      } catch {
        /* not installed: the user's own import shows the error */
      }
    }

    const globals = pyodide.toPy({ __name__: '__main__', __file__: entry });
    await pyodide.runPythonAsync(code, { globals, filename: entry });
    globals.destroy();
  } catch (err) {
    ok = false;
    const text = err.type ? cleanTraceback(err.message) : String(err);
    post({ type: 'stderr', text: text.endsWith('\n') ? text : `${text}\n` });
  }

  // Flush any half-written line left in the decoders.
  const tailOut = decoder.out.decode();
  if (tailOut) post({ type: 'stdout', text: tailOut });

  try {
    const pngs = pyodide.globals.get('__collect_figures')().toJs();
    for (const png of pngs) post({ type: 'plot', png });
  } catch (err) {
    post({ type: 'stderr', text: `Couldn't draw the plot: ${err.message}\n` });
  }

  post({ type: 'done', id, ok, ms: Math.round(performance.now() - started) });
}

self.onmessage = (e) => {
  if (e.data.type === 'run') run(e.data);
};
