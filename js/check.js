// Content checks for data/*.js. Open check.html in a browser after editing content.
// GEO.check() returns { errors, warnings, stats }; errors break the app, warnings deserve a look.
window.GEO = window.GEO || {};
GEO.check = function () {
  const { terms = [], units = [], categories = {}, readings = [], cases = [], diagrams = {} } = GEO;
  const errors = [], warnings = [];
  const err = (where, msg) => errors.push(`${where}: ${msg}`);
  const warn = (where, msg) => warnings.push(`${where}: ${msg}`);
  const isText = s => typeof s === 'string' && s.trim() !== '';
  const dupes = list => list.filter((x, i) => list.indexOf(x) !== i);
  const escRe = s => s.replace(/[.*+?^${}()|[\]\\\/-]/g, '\\$&');

  // Units and categories
  const unitIds = units.map(u => u.id);
  dupes(unitIds).forEach(id => err('units', `duplicate id ${id}`));
  const owner = {};
  units.forEach(u => {
    const at = `unit ${u.id}`;
    ['name', 'label'].forEach(f => { if (!isText(u[f])) err(at, `missing ${f}`); });
    (u.categories || []).forEach(c => {
      if (!categories[c]) err(at, `unknown category "${c}"`);
      if (owner[c]) err(at, `category "${c}" is also in unit ${owner[c]}`);
      owner[c] = u.id;
    });
  });
  Object.entries(categories).forEach(([k, c]) => {
    if (!owner[k]) warn(`category ${k}`, 'not in any unit, so its terms never appear');
    if (!isText(c.label)) err(`category ${k}`, 'missing label');
    if (!/^#[0-9a-f]{6}$/i.test(c.color || '')) err(`category ${k}`, `color "${c.color}" is not #rrggbb`);
  });

  // Terms
  dupes(terms.map(t => t.id)).forEach(id => err('terms', `duplicate id "${id}"`));
  dupes(terms.map(t => t.en)).forEach(en => err('terms', `duplicate en "${en}"`));
  const byEn = Object.fromEntries(terms.map(t => [t.en, t]));
  const diagramUse = {};
  terms.forEach((t, i) => {
    const at = `term "${t.id || '#' + i}"`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(t.id || '')) err(at, 'id must be lowercase words joined by hyphens');
    ['en', 'es', 'definition', 'example'].forEach(f => { if (!isText(t[f])) err(at, `missing ${f}`); });
    if (!categories[t.category]) err(at, `unknown category "${t.category}"`);
    if (isText(t.en) && isText(t.example) && !new RegExp('\\b' + escRe(t.en) + '\\b', 'i').test(t.example))
      err(at, `example does not contain "${t.en}", so the fill-in-the-blank would show no blank`);
    if (t.diagram !== undefined) {
      if (!diagrams[t.diagram]) err(at, `unknown diagram "${t.diagram}"`);
      diagramUse[t.diagram] = (diagramUse[t.diagram] || 0) + 1;
    }
    if (t.alternatives !== undefined && !(Array.isArray(t.alternatives) && t.alternatives.every(isText)))
      err(at, 'alternatives must be a list of words');
  });

  // Readings
  dupes(readings.map(r => r.id)).forEach(id => err('readings', `duplicate id "${id}"`));
  readings.forEach((r, i) => {
    const at = `reading "${r.id || '#' + i}"`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.id || '')) err(at, 'id must be lowercase words joined by hyphens');
    if (!unitIds.includes(r.unit)) err(at, `unknown unit ${r.unit}`);
    if (!categories[r.category]) err(at, `unknown category "${r.category}"`);
    else if (owner[r.category] !== r.unit) warn(at, `category "${r.category}" belongs to unit ${owner[r.category]}, not ${r.unit}`);
    if (!isText(r.title)) err(at, 'missing title');
    if (!r.figure || !diagrams[r.figure.diagram]) err(at, `unknown figure diagram "${r.figure && r.figure.diagram}"`);
    else diagramUse[r.figure.diagram] = (diagramUse[r.figure.diagram] || 0) + 1;
    (r.paragraphs || []).forEach((p, k) => {
      for (const m of p.matchAll(/\[\[(.+?)\]\]/g)) if (!byEn[m[1]]) err(at, `paragraph ${k + 1} links [[${m[1]}]], which is not a term`);
      if (/\[\[|\]\]/.test(p.replace(/\[\[(.+?)\]\]/g, ''))) err(at, `paragraph ${k + 1} has unbalanced [[ ]]`);
    });
    if (!(r.paragraphs || []).length) err(at, 'no paragraphs');
    (r.comprehension || []).forEach((q, k) => {
      const w = `${at} comprehension ${k + 1}`;
      if (!isText(q.question) || !isText(q.answer)) err(w, 'missing question or answer');
      if (!(q.distractors || []).length) err(w, 'needs at least one distractor');
      if ((q.distractors || []).includes(q.answer)) err(w, 'the answer is also listed as a distractor');
    });
    (r.trueFalse || []).forEach((q, k) => {
      if (!isText(q.statement) || typeof q.answer !== 'boolean') err(`${at} true/false ${k + 1}`, 'needs a statement and answer true or false');
    });
    const g = r.gaps || {};
    (g.sentences || []).forEach((s, k) => {
      const w = `${at} gap ${k + 1}`;
      if ((s.text || '').split('___').length !== 2) err(w, 'text must contain exactly one ___');
      if (!(s.answers || []).length || !s.answers.every(isText)) err(w, 'needs at least one answer');
      else if (!byEn[s.answers[0]] && !terms.some(t => s.answers.includes(t.en))) warn(w, `no term matches "${s.answers[0]}", so it does not count toward vocabulary progress`);
    });
    const bank = (g.sentences || []).map(s => (s.answers || [])[0]).concat(g.extraWords || []);
    dupes(bank).forEach(word => warn(at, `word bank lists "${word}" twice`));
    (r.match || []).forEach(en => { if (!byEn[en]) err(at, `match term "${en}" is not a term`); });
    dupes(r.match || []).forEach(en => err(at, `match lists "${en}" twice`));
    const defs = (r.match || []).map(en => byEn[en] && byEn[en].definition);
    if (dupes(defs).length) err(at, 'two match terms share a definition');
  });
  units.forEach(u => { if (!readings.some(r => r.unit === u.id)) warn(`unit ${u.id}`, 'has no readings'); });

  // Cases
  dupes(cases.map(c => c.id)).forEach(id => err('cases', `duplicate id "${id}"`));
  units.forEach(u => { if (!cases.some(c => c.unit === u.id)) err(`unit ${u.id}`, 'has no practice case; the default screen would break'); });
  cases.forEach((c, i) => {
    const at = `case "${c.id || '#' + i}"`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.id || '')) err(at, 'id must be lowercase words joined by hyphens');
    if (!unitIds.includes(c.unit)) err(at, 'unknown unit');
    ['title', 'document', 'goal', 'sound', 'soundTip', 'pattern', 'patternTip', 'patternExample', 'task', 'model']
      .forEach(f => { if (!isText(c[f])) err(at, `missing ${f}`); });
    (c.rows || []).forEach((row, k) => { if (row.length !== (c.headers || []).length) err(at, `row ${k + 1} has ${row.length} cells for ${(c.headers || []).length} headers`); });
    (c.decisions || []).forEach((d, k) => {
      const w = `${at} decision ${k + 1}`;
      if (!Number.isInteger(d.answer) || d.answer < 0 || d.answer >= (d.options || []).length) err(w, `answer ${d.answer} is not an option index`);
      if (!isText(d.prompt) || !isText(d.why)) err(w, 'missing prompt or why');
      if (d.audio && !isText(d.transcript)) err(w, 'audio needs a transcript');
    });
    if (!(c.checks || []).length) warn(at, 'no self-check items');
  });

  // Diagrams
  Object.entries(diagrams).forEach(([k, fn]) => {
    try { if (typeof fn() !== 'string') err(`diagram "${k}"`, 'does not return markup'); }
    catch (e) { err(`diagram "${k}"`, `throws ${e.message}`); }
    if (!diagramUse[k]) warn(`diagram "${k}"`, 'is not used by any term or reading');
  });

  const stats = {
    terms: terms.length, readings: readings.length, cases: cases.length, diagrams: Object.keys(diagrams).length,
    perUnit: units.map(u => ({
      unit: u.id, label: u.label,
      terms: terms.filter(t => (u.categories || []).includes(t.category)).length,
      readings: readings.filter(r => r.unit === u.id).length,
      cases: cases.filter(c => c.unit === u.id).length,
    })),
  };
  return { errors, warnings, stats };
};
