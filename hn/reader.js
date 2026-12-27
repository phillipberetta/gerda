import { buildArchive } from './archive.js';

const $ = id => document.getElementById(id);
const tabs = ['all', 'repeated', 'records', 'research', 'Brigid', 'SAVE', 'CAT', 'IHRA / WWII', 'Gerda'];
let items = [];

function link(title, href) {
  const a = document.createElement('a');
  a.textContent = title;
  a.href = href;
  return a;
}

for (const tab of tabs) {
  const a = link(tab, '#' + encodeURIComponent(tab));
  $('nav').append(a);
}

function historyPanel({ lead, references: refs }, open) {
  const details = document.createElement('details');
  details.open = open;
  const summary = document.createElement('summary');
  const first = refs.at(-1).date;
  const last = refs[0].date;
  summary.textContent = refs.length + ' references · ' + first + (first === last ? '' : ' to ' + last);
  details.append(summary);

  for (const ref of refs) {
    const row = document.createElement('div');
    const date = document.createElement('time');
    date.dateTime = ref.date;
    date.textContent = ref.date;
    row.append(date, ' · ');
    if (ref.kind === 'manifest') {
      row.append('HN · ', link('source manifest', 'hn/sources.json'));
      if (ref !== lead) {
        row.append(' · ', ref.title, ' · ', ref.status);
        if (ref.note) row.append(' · ', ref.note);
        if (ref.reader) row.append(' · ', link('source reader', ref.reader));
      }
    } else {
      row.append('Gerda · ', ref.editionTitle || ref.title);
      if (ref.reader) row.append(' · ', link('source reader', ref.reader));
      if (ref.srt) row.append(' · ', link('SRT', ref.srt));
      if (ref.title !== lead.title) {
        const label = document.createElement('div');
        label.className = 'label';
        label.textContent = 'Cited as “' + ref.title + '”';
        row.append(label);
      }
    }
    details.append(row);
  }
  return details;
}

function headline(group, expand) {
  const item = group.lead;
  const li = document.createElement('li');
  const host = document.createElement('small');
  host.textContent = ' (' + new URL(item.url).hostname + ')';
  li.append(link(item.title, item.url), host);

  const meta = document.createElement('div');
  meta.className = 'meta';
  meta.textContent = [item.date, item.tags.join(' / '), item.status, item.note].filter(Boolean).join(' · ');
  if (item.kind === 'citation' && group.references.length === 1) {
    meta.append(' | Gerda · ', item.editionTitle);
    if (item.srt) meta.append(' · ', link('SRT', item.srt));
  }
  if (item.reader && (item.kind !== 'citation' || group.references.length === 1)) {
    meta.append(' | ', link('source reader', item.reader));
  }
  li.append(meta);
  if (group.references.length > 1) li.append(historyPanel(group, expand));
  return li;
}

function count(n, name) {
  return n + ' ' + name + (n === 1 ? '' : 's');
}

function render() {
  const filter = tabs.find(tab => location.hash === '#' + encodeURIComponent(tab)) ?? 'all';
  $('guide').hidden = filter !== 'repeated';
  for (const a of $('nav').children) {
    if (a.textContent === filter) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  const query = $('search').value.toLowerCase().trim();
  const shown = items.filter(item => {
    if (query && !item.searchText.includes(query)) return false;
    if (filter === 'repeated') return item.references.length > 1;
    return filter === 'all' || item.lead.tags.includes(filter);
  });
  $('items').replaceChildren(...shown.map(item => headline(item, filter === 'repeated' || !!query)));
  const sources = shown.filter(item => item.lead.kind !== 'edition');
  const references = sources.reduce((n, item) => n + item.references.length, 0);
  const editions = shown.length - sources.length;
  const totals = [];
  if (sources.length) totals.push(count(sources.length, 'source'), count(references, 'reference'));
  if (editions) totals.push(count(editions, 'Gerda edition'));
  $('count').textContent = totals.join(' · ') || 'No matches';
}

async function get(path) {
  const response = await fetch(path, { cache: 'no-cache' });
  if (!response.ok) throw Error(path);
  const data = await response.json();
  if (!Array.isArray(data)) throw Error(path);
  return data;
}

async function load() {
  const failures = [];
  const [manifest, editions] = await Promise.all(['hn/sources.json', 'editions/index.json'].map(
    path => get(path).catch(() => { failures.push(path + ' unavailable'); return []; })
  ));
  items = buildArchive(manifest, editions, location.href);
  $('search').oninput = render;
  window.addEventListener('hashchange', render);
  render();
  $('status').textContent = failures.length ? failures.join(' · ') :
    'Archive and manifest loaded. Topic tags are discovery aids, not legal findings.';
}

load();
