import { useEffect, useRef, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import SectionView from './components/SectionView.jsx';
import RichText from './components/RichText.jsx';
import FullscreenButton from './components/FullscreenButton.jsx';
import Playground from './playground/Playground.jsx';
import { SECTIONS, PLAYGROUND } from './content/sections.js';

const ALL = [...SECTIONS, PLAYGROUND];

/** The section id from the URL hash (#/loops), or the first section. */
function idFromHash() {
  const id = window.location.hash.replace(/^#\/?/, '');
  return ALL.some((s) => s.id === id) ? id : SECTIONS[0].id;
}

export default function App() {
  const [activeId, setActiveId] = useState(idFromHash);
  // A snippet sent from a "Try it" button. The playground opens it in example.py.
  const [snippet, setSnippet] = useState(null);

  useEffect(() => {
    const onHash = () => setActiveId(idFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Each section starts at its top. On a phone the page scrolls as a whole, so
  // scroll to the panel, just under the sticky section strip.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const panel = document.querySelector('.panel');
    panel?.scrollTo(0, 0);
    if (window.matchMedia('(max-width: 760px)').matches && panel) {
      const strip = document.querySelector('.tool-nav')?.offsetHeight ?? 0;
      const top = panel.getBoundingClientRect().top + window.scrollY - strip;
      if (window.scrollY > top) window.scrollTo(0, top);
      // Keep the active tab visible in the sideways strip.
      const tab = document.querySelector('.tab.on');
      const nav = document.querySelector('.tool-nav');
      if (tab && nav) nav.scrollLeft = tab.offsetLeft - (nav.clientWidth - tab.offsetWidth) / 2;
    }
  }, [activeId]);

  const section = ALL.find((s) => s.id === activeId);
  const isPlayground = activeId === PLAYGROUND.id;

  function tryExample(ex) {
    setSnippet({ code: ex.code, stdin: ex.stdin ?? '', key: Date.now() });
    window.location.hash = `#/${PLAYGROUND.id}`;
  }

  return (
    <div className="app">
      <Sidebar activeId={activeId} onSelect={setActiveId} />

      <main className="panel">
        <header className="panel-header">
          <div className="panel-header-title">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="8" cy="8" r="7" fill="var(--sage)" />
              <path d="M5 10.5 8 5l3 5.5" stroke="var(--bg)" strokeWidth="1.6" fill="none" />
            </svg>
            <span className="cap">Python fundamentals cheatsheet</span>
          </div>
          <FullscreenButton />
        </header>

        <div className="section-intro">
          <div className="section-intro-heading">
            <span className="cap muted">
              {isPlayground ? 'Run code' : `${section.num} / ${section.label}`}
            </span>
            <h2 className="h2">{section.title}</h2>
          </div>
          <p className="lead">
            <RichText text={section.lead} />
          </p>
        </div>

        {!isPlayground && <SectionView key={section.id} section={section} onTry={tryExample} />}

        {/* The playground stays mounted, so Python stays loaded and your code
            and output survive a trip to the cheatsheet and back. */}
        <div className="tool-slot" hidden={!isPlayground}>
          <Playground snippet={snippet} visible={isPlayground} />
        </div>
      </main>
    </div>
  );
}
