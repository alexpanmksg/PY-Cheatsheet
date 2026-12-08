import { useEffect, useRef } from 'react';
import { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter, drawSelection } from '@codemirror/view';
import { EditorState } from '@codemirror/state';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { syntaxHighlighting, indentOnInput, bracketMatching } from '@codemirror/language';
import { classHighlighter } from '@lezer/highlight';
import { python } from '@codemirror/lang-python';

// Bit Lab look for CodeMirror: recessed fill, mono, sage gutter marks, orange cursor.
const bitLabTheme = EditorView.theme(
  {
    '&': { height: '100%', backgroundColor: 'var(--bg-sidebar)', color: 'var(--text-soft)', fontSize: '14px' },
    '.cm-scroller': { fontFamily: 'var(--font-mono)', lineHeight: '1.65' },
    '.cm-content': { padding: '12px 0', caretColor: 'var(--orange)' },
    '.cm-cursor, .cm-dropCursor': { borderLeft: '2px solid var(--orange)' },
    '&.cm-focused': { outline: '2px solid var(--orange)', outlineOffset: '-2px' },
    '.cm-gutters': { backgroundColor: 'var(--bg-sidebar)', color: 'var(--text-faint)', border: 'none', borderRight: '1px solid var(--line)' },
    '.cm-lineNumbers .cm-gutterElement': { padding: '0 12px 0 14px' },
    '.cm-activeLine': { backgroundColor: '#2a2a2a' },
    '.cm-activeLineGutter': { backgroundColor: '#2a2a2a', color: 'var(--sage)' },
    '.cm-selectionBackground, &.cm-focused .cm-selectionBackground, ::selection': { backgroundColor: '#4a5a4d !important' },
    '.cm-matchingBracket': { backgroundColor: 'transparent', outline: '1px solid var(--sage)' },
  },
  { dark: true },
);

/**
 * A CodeMirror 6 editor for one file.
 * `docKey` changes when another tab is shown; then the editor swaps its text.
 */
export default function Editor({ docKey, value, language, onChange, onRun }) {
  const host = useRef(null);
  const view = useRef(null);
  const handlers = useRef({ onChange, onRun });
  handlers.current = { onChange, onRun };

  useEffect(() => {
    const runKey = { key: 'Mod-Enter', preventDefault: true, run: () => (handlers.current.onRun(), true) };
    view.current = new EditorView({
      parent: host.current,
      state: EditorState.create({
        doc: value,
        extensions: [
          lineNumbers(),
          highlightActiveLineGutter(),
          highlightActiveLine(),
          drawSelection(),
          history(),
          indentOnInput(),
          bracketMatching(),
          language === 'python' ? python() : [],
          syntaxHighlighting(classHighlighter),
          EditorState.tabSize.of(4),
          keymap.of([runKey, indentWithTab, ...defaultKeymap, ...historyKeymap]),
          EditorView.updateListener.of((u) => {
            if (u.docChanged) handlers.current.onChange(u.state.doc.toString());
          }),
          EditorView.contentAttributes.of({ 'aria-label': 'Code editor' }),
          bitLabTheme,
        ],
      }),
    });
    return () => view.current.destroy();
    // A new editor for each file tab; `value` updates within a tab come from typing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [docKey, language]);

  return <div className="editor" ref={host} />;
}
