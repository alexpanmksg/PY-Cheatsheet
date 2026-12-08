import { useMemo } from 'react';
import { highlightCode, classHighlighter } from '@lezer/highlight';
import { pythonLanguage } from '@codemirror/lang-python';

/** Splits Python source into [text, className] runs, one array per line. */
export function highlightPython(code) {
  const lines = [[]];
  highlightCode(
    code,
    pythonLanguage.parser.parse(code),
    classHighlighter,
    (text, classes) => lines[lines.length - 1].push([text, classes]),
    () => lines.push([]),
  );
  return lines;
}

/** A read-only, syntax-highlighted Python snippet. */
export default function CodeBlock({ code }) {
  const lines = useMemo(() => highlightPython(code), [code]);
  return (
    <pre className="code">
      <code>
        {lines.map((runs, i) => (
          <span key={i}>
            {runs.map(([text, cls], j) =>
              cls ? (
                <span key={j} className={cls}>
                  {text}
                </span>
              ) : (
                text
              ),
            )}
            {i < lines.length - 1 ? '\n' : null}
          </span>
        ))}
      </code>
    </pre>
  );
}
