/* NCLEX Prep — app logic. Plain JavaScript, no build step, works offline from file://. */
(function () {
'use strict';

/* ---------- data & helpers ---------- */
const CATS = window.NCLEX_CATEGORIES, QS = window.NCLEX_QUESTIONS, CASES = window.NCLEX_CASES;
const CARDS = window.NCLEX_FLASHCARDS, NOTES = window.NCLEX_NOTES, STRAT = window.NCLEX_STRATEGY;
const QMAP = Object.fromEntries(QS.map(q => [q.id, q]));
const BANK = QS.filter(q => !q.caseId);
const STORE = 'nclexprep.v1';
const main = document.getElementById('main');

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cat = id => CATS.find(c => c.id === id) || { name: id, short: id };
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const CJ = [
  { id: 'cj', name: 'Clinical Judgment (overall)' }, { id: 'rc', name: 'Recognize Cues' }, { id: 'ac', name: 'Analyze Cues' },
  { id: 'ph', name: 'Prioritize Hypotheses' }, { id: 'gs', name: 'Generate Solutions' }, { id: 'ta', name: 'Take Actions' }, { id: 'eo', name: 'Evaluate Outcomes' }
];
const TYPE_LABEL = { mc: 'Multiple choice', sata: 'Select all that apply', matrix: 'Matrix', cloze: 'Drop-down', highlight: 'Highlight', bowtie: 'Bowtie', order: 'Ordered response' };

function z(n) { return String(n).padStart(2, '0'); }
function dstr(d) { d = d || new Date(); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); }
function pdate(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(s, n) { const d = pdate(s); d.setDate(d.getDate() + n); return dstr(d); }
function daysBetween(a, b) { return Math.round((pdate(b) - pdate(a)) / 86400000); }
function fmt(s, o) { return pdate(s).toLocaleDateString(undefined, o || { weekday: 'short', month: 'short', day: 'numeric' }); }

/* ---------- state ---------- */
function defaults() {
  return { settings: { examDate: '2027-01-29', name: '' }, planStart: dstr(), cpr: [], answers: {}, flags: {}, history: [], cards: {}, done: {}, read: {}, qb: [] };
}
function load() {
  try { const s = JSON.parse(localStorage.getItem(STORE)); if (s) { const d = defaults(); Object.keys(d).forEach(k => { if (s[k] == null) s[k] = d[k]; }); return s; } } catch (e) { /* ignore */ }
  return defaults();
}
let S = load();
if (!S.seeded && !S.cpr.length && Array.isArray(window.NCLEX_SEED_CPR)) S.cpr = JSON.parse(JSON.stringify(window.NCLEX_SEED_CPR));
S.seeded = true;
/* One-time: the study plan officially starts on Dec 7, 2026 (requested start date); later new users start the day they open the app. */
if (!S.startFixed) { if (dstr() <= '2026-12-07') S.planStart = '2026-12-07'; S.startFixed = true; }
/* One-time: a paid question bank is planned from Jan 1, 2027 (editable/clearable in Settings). */
if (!S.qbFixed) { if (dstr() <= '2026-12-07') S.qbStart = '2027-01-01'; S.qbFixed = true; }
/* Every top-level part of the progress gets a "last changed" time (S._mt), so two devices can be merged
   part by part: the newer part wins, and answered questions and session history are combined. */
let keyCache = {};
function stampKeys(initial) {
  S._mt = S._mt || {}; const now = Date.now();
  Object.keys(S).forEach(k => { if (k === '_mt') return; const j = JSON.stringify(S[k]); if (!initial && keyCache[k] !== j) S._mt[k] = now; keyCache[k] = j; });
  if (!initial) Object.keys(keyCache).forEach(k => { if (!(k in S)) { S._mt[k] = now; delete keyCache[k]; } }); // removed parts count as changed
}
stampKeys(true);
function save() {
  stampKeys(false);
  try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { alert('Could not save progress: ' + e.message); }
  if (typeof scheduleSync === 'function') scheduleSync();
}
save();

/* ---------- cloud sync: each user signs in with their own GitHub token; progress lives in a secret gist ----------
   The token (gist scope only) and gist id are kept in their own localStorage key, never inside the progress itself,
   so Export progress never contains the token. */
const SYNC_KEY = 'nclexprep.sync', SYNC_FILE = 'nclex-prep-progress.json', GH = 'https://api.github.com';
function syncCfg() { try { return JSON.parse(localStorage.getItem(SYNC_KEY)) || null; } catch (e) { return null; } }
function setSyncCfg(c) { try { if (c) localStorage.setItem(SYNC_KEY, JSON.stringify(c)); else localStorage.removeItem(SYNC_KEY); } catch (e) { /* ignore */ } }
const SY = { busy: false, again: false, timer: null, status: '', err: false };
async function gh(path, token, opts) {
  const r = await fetch(path.startsWith('http') ? path : GH + path, Object.assign({}, opts, { headers: Object.assign({ Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' }, (opts && opts.body) ? { 'Content-Type': 'application/json' } : {}) , cache: 'no-store' }));
  if (r.status === 401) throw new Error('GitHub did not accept the token (it may be wrong or expired). Sign in again with a new token.');
  if (r.status === 403 || r.status === 404) { const t = await r.text(); throw new Error('GitHub refused the request (' + r.status + '). Make sure the token has the “gist” permission. ' + t.slice(0, 120)); }
  if (!r.ok) throw new Error('GitHub error ' + r.status);
  return r.status === 204 ? null : r.json();
}
function sinceReset(s, t) {
  // After "Reset everything" on any device, drop the other copy's progress from before that moment.
  const m = s._mt || {}, o = { _mt: {} };
  Object.keys(s).forEach(k => {
    if (k === '_mt') return;
    if (k === 'answers') { o.answers = {}; Object.entries(s.answers || {}).forEach(([id, v]) => { if ((v.at || 0) > t) o.answers[id] = v; }); }
    else if (k === 'history') o.history = (s.history || []).filter(h => (h.at || 0) > t);
    else if ((m[k] || 0) > t) o[k] = s[k];
    else return;
    o._mt[k] = m[k] || 0;
  });
  return o;
}
function mergeStates(a, b) {
  // a = this device, b = the copy saved on GitHub. For each part, the one changed more recently wins (a tie goes to
  // GitHub's copy, so a brand-new device never overwrites real progress); answers and history are combined.
  const ra = a._resetAt || 0, rb = b._resetAt || 0;
  if (ra > rb) b = Object.assign(sinceReset(b, ra), { _resetAt: ra });
  else if (rb > ra) a = Object.assign(sinceReset(a, rb), { _resetAt: rb });
  const out = {}, mt = {}, am = a._mt || {}, bm = b._mt || {};
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k => {
    if (k === '_mt') return;
    if (k === 'answers') {
      const o = Object.assign({}, b.answers || {});
      Object.entries(a.answers || {}).forEach(([id, v]) => { const w = o[id]; if (!w || (v.at || 0) >= (w.at || 0)) o[id] = v; });
      out[k] = o;
    } else if (k === 'history') {
      const seen = new Set();
      out[k] = [...(a.history || []), ...(b.history || [])].filter(h => { const key = h.at + ':' + h.n; if (seen.has(key)) return false; seen.add(key); return true; }).sort((x, y) => x.at - y.at);
    } else { const useA = (am[k] || 0) > (bm[k] || 0), src = useA ? a : b, oth = useA ? b : a, sm = useA ? am : bm; if (k in src) out[k] = src[k]; else if (!sm[k]) out[k] = oth[k]; /* else: removed on the newer side, so it stays removed */ }
    mt[k] = Math.max(am[k] || 0, bm[k] || 0);
  });
  out._mt = mt;
  return out;
}
async function findGist(token) {
  for (let page = 1; page <= 10; page++) {
    const list = await gh('/gists?per_page=100&page=' + page, token);
    const g = list.find(x => x.files && x.files[SYNC_FILE]);
    if (g) return g.id;
    if (list.length < 100) return null;
  }
  return null;
}
async function readGist(cfg) {
  const g = await gh('/gists/' + cfg.gistId, cfg.token);
  const f = g.files && g.files[SYNC_FILE]; if (!f) throw new Error('The sync file is missing from the gist.');
  const txt = f.truncated ? await (await fetch(f.raw_url, { cache: 'no-store' })).text() : f.content;
  return JSON.parse(txt);
}
async function writeGist(cfg, state) {
  await gh('/gists/' + cfg.gistId, cfg.token, { method: 'PATCH', body: JSON.stringify({ files: { [SYNC_FILE]: { content: JSON.stringify(state) } } }) });
}
function applyState(next, background) {
  S = next; stampKeys(true);
  try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { /* ignore */ }
  if (location.hash.startsWith('#session')) return;
  // A background sync only refreshes overview pages, keeping the scroll position. It never redraws a quiz
  // result, lesson, flashcard or case page mid-use (they pick up the new data on the next page you open).
  const name = (location.hash || '#dashboard').slice(1).split('/')[0];
  if (background && !['dashboard', 'plan', 'progress', 'mistakes', 'qbank', 'settings'].includes(name)) return;
  const y = window.scrollY;
  try { route(); if (background) window.scrollTo(0, y); } catch (e) { /* page not ready yet */ }
}
/* JSON with sorted keys, so two states holding the same data compare equal whatever their key order */
function canon(o) { return JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).sort().reduce((r, x) => (r[x] = v[x], r), {}) : v); }
async function syncNow() {
  const cfg = syncCfg(); if (!cfg || !cfg.gistId) return;
  if (SY.busy) { SY.again = true; return; }
  if (!navigator.onLine) { SY.status = 'Offline: your progress is saved on this device and will sync when you are back online.'; SY.err = true; syncBadge(); return; }
  SY.busy = true; SY.status = 'Syncing…'; syncBadge();
  try {
    const remote = await readGist(cfg);
    const merged = mergeStates(S, remote);
    const mj = canon(merged);
    if (mj !== canon(S)) applyState(merged, true);
    if (mj !== canon(remote)) await writeGist(cfg, merged);
    cfg.last = Date.now(); setSyncCfg(cfg);
    SY.status = 'Synced'; SY.err = false;
  } catch (e) { SY.status = 'Sync problem: ' + e.message; SY.err = true; }
  SY.busy = false; syncBadge();
  if (SY.again) { SY.again = false; scheduleSync(1500); }
}
function scheduleSync(ms) { if (!syncCfg()) return; clearTimeout(SY.timer); SY.timer = setTimeout(syncNow, ms == null ? 4000 : ms); }
async function syncSignIn(token, fresh) {
  token = token.trim(); if (!token) throw new Error('Paste the token first.');
  const user = await gh('/user', token);
  let gistId = await findGist(token);
  if (gistId) {
    const remote = await readGist({ token, gistId });
    const mine = S._user === user.login;
    const hasLocal = Object.keys(S.answers || {}).length || Object.keys(S.done || {}).length;
    if (!mine && hasLocal && !fresh) {
      if (confirm(`${user.login} already has saved progress on GitHub.\n\nOK = use ${user.login}'s saved progress on this device (recommended).\nCancel = combine it with the progress already on this device.`)) applyState(Object.assign(remote, { _user: user.login }));
      else applyState(Object.assign(mergeStates(S, remote), { _user: user.login }));
    } else applyState(Object.assign(mine ? mergeStates(S, remote) : remote, { _user: user.login }));
  } else {
    S._user = user.login; stampKeys(false);
    const g = await gh('/gists', token, { method: 'POST', body: JSON.stringify({ description: 'NCLEX Prep study progress (synced by the app; please do not edit)', public: false, files: { [SYNC_FILE]: { content: JSON.stringify(S) } } }) });
    gistId = g.id; try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { /* ignore */ }
  }
  setSyncCfg({ token, login: user.login, gistId, last: Date.now() });
  SY.status = 'Synced'; SY.err = false;
  return user.login;
}
function syncBadge() {
  const el = document.getElementById('syncBadge'); const cfg = syncCfg();
  if (el) el.innerHTML = cfg ? `<span class="${SY.err ? 'bad-t' : ''}">☁️ ${esc(cfg.login)} · ${esc(SY.status || 'Synced')}</span>` : '';
  const st = document.getElementById('syncStatus'); if (st && cfg) st.textContent = (SY.status || 'Synced') + (cfg.last ? ' · last sync ' + new Date(cfg.last).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : '');
}
document.addEventListener('visibilitychange', () => { if (!syncCfg()) return; if (document.visibilityState === 'visible') syncNow(); else if (SY.timer) { clearTimeout(SY.timer); syncNow(); } });
window.addEventListener('online', () => scheduleSync(500));
window.addEventListener('pagehide', () => { if (SY.timer) { clearTimeout(SY.timer); syncNow(); } });
setInterval(() => { if (syncCfg() && document.visibilityState === 'visible') syncNow(); }, 5 * 60 * 1000);

/* ---------- scoring ---------- */
function maxScore(q) {
  switch (q.type) {
    case 'mc': case 'order': return 1;
    case 'sata': case 'highlight': return q.answer.length;
    case 'matrix': return q.rows.length;
    case 'cloze': return q.blanks.length;
    case 'bowtie': return 5;
  }
  return 1;
}
function scoreQ(q, r) {
  let e = 0;
  switch (q.type) {
    case 'mc': e = r.sel === q.answer ? 1 : 0; break;
    case 'sata': case 'highlight': { let p = 0, n = 0; r.sel.forEach(i => (q.answer.includes(i) ? p++ : n++)); e = Math.max(0, p - n); break; }
    case 'matrix': e = q.rows.reduce((a, row, i) => a + (r.sel[i] === row.answer ? 1 : 0), 0); break;
    case 'cloze': e = q.blanks.reduce((a, b, i) => a + (r.sel[i] === b.answer ? 1 : 0), 0); break;
    case 'bowtie': e = (r.cond === q.condAns ? 1 : 0) + r.act.filter(i => q.actAns.includes(i)).length + r.par.filter(i => q.parAns.includes(i)).length; break;
    case 'order': e = r.order.every((v, i) => v === i) ? 1 : 0; break;
  }
  const m = maxScore(q);
  return { earned: e, max: m, correct: e === m };
}
function newResp(q) {
  switch (q.type) {
    case 'mc': return { sel: null };
    case 'sata': case 'highlight': return { sel: [] };
    case 'matrix': return { sel: q.rows.map(() => null) };
    case 'cloze': return { sel: q.blanks.map(() => null) };
    case 'bowtie': return { cond: null, act: [], par: [] };
    case 'order': { let o; do { o = shuffle(q.items.map((_, i) => i)); } while (o.length > 1 && o.every((v, i) => v === i)); return { order: o }; }
  }
}
function isAnswered(q, r) {
  if (!r) return false;
  switch (q.type) {
    case 'mc': return r.sel != null;
    case 'sata': case 'highlight': return r.sel.length > 0;
    case 'matrix': case 'cloze': return r.sel.every(v => v != null);
    case 'bowtie': return r.cond != null && r.act.length === 2 && r.par.length === 2;
    case 'order': return true;
  }
}
function record(q, r) {
  const sc = scoreQ(q, r);
  const a = S.answers[q.id] || { n: 0, c: 0 };
  a.n++; if (sc.correct) a.c++;
  a.last = sc.correct; a.lastPct = sc.earned / sc.max; a.at = Date.now(); a.src = SES ? SES.kind : undefined;
  S.answers[q.id] = a;
  return sc;
}

/* ---------- analytics ---------- */
function catStats(cid) {
  const qs = QS.filter(q => q.cat === cid);
  let answered = 0, sum = 0;
  qs.forEach(q => { const a = S.answers[q.id]; if (a && a.n) { answered++; sum += a.lastPct; } });
  return { total: qs.length, answered, acc: answered ? sum / answered : null };
}
function overall() {
  let answered = 0, sum = 0, attempts = 0;
  Object.keys(S.answers).forEach(id => { const a = S.answers[id]; if (QMAP[id] && a.n) { answered++; sum += a.lastPct; attempts += a.n; } });
  return { answered, attempts, acc: answered ? sum / answered : null };
}
function cprSorted() { return S.cpr.slice().sort((a, b) => a.n - b.n); }
function cprIndex(cid) {
  const list = cprSorted(); let w = 0, s = 0;
  list.forEach((a, i) => { const v = { below: 1, near: 0.5, above: 0 }[a.ratings[cid]]; if (v != null) { const wt = i + 1; s += v * wt; w += wt; } });
  return w ? s / w : null;
}
/* Question bank log: accuracy per category over the last 30 days, weighted by number of questions. */
function qbStats(cid, days) {
  const since = addDays(dstr(), -(days || 30));
  const list = (S.qb || []).filter(e => e.date >= since && (cid === undefined || e.cat === cid));
  const n = list.reduce((a, e) => a + e.n, 0);
  return { n, acc: n ? list.reduce((a, e) => a + e.n * e.pct, 0) / n / 100 : null, blocks: list.length };
}
function priority(cid) {
  const cp = cprIndex(cid), st = catStats(cid), qb = qbStats(cid);
  const appAcc = st.answered >= 4 ? st.acc : null;
  const qbAcc = qb.n >= 20 ? qb.acc : null;
  const acc = qbAcc != null && appAcc != null ? 0.7 * qbAcc + 0.3 * appAcc : qbAcc != null ? qbAcc : appAcc;
  let p;
  if (cp != null && acc != null) p = 0.6 * cp + 0.4 * (1 - acc);
  else if (cp != null) p = cp;
  else if (acc != null) p = 1 - acc;
  else p = 0.5;
  return p + 0.1 * (cat(cid).mid / 18);
}
function priorityReason(cid) {
  const list = cprSorted(); const bits = [];
  const belows = list.filter(a => a.ratings[cid] === 'below').length;
  if (belows) bits.push(`below passing on ${belows} of ${list.length} attempt${list.length > 1 ? 's' : ''}`);
  else if (list.some(a => a.ratings[cid] === 'near')) bits.push('near passing on your CPR');
  const st = catStats(cid);
  if (st.answered >= 4) bits.push(`${Math.round(st.acc * 100)}% in app practice`);
  const qb = qbStats(cid); if (qb.n >= 20) bits.push(`${Math.round(qb.acc * 100)}% on question bank (30 days)`);
  bits.push(`${cat(cid).range} of the exam`);
  return bits.join(' · ');
}
function cjWeak() {
  const list = cprSorted(); const latest = list[list.length - 1];
  return CJ.slice(1).map(c => ({ c, below: list.filter(a => a.ratings[c.id] === 'below').length, latest: latest ? latest.ratings[c.id] : null }))
    .filter(x => x.below || x.latest === 'below')
    .sort((a, b) => ((b.latest === 'below') - (a.latest === 'below')) || (b.below - a.below));
}
function ranked() { return CATS.map(c => ({ c, p: priority(c.id) })).sort((a, b) => b.p - a.p); }
function mistakes() { return QS.filter(q => S.answers[q.id] && S.answers[q.id].last === false); }

/* ---------- study plan ---------- */
function buildPlan() {
  const exam = S.settings.examDate;
  let start = S.planStart || dstr();
  if (daysBetween(start, exam) < 0) return [];
  // smooth weighted round-robin over categories, weighted by priority
  // weights use scores as they were at the start of today, so today's practice reshapes tomorrow, not today
  const midnight = new Date(new Date().setHours(0, 0, 0, 0)).getTime(), keepA = S.answers, keepQ = S.qb;
  S.answers = {}; Object.keys(keepA).forEach(id => { if (!(keepA[id].at >= midnight)) S.answers[id] = keepA[id]; });
  S.qb = (keepQ || []).filter(e => e.date < dstr());
  let weights; try { weights = CATS.map(c => ({ id: c.id, w: Math.round(1 + 4 * priority(c.id)) , cur: 0 })); } finally { S.answers = keepA; S.qb = keepQ; }
  const total = weights.reduce((a, b) => a + b.w, 0);
  // A day's focus is frozen in S.focusLog once the day has started (or anything on it is ticked), so scoring
  // well on today's practice never swaps today's focus area mid-day. Later days still adapt to scores.
  const flog = S.focusLog = S.focusLog || {}, td = dstr();
  Object.keys(flog).forEach(d => { if (d < start) delete flog[d]; });
  const nextFocus = d => { weights.forEach(x => (x.cur += x.w));
    const locked = d <= td || Object.values(S.done[d] || {}).some(Boolean);
    const best = (locked && flog[d] && weights.find(x => x.id === flog[d])) || weights.reduce((a, b) => (b.cur > a.cur ? b : a));
    best.cur -= total; if (locked && flog[d] !== best.id) { flog[d] = best.id; focusChanged = true; } return best.id; };
  let focusChanged = false;

  // pass 1: the skeleton (phase, focus, question-bank availability) for every day
  const days = []; let buildIdx = 0;
  for (let d = start; daysBetween(d, exam) >= 0; d = addDays(d, 1)) {
    const left = daysBetween(d, exam);
    let phase;
    if (left === 0) phase = 'exam';
    else if (left === 1) phase = 'rest';
    else if (left <= 7) phase = 'final';
    else if (left <= 21) phase = 'sim';
    else phase = (buildIdx++ % 7 === 6) ? 'review' : 'build';
    const focus = phase === 'build' || phase === 'sim' ? nextFocus(d) : null;
    days.push({ date: d, left, phase, focus, qb: !!S.qbStart && d >= S.qbStart, full: phase === 'sim' && [21, 14, 9].includes(left), tasks: [] });
  }

  // pass 2: every in-depth lesson is assigned exactly once. Lighter days get fewer lessons:
  // app-only study days 3, question-bank study days 2, review/simulation days 1, full-exam days 0.
  let nb = 0; days.forEach(x => { if (x.phase === 'build') x.nb = ++nb; });
  // the first two days are lighter (getting used to the routine)
  const cap = x => x.phase === 'build' ? (x.qb || x.nb <= 2 ? 2 : 3) : (x.phase === 'review' || (x.phase === 'sim' && !x.full)) ? 1 : 0;
  const queue = {}; CATS.forEach(c => (queue[c.id] = catNotes(c.id).filter(id => !id.startsWith('s:') && (NOTES.find(n => n.id === id) || {}).full)));
  const totalLessons = CATS.reduce((a, c) => a + queue[c.id].length, 0);
  const capSum = days.reduce((a, x) => a + cap(x), 0) || 1;
  const totalC = {}, doneC = {}; CATS.forEach(c => { totalC[c.id] = queue[c.id].length; doneC[c.id] = 0; });
  // Lessons already given on past days (and today) are frozen in S.lessonLog, so scores changing the
  // focus rotation never moves a lesson you already read. A lesson logged before the current plan start
  // (after "Restart plan") that was never ticked or marked reviewed goes back into the queue.
  const today = dstr(), log = S.lessonLog = S.lessonLog || {};
  const used = new Set();
  Object.keys(log).forEach(d => log[d].forEach((id, i) => {
    const ticked = (S.done[d] || {})[i ? 'notes' + (i + 1) : 'notes'] || S.read['notes:' + id];
    if (d >= start || ticked) used.add(id); else if (d < start) log[d] = log[d].filter(x => x !== id);
  }));
  CATS.forEach(c => { queue[c.id] = queue[c.id].filter(id => { if (used.has(id)) { doneC[c.id]++; return false; } return true; }); });
  let logChanged = focusChanged;
  // a day is locked once it is today/past, or as soon as anything on it is ticked (working ahead)
  const frozen = x => x.date <= today || Object.values(S.done[x.date] || {}).some(Boolean);
  let cum = 0, given = 0, frac = 1;
  const pickFrom = cid => { const id = queue[cid] && queue[cid].length ? queue[cid].shift() : null; if (id) doneC[cid]++; return id; };
  // extra lessons come from the category furthest behind an even pace through its lessons (weak areas get a small head start)
  const behind = id => totalC[id] * frac - doneC[id] + priority(id);
  const pickAny = () => { const c = CATS.map(c => c.id).filter(id => queue[id].length).sort((a, b) => behind(b) - behind(a))[0]; return c ? pickFrom(c) : null; };
  days.forEach(x => {
    cum += cap(x); frac = cum / capSum;
    const want = Math.min(cap(x), Math.round(totalLessons * frac) - given);
    if (log[x.date] && frozen(x)) { x.lessons = log[x.date].slice(); given += x.lessons.length; return; }
    x.lessons = [];
    for (let k = 0; k < want; k++) { const id = (k === 0 && x.focus && pickFrom(x.focus)) || pickAny(); if (!id) break; x.lessons.push(id); given++; }
    if (frozen(x) && cap(x) > 0 && !log[x.date]) { log[x.date] = x.lessons.slice(); logChanged = true; }
  });
  // anything left over (only if the plan is very short) goes onto the last study days
  const study = days.filter(x => cap(x) > 0 && !frozen(x));
  for (let id = pickAny(), i = 0; id && study.length; id = pickAny(), i++) study[study.length - 1 - (i % study.length)].lessons.push(id);

  // pass 3: every quick-review sheet is scheduled once too (1 on later study days, 3 on review days,
  // 2 on simulation days), picked from the category whose in-depth lessons are furthest ahead of its sheets.
  const qlog = S.quickLog = S.quickLog || {};
  const qq = {}, qTot = {}, qDone = {}, lTot = {}, lSoFar = {};
  CATS.forEach(c => { qq[c.id] = NOTES.filter(n => !n.full && noteCat(n) === c.id).map(n => n.id); qTot[c.id] = qq[c.id].length || 1; qDone[c.id] = 0; lTot[c.id] = totalC[c.id] || 1; lSoFar[c.id] = 0; });
  const qUsed = new Set(); Object.keys(qlog).forEach(d => { if (d >= start) qlog[d].forEach(id => qUsed.add(id)); else delete qlog[d]; });
  CATS.forEach(c => { qq[c.id] = qq[c.id].filter(id => { if (qUsed.has(id)) { qDone[c.id]++; return false; } return true; }); });
  const ready = c => lSoFar[c] / lTot[c] - qDone[c] / qTot[c];
  const pickQuick = () => { const c = CATS.map(c => c.id).filter(id => qq[id].length).sort((a, b) => ready(b) - ready(a) || priority(b) - priority(a))[0]; if (!c) return null; qDone[c]++; return qq[c].shift(); };
  let sIdx = 0;
  days.forEach(x => {
    x.lessons.forEach(id => { const n = NOTES.find(z => z.id === id); if (n) lSoFar[noteCat(n)]++; });
    x.strat = x.phase === 'build' && sIdx < STRAT.length ? STRAT[sIdx++] : null;
    const qn = x.phase === 'build' ? (x.strat ? 0 : 1) : x.phase === 'review' ? 3 : (x.phase === 'sim' && !x.full) ? 2 : 0;
    if (qlog[x.date] && frozen(x)) { x.quick = qlog[x.date].slice(); return; }
    x.quick = []; for (let k = 0; k < qn; k++) { const id = pickQuick(); if (!id) break; x.quick.push(id); }
    if (frozen(x) && qn > 0) { qlog[x.date] = x.quick.slice(); logChanged = true; }
  });
  { const later = days.filter(x => !frozen(x) && !x.full && x.phase !== 'exam' && x.phase !== 'rest'); for (let id = pickQuick(), i = 0; id && later.length; id = pickQuick(), i++) later[later.length - 1 - (i % later.length)].quick.push(id); }

  // pass 4: every NGN case study is scheduled once by name (1 on every other study day once the strategy
  // lessons are done, 1 on review days, 2 on simulation days), picked from the category whose in-depth
  // lessons are furthest along. Spare slots become "retake your lowest-scoring case".
  const clog = S.caseLog = S.caseLog || {};
  const caseCat = c => { const n = {}; QS.forEach(q => { if (q.caseId === c.id) n[q.cat] = (n[q.cat] || 0) + 1; }); return Object.keys(n).sort((a, b) => n[b] - n[a])[0] || 'pa'; };
  const cUsed = new Set(); Object.keys(clog).forEach(d => { if (d >= start) clog[d].forEach(id => id && cUsed.add(id)); else delete clog[d]; });
  const cPool = CASES.filter(c => !cUsed.has(c.id)).map(c => ({ id: c.id, cat: caseCat(c) }));
  const lRead = {}; CATS.forEach(c => (lRead[c.id] = 0));
  const pickCase = () => { if (!cPool.length) return null; cPool.sort((a, b) => lRead[b.cat] / lTot[b.cat] - lRead[a.cat] / lTot[a.cat] || priority(b.cat) - priority(a.cat)); return cPool.shift().id; };
  days.forEach(x => {
    x.lessons.forEach(id => { const n = NOTES.find(z => z.id === id); if (n) lRead[noteCat(n)]++; });
    const cn = x.phase === 'build' ? (x.nb > 8 && x.nb % 2 === 0 ? 1 : 0) : x.phase === 'review' ? 1 : (x.phase === 'sim' && !x.full) ? 2 : 0;
    if (clog[x.date] && frozen(x)) { x.cases = clog[x.date].slice(); return; }
    x.cases = []; for (let k = 0; k < cn; k++) x.cases.push(pickCase());
    if (frozen(x) && cn > 0) { clog[x.date] = x.cases.slice(); logChanged = true; }
  });
  { const later = days.filter(x => !frozen(x) && x.cases && x.cases.length); later.forEach(x => { x.cases = x.cases.map(id => id || pickCase()); });
    for (let id = pickCase(), i = 0; id && later.length; id = pickCase(), i++) later[later.length - 1 - (i % later.length)].cases.push(id); }

  if (logChanged) save();
  const noteTitle = id => { const n = NOTES.find(x => x.id === id); return n ? n.title : id; };
  const mins = id => { const n = NOTES.find(x => x.id === id); return n ? Math.max(10, Math.round(n.html.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 130 / 5) * 5) : 20; };
  const lessonTasks = x => x.lessons.map((id, i) => ({ id: i ? 'notes' + (i + 1) : 'notes', t: `Lesson: ${noteTitle(id)} (about ${mins(id)} min; do the worked cases and quick check)`, href: '#notes/' + id, auto: 'notes:' + id }));
  const quickTasks = (x, from) => x.quick.slice(from || 0).map((id, i) => ({ id: 'quick' + (i + 1), t: `Quick review sheet (10–15 min, do the quick check): ${noteTitle(id)}`, href: '#notes/' + id, auto: 'notes:' + id }));
  const caseTasks = x => (x.cases || []).map((id, i) => { const c = id && CASES.find(z => z.id === id); const tid = i ? 'case' + (i + 1) : 'case';
    return c ? { id: tid, t: `NGN case study: ${c.title} (${c.subtitle}). Do all 6 steps, then read every rationale`, href: '#cases/' + c.id, auto: 'case:' + c.id }
      : { id: tid, t: 'NGN case study: retake the case with your lowest score (scores are shown on the Case Studies page)', href: '#cases' }; });
  const TRICK_GROUP = { moc: ['Test-taking strategy'], sic: ['Infection control'], hpm: ['Maternity & peds'], psy: ['Mental health'], bcc: ['Basic care & mobility'], pharm: ['Pharmacology'], rrp: ['Labs & ABGs'], pa: ['Cardiac & respiratory', 'Neuro & endocrine', 'Physiological adaptation'] };
  let trickI = 0; const trickTask = x => { const g = (TRICK_GROUP[x.focus] || ['Test-taking strategy']); const name = g.length > 1 ? g[trickI++ % g.length] : g[0]; return { id: 'tricks', t: `Memory tricks: ${name} (5 min; say each one out loud, then write the ones you forget)`, href: '#tricks/' + encodeURIComponent(name) }; };
  const FINAL_SKIM = [['labs', 'abg'], ['meds', 'electrolytes'], ['cardiac', 'respiratory'], ['neuro', 'endocrine'], ['maternity', 'peds'], ['mental', 'infection', 'positioning']];

  days.forEach(x => {
    const fc = x.focus && cat(x.focus), qb = x.qb, left = x.left;
    if (x.phase === 'build') {
      // strategy lessons once each, then the focus area’s quick-review sheets (cycled)
      const extra = (x.nb === 1 && GLOSS.length ? [{ id: 'gloss', t: 'US Terms Glossary: skim all of it once (15 min). After this, tap any underlined word in a lesson or question to see its meaning.', href: '#glossary' }] : []).concat(x.strat ? [{ id: 'strat', t: `Strategy lesson: ${x.strat.title}`, href: '#strategy/' + x.strat.id, auto: 'strategy:' + x.strat.id }] : []).concat(quickTasks(x));
      x.tasks = [
        ...lessonTasks(x),
        ...(qb ? [
          { id: 'q', t: `Question bank: 60 questions in tutor mode on ${fc.name}. Read EVERY rationale, then log your score.`, href: '#qbank' },
          { id: 'app', t: `App: 15 questions on ${fc.name} (missed and new questions come first)`, href: `#practice/${x.focus}/15/tutor`, auto: `pq:${x.focus}:${x.date}:15` }
        ] : [
          { id: 'q', t: `Practice: 30 questions on ${fc.name}, tutor mode (new questions come first). Read EVERY rationale, even on the ones you get right.`, href: `#practice/${x.focus}/30/tutor`, auto: `pq:${x.focus}:${x.date}:30` }
        ]),
        { id: 'cards', t: 'Flashcards: today’s reviews + new cards (about 20 min)', href: '#cards' },
        { id: 'mist', t: 'Mistakes: rewrite 5 missed questions as rules in your own words', href: '#mistakes' },
        ...caseTasks(x),
        trickTask(x),
        ...extra
      ];
    } else if (x.phase === 'review') {
      x.tasks = [
        { id: 'mist', t: 'Redo all questions in your Mistakes notebook', href: '#mistakes' },
        ...lessonTasks(x),
        ...quickTasks(x),
        ...caseTasks(x),
        { id: 'tricks', t: 'Memory tricks: read through ALL the cards once (15 min)', href: '#tricks' },
        { id: 'cards', t: 'Flashcards: today’s reviews + new cards', href: '#cards' },
        { id: 'rest', t: 'Lighter day: take the evening off to rest and recharge', href: '' }
      ];
    } else if (x.phase === 'sim') {
      x.tasks = x.full ? [
        qb && left === 14
          ? { id: 'full', t: 'UWorld SELF-ASSESSMENT (your one readiness exam): take it in real test conditions, no phone, no notes. Log the score, then focus the next days on its weakest areas.', href: '#qbank' }
          : { id: 'full', t: 'FULL-LENGTH practice exam: 150 questions in NCLEX-style exam mode (up to 5 hours, with 3 case studies), in real test conditions: no phone, no notes, one break', href: '#practice/all/150/exam' },
        { id: 'rev', t: 'Review every rationale from the practice exam (can be tomorrow morning), then re-read the lesson for the weakest category', href: '#mistakes' }
      ] : [
        qb
          ? { id: 'q', t: `Question bank: timed mixed block of 75 questions (extra attention to ${fc.name}). Review all rationales and log your score.`, href: '#qbank' }
          : { id: 'q', t: `Timed mixed block: 40 questions from all categories (missed and new questions come first). Review all rationales, then do 10 more in tutor mode on ${fc.name}.`, href: '#practice/all/40/test' },
        ...lessonTasks(x),
        ...quickTasks(x),
        ...caseTasks(x),
        { id: 'cards', t: 'Flashcards: today’s reviews + new cards', href: '#cards' },
        { id: 'mist', t: 'Review today’s mistakes and turn them into rules', href: '#mistakes' }
      ];
    } else if (x.phase === 'final') {
      const sk = FINAL_SKIM[(7 - left) % FINAL_SKIM.length].map(id => NOTES.find(n => n.id === id)).filter(Boolean);
      const sr = STRAT[(left) % STRAT.length];
      x.tasks = [
        qb
          ? { id: 'q', t: 'Question bank: 50 mixed questions, untimed, focused on reasoning. Log your score.', href: '#qbank' }
          : { id: 'q', t: 'Practice: 25 mixed questions in tutor mode, focused on reasoning (why each wrong answer is wrong)', href: '#practice/all/25/tutor' },
        ...sk.map((n, i) => ({ id: i ? 'notes' + (i + 1) : 'notes', t: `Skim high-yield sheet: ${n.title}`, href: '#notes/' + n.id })),
        ...quickTasks(x),
        { id: 'cards', t: 'Flashcards: today’s reviews (skip new cards if tired)', href: '#cards' },
        { id: 'strat', t: `Re-read strategy: ${sr.title}`, href: '#strategy/' + sr.id },
        { id: 'tricks', t: 'Memory tricks: skim all the cards (10 min)', href: '#tricks' },
        { id: 'sleep', t: 'Sleep 8 hours, keeping the same wake time as exam day', href: '' }
      ];
    } else if (x.phase === 'rest') {
      x.tasks = [
        { id: 'rest', t: 'NO studying today. Rest your brain.', href: '' },
        { id: 'prep', t: 'Confirm ID, Authorization to Test, test center address, and route', href: '' },
        { id: 'calm', t: 'Light walk, a good meal, early bedtime', href: '#strategy/anxiety' }
      ];
    } else {
      x.tasks = [
        { id: 'go', t: 'Exam day: protein breakfast, arrive 30 minutes early, box breathing. You are prepared.', href: '' }
      ];
    }
  });
  return days;
}
const PHASE = {
  build: { l: 'Targeted study', c: '' }, review: { l: 'Review day', c: 'gray' }, sim: { l: 'Exam simulation', c: 'warn' },
  final: { l: 'Final review', c: 'good' }, rest: { l: 'Rest day', c: 'gray' }, exam: { l: 'EXAM DAY', c: 'bad' }
};
function caseComplete(id) { const qs = QS.filter(q => q.caseId === id); return qs.length > 0 && qs.every(q => S.answers[q.id]); }
/* 'pq:<cat>:<date>:<n>' = at least n questions in that category answered on that date (ticks the practice task by itself) */
function practicedOn(cid, date) { return Object.keys(S.answers).filter(id => QMAP[id] && QMAP[id].cat === cid && !QMAP[id].caseId && S.answers[id].src !== 'lesson' && S.answers[id].at && dstr(new Date(S.answers[id].at)) === date).length; }
function autoDone(k) {
  if (S.read[k]) return true;
  if (k.startsWith('case:')) return caseComplete(k.slice(5));
  if (k.startsWith('pq:')) { const [, cid, date, n] = k.split(':'); return practicedOn(cid, date) >= +n; }
  return false;
}
function taskDone(day, t) { return !!((S.done[day.date] || {})[t.id] || (t.auto && autoDone(t.auto))); }
function dayDone(day) { return day.tasks.every(t => taskDone(day, t)); }
function taskHTML(day, editable) {
  return day.tasks.map(t => { const dn = taskDone(day, t); return `<label class="task ${dn ? 'done' : ''}">
      <input type="checkbox" data-day="${day.date}" data-task="${t.id}" ${t.auto ? `data-auto="${t.auto}"` : ''} ${dn ? 'checked' : ''} ${editable ? '' : 'disabled'}>
      <span class="t">${esc(t.t)}</span>${t.href ? `<a class="go" href="${t.href}">Open →</a>` : ''}</label>`; }).join('');
}
function bindTasks(root, rerender) {
  root.querySelectorAll('input[data-task]').forEach(cb => cb.addEventListener('change', () => {
    const d = cb.dataset.day; S.done[d] = S.done[d] || {}; S.done[d][cb.dataset.task] = cb.checked; if (cb.dataset.auto) S.read[cb.dataset.auto] = cb.checked; save(); rerender();
  }));
}

/* ---------- router ---------- */
let timerHandle = null;
const routes = {};
function go(h) { if (location.hash === h) route(); else location.hash = h; }
function route() {
  if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
  const h = (location.hash || '#dashboard').slice(1);
  const [name, ...args] = h.split('/');
  const examing = name === 'session' && SES && SES.mode === 'exam' && !SES.finished;
  document.body.classList.toggle('examing', !!examing);
  if (!examing) { const cc = document.querySelector('.calc'); if (cc) cc.remove(); }
  const fn = routes[name] || routes.dashboard;
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('active', a.dataset.r === name || (name === 'session' && a.dataset.r === (SES && SES.kind === 'case' ? 'cases' : 'practice')) || (name === 'results' && a.dataset.r === 'practice')));
  { const nav = document.getElementById('nav'), act = nav && nav.querySelector('a.active'); if (act && nav.scrollWidth > nav.clientWidth + 4) nav.scrollLeft = Math.max(0, act.offsetLeft - nav.offsetLeft - 40); }
  main.innerHTML = '';
  fn(...args.map(decodeURIComponent));
  window.scrollTo(0, 0);
  sideCountdown();
}
window.addEventListener('hashchange', route);
function sideCountdown() {
  const left = daysBetween(dstr(), S.settings.examDate);
  document.getElementById('sideCountdown').innerHTML = left >= 0
    ? `<b>${left}</b> day${left === 1 ? '' : 's'} until NCLEX-RN<br><span class="muted">${fmt(S.settings.examDate, { month: 'long', day: 'numeric', year: 'numeric' })}</span>`
    : `Exam date has passed.<br><a href="#settings">Update it in Settings</a>`;
  document.getElementById('sideCountdown').insertAdjacentHTML('beforeend', '<div id="syncBadge" class="small" style="margin-top:6px"></div>');
  syncBadge();
}
function syncCardHTML() {
  const cfg = syncCfg();
  if (cfg) return `<div class="card"><h2>☁️ Sync across devices</h2>
    <p>Signed in as <b>${esc(cfg.login)}</b>. Your progress saves to your GitHub account automatically a few seconds after you study, and loads when you open the app on another device (laptop, iPad, phone).</p>
    <p class="muted small" id="syncStatus"></p>
    <div class="row"><button class="btn primary" id="syNow">Sync now</button><button class="btn" id="syOut">Sign out</button></div>
    <p class="muted small">Tip: use one device at a time and let it sync (a few seconds) before switching. If you study on two devices while offline, answered questions are combined and, for everything else, the most recent change wins.</p></div>`;
  return `<div class="card"><h2>☁️ Sync across devices (free, with GitHub)</h2>
    <p>Sign in once on each device (laptop, iPad, phone) and your progress follows you: ticks, answers, flashcards, mistakes, settings. Each person uses their <b>own</b> GitHub account, so everyone sees only their own progress.</p>
    <ol class="small" style="line-height:1.7"><li>Make a free account at <a href="https://github.com/signup" target="_blank" rel="noopener">github.com</a> (skip if you have one).</li>
    <li>Open <a href="https://github.com/settings/tokens/new?scopes=gist&amp;description=NCLEX%20Prep%20sync" target="_blank" rel="noopener"><b>this token page</b></a> (signed in). The <b>gist</b> box is already ticked: leave everything else unticked.</li>
    <li>Set <b>Expiration</b> to a date after your exam (or “No expiration”), press <b>Generate token</b> at the bottom, and copy the token (starts with <code>ghp_</code>).</li>
    <li>Paste it below and press <b>Sign in</b>. Do the same on your other devices with the same token (save it in your notes).</li></ol>
    <div class="row"><input type="password" id="syTok" placeholder="Paste your GitHub token (ghp_…)" style="flex:1;min-width:220px;padding:9px" autocomplete="off"><button class="btn primary" id="syIn">Sign in</button></div>
    <p class="muted small" id="syMsg"></p>
    <p class="muted small">The token can only create and edit gists (small private notes); it cannot read your code, email or anything else. Your progress is stored in a secret gist named “nclex-prep-progress.json” on your account.</p></div>`;
}
function bindSyncCard() {
  syncBadge();
  const $ = id => document.getElementById(id);
  if ($('syIn')) $('syIn').onclick = async () => {
    $('syIn').disabled = true; $('syMsg').textContent = 'Signing in…';
    try { const who = await syncSignIn($('syTok').value); alert('Signed in as ' + who + '. Your progress will now sync automatically.'); route(); }
    catch (e) { $('syMsg').textContent = '❌ ' + e.message; $('syIn').disabled = false; }
  };
  if ($('syNow')) $('syNow').onclick = () => syncNow();
  if ($('syOut')) $('syOut').onclick = async () => {
    if (!confirm('Sign out of sync on this device? Your progress stays saved on GitHub.')) return;
    await syncNow();
    setSyncCfg(null); SY.status = '';
    if (confirm('Also remove the progress from THIS device? Choose OK on a shared device, so the next person starts fresh.')) { localStorage.removeItem(STORE); S = defaults(); S.seeded = true; S.startFixed = true; S.qbFixed = true; stampKeys(true); save(); }
    sideCountdown(); route();
  };
}

/* ---------- dashboard ---------- */
routes.dashboard = function () {
  const left = daysBetween(dstr(), S.settings.examDate);
  const plan = buildPlan(); const today = plan.find(d => d.date === dstr());
  const ov = overall(); const di = dueInfo(); const due = di.all.length; const mis = mistakes().length;
  const top = ranked().slice(0, 3);
  const name = S.settings.name ? ', ' + esc(S.settings.name) : '';
  main.innerHTML = `
  <div class="card hero">
    <div class="row"><div><h1>Welcome back${name} 👋</h1><div class="muted">This attempt will be different: plan, practice, review, repeat.</div></div>
    <div class="spacer"></div><div style="text-align:right"><div class="big">${Math.max(0, left)}</div><div class="muted">days until your NCLEX-RN</div></div></div>
  </div>
  <div class="grid g4">
    <div class="card stat"><div class="v">${(() => { const q = qbStats(undefined, 14); return q.acc == null ? '–' : Math.round(q.acc * 100) + '%'; })()}</div><div class="l">Question bank avg (14 days) · <a href="#qbank">log</a></div></div>
    <div class="card stat"><div class="v">${ov.acc == null ? '–' : Math.round(ov.acc * 100) + '%'}</div><div class="l">Average score</div></div>
    <div class="card stat"><div class="v">${due}</div><div class="l">Flashcards today · ${di.reviews.length} review + ${di.news.length} new</div></div>
    <div class="card stat"><div class="v">${mis}</div><div class="l">Mistakes to review</div></div>
  </div>
  <div class="grid g2">
    <div class="card"><div class="row"><h2>Today’s plan</h2><div class="spacer"></div>${today ? `<span class="tag ${PHASE[today.phase].c}">${PHASE[today.phase].l}</span>` : ''}</div>
      ${today ? (today.focus ? `<p class="muted small">Today’s focus area: <b>${esc(cat(today.focus).name)}</b> (today’s practice questions come from this area)</p>` : '') + `<div id="todayTasks">${taskHTML(today, true)}</div>` : (plan.length && dstr() < plan[0].date
        ? `<p>🚀 Your study plan starts <b>${fmt(plan[0].date, { weekday: 'long', month: 'long', day: 'numeric' })}</b>. Here is day 1:</p>${plan[0].focus ? `<p class="muted small">Day 1 focus area: <b>${esc(cat(plan[0].focus).name)}</b> (that day’s practice questions come from this area)</p>` : ''}<div>${taskHTML(plan[0], false)}</div><p class="muted small">Today: get your question bank set up and look around the app.</p>`
        : `<p class="muted">No plan for today. Check your dates in <a href="#settings">Settings</a>.</p>`)}
      ${(() => { if (!today || !dayDone(today)) return ''; const nx = plan.find(d => d.date > today.date && !dayDone(d) && d.phase !== 'exam'); return nx ? `<div class="ahead" style="margin-top:16px;padding-top:12px;border-top:1px solid var(--line, #8883)"><p>🎉 <b>Today is done.</b> Want to get ahead? Here is <b>${fmt(nx.date)}</b>${nx.focus ? ` (focus: ${esc(cat(nx.focus).name)})` : ''}. Ticking these marks that day as done, so on that date you can rest or move on.</p><div id="aheadTasks">${taskHTML(nx, true)}</div></div>` : '<p class="muted small" style="margin-top:12px">🎉 Today is done, and there is nothing left to work ahead on.</p>'; })()}
      <div class="row" style="margin-top:12px"><a class="btn sm" href="#plan">See full plan</a></div></div>
    <div class="card"><h2>Your weakest areas</h2><p class="muted small" style="margin-top:0">For information only, nothing extra to do: your study plan already gives these areas the most days, questions and lessons. The Practice buttons are optional extra practice if you have spare time.</p>
      ${S.cpr.length ? '' : `<p class="muted small">Add your Candidate Performance Report on <a href="#cpr">My CPR</a> so the app knows your weak areas.</p>`}
      ${top.map((x, i) => `<div class="li"><b>${i + 1}</b><div class="grow"><div>${esc(x.c.name)}</div><div class="muted small">${esc(priorityReason(x.c.id))}</div></div><a class="btn sm" href="#practice/${x.c.id}">Practice</a></div>`).join('')}
    </div>
  </div>
  ${cjWeak().length ? `<div class="card"><h2>Clinical judgment steps to strengthen</h2><p class="muted small">From your CPRs. These thinking skills improve with NGN case studies and the strategy lessons.</p>
    ${cjWeak().map(x => `<div class="li"><div class="grow">${esc(x.c.name)}<div class="muted small">${x.latest === 'below' ? '<b>Below passing on the most recent attempt</b> · ' : ''}below on ${x.below} of ${S.cpr.length} attempts</div></div></div>`).join('')}
    <div class="row" style="margin-top:10px"><a class="btn sm" href="#cases">Case studies</a><a class="btn sm" href="#strategy/cjmm">Clinical judgment lesson</a></div></div>` : ''}
  <div class="card"><h2>Quick start</h2><div class="row">
    <a class="btn primary" href="#practice">📝 Practice questions</a><a class="btn" href="#cases">🩺 NGN case study</a>
    <a class="btn" href="#cards">🃏 Flashcards (${due} due)</a><a class="btn" href="#mistakes">📕 Review mistakes</a></div></div>`;
  const tt = document.getElementById('todayTasks'); if (tt) bindTasks(tt, routes.dashboard.bind(null));
  const at = document.getElementById('aheadTasks'); if (at) bindTasks(at, routes.dashboard.bind(null));
};

/* ---------- plan ---------- */
routes.plan = function () {
  const plan = buildPlan(); const t = dstr();
  const completed = plan.filter(dayDone).length;
  let html = `<div class="head"><div><h1>Study Plan</h1><div class="muted">From ${fmt(S.planStart)} to your exam on ${fmt(S.settings.examDate, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}. Focus areas adapt to your CPR and practice scores.</div></div>
    <div class="row"><span class="tag good">${completed}/${plan.length} days complete</span><button class="btn sm" id="replan">Restart plan from today</button></div></div>
    <div class="card small"><b>Phases:</b> <span class="tag">Targeted study</span> weak areas first · <span class="tag gray">Review day</span> every 7th day · <span class="tag warn">Exam simulation</span> last 3 weeks, with full-length exams at 21, 14, and 9 days out · <span class="tag good">Final review</span> last week · <span class="tag gray">Rest day</span> the day before.
    <br><b>Lessons:</b> all ${NOTES.filter(n => n.full).length} in-depth lessons are scheduled exactly once before the final week (2–3 on study days, 1 on review and simulation days). Lessons already given on past days never move. Ticking a lesson task marks it as reviewed. Every quick-review sheet and every NGN case study (${CASES.length}) is also scheduled by name once; a case task ticks itself when you finish all 6 steps. Memory-trick groups rotate with the focus area, and spare case slots are retakes of your weakest case.
    <br><b>Flashcards:</b> “due” means today’s reviews plus up to ${NEW_PER_DAY()} new cards, not the whole deck.
    <br><span class="muted">Daily question goals use this app’s questions and are sized to last until exam day. If you also buy a question bank (e.g., UWorld, Archer), do its questions on top and log them in the Question Bank Log.</span></div>`;
  if (!plan.length) html += `<div class="card empty">Your exam date is in the past. <a href="#settings">Update it in Settings.</a></div>`;
  let week = -1;
  plan.forEach((d, i) => {
    const w = Math.floor(i / 7);
    if (w !== week) { week = w; html += `<h3 style="margin-top:22px">Week ${w + 1}</h3>`; }
    const cls = d.date === t ? 'today' : d.date < t ? 'past' : '';
    html += `<div class="day ${cls}" ${d.date === t ? 'id="todayCard"' : ''}><div class="dh"><b>${fmt(d.date)}</b>${d.date === t ? '<span class="tag">Today</span>' : ''}
      <span class="tag ${PHASE[d.phase].c}">${PHASE[d.phase].l}</span>${d.focus ? `<span class="muted small">Focus: ${esc(cat(d.focus).name)}</span>` : ''}
      <span class="spacer"></span><span class="muted small">${d.left} day${d.left === 1 ? '' : 's'} left</span></div>${taskHTML(d, true)}</div>`;
  });
  main.innerHTML = html;
  bindTasks(main, () => { const y = window.scrollY; routes.plan(); window.scrollTo(0, y); });
  document.getElementById('replan').onclick = () => { if (confirm('Restart the plan from today? Checkmarks on past days are kept.')) { S.planStart = dstr(); save(); route(); } };
  const tc = document.getElementById('todayCard'); if (tc && !routes.plan._scrolled) { routes.plan._scrolled = true; setTimeout(() => tc.scrollIntoView({ block: 'center' }), 0); }
};

/* ---------- practice setup ---------- */
routes.practice = function (preCat, preCount, preMode) {
  // deep links from the study plan: #practice/<cat|all>/<count>/<tutor|test|exam>
  const oneCat = preCat && preCat !== 'all' && CATS.some(c => c.id === preCat);
  const sel = { cats: new Set(oneCat ? [preCat] : CATS.map(c => c.id)), count: +preCount > 0 ? +preCount : 10, pool: 'all',
    mode: ['tutor', 'test', 'exam'].includes(preMode) ? preMode : 'tutor', types: new Set(Object.keys(TYPE_LABEL)) };
  const COUNTS = [...new Set([5, 10, 20, 25, 30, 40, 50, 75, 150, 999, sel.count])].sort((a, b) => a - b);
  function pool() {
    return BANK.filter(q => sel.cats.has(q.cat) && sel.types.has(q.type) && (
      sel.pool === 'all' ||
      (sel.pool === 'unseen' && !S.answers[q.id]) ||
      (sel.pool === 'incorrect' && S.answers[q.id] && S.answers[q.id].last === false) ||
      (sel.pool === 'flagged' && S.flags[q.id])));
  }
  function draw() {
    const p = pool();
    main.innerHTML = `<div class="head"><div><h1>Practice Questions</h1><div class="muted">${BANK.length} questions in all NCLEX formats, each with a detailed rationale.</div></div></div>
    <div class="card">
      <label class="field"><span>Client Needs categories</span><div class="checks">
        ${CATS.map(c => { const st = catStats(c.id); return `<label class="chip ${sel.cats.has(c.id) ? 'on' : ''}"><input type="checkbox" data-cat="${c.id}" ${sel.cats.has(c.id) ? 'checked' : ''}>${esc(c.short)} <span class="muted small">${BANK.filter(q => q.cat === c.id).length}</span></label>`; }).join('')}
        <button class="btn sm" id="allc">All</button><button class="btn sm" id="nonec">None</button></div></label>
      <label class="field"><span>Question types</span><div class="checks">
        ${Object.keys(TYPE_LABEL).map(t => `<label class="chip ${sel.types.has(t) ? 'on' : ''}"><input type="checkbox" data-type="${t}" ${sel.types.has(t) ? 'checked' : ''}>${TYPE_LABEL[t]}</label>`).join('')}</div></label>
      <div class="grid g3">
        <label class="field"><span>Which questions</span><select id="pool">
          ${[['all', 'All questions'], ['unseen', 'Not yet answered'], ['incorrect', 'Last answered incorrectly'], ['flagged', 'Flagged']].map(([v, l]) => `<option value="${v}" ${sel.pool === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <label class="field"><span>How many</span><select id="count">
          ${COUNTS.map(n => `<option value="${n}" ${sel.count === n ? 'selected' : ''}>${n === 999 ? 'All available' : n}</option>`).join('')}</select></label>
        <label class="field"><span>Mode</span><select id="mode">
          <option value="tutor" ${sel.mode === 'tutor' ? 'selected' : ''}>Tutor: see the rationale after each question</option>
          <option value="test" ${sel.mode === 'test' ? 'selected' : ''}>Timed test: review at the end</option>
          <option value="exam" ${sel.mode === 'exam' ? 'selected' : ''}>NCLEX-style exam: adaptive, no going back</option></select></label>
      </div>
      <div class="row"><button class="btn primary" id="start" ${p.length ? '' : 'disabled'}>Start ${Math.min(p.length, sel.count)} question${Math.min(p.length, sel.count) === 1 ? '' : 's'}</button>
      <span class="muted small">${p.length} match your filters</span></div>
    </div>
    <div class="card small muted">Tip: on a 5th or later attempt, <b>tutor mode with full rationale review</b> builds reasoning fastest. Use timed mode in the last 3 weeks to build speed and stamina.</div>`;
    main.querySelectorAll('[data-cat]').forEach(cb => cb.onchange = () => { cb.checked ? sel.cats.add(cb.dataset.cat) : sel.cats.delete(cb.dataset.cat); draw(); });
    main.querySelectorAll('[data-type]').forEach(cb => cb.onchange = () => { cb.checked ? sel.types.add(cb.dataset.type) : sel.types.delete(cb.dataset.type); draw(); });
    document.getElementById('allc').onclick = () => { CATS.forEach(c => sel.cats.add(c.id)); draw(); };
    document.getElementById('nonec').onclick = () => { sel.cats.clear(); draw(); };
    document.getElementById('pool').onchange = e => { sel.pool = e.target.value; draw(); };
    document.getElementById('count').onchange = e => { sel.count = +e.target.value; draw(); };
    document.getElementById('mode').onchange = e => { sel.mode = e.target.value; draw(); };
    document.getElementById('start').onclick = () => {
      if (sel.mode === 'exam') return startExam(p.map(q => q.id), Math.min(p.length, sel.count), sel.cats.size === CATS.length);
      // prefer unseen / previously-missed questions first, then shuffle
      const picked = shuffle(p).sort((a, b) => rank(a) - rank(b)).slice(0, sel.count);
      startSession(shuffle(picked).map(q => q.id), sel.mode, 'practice');
    };
  }
  function rank(q) { const a = S.answers[q.id]; return !a ? 0 : a.last === false ? 1 : 2; }
  draw();
};

/* ---------- sessions ---------- */
let SES = null;
function startSession(ids, mode, kind, caseId) {
  SES = { ids, i: 0, mode, kind, caseId, resp: {}, locked: {}, scores: {}, started: Date.now(), finished: false };
  ids.forEach(id => (SES.resp[id] = newResp(QMAP[id])));
  go('#session');
}
/* NCLEX-style adaptive exam: harder item after a correct answer, easier after a miss; no going back. */
function startExam(poolIds, count, withCase) {
  SES = { ids: [], i: 0, mode: 'exam', kind: 'exam', resp: {}, locked: {}, scores: {}, started: Date.now(), finished: false,
    pool: shuffle(poolIds), count, level: 2, pending: [], usedCases: [],
    // like the real exam: 3 unfolding case studies in a full-length test (1 in a short one)
    caseAt: !withCase || count < 20 ? [] : count >= 60 ? [0.15, 0.45, 0.75].map(x => Math.floor(count * x)) : [Math.floor(count / 2)] };
  SES.limit = Math.min(5 * 3600, count * 120) * 1000;
  examNext();
  go('#session');
}
function examNext() {
  if (!Array.isArray(SES.caseAt)) SES.caseAt = SES.caseAt >= 0 ? [SES.caseAt] : [];
  if (!SES.pending.length && SES.caseAt.length && SES.ids.length >= SES.caseAt[0]) {
    SES.caseAt.shift();
    const left = CASES.filter(c => !(SES.usedCases || []).includes(c.id));
    const c = shuffle(left.length ? left : CASES)[0];
    (SES.usedCases = SES.usedCases || []).push(c.id);
    const steps = QS.filter(q => q.caseId === c.id).sort((a, b) => a.step - b.step).map(q => q.id);
    SES.pending = steps.slice(0, Math.max(0, SES.count - SES.ids.length));
  }
  let id = SES.pending.shift();
  if (!id) {
    if (!SES.pool.length) return false;
    // keep the Client Needs mix close to the NCLEX test plan, then pick the item nearest the current ability level
    const n = {}; let tot = 0;
    SES.ids.forEach(x => { const q = QMAP[x]; if (!q.caseId) { n[q.cat] = (n[q.cat] || 0) + 1; tot++; } });
    const avail = [...new Set(SES.pool.map(x => QMAP[x].cat))], sumMid = avail.reduce((a, c) => a + (cat(c).mid || 10), 0);
    const need = c => (cat(c).mid || 10) / sumMid * (tot + 1) - (n[c] || 0);
    const want = avail.sort((a, b) => need(b) - need(a))[0];
    let best = null, bd = 9;
    SES.pool.forEach(x => { if (QMAP[x].cat !== want) return; const d = Math.abs((QMAP[x].diff || 2) - SES.level); if (d < bd) { bd = d; best = x; } });
    id = best; SES.pool = SES.pool.filter(x => x !== id);
  }
  SES.ids.push(id); SES.resp[id] = newResp(QMAP[id]); SES.i = SES.ids.length - 1;
  return true;
}
function examView() {
  const id = SES.ids[SES.i], q = QMAP[id], r = SES.resp[id];
  const c = q.caseId && CASES.find(x => x.id === q.caseId);
  main.innerHTML = `<div class="exam">
    <div class="ex-top"><b>NCLEX Prep · Practice Examination</b><span class="spacer"></span><span>Time Remaining: <b id="timer"></b></span></div>
    <div class="ex-sub"><span>Item ${SES.i + 1} of ${SES.count}</span><span class="spacer"></span><button class="ex-btn" id="calcBtn">Calculator</button><button class="ex-btn" id="endx">End Exam</button></div>
    <div class="ex-body"><div class="ex-inner">${c ? caseBox(c, q) : ''}<div class="qstem">${q.stem}</div><div id="qbody"></div></div></div>
    <div class="ex-foot"><span class="muted">Answer the question to continue. You cannot return to previous items.</span><span class="spacer"></span><button class="ex-next" id="next" disabled><u>N</u>ext ▶</button></div>
  </div>`;
  const body = document.getElementById('qbody'), nx = document.getElementById('next');
  const redraw = () => { body.innerHTML = renderQ(q, r, false); nx.disabled = !isAnswered(q, r); };
  body.addEventListener('click', e => { const t = e.target.closest('[data-a]'); if (!t) return; interact(q, r, t); redraw(); });
  body.addEventListener('change', e => { const t = e.target.closest('select[data-a]'); if (!t) return; r.sel[+t.dataset.i] = t.value === '' ? null : +t.value; nx.disabled = !isAnswered(q, r); });
  redraw();
  const advance = () => {
    if (!isAnswered(q, r)) return;
    SES.locked[id] = true; SES.scores[id] = record(q, r); save();
    if (!q.caseId) SES.level = SES.scores[id].correct ? Math.min(3, SES.level + 1) : Math.max(1, SES.level - 1);
    if (SES.ids.length >= SES.count || !examNext()) return finish();
    route();
  };
  nx.onclick = advance;
  document.onkeydown = e => { if (location.hash !== '#session' || !SES || SES.mode !== 'exam' || SES.finished) return; if ((e.altKey && e.code === 'KeyN') || (e.key === 'Enter' && !e.target.closest('.calc'))) { e.preventDefault(); advance(); } };
  document.getElementById('endx').onclick = () => { if (confirm('End the exam now? Unanswered items will not be scored.')) finish(); };
  document.getElementById('calcBtn').onclick = toggleCalc;
  const tick = () => {
    const el = document.getElementById('timer'); if (!el) return;
    const ms = SES.limit - (Date.now() - SES.started);
    if (ms <= 0) { clearInterval(timerHandle); alert('Time is up.'); return finish(); }
    const s = Math.round(ms / 1000); el.textContent = Math.floor(s / 3600) + ':' + z(Math.floor(s / 60) % 60) + ':' + z(s % 60);
  };
  tick(); timerHandle = setInterval(tick, 1000);
}
function toggleCalc() {
  const ex = document.querySelector('.calc'); if (ex) return ex.remove();
  const d = document.createElement('div'); d.className = 'calc';
  d.innerHTML = `<div class="ch">Calculator<span class="spacer"></span><span style="cursor:pointer" id="cx">✕</span></div><input id="cin" autocomplete="off">
    <div class="keys">${['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '=', '+', 'C', '(', ')', '⌫'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div>`;
  document.body.appendChild(d);
  const inp = d.querySelector('#cin');
  const calc = () => { const v = inp.value.replace(/×/g, '*'); if (!/^[\d+\-*/().\s]*$/.test(v) || !v.trim()) return; try { const res = Function('"use strict";return (' + v + ')')(); inp.value = Number.isFinite(res) ? String(Math.round(res * 1e6) / 1e6) : 'Error'; } catch (e) { inp.value = 'Error'; } };
  d.querySelector('.keys').onclick = e => { const k = e.target.dataset.k; if (!k) return; if (k === '=') calc(); else if (k === 'C') inp.value = ''; else if (k === '⌫') inp.value = inp.value.slice(0, -1); else inp.value = (inp.value === 'Error' ? '' : inp.value) + k; };
  inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); calc(); } };
  d.querySelector('#cx').onclick = () => d.remove();
  inp.focus();
}
routes.session = function () {
  if (!SES) return go('#practice');
  if (SES.mode === 'exam' && !SES.finished) return examView();
  const id = SES.ids[SES.i], q = QMAP[id], r = SES.resp[id];
  const locked = !!SES.locked[id];
  const test = SES.mode === 'test' && !SES.finished;
  const c = SES.caseId && CASES.find(x => x.id === SES.caseId) || null;
  main.innerHTML = `<div class="qwrap">
    <div class="qhead"><b>${c ? esc(c.title) + ' · ' : ''}Question ${SES.i + 1} of ${SES.ids.length}</b>
      <span class="tag">${esc(cat(q.cat).short)}</span><span class="tag gray">${TYPE_LABEL[q.type]}</span>${q.topic ? `<span class="tag gray">${esc(q.topic)}</span>` : ''}
      <span class="spacer"></span>${test ? `<span class="timer" id="timer"></span>` : ''}
      <button class="btn sm" id="flag">${S.flags[id] ? '🚩 Flagged' : '⚐ Flag'}</button>
      ${SES.finished ? `<a class="btn sm" href="#results">← Results</a>` : `<button class="btn sm" id="quit">End session</button>`}</div>
    ${c ? caseBox(c, q) : ''}
    <div class="card"><div class="qstem">${q.stem}</div><div id="qbody" class="${locked ? 'locked' : ''}"></div><div id="fb"></div></div>
    <div class="navbar" id="navbar"></div>
    ${test || SES.finished ? `<div class="qdots">${SES.ids.map((x, i) => `<button data-j="${i}" class="${i === SES.i ? 'cur' : ''} ${SES.finished ? (SES.scores[x] && SES.scores[x].correct ? 'ok' : 'no') : (isAnswered(QMAP[x], SES.resp[x]) ? 'ans' : '')}">${i + 1}</button>`).join('')}</div>` : ''}
  </div>`;
  const body = document.getElementById('qbody');
  const redraw = () => { body.innerHTML = renderQ(q, r, locked); drawNav(); };
  body.addEventListener('click', e => { if (locked) return; const t = e.target.closest('[data-a]'); if (!t) return; interact(q, r, t); redraw(); });
  body.addEventListener('change', e => { if (locked) return; const t = e.target.closest('select[data-a]'); if (!t) return; r.sel[+t.dataset.i] = t.value === '' ? null : +t.value; drawNav(); });
  redraw();
  if (locked) document.getElementById('fb').innerHTML = feedbackHTML(q, r);
  document.getElementById('flag').onclick = () => { S.flags[id] = !S.flags[id]; if (!S.flags[id]) delete S.flags[id]; save(); route(); };
  const quit = document.getElementById('quit');
  if (quit) quit.onclick = () => {
    const answered = SES.ids.filter(x => SES.locked[x] || (SES.mode === 'test' && isAnswered(QMAP[x], SES.resp[x]))).length;
    if (answered && confirm('End this session and see your results?')) finish(); else if (!answered) { SES = null; go('#practice'); }
  };
  main.querySelectorAll('.qdots button').forEach(b => b.onclick = () => { SES.i = +b.dataset.j; route(); });
  if (test) {
    const limit = SES.ids.length * 120 * 1000; // ~2 min per question, like the real exam pace
    const tick = () => { const el = document.getElementById('timer'); if (!el) return; const ms = limit - (Date.now() - SES.started); const neg = ms < 0; const s = Math.abs(Math.round(ms / 1000)); el.textContent = (neg ? 'Over by ' : '⏱ ') + Math.floor(s / 60) + ':' + z(s % 60); el.style.color = neg ? 'var(--bad)' : ''; };
    tick(); timerHandle = setInterval(tick, 1000);
  }

  function drawNav() {
    const nb = document.getElementById('navbar'); const last = SES.i === SES.ids.length - 1; const ans = isAnswered(q, r);
    let h = '';
    if (SES.finished) {
      h = `<button class="btn" id="prev" ${SES.i ? '' : 'disabled'}>← Previous</button><button class="btn" id="next" ${last ? 'disabled' : ''}>Next →</button><a class="btn primary" href="#results">Back to results</a>`;
    } else if (SES.mode === 'tutor') {
      h = locked ? `<button class="btn primary" id="next">${last ? 'See results' : 'Next question →'}</button>`
                 : `<button class="btn primary" id="submit" ${ans ? '' : 'disabled'}>Submit answer</button>${ans ? '' : '<span class="muted small">Answer all parts to submit</span>'}`;
    } else {
      h = `<button class="btn" id="prev" ${SES.i ? '' : 'disabled'}>← Previous</button>${last ? '' : `<button class="btn primary" id="next">Next →</button>`}<span class="spacer"></span><button class="btn ${last ? 'primary' : ''}" id="finish">Finish test</button>`;
    }
    nb.innerHTML = h;
    const $ = s => document.getElementById(s);
    if ($('submit')) $('submit').onclick = () => { SES.locked[id] = true; SES.scores[id] = record(q, r); save(); route(); };
    if ($('next')) $('next').onclick = () => { if (SES.mode === 'tutor' && !SES.finished && last) return finish(); SES.i++; route(); };
    if ($('prev')) $('prev').onclick = () => { SES.i--; route(); };
    if ($('finish')) $('finish').onclick = () => {
      const un = SES.ids.filter(x => !isAnswered(QMAP[x], SES.resp[x])).length;
      if (!un || confirm(`${un} question(s) are not fully answered and will be scored as they are. Finish anyway?`)) finish();
    };
  }
};
function finish() {
  if (SES.mode === 'test') SES.ids.forEach(x => { if (!SES.locked[x]) { SES.locked[x] = true; SES.scores[x] = record(QMAP[x], SES.resp[x]); } });
  SES.ids = SES.ids.filter(x => SES.locked[x]);
  if (!SES.ids.length) { SES = null; return go('#practice'); }
  SES.finished = true; SES.i = 0;
  const earned = SES.ids.reduce((a, x) => a + SES.scores[x].earned, 0), max = SES.ids.reduce((a, x) => a + SES.scores[x].max, 0);
  S.history.push({ at: Date.now(), kind: SES.kind, mode: SES.mode, caseId: SES.caseId, ids: SES.ids.slice(), resp: SES.ids.reduce((o, x) => (o[x] = SES.resp[x], o), {}), n: SES.ids.length, correct: SES.ids.filter(x => SES.scores[x].correct).length, earned, max, mins: Math.round((Date.now() - SES.started) / 60000) });
  save(); go('#results');
}
function caseBox(c, q) {
  const steps = QS.filter(x => x.caseId === c.id && x.step <= q.step && x.update);
  return `<div class="casebox"><b>🩺 Case: ${esc(c.title)}</b>${c.info}${steps.map(s => `<div class="upd">${s.update}</div>`).join('')}</div>`;
}

routes.results = function () {
  if (!SES || !SES.finished) return go('#practice');
  const ids = SES.ids; const earned = ids.reduce((a, x) => a + SES.scores[x].earned, 0), max = ids.reduce((a, x) => a + SES.scores[x].max, 0);
  const full = ids.filter(x => SES.scores[x].correct).length;
  const byCat = {}; ids.forEach(x => { const c = QMAP[x].cat; byCat[c] = byCat[c] || { e: 0, m: 0 }; byCat[c].e += SES.scores[x].earned; byCat[c].m += SES.scores[x].max; });
  const p = pct(earned, max);
  main.innerHTML = `<div class="head"><div><h1>Results</h1><div class="muted">${SES.kind === 'case' ? 'Case study' : SES.kind === 'lesson' ? 'Lesson quiz' : SES.mode === 'exam' ? 'NCLEX-style exam' : SES.mode === 'test' ? 'Timed test' : 'Tutor session'} · ${ids.length} question${ids.length === 1 ? '' : 's'} · ${Math.max(1, Math.round(((SES.ended || Date.now()) - SES.started) / 60000))} min${SES.past ? ` · taken ${new Date(SES.ended).toLocaleDateString(undefined, { month: "short", day: "numeric" })} (review only)` : ""}</div></div>
    <div class="row"><a class="btn" href="#practice">New session</a><a class="btn" href="#mistakes">Mistakes</a></div></div>
  <div class="grid g3">
    <div class="card stat"><div class="v" style="color:${p >= 70 ? 'var(--good)' : p >= 55 ? 'var(--warn)' : 'var(--bad)'}">${p}%</div><div class="l">Score with NGN partial credit (${earned}/${max} points)</div></div>
    <div class="card stat"><div class="v">${full}/${ids.length}</div><div class="l">Fully correct questions</div></div>
    <div class="card stat"><div class="v">${ids.length - full}</div><div class="l">Added to your Mistakes notebook</div></div>
  </div>
  <div class="card"><h2>By category</h2>${Object.keys(byCat).map(c => { const v = pct(byCat[c].e, byCat[c].m); return `<div class="li"><div class="grow">${esc(cat(c).name)}<div class="bar ${v >= 70 ? 'good' : v >= 55 ? 'warn' : 'bad'}"><i style="width:${v}%"></i></div></div><b>${v}%</b></div>`; }).join('')}</div>
  <div class="card"><h2>Review every question</h2><p class="muted small">Read the rationale for every question, including the ones you got right. Make sure you got them right for the right reason.</p>
  ${ids.map((x, i) => { const s = SES.scores[x], q = QMAP[x]; return `<div class="li"><span class="tag ${s.correct ? 'good' : s.earned ? 'warn' : 'bad'}">${s.correct ? '✓' : s.earned ? 'Partial' : '✗'} ${s.earned}/${s.max}</span><div class="grow clip">${i + 1}. ${strip(q.stem)}</div><button class="btn sm" data-j="${i}">Review</button></div>`; }).join('')}</div>`;
  main.querySelectorAll('[data-j]').forEach(b => b.onclick = () => { SES.i = +b.dataset.j; go('#session'); });
};
function strip(h) { const d = document.createElement('div'); d.innerHTML = h; return esc(d.textContent); }

/* ---------- question rendering ---------- */
function interact(q, r, t) {
  const a = t.dataset.a, i = +t.dataset.i;
  if (a === 'pick') r.sel = i;
  else if (a === 'toggle') r.sel = r.sel.includes(i) ? r.sel.filter(x => x !== i) : r.sel.concat(i);
  else if (a === 'mx') r.sel[+t.dataset.r] = +t.dataset.c;
  else if (a === 'cond') r.cond = r.cond === i ? null : i;
  else if (a === 'act' || a === 'par') { const arr = r[a]; if (arr.includes(i)) r[a] = arr.filter(x => x !== i); else { arr.push(i); if (arr.length > 2) arr.shift(); } }
  else if (a === 'up' && i > 0) { [r.order[i - 1], r.order[i]] = [r.order[i], r.order[i - 1]]; }
  else if (a === 'down' && i < r.order.length - 1) { [r.order[i + 1], r.order[i]] = [r.order[i], r.order[i + 1]]; }
}
function renderQ(q, r, locked) {
  const L = i => String.fromCharCode(65 + i);
  switch (q.type) {
    case 'mc': case 'sata': {
      const multi = q.type === 'sata';
      return (multi ? '<p class="muted small">Select all that apply.</p>' : '') + q.options.map((o, i) => {
        const sel = multi ? r.sel.includes(i) : r.sel === i; const right = multi ? q.answer.includes(i) : q.answer === i;
        let cls = sel ? 'sel' : ''; if (locked) cls = right ? 'right' : sel ? 'wrong' : '';
        return `<div class="opt ${multi ? 'sq' : ''} ${cls}" data-a="${multi ? 'toggle' : 'pick'}" data-i="${i}"><span class="mark">${locked ? (right ? '✓' : sel ? '✗' : L(i)) : (multi && sel ? '✓' : L(i))}</span><span>${o}${locked && q.why ? `<span class="why">${q.why[i]}</span>` : ''}</span></div>`;
      }).join('');
    }
    case 'matrix':
      return `<table class="mx"><tr><th>Finding</th>${q.cols.map(c => `<th>${c}</th>`).join('')}</tr>${q.rows.map((row, ri) => `<tr><td>${row.text}</td>${q.cols.map((_, ci) => {
        const on = r.sel[ri] === ci; let cls = ''; if (locked) cls = row.answer === ci ? 'good' : on ? 'bad' : '';
        return `<td class="${cls}"><span class="cell ${on ? 'on' : ''}" data-a="mx" data-r="${ri}" data-c="${ci}"></span>${locked && row.answer === ci ? ' ✓' : ''}</td>`;
      }).join('')}</tr>`).join('')}</table>`;
    case 'cloze':
      return `<div class="cloze">${q.text.replace(/\{\{(\d+)\}\}/g, (_, n) => {
        const b = q.blanks[+n], v = r.sel[+n];
        const sel = `<select data-a="cz" data-i="${n}" ${locked ? 'disabled' : ''}><option value="">Select…</option>${b.options.map((o, i) => `<option value="${i}" ${v === i ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
        if (!locked) return sel;
        return sel + (v === b.answer ? '<span class="fb good">✓</span>' : `<span class="fb bad">✗ ${b.options[b.answer]}</span>`);
      })}</div>`;
    case 'highlight':
      return `<p class="muted small">Click each finding to highlight or un-highlight it.</p><div class="note-box">${q.segments.map((s, i) => {
        const on = r.sel.includes(i), right = q.answer.includes(i); let cls = on ? 'on' : '';
        if (locked) cls = on && right ? 'good' : on ? 'bad' : right ? 'missed' : '';
        return `<span class="hl ${cls}" data-a="toggle" data-i="${i}">${s}</span>`;
      }).join(' ')}</div>${locked ? '<p class="small muted">Green = correctly highlighted · Red = should not be highlighted · Dashed = missed</p>' : ''}`;
    case 'bowtie': {
      const slot = (arr, list, ans, k) => `<div class="slot ${arr[k] != null ? 'filled' : ''} ${locked && arr[k] != null ? (ans.includes(arr[k]) ? 'good' : 'bad') : ''}">${arr[k] != null ? list[arr[k]] : '<span class="muted">Click an option below…</span>'}</div>`;
      const cond = `<div class="slot center ${r.cond != null ? 'filled' : ''} ${locked && r.cond != null ? (r.cond === q.condAns ? 'good' : 'bad') : ''}">${r.cond != null ? q.conditions[r.cond] : '<span class="muted">Condition most likely experiencing</span>'}</div>`;
      const list = (key, items, chosen, ans, title) => `<div><h4>${title}</h4>${items.map((o, i) => {
        const on = Array.isArray(chosen) ? chosen.includes(i) : chosen === i; const right = Array.isArray(ans) ? ans.includes(i) : ans === i;
        let cls = on ? 'sel' : ''; if (locked) cls = right ? 'right' : on ? 'wrong' : '';
        return `<div class="opt sq ${cls}" data-a="${key}" data-i="${i}"><span class="mark">${locked ? (right ? '✓' : on ? '✗' : '') : on ? '✓' : ''}</span><span>${o}</span></div>`;
      }).join('')}</div>`;
      return `<div class="bow"><div class="col"><b class="small muted">Actions to take</b>${slot(r.act, q.actions, q.actAns, 0)}${slot(r.act, q.actions, q.actAns, 1)}</div>${cond}<div class="col"><b class="small muted">Parameters to monitor</b>${slot(r.par, q.params, q.parAns, 0)}${slot(r.par, q.params, q.parAns, 1)}</div></div>
        <div class="bowlists">${list('act', q.actions, r.act, q.actAns, 'Actions to take (choose 2)')}${list('cond', q.conditions, r.cond, q.condAns, 'Potential conditions (choose 1)')}${list('par', q.params, r.par, q.parAns, 'Parameters to monitor (choose 2)')}</div>`;
    }
    case 'order':
      return `<p class="muted small">Use the arrows to put the steps in order (first at the top).</p>${r.order.map((it, i) => {
        let cls = ''; if (locked) cls = it === i ? 'right' : 'wrong';
        return `<div class="ord ${cls}"><span class="n">${i + 1}</span><span class="t">${q.items[it]}${locked && it !== i ? ` <span class="small muted">(belongs in position ${it + 1})</span>` : ''}</span>${locked ? '' : `<button class="btn sm" data-a="up" data-i="${i}" ${i ? '' : 'disabled'}>↑</button><button class="btn sm" data-a="down" data-i="${i}" ${i < r.order.length - 1 ? '' : 'disabled'}>↓</button>`}</div>`;
      }).join('')}${locked ? `<p class="small"><b>Correct order:</b> ${q.items.map((t, i) => `${i + 1}. ${t}`).join(' → ')}</p>` : ''}`;
  }
  return '';
}
function feedbackHTML(q, r) {
  const s = scoreQ(q, r);
  const cls = s.correct ? 'ok' : s.earned ? 'part' : 'no';
  const head = s.correct ? '✓ Correct' : s.earned ? `◐ Partially correct` : '✗ Incorrect';
  return `<div class="feedback ${cls}"><div class="row"><b>${head}</b><span class="spacer"></span><span class="tag ${s.correct ? 'good' : s.earned ? 'warn' : 'bad'}">${s.earned}/${s.max} points</span></div>
    <p>${q.rationale}</p>${q.tip ? `<div class="tip">💡 <b>Strategy:</b> ${q.tip}</div>` : ''}</div>`;
}

/* ---------- case studies ---------- */
routes.cases = function (focusId) {
  main.innerHTML = `<div class="head"><div><h1>NGN Case Studies</h1><div class="muted">Unfolding cases follow the 6 steps of the clinical judgment model, like the real NCLEX.</div></div></div>
  <div class="grid g2">${CASES.map(c => {
    const qs = QS.filter(q => q.caseId === c.id); const done = qs.filter(q => S.answers[q.id]).length;
    const sc = done ? Math.round(qs.reduce((a, q) => a + (S.answers[q.id] ? S.answers[q.id].lastPct : 0), 0) / qs.length * 100) : null;
    return `<div class="card"><h2>${esc(c.title)}</h2><div class="muted small">${esc(c.subtitle)} · ${qs.length} questions</div>
      <div class="row" style="margin-top:14px"><button class="btn primary" data-c="${c.id}">${done ? 'Retake case' : 'Start case'}</button>${lastCaseRun(c.id) ? `<button class="btn" data-cr="${c.id}">Review my answers</button>` : ''}${sc != null ? `<span class="tag ${sc >= 70 ? 'good' : 'warn'}">Last score ${sc}%</span>` : ''}</div></div>`;
  }).join('')}</div>
  <div class="card small"><b>The 6 steps:</b> Recognize cues → Analyze cues → Prioritize hypotheses → Generate solutions → Take action → Evaluate outcomes. <a href="#strategy/cjmm">Read the lesson</a></div>`;
  main.querySelectorAll('[data-cr]').forEach(b => b.onclick = () => reviewPast(lastCaseRun(b.dataset.cr)));
  main.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
    const ids = QS.filter(q => q.caseId === b.dataset.c).sort((a, z2) => a.step - z2.step).map(q => q.id);
    startSession(ids, 'tutor', 'case', b.dataset.c);
  });
  const fb = focusId && main.querySelector(`[data-c="${focusId}"]`);
  if (fb) { const card = fb.closest('.card'); card.style.outline = '3px solid var(--accent, #2563eb)'; setTimeout(() => card.scrollIntoView({ block: 'center' }), 0); }
};

/* ---------- flashcards (Leitner spaced repetition) ---------- */
const INTERVALS = [0, 1, 3, 7, 14, 30];
/* New cards are introduced a few at a time (like Anki), so "due" is today's real workload
   instead of the whole deck. Unseen cards are ordered round-robin across decks for variety. */
const NEW_PER_DAY = () => Math.max(0, +((S.settings || {}).newCards == null ? 20 : S.settings.newCards));
const NEW_ORDER = (() => {
  const by = {}; CARDS.forEach(c => (by[c.deck] = by[c.deck] || []).push(c));
  // US terms & units come early (about 1 in 3 new cards) so an internationally educated nurse learns the exam's vocabulary first
  const us = by['US terms & units'] || []; delete by['US terms & units'];
  const decks = Object.keys(by), rr = [];
  for (let i = 0; rr.length < CARDS.length - us.length; i++) decks.forEach(d => { if (by[d][i]) rr.push(by[d][i]); });
  const out = []; let u = 0;
  rr.forEach((c, i) => { if (i % 2 === 0 && u < us.length) out.push(us[u++]); out.push(c); });
  while (u < us.length) out.push(us[u++]);
  return out;
})();
function newLeftToday() {
  // never count more new cards today than cards actually studied (protects against a stale counter after a reset)
  const used = Math.min((S.newLog || {})[dstr()] || 0, Object.keys(S.cards || {}).length);
  return Math.max(0, NEW_PER_DAY() - used);
}
function dueInfo(deck) {
  const t = dstr(), inDeck = c => !deck || deck === 'all' || c.deck === deck;
  const reviews = CARDS.filter(c => inDeck(c) && S.cards[c.id] && S.cards[c.id].due <= t);
  const fresh = NEW_ORDER.filter(c => inDeck(c) && !S.cards[c.id]);
  const news = fresh.slice(0, newLeftToday());
  return { reviews, news, unseen: fresh.length, all: reviews.concat(news) };
}
function cardStatus(c) { const st = S.cards[c.id]; return !st ? 0 : st.box >= 3 ? 2 : 1; }
function dueCards(deck) { return dueInfo(deck).all; }
routes.cards = function () {
  const decks = [...new Set(CARDS.map(c => c.deck))];
  let deck = 'all', queue = [], cur = null, shown = false, reviewed = 0;
  function setup() {
    const t = dstr();
    const di = dueInfo(deck), da = dueInfo();
    main.innerHTML = `<div class="head"><div><h1>Flashcards</h1><div class="muted">Spaced repetition: cards you know come back less often, and cards you miss come back sooner. ${CARDS.length} cards in ${decks.length} decks.</div></div></div>
    <div class="card"><p style="margin-top:0"><b>Today:</b> ${di.reviews.length} review${di.reviews.length === 1 ? '' : 's'} due + ${di.news.length} new card${di.news.length === 1 ? '' : 's'}${deck === 'all' ? '' : ' in this deck'}. <span class="muted small">Up to ${NEW_PER_DAY()} new cards unlock each day (change it in Settings), so the number goes down as you study instead of showing the whole deck. ${da.unseen} cards not seen yet.</span></p>
    <label class="field"><span>Deck</span><select id="deck"><option value="all">All decks (${da.all.length} due today)</option>${decks.map(d => `<option value="${esc(d)}" ${deck === d ? 'selected' : ''}>${esc(d)} (${dueCards(d).length} due / ${CARDS.filter(c => c.deck === d).length})</option>`).join('')}</select></label>
    <button class="btn primary" id="go">Study today’s cards</button> <button class="btn" id="cram">Cram whole deck</button></div>
    <div class="card"><h2>My cards by deck</h2>
    <p class="muted small" style="margin-top:0"><b>Learning</b> = studied, still coming back soon. <b>Mastered</b> = you got it right on spaced reviews over several days (it now comes back after a week or more). A card can’t be mastered on the first day; that is how spaced repetition works. Tap a deck to see every card and its status.</p>
    ${decks.map(d => { const cs = CARDS.filter(c => c.deck === d); const m = cs.filter(c => cardStatus(c) === 2).length, l = cs.filter(c => cardStatus(c) === 1).length; return `<div class="li" data-dl="${esc(d)}" style="cursor:pointer"><div class="grow">${esc(d)}<div class="bar stack"><i class="m" style="width:${pct(m, cs.length)}%"></i><i class="l" style="width:${pct(l, cs.length)}%"></i></div></div><span class="small muted" style="text-align:right">${m} mastered · ${l} learning · ${cs.length - m - l} not seen <span aria-hidden="true">›</span></span></div>`; }).join('')}</div>`;
    main.querySelectorAll('[data-dl]').forEach(r => r.onclick = () => deckList(r.dataset.dl));
    document.getElementById('deck').onchange = e => { deck = e.target.value; setup(); };
    document.getElementById('go').onclick = () => { queue = shuffle(dueCards(deck)); start(); };
    document.getElementById('cram').onclick = () => { queue = shuffle(CARDS.filter(c => deck === 'all' || c.deck === deck)); start(); };
  }
  function deckList(d, filt) {
    filt = filt || 'all';
    const cs = CARDS.filter(c => c.deck === d), names = ['Not seen', 'Learning', 'Mastered'];
    const shownCs = cs.filter(c => filt === 'all' || cardStatus(c) === +filt);
    const cnt = s => cs.filter(c => cardStatus(c) === s).length;
    main.innerHTML = `<div class="head"><div><h1>${esc(d)}</h1><div class="muted">${cnt(2)} mastered · ${cnt(1)} learning · ${cnt(0)} not seen</div></div><button class="btn sm" id="back">‹ Back to decks</button></div>
    <div class="row" style="margin-bottom:12px">${[['all', 'All ' + cs.length], ['2', 'Mastered ' + cnt(2)], ['1', 'Learning ' + cnt(1)], ['0', 'Not seen ' + cnt(0)]].map(([k, t]) => `<button class="btn sm ${filt === k ? 'primary' : ''}" data-f="${k}">${t}</button>`).join('')}
    <button class="btn sm" id="studyDeck">Study this deck’s due cards</button> <button class="btn sm" id="revDeck">Go over cards I’ve studied (${cnt(1) + cnt(2)})</button></div>
    <div class="card">${shownCs.length ? shownCs.map(c => { const s = cardStatus(c), st = S.cards[c.id]; return `<details class="li" style="display:block"><summary style="cursor:pointer"><span class="pill ${['', 'warn-t', 'good-t'][s]}" style="margin-right:8px">${names[s]}</span>${esc(c.front)}</summary><div style="margin:8px 0 4px 4px">${esc(c.back)}${st ? `<div class="muted small" style="margin-top:6px">Next review: ${st.due <= dstr() ? 'today' : esc(st.due)}</div>` : ''}</div></details>`; }).join('') : '<p class="muted">No cards here yet.</p>'}</div>`;
    document.getElementById('back').onclick = setup;
    document.getElementById('studyDeck').onclick = () => { deck = d; queue = shuffle(dueCards(d)); start(); };
    document.getElementById('revDeck').onclick = () => { deck = d; queue = shuffle(cs.filter(c => cardStatus(c) > 0)); start(); };
    main.querySelectorAll('[data-f]').forEach(b => b.onclick = () => deckList(d, b.dataset.f));
  }
  function start() { if (!queue.length) { alert('All done for today in this deck: no reviews are due and today’s new cards are used up. Come back tomorrow, or use "Cram whole deck".'); return; } next(); }
  function next() {
    cur = queue.shift(); shown = false;
    if (!cur) { main.innerHTML = `<div class="card empty"><h2>🎉 Session complete</h2><p>You reviewed ${reviewed} cards.</p><button class="btn primary" id="back">Back to decks</button></div>`; document.getElementById('back').onclick = setup; return; }
    draw();
  }
  function draw() {
    main.innerHTML = `<div class="head"><div><h1>Flashcards</h1><div class="muted">${esc(cur.deck)} · ${queue.length + 1} left in this session</div></div><button class="btn sm" id="stop">End session</button></div>
    <div class="card fcard" id="fc"><div><div>${esc(cur.front)}</div>${shown ? `<div class="back">${esc(cur.back)}</div>` : '<div class="muted small" style="margin-top:20px">Click or press Space to reveal</div>'}</div></div>
    <div class="row" style="justify-content:center">${shown ? `<button class="btn danger" data-g="0">✗ Again</button><button class="btn" data-g="1">Good</button><button class="btn primary" data-g="2">Easy</button>` : `<button class="btn primary" id="show">Show answer</button>`}</div>
    <p class="muted small" style="text-align:center">Keyboard: Space = reveal · 1 = Again · 2 = Good · 3 = Easy</p>`;
    document.getElementById('stop').onclick = setup;
    const reveal = () => { shown = true; draw(); };
    document.getElementById('fc').onclick = () => { if (!shown) reveal(); };
    const sb = document.getElementById('show'); if (sb) sb.onclick = reveal;
    main.querySelectorAll('[data-g]').forEach(b => b.onclick = () => grade(+b.dataset.g));
  }
  function grade(g) {
    if (!S.cards[cur.id]) { const t = dstr(); S.newLog = { [t]: ((S.newLog || {})[t] || 0) + 1 }; }
    const st = S.cards[cur.id] || { box: 0 };
    if (g === 0) { st.box = 0; queue.push(cur); } else st.box = Math.min(INTERVALS.length - 1, st.box + g);
    st.due = addDays(dstr(), INTERVALS[st.box]); S.cards[cur.id] = st; reviewed++; save(); next();
  }
  document.onkeydown = e => {
    if (!location.hash.startsWith('#cards') || !cur || !document.getElementById('fc')) return;
    if (e.code === 'Space') { e.preventDefault(); if (!shown) { shown = true; draw(); } }
    else if (shown && ['Digit1', 'Digit2', 'Digit3'].includes(e.code)) grade(+e.code.slice(-1) - 1);
  };
  setup();
};

/* ---------- notes & strategy ---------- */
const NOTE_CAT = { labs: 'rrp', abg: 'rrp', electrolytes: 'rrp', meds: 'pharm', infection: 'sic', cardiac: 'pa', respiratory: 'pa', neuro: 'pa', endocrine: 'pa', maternity: 'hpm', peds: 'hpm', mental: 'psy', positioning: 'bcc' };
const noteCat = n => n.cat || NOTE_CAT[n.id] || 'pa';
function catNotes(cid) {
  const inCat = NOTES.filter(n => noteCat(n) === cid);
  // reading order for the plan: in-depth lessons (Lessons section) first, then strategy pages, then quick reviews
  const full = inCat.filter(n => n.full).map(n => n.id), quick = inCat.filter(n => !n.full).map(n => n.id);
  const strat = (cat(cid).notes || []).filter(x => x.startsWith('s:'));
  const list = full.concat(strat, quick);
  return list.length ? list : ['labs'];
}
function lessonChrome(n) {
  const words = n.html.replace(/<[^>]+>/g, ' ').split(/\s+/).length;
  const heads = (n.html.match(/<h4>[^<]+<\/h4>/g) || []).map(h => h.replace(/<\/?h4>/g, ''));
  return `<div class="read-prog"><i></i></div><div class="lesson-meta">⏱ about ${Math.max(3, Math.round(words / 160))} min read · ${heads.length} sections<span class="spacer"></span><button class="btn sm" data-dz="shut">Collapse all</button><button class="btn sm" data-dz="open">Expand all</button></div>`
    + (heads.length > 2 ? `<div class="jump">${heads.map((h, i) => `<a href="javascript:void 0" data-jump="${i}">${h}</a>`).join('')}</div>` : '');
}
function enhanceLesson(root) {
  const body = root.querySelector('.lesson-body'); if (!body) return;
  const hs = [...body.querySelectorAll('h4')];
  root.querySelectorAll('[data-jump]').forEach(a => a.onclick = () => { const h = hs[+a.dataset.jump]; if (!h) return; const dz = h.closest('.dz'); if (dz) dz.classList.remove('shut'); h.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  root.querySelectorAll('[data-dz]').forEach(b => b.onclick = () => body.querySelectorAll('.dz').forEach(d => d.classList.toggle('shut', b.dataset.dz === 'shut')));
  body.querySelectorAll('.dz > h4:first-child').forEach(h => h.onclick = () => h.parentElement.classList.toggle('shut'));
  body.querySelectorAll('.itabs').forEach(t => t.querySelectorAll('.itab').forEach(b => b.onclick = () => {
    t.querySelectorAll('.itab, .itab-panel').forEach(x => x.classList.toggle('on', x.dataset.i === b.dataset.i));
    const f = t.querySelector('.itab-panel.on .fig'); if (f) replay(f);
  }));
  body.querySelectorAll('.qc').forEach(c => c.onclick = () => c.classList.toggle('open'));
  function replay(f) { f.classList.remove('play'); void f.offsetWidth; f.classList.add('play'); }
  body.querySelectorAll('.fig').forEach(f => f.onclick = () => replay(f));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { replay(e.target); io.unobserve(e.target); } }), { threshold: 0.4 });
    body.querySelectorAll('.fig').forEach(f => io.observe(f));
  }
  const bar = root.querySelector('.read-prog i');
  if (bar) {
    const upd = () => { if (!document.body.contains(bar)) { window.removeEventListener('scroll', upd); return; } const r = body.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (innerHeight - r.top) / r.height)); bar.style.width = (p * 100).toFixed(1) + '%'; };
    window.addEventListener('scroll', upd, { passive: true }); upd();
  }
}
function readingView(kind, items, title, sub, id) {
  const cur = items.find(x => x.id === id) || items[0];
  const key = kind + ':' + cur.id;
  const grouped = kind === 'notes';
  let toc = '';
  if (grouped) CATS.forEach(c => { const its = items.filter(x => noteCat(x) === c.id); if (!its.length) return; const full = its.filter(x => x.full), quick = its.filter(x => !x.full); toc += `<div class="grp">${esc(c.short)}</div>` + full.map(tocLink).join('') + (full.length && quick.length ? '<div class="sub">Quick reviews</div>' : '') + quick.map(tocLink).join(''); });
  else toc = items.map(tocLink).join('');
  function tocLink(x) { return `<a href="#${kind}/${x.id}" class="${x.id === cur.id ? 'active' : ''}"><span>${esc(x.title)}${x.full ? '<span class="full-badge">FULL</span>' : ''}</span>${S.read[kind + ':' + x.id] ? '<span>✓</span>' : ''}</a>`; }
  const linked = grouped ? QS.filter(q => !q.caseId && (q.lesson === cur.id || (cur.quiz && cur.quiz.test(q.topic || '')))) : [];
  main.innerHTML = `<div class="head"><div><h1>${title}</h1><div class="muted">${sub}</div></div><div class="row"><span class="tag good">${items.filter(x => S.read[kind + ':' + x.id]).length}/${items.length} reviewed</span><button class="btn sm" onclick="window.print()">🖨 Print lesson</button></div></div>
  <div class="split"><div class="card toc" style="padding:8px">${toc}</div>
  <div class="card prose">${grouped ? `<span class="tag">${esc(cat(noteCat(cur)).name)}</span>` : ''}<h2 style="margin-top:8px">${esc(cur.title)}</h2>${cur.full ? lessonChrome(cur) : ''}<div class="lesson-body">${cur.html}</div>
  ${linked.length ? `<div class="lesson-practice"><b>📝 Test yourself:</b> ${linked.length} practice question${linked.length === 1 ? '' : 's'} on this lesson<span class="spacer"></span><button class="btn primary" id="lp">Practice now</button></div>` : ''}
  <div class="row" style="margin-top:20px"><button class="btn ${S.read[key] ? '' : 'primary'}" id="mark">${S.read[key] ? '✓ Reviewed' : 'Mark as reviewed'}</button></div></div></div>`;
  document.getElementById('mark').onclick = () => { S.read[key] = !S.read[key]; save(); route(); };
  enhanceLesson(main);
  { const toc = main.querySelector('.toc'), act = toc && toc.querySelector('a.active'); if (act && toc.scrollHeight > toc.clientHeight + 4) toc.scrollTop = Math.max(0, act.offsetTop - toc.offsetTop - 60); }
  const lp = document.getElementById('lp'); if (lp) lp.onclick = () => startSession(shuffle(linked.filter(q => !q.caseId)).map(q => q.id), 'tutor', 'lesson');
}
routes.notes = id => readingView('notes', NOTES, 'Lessons', 'Complete content review by Client Needs category, with diagrams, memory tricks, and practice questions.', id);

/* ---------- memory tricks ---------- */
routes.tricks = function (only) {
  const M = window.NCLEX_MNEMONICS || [];
  const all = [...new Set(M.map(m => m.group))];
  const groups = only && all.includes(only) ? [only] : all;
  main.innerHTML = `<div class="head"><div><h1>Memory Tricks</h1><div class="muted">Every mnemonic and rule of thumb in one place. Copy them into your notebook and review them daily.</div></div><div class="row">${groups.length < all.length ? '<a class="btn sm" href="#tricks">Show all groups</a>' : ''}<button class="btn sm" onclick="window.print()">🖨 Print</button></div></div>
  ${groups.map(g => `<h2 style="margin-top:22px">${esc(g)}</h2><div class="mcards">${M.filter(m => m.group === g).map(m => `<div class="mcard"><h3>${esc(m.title)}</h3><div class="big">${esc(m.big)}</div><ul>${m.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div>`).join('')}`;
};

/* ---------- question bank log ---------- */
routes.qbank = function () {
  const list = (S.qb || []).slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  const last = list[0];
  const all14 = qbStats(undefined, 14), all30 = qbStats(undefined, 30);
  const total = (S.qb || []).reduce((a, e) => a + e.n, 0);
  // weekly trend (last 6 weeks)
  const weeks = []; for (let w = 5; w >= 0; w--) { const end = addDays(dstr(), -7 * w), start = addDays(end, -6); const es = (S.qb || []).filter(e => e.date >= start && e.date <= end); const n = es.reduce((a, e) => a + e.n, 0); weeks.push({ label: fmt(start, { month: 'short', day: 'numeric' }), n, acc: n ? Math.round(es.reduce((a, e) => a + e.n * e.pct, 0) / n) : null }); }
  main.innerHTML = `<div class="head"><div><h1>Question Bank Log</h1><div class="muted">After every block on UWorld, Archer, or another question bank, log the result here. The study plan and focus areas adjust automatically.</div></div></div>
  <div class="grid g4">
    <div class="card stat"><div class="v">${total}</div><div class="l">Question bank questions logged</div></div>
    <div class="card stat"><div class="v">${all14.acc == null ? '–' : Math.round(all14.acc * 100) + '%'}</div><div class="l">Average, last 14 days</div></div>
    <div class="card stat"><div class="v">${all30.acc == null ? '–' : Math.round(all30.acc * 100) + '%'}</div><div class="l">Average, last 30 days</div></div>
    <div class="card stat"><div class="v">${all14.n}</div><div class="l">Questions in the last 14 days</div></div>
  </div>
  <div class="card"><h2>Log a block</h2>
    <div class="grid g3">
      <label class="field"><span>Date</span><input type="date" id="qd" value="${dstr()}"></label>
      <label class="field"><span>Question bank</span><input type="text" id="qs" value="${esc(last ? last.src : '')}" placeholder="e.g. UWorld"></label>
      <label class="field"><span>Category of the block</span><select id="qc"><option value="mixed">Mixed / all categories</option>${CATS.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label>
      <label class="field"><span>Number of questions</span><input type="number" id="qn" min="1" max="300" value="75"></label>
      <label class="field"><span>Score (% correct)</span><input type="number" id="qp" min="0" max="100" placeholder="e.g. 62"></label>
      <label class="field"><span>Note (optional)</span><input type="text" id="qt" placeholder="e.g. missed many delegation Qs"></label>
    </div>
    <div class="row"><button class="btn primary" id="qadd">Save block</button><span class="muted small">Tip: when the question bank shows scores per subject, log each subject as its own entry for the best focus tracking.</span></div>
  </div>
  <div class="grid g2">
    <div class="card"><h2>Weekly trend</h2>${weeks.map(w => `<div class="li"><span class="small" style="width:70px">${w.label}</span><div class="grow"><div class="bar ${w.acc == null ? '' : w.acc >= 65 ? 'good' : w.acc >= 55 ? 'warn' : 'bad'}"><i style="width:${w.acc || 0}%"></i></div></div><span class="small muted" style="width:120px;text-align:right">${w.acc == null ? 'no data' : w.acc + '% · ' + w.n + ' Qs'}</span></div>`).join('')}</div>
    <div class="card"><h2>By category (30 days)</h2>${CATS.map(c => { const s = qbStats(c.id); const v = s.acc == null ? null : Math.round(s.acc * 100); return `<div class="li"><div class="grow small">${esc(c.short)}<div class="bar ${v == null ? '' : v >= 65 ? 'good' : v >= 55 ? 'warn' : 'bad'}"><i style="width:${v || 0}%"></i></div></div><span class="small muted" style="width:90px;text-align:right">${v == null ? '–' : v + '% · ' + s.n}</span></div>`; }).join('')}</div>
  </div>
  <div class="card"><h2>History</h2>${list.length ? `<table class="tbl"><tr><th>Date</th><th>Bank</th><th>Category</th><th>Questions</th><th>Score</th><th>Note</th><th></th></tr>${list.map(e => `<tr><td>${fmt(e.date)}</td><td>${esc(e.src)}</td><td>${e.cat === 'mixed' ? 'Mixed' : esc(cat(e.cat).short)}</td><td>${e.n}</td><td><b>${e.pct}%</b></td><td class="small">${esc(e.note)}</td><td><button class="btn sm danger" data-qdel="${e.id}">✕</button></td></tr>`).join('')}</table>` : '<div class="empty">No blocks logged yet.</div>'}</div>`;
  document.getElementById('qadd').onclick = () => {
    const n = +document.getElementById('qn').value, pct = +document.getElementById('qp').value, date = document.getElementById('qd').value;
    if (!date || !(n > 0) || document.getElementById('qp').value === '' || pct < 0 || pct > 100) return alert('Enter the date, number of questions, and a score from 0 to 100.');
    S.qb = S.qb || [];
    S.qb.push({ id: Date.now(), date, src: document.getElementById('qs').value.trim() || 'Question bank', cat: document.getElementById('qc').value, n, pct, note: document.getElementById('qt').value.trim() });
    save(); route();
  };
  main.querySelectorAll('[data-qdel]').forEach(b => b.onclick = () => { if (confirm('Delete this entry?')) { S.qb = S.qb.filter(e => String(e.id) !== b.dataset.qdel); save(); route(); } });
};
routes.strategy = id => readingView('strategy', STRAT, 'Test-Taking Strategy', 'How to think like the NCLEX. Often the missing piece after several attempts.', id);

/* ---------- mistakes ---------- */
routes.mistakes = function () {
  const mis = mistakes(); const fl = QS.filter(q => S.flags[q.id]);
  const row = q => `<div class="li"><span class="tag">${esc(cat(q.cat).short)}</span><div class="grow clip">${strip(q.stem)}</div><button class="btn sm" data-one="${q.id}">Retry</button></div>`;
  main.innerHTML = `<div class="head"><div><h1>Mistakes Notebook</h1><div class="muted">Questions you got wrong last time. A question leaves this list once you answer it fully correctly.</div></div></div>
  <div class="card"><div class="row"><h2>Missed questions (${mis.length})</h2><span class="spacer"></span>${mis.length ? `<button class="btn primary" id="all">Retry all in tutor mode</button>` : ''}</div>
  ${mis.length ? mis.map(row).join('') : '<div class="empty">No mistakes yet. Do some practice questions and any misses will appear here.</div>'}</div>
  <div class="card"><div class="row"><h2>🚩 Flagged (${fl.length})</h2><span class="spacer"></span>${fl.length ? `<button class="btn" id="fl">Practice flagged</button>` : ''}</div>
  ${fl.length ? fl.map(row).join('') : '<div class="empty">Flag questions during practice to save them here.</div>'}</div>
  <div class="card small"><b>How to use this:</b> for each miss, write in a notebook (1) what you picked, (2) why it was wrong, and (3) the rule you will use next time. Re-read those rules every few days. This is where the biggest score gains come from.</div>`;
  const A = document.getElementById('all'); if (A) A.onclick = () => startSession(shuffle(mis).map(q => q.id), 'tutor', 'practice');
  const F = document.getElementById('fl'); if (F) F.onclick = () => startSession(shuffle(fl).map(q => q.id), 'tutor', 'practice');
  main.querySelectorAll('[data-one]').forEach(b => b.onclick = () => { const q = QMAP[b.dataset.one]; startSession([q.id], 'tutor', q.caseId ? 'case' : 'practice', q.caseId); });
};

/* ---------- progress ---------- */
routes.progress = function () {
  const ov = overall();
  const hist = S.history.slice().reverse().slice(0, 15);
  const read = Object.values(S.read).filter(Boolean).length;
  const mastered = CARDS.filter(c => S.cards[c.id] && S.cards[c.id].box >= 3).length;
  main.innerHTML = `<div class="head"><div><h1>Progress</h1><div class="muted">Scores use your most recent attempt at each question, with NGN-style partial credit.</div></div></div>
  <div class="grid g4">
    <div class="card stat"><div class="v">${ov.acc == null ? '–' : Math.round(ov.acc * 100) + '%'}</div><div class="l">Average score</div></div>
    <div class="card stat"><div class="v">${ov.attempts}</div><div class="l">Questions attempted (incl. retries)</div></div>
    <div class="card stat"><div class="v">${mastered}/${CARDS.length}</div><div class="l">Flashcards mastered <span class="small">(${CARDS.filter(c => cardStatus(c) === 1).length} learning)</span></div></div>
    <div class="card stat"><div class="v">${read}/${NOTES.length + STRAT.length}</div><div class="l">Lessons reviewed</div></div>
  </div>
  <div class="card"><h2>By Client Needs category</h2>${CATS.map(c => {
    const st = catStats(c.id); const v = st.acc == null ? null : Math.round(st.acc * 100);
    return `<div class="li"><div class="grow"><div class="row"><b>${esc(c.name)}</b><span class="muted small">${c.range} of exam</span><span class="spacer"></span><span class="small muted">${st.answered}/${st.total} done</span></div>
      <div class="bar ${v == null ? '' : v >= 70 ? 'good' : v >= 55 ? 'warn' : 'bad'}"><i style="width:${v || 0}%"></i></div></div><b style="width:48px;text-align:right">${v == null ? '–' : v + '%'}</b></div>`;
  }).join('')}<p class="small muted">Green 70%+ · Yellow 55–69% · Red below 55%. Aim for green in every area, and work hardest on the red areas.</p></div>
  <div class="card"><h2>Recent sessions</h2>${hist.length ? `<table class="tbl"><tr><th>Date</th><th>Type</th><th>Questions</th><th>Score</th><th>Time</th><th></th></tr>${hist.map((h, hi) => `<tr><td>${new Date(h.at).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</td><td>${h.kind === 'case' ? 'Case study' : h.kind === 'lesson' ? 'Lesson quiz' : h.mode === 'exam' ? 'NCLEX-style exam' : h.mode === 'test' ? 'Timed test' : 'Tutor'}</td><td>${h.n}</td><td>${pct(h.earned, h.max)}%</td><td>${h.mins} min</td><td>${h.ids ? `<button class="btn sm" data-ph="${S.history.length - 1 - hi}">Review</button>` : ''}</td></tr>`).join('')}</table><p class="small muted">Tap <b>Review</b> to reopen a past session and read every question with your answer and the rationale.</p>` : '<div class="empty">No sessions yet.</div>'}</div>`;
  main.querySelectorAll("[data-ph]").forEach(b => b.onclick = () => reviewPast(S.history[+b.dataset.ph]));
};

function lastCaseRun(id) { for (let i = S.history.length - 1; i >= 0; i--) { const h = S.history[i]; if (h.ids && h.kind === 'case' && (h.caseId === id || h.ids.every(x => QMAP[x] && QMAP[x].caseId === id))) return h; } return null; }
function reviewPast(h) {
  const ids = h.ids.filter(x => QMAP[x] && h.resp && h.resp[x]);
  if (!ids.length) return alert('This session can’t be reopened.');
  const scores = {}, locked = {}; ids.forEach(x => { scores[x] = scoreQ(QMAP[x], h.resp[x]); locked[x] = true; });
  const caseId = h.caseId || (h.kind === 'case' && QMAP[ids[0]].caseId) || undefined;
  SES = { ids, i: 0, mode: h.mode, kind: h.kind, caseId, resp: h.resp, locked, scores, started: h.at - (h.mins || 0) * 60000, ended: h.at, finished: true, past: true };
  go('#results');
}

/* ---------- CPR ---------- */
routes.cpr = function () {
  const list = cprSorted();
  const label = { below: 'Below', near: 'Near', above: 'Above' };
  const persistent = CATS.filter(c => list.filter(a => a.ratings[c.id] === 'below').length >= 2);
  const latest = list[list.length - 1];
  main.innerHTML = `<div class="head"><div><h1>My Candidate Performance Reports</h1><div class="muted">After an unsuccessful attempt, the CPR shows how you did in each Client Needs area. Enter each attempt you have. The most recent one matters most.</div></div></div>
  ${list.length ? `<div class="card"><h2>Your attempts</h2><div style="overflow-x:auto"><table class="cpr"><tr><th>Category</th>${list.map(a => `<th>Attempt ${a.n}${a.date ? `<br><span class="muted small">${esc(a.date)}</span>` : ''}<br><button class="btn sm danger" data-del="${a.n}">Delete</button></th>`).join('')}</tr>
    ${CATS.map(c => `<tr><td>${esc(c.name)}</td>${list.map(a => { const v = a.ratings[c.id]; return `<td class="r-${v || ''}">${v ? label[v] : '–'}</td>`; }).join('')}</tr>`).join('')}
    <tr><th colspan="${list.length + 1}">Clinical Judgment</th></tr>
    ${CJ.map(c => `<tr><td>${esc(c.name)}</td>${list.map(a => { const v = a.ratings[c.id]; return `<td class="r-${v || ''}">${v ? label[v] : '–'}</td>`; }).join('')}</tr>`).join('')}</table></div>
    <p class="muted small">Original reports: <a href="docs/cpr.pdf" target="_blank">docs/cpr.pdf</a></p></div>
  <div class="grid g2">
    <div class="card"><h2>Most recent attempt</h2>${latest ? (() => { const b = CATS.filter(c => latest.ratings[c.id] === 'below'); return b.length ? `<p>Below passing in:</p><ul>${b.map(c => `<li>${esc(c.name)}</li>`).join('')}</ul>` : '<p>No areas below passing. Focus on consistency and strategy.</p>'; })() : ''}</div>
    <div class="card"><h2>Persistent weak areas</h2>${persistent.length ? `<p>Below passing on 2 or more attempts. These get the most study time:</p><ul>${persistent.map(c => `<li><b>${esc(c.name)}</b></li>`).join('')}</ul>` : '<p class="muted">None below passing on more than one attempt.</p>'}</div>
  </div>` : ''}
  <div class="card"><h2>Add an attempt</h2>
    <div class="grid g2"><label class="field"><span>Attempt number</span><select id="an">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<option ${list.some(a => a.n === n) ? 'disabled' : ''} value="${n}">Attempt ${n}${list.some(a => a.n === n) ? ' (added)' : ''}</option>`).join('')}</select></label>
    <label class="field"><span>Test date (optional)</span><input type="text" id="ad" placeholder="e.g. Aug 2026"></label></div>
    <table class="cpr"><tr><th>Category</th><th>Below passing</th><th>Near passing</th><th>Above passing</th></tr>
    ${CATS.concat(CJ).map(c => `<tr><td>${esc(c.name)}</td>${['below', 'near', 'above'].map(v => `<td><input type="radio" name="r-${c.id}" value="${v}"></td>`).join('')}</tr>`).join('')}</table>
    <div class="row" style="margin-top:14px"><button class="btn primary" id="addA">Save attempt</button><span class="muted small">Leave a row blank if you don’t know.</span></div>
  </div>`;
  const sel = document.getElementById('an'); const firstFree = [...sel.options].find(o => !o.disabled); if (firstFree) sel.value = firstFree.value;
  document.getElementById('addA').onclick = () => {
    const n = +sel.value; if (list.some(a => a.n === n)) return alert('That attempt is already added.');
    const ratings = {}; CATS.concat(CJ).forEach(c => { const r = main.querySelector(`input[name="r-${c.id}"]:checked`); if (r) ratings[c.id] = r.value; });
    if (!Object.keys(ratings).length) return alert('Choose at least one rating.');
    S.cpr.push({ n, date: document.getElementById('ad').value.trim(), ratings }); save(); route();
  };
  main.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { if (confirm('Delete this attempt?')) { S.cpr = S.cpr.filter(a => a.n !== +b.dataset.del); save(); route(); } });
};

/* ---------- settings ---------- */
routes.settings = function () {
  main.innerHTML = `<div class="head"><div><h1>Settings</h1></div></div>
  <div class="card"><label class="field"><span>Your first name (for the dashboard greeting)</span><input type="text" id="nm" value="${esc(S.settings.name)}"></label>
    <label class="field"><span>Study plan start date</span><input type="date" id="sd" value="${esc(S.planStart)}"></label>
    <label class="field"><span>Exam date</span><input type="date" id="ed" value="${esc(S.settings.examDate)}"></label>
    <label class="field"><span>Paid question bank starts (leave empty if you won’t buy one: the plan then uses only this app)</span><input type="date" id="qd" value="${esc(S.qbStart || '')}"></label>
    <label class="field"><span>New flashcards per day (reviews of cards you have seen are always shown)</span><input type="number" id="nc" min="0" max="200" value="${NEW_PER_DAY()}"></label>
    <label class="field" style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="ush" ${usHelpOn() ? 'checked' : ''}><span>Explain US terms and units: show meanings in brackets, e.g. “AP (assistive personnel)” and “100.4 °F (≈38.0 °C)”. Turn off in the last week to practice reading like the real exam.</span></label>
    <button class="btn primary" id="sv">Save</button></div>
  ${syncCardHTML()}
  <div class="card"><h2>Backup</h2><p class="muted small">Progress is saved in this browser on this Mac. Export a backup regularly, or to move to another computer.</p>
    <div class="row"><button class="btn" id="ex">⬇ Export progress</button><label class="btn">⬆ Import progress<input type="file" id="im" accept=".json" hidden></label></div></div>
  <div class="card"><h2>Reset</h2><p class="muted small">Deletes all progress, CPR entries, and flashcard history.</p><button class="btn danger" id="rs">Reset everything</button></div>
  <div class="card small muted"><b>About:</b> NCLEX Prep contains original study material organized by the NCSBN NCLEX-RN test plan Client Needs categories. It is not affiliated with NCSBN, Pearson VUE, or any commercial review company. Category percentages are approximate; confirm current details at ncsbn.org.</div>`;
  document.getElementById('sv').onclick = () => {
    const ed = document.getElementById('ed').value, sd = document.getElementById('sd').value;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(ed) || !/^\d{4}-\d{2}-\d{2}$/.test(sd)) return alert('Please choose valid dates.');
    if (sd > ed) return alert('The start date must be before the exam date.');
    const qd = document.getElementById('qd').value;
    if (qd && !/^\d{4}-\d{2}-\d{2}$/.test(qd)) return alert('Please choose a valid question bank date, or leave it empty.');
    S.settings.name = document.getElementById('nm').value.trim(); S.settings.examDate = ed; S.planStart = sd; S.qbStart = qd; const nc = +document.getElementById('nc').value; if (nc >= 0 && nc <= 200) S.settings.newCards = Math.round(nc); S.settings.usHelp = document.getElementById('ush').checked; save(); alert('Saved.'); route();
  };
  bindSyncCard();
  document.getElementById('ex').onclick = () => {
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'nclex-prep-backup-' + dstr() + '.json'; a.click();
  };
  document.getElementById('im').onchange = e => {
    const f = e.target.files[0]; if (!f) return; const rd = new FileReader();
    rd.onload = () => { try { const d = JSON.parse(rd.result); if (!d.settings || !d.answers) throw new Error('Not an NCLEX Prep backup'); if (confirm('Replace current progress with this backup?')) { localStorage.setItem(STORE, JSON.stringify(d)); S = load();
          // an import is the newest change to every part, so sync sends it to the other devices instead of merging older parts back in
          const now = Date.now(); S._mt = {}; Object.keys(S).forEach(k => { if (k !== '_mt') S._mt[k] = now; }); stampKeys(true); save(); route(); } } catch (err) { alert('Could not import: ' + err.message); } };
    rd.readAsText(f);
  };
  document.getElementById('rs').onclick = () => { if (confirm('Delete ALL progress? This cannot be undone.') && confirm('Are you sure?')) { const u = S._user; localStorage.removeItem(STORE); S = defaults(); if (u) S._user = u; S._resetAt = Date.now(); save(); go('#dashboard'); if (syncCfg()) syncNow(); } };
};

/* ---------- US-term helper (for nurses educated outside the US) ----------
   The NCLEX uses US words, so they stay in the text. The first time an abbreviation appears on a page its
   meaning is added in brackets, e.g. "AP (assistive personnel)"; every occurrence is underlined and shows the
   full glossary entry when tapped. US units get a metric equivalent: °F everywhere; lb, oz and inches in lessons
   and explanations only (never in question stems, so dosage-calculation conversions are not given away). */
const GLOSS = window.NCLEX_GLOSSARY || [];
const GL_ABBR = {};
GLOSS.forEach(g => {
  if (!g.abbr) return;
  const p = g.term.match(/\(([^)]*)\)/), rest = g.term.replace(/\s*\([^)]*\)\s*/, ' ').trim();
  let exp = p && p[1].trim() !== g.abbr ? p[1].trim() : rest;
  if (!exp || exp === g.abbr || ['NCLEX', 'NGN', 'SATA'].includes(g.abbr)) exp = '';
  // lower-case a plain common noun so it reads naturally mid-sentence (keep names like HIPAA's act title)
  if (/^[A-Z][a-z]/.test(exp) && !/[A-Z]/.test(exp.slice(1))) exp = exp[0].toLowerCase() + exp.slice(1);
  GL_ABBR[g.abbr] = { exp, g };
});
const GL_KEYS = Object.keys(GL_ABBR).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
const GL_RE = new RegExp(String.raw`(\d+(?:\.\d+)?)(?:\s?[–-]\s?(\d+(?:\.\d+)?))?\s?(°F|lbs?\b|(?:fl\.?\s)?oz\b|inch(?:es)?\b)` +
  (GL_KEYS.length ? '|(^|[^A-Za-z0-9-])(' + GL_KEYS.join('|') + ')(?![A-Za-z0-9-])' : ''), 'g');
const usHelpOn = () => (S.settings || {}).usHelp !== false;
function glConvert(unit, v) {
  v = +v;
  if (unit === '°F') return ((v - 32) * 5 / 9).toFixed(1);
  if (/^lb/.test(unit)) { const k = v / 2.2; return k < 10 ? k.toFixed(1) : String(Math.round(k)); }
  if (/oz/.test(unit)) return String(Math.round(v * 30));
  const c = v * 2.54; return c < 10 ? c.toFixed(1) : String(Math.round(c));
}
function glossify(root) {
  if (!usHelpOn() || !root || location.hash.startsWith('#glossary')) return;
  const seen = new Set();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => {
    const p = n.parentElement;
    if (!p || !n.nodeValue.trim() || p.closest('script,style,select,option,textarea,input,.gl,.glx,.qdots,.timer,#nav,#glpop,.fcalc')) return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT;
  } });
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    const s = n.nodeValue, unitsOK = !!n.parentElement.closest('.lesson-body,.feedback,.tip,.mcard,.casebox .upd');
    let html = '', last = 0, changed = false, m;
    GL_RE.lastIndex = 0;
    while ((m = GL_RE.exec(s))) {
      if (m[3]) {
        const unit = m[3].replace(/^fl\.?\s/, ''), isT = unit === '°F';
        const after = s.slice(GL_RE.lastIndex), before = s.slice(0, m.index);
        if ((!isT && !unitsOK) || /^\s*[(\/)]/.test(after) || /[(\/]\s*$/.test(before) || (isT && (+m[1] < 32 || +m[1] > 230))) continue;
        const u2 = isT ? '°C' : /^lb/.test(unit) ? 'kg' : /oz/.test(unit) ? 'mL' : 'cm';
        const txt = (m[2] ? glConvert(unit, m[1]) + '–' + glConvert(unit, m[2]) : glConvert(unit, m[1])) + ' ' + u2;
        html += esc(s.slice(last, GL_RE.lastIndex)) + `<span class="glx"> (≈${txt})</span>`;
        last = GL_RE.lastIndex; changed = true;
      } else if (m[5]) {
        const key = m[5], info = GL_ABBR[key], start = m.index + m[4].length, end = start + key.length;
        const explained = /^\s*\(/.test(s.slice(end)) || /\(\s*$/.test(s.slice(0, start));
        const first = !seen.has(key) && info.exp && !explained;
        html += esc(s.slice(last, start)) + `<abbr class="gl" data-g="${esc(key)}" title="${esc(info.g.term + ': ' + info.g.def)}">${esc(key)}</abbr>` + (first ? `<span class="glx"> (${esc(info.exp)})</span>` : '');
        if (first) seen.add(key);
        last = end; GL_RE.lastIndex = end; changed = true;
      }
    }
    if (!changed) return;
    html += esc(s.slice(last));
    const t = document.createElement('template'); t.innerHTML = html; n.replaceWith(t.content);
  });
}
const glObserver = window.MutationObserver ? new MutationObserver(muts => {
  const roots = [];
  muts.forEach(mu => mu.addedNodes.forEach(n => { const el = n.nodeType === 1 ? n : n.parentElement; if (el && !(el.closest && el.closest('.gl,.glx'))) roots.push(el); }));
  if (!roots.length) return;
  glObserver.disconnect();
  try { roots.filter(r => document.body.contains(r) && !roots.some(o => o !== r && o.contains(r))).forEach(glossify); }
  finally { glObserver.takeRecords(); glObserver.observe(main, { childList: true, subtree: true }); }
}) : null;
if (glObserver) glObserver.observe(main, { childList: true, subtree: true });
document.addEventListener('click', e => {
  const pop = document.getElementById('glpop');
  if (pop && !e.target.closest('#glpop')) pop.remove();
  const a = e.target.closest && e.target.closest('abbr.gl'); if (!a) return;
  const g = (GL_ABBR[a.dataset.g] || {}).g; if (!g) return;
  const r = a.getBoundingClientRect(), d = document.createElement('div');
  d.id = 'glpop'; d.className = 'glpop';
  d.innerHTML = `<b>${esc(g.term)}</b><div>${esc(g.def)}</div>${g.tip ? `<div class="muted small">💡 ${esc(g.tip)}</div>` : ''}<a href="#glossary" class="small">Open the US Terms glossary →</a>`;
  document.body.appendChild(d);
  const w = Math.min(340, window.innerWidth - 20);
  d.style.width = w + 'px'; d.style.left = Math.max(10, Math.min(r.left, window.innerWidth - w - 10)) + 'px';
  d.style.top = (r.bottom + 6 + d.offsetHeight > window.innerHeight ? Math.max(10, r.top - d.offsetHeight - 6) : r.bottom + 6) + 'px';
}, true);

routes.glossary = function () {
  const groups = [...new Set(GLOSS.map(g => g.group))];
  let grp = 'All', q = '';
  main.innerHTML = `<div class="head"><div><h1>US Terms Glossary</h1><div class="muted">The NCLEX is written in US nursing language. Learn these words here. In lessons and questions, underlined terms show their meaning when you tap them, and the first one on each page has its meaning in brackets (you can switch this off in Settings once you know them).</div></div></div>
  <div class="card"><input type="search" id="gq" placeholder="Search a term: e.g. AP, NPO, HIPAA, °F, charge nurse" style="width:100%;padding:10px;font-size:16px">
  <div class="row" style="margin-top:10px;flex-wrap:wrap">${['All'].concat(groups).map(g => `<button class="btn sm" data-gg="${esc(g)}">${esc(g)}</button>`).join('')}</div></div>
  <div id="glist"></div>`;
  const draw = () => {
    const t = q.toLowerCase();
    const items = GLOSS.filter(g => (grp === 'All' || g.group === grp) && (!t || (g.term + ' ' + (g.abbr || '') + ' ' + g.def).toLowerCase().includes(t)));
    main.querySelectorAll('[data-gg]').forEach(b => b.classList.toggle('primary', b.dataset.gg === grp));
    document.getElementById('glist').innerHTML = groups.filter(gr => items.some(i => i.group === gr)).map(gr => `<div class="card"><h2>${esc(gr)}</h2>${items.filter(i => i.group === gr).map(i => `<div class="li"><div class="grow"><b>${esc(i.term)}</b><div>${esc(i.def)}</div>${i.tip ? `<div class="muted small">💡 ${esc(i.tip)}</div>` : ''}</div></div>`).join('')}</div>`).join('') || '<div class="card empty">No match. Try a shorter word.</div>';
  };
  document.getElementById('gq').oninput = e => { q = e.target.value.trim(); draw(); };
  main.querySelectorAll('[data-gg]').forEach(b => b.onclick = () => { grp = b.dataset.gg; draw(); });
  draw();
};

/* ---------- light / dark theme ---------- */
const THEME_KEY = 'nclexprep.theme';
const darkMQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
function themePref() { try { return localStorage.getItem(THEME_KEY) || 'system'; } catch (e) { return 'system'; } }
function applyTheme() {
  const p = themePref();
  document.documentElement.dataset.theme = p === 'system' ? (darkMQ && darkMQ.matches ? 'dark' : 'light') : p;
  const el = document.getElementById('themeToggle');
  if (el) {
    el.innerHTML = [['light', '☀️ Light'], ['dark', '🌙 Dark'], ['system', '💻 Auto']].map(([v, l]) => `<button data-theme-set="${v}" class="${p === v ? 'on' : ''}" title="${v === 'system' ? 'Follow the Mac setting' : l}">${l}</button>`).join('');
    el.querySelectorAll('[data-theme-set]').forEach(b => b.onclick = () => { try { localStorage.setItem(THEME_KEY, b.dataset.themeSet); } catch (e) { /* ignore */ } applyTheme(); });
  }
}
if (darkMQ && darkMQ.addEventListener) darkMQ.addEventListener('change', () => { if (themePref() === 'system') applyTheme(); });
applyTheme();

window.__nclex = { renderQ, scoreQ, newResp, routes, buildPlan, startExam, examNext, mergeStates, get SES() { return SES; } };
route();
if (syncCfg()) syncNow();
})();
