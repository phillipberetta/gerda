// Keep URL identity consistent with the browser, including queries and fragments.
function resolve(url, base) {
  if (typeof url !== 'string' || !url.trim()) return null;
  try {
    const target = new URL(url, base);
    return ['http:', 'https:'].includes(target.protocol) ? target.href : null;
  } catch {
    return null;
  }
}

function topics(title) {
  const tags = ['records'];
  if (/medical|detention|torture|third.country|removal/i.test(title)) tags.push('CAT');
  if (/UN |Reuters.*Gaza|WHO|FAO|Sudan|humanitarian/i.test(title)) tags.push('Brigid');
  return tags;
}

const newestFirst = (a, b) => b.date.localeCompare(a.date);

export function buildArchive(manifest, editions, base) {
  const groups = new Map();
  function add(record) {
    const url = resolve(record.url, base);
    if (!url) return;
    if (!groups.has(url)) groups.set(url, []);
    groups.get(url).push({ ...record, url, reader: resolve(record.reader, base) });
  }

  for (const entry of manifest) {
    if (entry?.date && Array.isArray(entry.tags)) add({ ...entry, kind: 'manifest' });
  }

  for (const edition of editions) {
    if (!edition?.date) continue;
    const { date, title, summary } = edition;
    const sources = Array.isArray(edition.sources)
      ? edition.sources.filter(s => typeof s?.url === 'string')
      : [];
    const srt = resolve(edition.srt, base);
    // Older editions may have no dated source reader.
    const reader = sources.find(source => source.url.startsWith('docs/'))?.url;
    add({
      kind: 'edition', title, date, url: srt, reader, tags: ['Gerda'],
      status: 'archived SRT', note: summary
    });
    for (const source of sources) {
      if (source.url.startsWith('docs/')) continue;
      add({
        kind: 'citation', title: source.title, url: source.url, date,
        editionTitle: title, reader, srt, tags: topics(source.title),
        status: 'imported archive link', note: 'Edition date. Source date may differ. Not freshly verified.'
      });
    }
  }

  return Array.from(groups.values(), references => {
    references.sort(newestFirst);
    // Preserve the curated date, corrections, topics and related link even on a later citation.
    const lead = references.find(ref => ref.kind === 'manifest') ?? references[0];
    const searchText = references.map(ref => [
      ref.title, ref.editionTitle, ref.date, ref.url, ref.status, ref.note, ...ref.tags
    ].join(' ')).join('\n').toLowerCase();
    return { lead, references, searchText };
  }).sort((a, b) => newestFirst(a.lead, b.lead));
}
