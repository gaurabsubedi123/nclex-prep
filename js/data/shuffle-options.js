/* NCLEX Prep — spread correct answers across positions.
   Many questions were authored with the correct option second. This reorders the
   options of mc, sata, and cloze questions with a permutation seeded by the
   question id, so the order is random-looking but identical every session.
   Explanations (why[]) move with their options and answer indices are remapped. */
(function () {
  function seedFrom(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function perm(n, r) {
    const p = [];
    for (let i = 0; i < n; i++) p.push(i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = p[i]; p[i] = p[j]; p[j] = t; }
    return p; // new position k shows old option p[k]
  }
  function apply(arr, p) { return p.map(i => arr[i]); }

  (window.NCLEX_QUESTIONS || []).forEach(q => {
    const r = rng(seedFrom(q.id));
    if ((q.type === 'mc' || q.type === 'sata') && Array.isArray(q.options)) {
      const p = perm(q.options.length, r);
      q.options = apply(q.options, p);
      if (Array.isArray(q.why) && q.why.length === p.length) q.why = apply(q.why, p);
      if (q.type === 'mc') q.answer = p.indexOf(q.answer);
      else q.answer = q.answer.map(a => p.indexOf(a)).sort((a, b) => a - b);
    } else if (q.type === 'cloze' && Array.isArray(q.blanks)) {
      q.blanks.forEach(b => {
        const p = perm(b.options.length, r);
        b.options = apply(b.options, p);
        b.answer = p.indexOf(b.answer);
      });
    }
  });
})();
