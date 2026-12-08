import { describe, expect, it } from 'vitest';
import { SECTIONS, SECTION_GROUPS, PLAYGROUND } from './sections.js';

// Whether each example prints what it says is checked with real Python by
// `npm run check:snippets`. These tests check the shape the UI relies on.
describe('cheatsheet content', () => {
  it('has the 15 sections in course order', () => {
    expect(SECTIONS.map((s) => s.label)).toEqual([
      'Variables & print',
      'Data types & type()',
      'Numbers & arithmetic',
      'Comparisons & booleans',
      'Casting',
      'Strings',
      'Indexing & slicing',
      'String methods',
      'Lists & list methods',
      'Dictionaries',
      'Built-in functions',
      'Loops',
      'Functions',
      'File I/O',
      'Modules',
    ]);
  });

  it('numbers sections 01–15 with unique ids', () => {
    expect(SECTIONS.map((s) => s.num)).toEqual(SECTIONS.map((_, i) => String(i + 1).padStart(2, '0')));
    const ids = [...SECTIONS, PLAYGROUND].map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('puts every section in a known group', () => {
    const groups = SECTION_GROUPS.map((g) => g.id);
    for (const s of [...SECTIONS, PLAYGROUND]) expect(groups).toContain(s.group);
  });

  it.each(SECTIONS.map((s) => [s.label, s]))('%s has a reference table, examples and closed backticks', (_, s) => {
    expect(s.ref.length).toBeGreaterThan(0);
    expect(s.examples.length).toBeGreaterThan(0);
    for (const ex of s.examples) {
      expect(ex.title).toBeTruthy();
      expect(ex.code).toBeTruthy();
      expect(typeof ex.out).toBe('string');
    }
    for (const text of [s.lead, ...(s.traps ?? []), ...s.examples.map((e) => e.note ?? '')]) {
      expect(text.split('`').length % 2).toBe(1);
    }
  });
});
