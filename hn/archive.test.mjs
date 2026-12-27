import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildArchive } from './archive.js';

const base = 'https://example.org/reader/#repeated';
const json = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const manifest = json('./sources.json');
const editions = json('../editions/index.json');
const rows = buildArchive(manifest, editions, base);
const sources = rows.filter(row => row.lead.kind !== 'edition');

test('one headline per resolved URL and every source occurrence retained', () => {
  // Compute expected references from both feeds so new editions need no count updates.
  const expected = manifest.map(m => ['manifest', m.date, m.title, new URL(m.url, base).href]);
  for (const e of editions) {
    for (const s of e.sources ?? []) {
      if (s.url && !s.url.startsWith('docs/')) {
        expected.push(['citation', e.date, s.title, new URL(s.url, base).href]);
      }
    }
  }
  const actual = sources.flatMap(row =>
    row.references.map(r => [r.kind, r.date, r.title, r.url]));
  assert.deepEqual(actual.sort(), expected.sort());
  assert.equal(new Set(rows.map(row => row.lead.url)).size, rows.length);
  assert.equal(rows.length - sources.length, editions.length);
  assert.ok(rows.every((row, i) => !i || row.lead.date <= rows[i - 1].lead.date));
});

test('a later citation leaves the HN correction, date, tags and reader intact', () => {
  const row = sources.find(r => r.lead.url.includes('/tuberculosis-cases-confirmed-at-appleton-'));
  const entry = manifest.find(m => m.url === row.lead.url);
  for (const key of ['title', 'date', 'status', 'note', 'tags', 'reader']) {
    assert.deepEqual(row.lead[key], entry[key]);
  }
  const cited = row.references.find(r => r.kind === 'citation' && r.date === '2026-12-21');
  assert.equal(cited.reader, 'https://example.org/reader/docs/2026-12-21.md');
  assert.ok(row.searchText.includes(cited.title.toLowerCase()));
});

test('older labels and corrections are searchable and a missing reader stays missing', () => {
  const statute = sources.find(r => r.lead.url.endsWith('/uscode/text/8/1357'));
  const first = statute.references.find(r => r.date === '2026-11-30');
  assert.equal(first.reader, null);
  assert.equal(first.srt, 'https://example.org/reader/editions/2026-11-30.srt');
  assert.ok(statute.searchText.includes('8 u.s.c. §1357(g)'));
  const un = sources.find(r => r.lead.url.endsWith('/sg/fr/node/401528'));
  assert.ok(un.searchText.includes('date corrected'));
  assert.ok(un.searchText.includes('2026-12-03'));
});

test('out-of-order imports resolve relative links, preserve query and fragment, and skip unsafe URLs', () => {
  const groups = buildArchive([], [
    { date: '2026-01-01', sources: [{ title: 'Early', url: './a' }] },
    { date: '2026-01-03', sources: null },
    { date: '2026-01-02', sources: [
      { title: 'Latest', url: 'https://EXAMPLE.org/reader/a' },
      { title: 'Other label', url: 'a' }, { title: 'Page', url: 'a#p2' },
      { title: 'Query', url: 'a?q=1' }, { url: 'javascript:void(0)' }, { url: ' ' }, {}
    ] }
  ], base);
  assert.equal(groups.length, 3);
  assert.equal(groups[0].lead.title, 'Latest');
  assert.deepEqual(groups[0].references.map(r => r.title), ['Latest', 'Other label', 'Early']);
  const [only] = buildArchive([{ title: 'Entry', date: '2026-01-01', tags: [],
    url: './a', reader: 'data:text/html,unsafe' }], [], base);
  assert.equal(only.lead.reader, null);
});
