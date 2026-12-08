import { useCallback, useEffect, useRef, useState } from 'react';
import Editor from './Editor.jsx';
import Icon from '../components/Icon.jsx';

const STORAGE_KEY = 'py-cheatsheet:files:v1';

const DEFAULT_FILES = [
  {
    name: 'main.py',
    text: `# Edit this code, then press Run (or Ctrl + Enter).
name = 'world'
print(f'Hello, {name}!')

for n in range(1, 6):
    print(n, 'squared is', n ** 2)
`,
  },
  {
    name: 'plot.py',
    text: `# numpy and matplotlib download the first time you import them.
import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 10, 200)
y1 = np.sin(x) * np.exp(-0.1 * x)
y2 = np.cos(x) * np.exp(-0.1 * x)

fig, ax = plt.subplots(figsize=(8, 5))
ax.plot(x, y1, color='#f26b3a', linewidth=2, label='Damped sine')
ax.plot(x, y2, color='#5b7a60', linewidth=2, label='Damped cosine')
ax.set_title('Damped Oscillations', fontsize=16, fontweight='bold')
ax.set_xlabel('Time (s)')
ax.set_ylabel('Amplitude')
ax.legend()
ax.grid(True, alpha=0.3)

plt.show()
`,
  },
];

const PLAY = 'M6 4l14 8-14 8V4Z';
const STOP = 'M6 6h12v12H6z';

function loadFiles() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved) && saved.length && saved.every((f) => typeof f.name === 'string' && typeof f.text === 'string')) {
      return saved;
    }
  } catch {
    /* storage blocked or corrupt: start fresh */
  }
  return DEFAULT_FILES;
}

/** Allowed new-file names: letters, digits, _ - . and an extension, like helper.py or data.txt. */
function checkName(name, files) {
  if (!/^[A-Za-z_][\w-]*\.(py|txt|csv|json|md)$/.test(name)) return 'Use a name like helper.py or data.txt.';
  if (files.some((f) => f.name === name)) return `${name} is already open.`;
  return null;
}

export default function Playground({ snippet, visible }) {
  const [files, setFiles] = useState(loadFiles);
  const [active, setActive] = useState(() => loadFiles()[0].name);
  const [docVersion, setDocVersion] = useState(0); // bumps when text is replaced from outside the editor
  const [stdin, setStdin] = useState('');
  const [chunks, setChunks] = useState([]); // terminal: [{ kind: 'out'|'err'|'in'|'sys', text }]
  const [plots, setPlots] = useState([]);
  const [outTab, setOutTab] = useState('terminal');
  const [status, setStatus] = useState('Python loads when you open this page.');
  const [pyVersion, setPyVersion] = useState(null);
  const [running, setRunning] = useState(false);
  const [newName, setNewName] = useState(null); // null = not adding a file
  const [nameError, setNameError] = useState(null);

  const worker = useRef(null);
  const runId = useRef(0);
  const filesRef = useRef(files);
  filesRef.current = files;
  const termRef = useRef(null);

  // Save tabs as you type.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(files));
    } catch {
      /* private mode: fine, just not saved */
    }
  }, [files]);

  const append = useCallback((kind, text) => {
    setChunks((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.kind === kind) return [...prev.slice(0, -1), { kind, text: last.text + text }];
      return [...prev, { kind, text }];
    });
  }, []);

  const startWorker = useCallback(() => {
    const w = new Worker(new URL('./pyodide.worker.js', import.meta.url), { type: 'module' });
    w.onmessage = (e) => {
      const m = e.data;
      if (m.type === 'status') setStatus(m.text);
      else if (m.type === 'ready') {
        setPyVersion(m.version);
        setStatus(`Python ${m.version} ready`);
      } else if (m.type === 'failed') setStatus('Python failed to load');
      else if (m.type === 'stdout') append('out', m.text);
      else if (m.type === 'stderr') append('err', m.text);
      else if (m.type === 'stdin') append('in', m.text);
      else if (m.type === 'plot') {
        setPlots((p) => [...p, m.png]);
        setOutTab('plots');
      } else if (m.type === 'done' && m.id === runId.current) {
        setRunning(false);
        setStatus(`${m.ok ? 'Finished' : 'Stopped with an error'} in ${(m.ms / 1000).toFixed(2)} s`);
      }
    };
    w.onerror = (e) => {
      append('err', `${e.message || 'The Python worker crashed.'}\n`);
      setRunning(false);
    };
    worker.current = w;
  }, [append]);

  // Start loading Python the first time the playground is shown.
  useEffect(() => {
    if (visible && !worker.current) startWorker();
  }, [visible, startWorker]);
  useEffect(() => () => worker.current?.terminate(), []);

  // Keep the terminal scrolled to the newest line.
  useEffect(() => {
    if (termRef.current) termRef.current.scrollTop = termRef.current.scrollHeight;
  }, [chunks]);

  const run = useCallback(
    (entryName, stdinText = stdin) => {
      if (!worker.current) startWorker();
      const all = filesRef.current;
      const current = all.find((f) => f.name === entryName) ?? all[0];
      const entry = current.name.endsWith('.py') ? current.name : all.find((f) => f.name.endsWith('.py'))?.name;
      if (!entry) {
        setChunks([{ kind: 'err', text: 'Add a .py file to run.\n' }]);
        return;
      }
      runId.current += 1;
      setRunning(true);
      setPlots([]);
      setOutTab('terminal');
      setChunks([{ kind: 'sys', text: `$ python ${entry}\n` }]);
      setStatus(`Running ${entry}…`);
      // On a phone the output sits under the editor: bring it into view.
      if (window.matchMedia('(max-width: 760px)').matches) {
        document.querySelector('.out-tabs')?.scrollIntoView({ block: 'start' });
      }
      worker.current.postMessage({
        type: 'run',
        id: runId.current,
        files: Object.fromEntries(all.map((f) => [f.name, f.text])),
        entry,
        stdin: stdinText === '' ? [] : stdinText.replace(/\r\n/g, '\n').split('\n'),
      });
    },
    [startWorker, stdin],
  );

  function stop() {
    worker.current?.terminate();
    worker.current = null;
    runId.current += 1;
    setRunning(false);
    append('err', '\nStopped. Python restarts, so files your code made are gone.\n');
    startWorker();
  }

  // A "Try it" button on the cheatsheet: open the snippet in example.py and run it.
  const lastSnippet = useRef(null);
  useEffect(() => {
    if (!snippet || snippet.key === lastSnippet.current) return;
    lastSnippet.current = snippet.key;
    const name = 'example.py';
    const next = filesRef.current.some((f) => f.name === name)
      ? filesRef.current.map((f) => (f.name === name ? { ...f, text: snippet.code } : f))
      : [...filesRef.current, { name, text: snippet.code }];
    filesRef.current = next;
    setFiles(next);
    setActive(name);
    setDocVersion((v) => v + 1);
    setStdin(snippet.stdin);
    if (running) {
      worker.current?.terminate();
      worker.current = null;
    }
    // run() reads filesRef, which already holds the snippet.
    setTimeout(() => run(name, snippet.stdin), 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snippet]);

  const file = files.find((f) => f.name === active) ?? files[0];

  function updateActive(text) {
    setFiles((prev) => prev.map((f) => (f.name === file.name ? { ...f, text } : f)));
  }

  function addFile(e) {
    e.preventDefault();
    const name = newName.trim();
    const err = checkName(name, files);
    if (err) {
      setNameError(err);
      return;
    }
    setFiles((prev) => [...prev, { name, text: name.endsWith('.py') ? `# ${name}\n` : '' }]);
    setActive(name);
    setNewName(null);
    setNameError(null);
  }

  function closeFile(name) {
    if (files.length === 1) return;
    const idx = files.findIndex((f) => f.name === name);
    const next = files.filter((f) => f.name !== name);
    setFiles(next);
    if (active === name) setActive(next[Math.max(0, idx - 1)].name);
  }

  function resetFiles() {
    setFiles(DEFAULT_FILES);
    setActive(DEFAULT_FILES[0].name);
    setDocVersion((v) => v + 1);
  }

  return (
    <div className="pg">
      {/* ---- Code ---- */}
      <div className="pg-col">
        <div className="pg-actions">
          {running ? (
            <button type="button" className="run" onClick={stop}>
              <Icon path={STOP} size={14} />
              Stop
            </button>
          ) : (
            <button type="button" className="run" onClick={() => run(file.name)}>
              <Icon path={PLAY} size={14} />
              Run <span className="kbd">Ctrl + Enter</span>
            </button>
          )}
          <button type="button" className="clear-btn" onClick={resetFiles} title="Put back main.py and plot.py">
            Reset files
          </button>
          <span className={`pg-status${running || !pyVersion ? ' busy' : ''}`} role="status">
            {status}
          </span>
        </div>

        <div className="pg-bar" role="tablist" aria-label="Files">
          {files.map((f) => (
            <div key={f.name} className={`file-tab${f.name === file.name ? ' on' : ''}`}>
              <span
                role="tab"
                tabIndex={0}
                aria-selected={f.name === file.name}
                className="name"
                onClick={() => setActive(f.name)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActive(f.name)}
              >
                {f.name}
              </span>
              {files.length > 1 && (
                <button type="button" className="x" aria-label={`Close ${f.name}`} onClick={() => closeFile(f.name)}>
                  ×
                </button>
              )}
            </div>
          ))}
          {newName === null ? (
            <button type="button" className="file-add" aria-label="New file" onClick={() => setNewName('')}>
              +
            </button>
          ) : (
            <form className="file-new" onSubmit={addFile}>
              <input
                autoFocus
                value={newName}
                placeholder="helper.py"
                aria-label="New file name"
                onChange={(e) => {
                  setNewName(e.target.value);
                  setNameError(null);
                }}
                onBlur={() => !newName && setNewName(null)}
                onKeyDown={(e) => e.key === 'Escape' && setNewName(null)}
              />
            </form>
          )}
        </div>
        {nameError && <p className="error">{nameError}</p>}

        <Editor
          docKey={`${file.name}:${docVersion}`}
          value={file.text}
          language={file.name.endsWith('.py') ? 'python' : 'text'}
          onChange={updateActive}
          onRun={() => run(file.name)}
        />

        <div className="stdin">
          <label className="lbl" htmlFor="pg-stdin">
            Input for input(), one answer per line
          </label>
          <textarea
            id="pg-stdin"
            value={stdin}
            spellCheck={false}
            placeholder="Ada&#10;36"
            onChange={(e) => setStdin(e.target.value)}
          />
          <p className="pg-hint">Every tab is saved in this browser and written next to your code, so import helper and open('data.txt') work.</p>
        </div>
      </div>

      {/* ---- Output ---- */}
      <div className="pg-col">
        <div className="out-tabs" role="tablist" aria-label="Output">
          <button
            type="button"
            role="tab"
            className={`pill${outTab === 'terminal' ? ' on' : ''}`}
            aria-selected={outTab === 'terminal'}
            onClick={() => setOutTab('terminal')}
          >
            Terminal
          </button>
          <button
            type="button"
            role="tab"
            className={`pill${outTab === 'plots' ? ' on' : ''}`}
            aria-selected={outTab === 'plots'}
            onClick={() => setOutTab('plots')}
          >
            Plots{plots.length > 0 && <span className="badge">{plots.length}</span>}
          </button>
          <span className="spacer" />
          <button
            type="button"
            className="clear-btn"
            onClick={() => (outTab === 'plots' ? setPlots([]) : setChunks([]))}
          >
            Clear
          </button>
        </div>

        {outTab === 'terminal' &&
          (chunks.length === 0 ? (
            <div className="empty">
              <Icon path="M4 17l6-5-6-5M12 19h8" size={28} />
              <strong>Your program's output shows here</strong>
              <span>
                Press Run or <span className="kbd">Ctrl</span> + <span className="kbd">Enter</span> to run your code
              </span>
            </div>
          ) : (
            <pre className="terminal" ref={termRef} aria-live="polite">
              {chunks.map((c, i) => (
                <span key={i} className={c.kind === 'out' ? undefined : c.kind}>
                  {c.text}
                </span>
              ))}
            </pre>
          ))}

        {outTab === 'plots' &&
          (plots.length === 0 ? (
            <div className="empty">
              <Icon path="M4 20V4M4 20h16M8 16l4-5 3 3 5-6" size={28} />
              <strong>No plots yet</strong>
              <span>Draw with matplotlib, then Run. Every open figure shows here.</span>
            </div>
          ) : (
            <div className="plots">
              {plots.map((png, i) => (
                <figure key={i}>
                  <img src={`data:image/png;base64,${png}`} alt={`Figure ${i + 1}`} />
                  <figcaption>
                    <span>Figure {i + 1}</span>
                    <a href={`data:image/png;base64,${png}`} download={`figure-${i + 1}.png`}>
                      Download PNG
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
      </div>
    </div>
  );
}
