/* NCLEX Prep — original SVG figures for the in-depth lessons (drawn in code, work offline, follow light/dark theme). */
window.FIG = (function () {
  const g = (t, c, w, a) => a * Math.exp(-((t - c) * (t - c)) / (2 * w * w));
  const wrap = (svg, cap) => `<figure class="fig">${svg}${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
  // simple deterministic pseudo-random
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  /* ---------- ECG strips ---------- */
  function strip(fn, title) {
    const W = 600, H = 130, base = 82, pps = 100, dt = 0.004;
    let grid = '';
    for (let x = 0; x <= W; x += 20) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" class="${x % 100 ? 'g1' : 'g2'}"/>`;
    for (let y = 0; y <= H; y += 20) grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" class="g1"/>`;
    let d = '';
    for (let t = 0; t <= 6; t += dt) { const v = fn(t); d += (t ? 'L' : 'M') + (t * pps).toFixed(1) + ' ' + (base - v).toFixed(1); }
    return `<svg viewBox="0 0 ${W} ${H}" class="ecg" role="img" aria-label="${title}"><g class="grid">${grid}</g><path d="${d}" class="trace"/><text x="6" y="14" class="lbl">${title}</text></svg>`;
  }
  function beatsFn(beats, extra) {
    return t => {
      let v = extra ? extra(t) : 0;
      for (const b of beats) {
        if (b.p != null) v += g(t, b.p + 0.04, 0.02, 6);
        if (b.q != null) {
          if (b.wide) { v += g(t, b.q, 0.028, 34) + g(t, b.q + 0.07, 0.03, -16) + g(t, b.q + 0.3, 0.06, -12); }
          else { v += g(t, b.q - 0.02, 0.008, -4) + g(t, b.q, 0.01, 40) + g(t, b.q + 0.022, 0.008, -10) + g(t, b.q + 0.24, 0.045, 9); }
        }
      }
      return v;
    };
  }
  const regular = (rate, pr, opt) => { const iv = 60 / rate, out = []; for (let t = 0.2; t < 6.4; t += iv) out.push({ p: opt && opt.noP ? null : t, q: t + pr, wide: opt && opt.wide }); return out; };
  const R = {
    nsr: () => strip(beatsFn(regular(75, 0.16)), 'Normal sinus rhythm: rate 75, P before every QRS, regular'),
    brady: () => strip(beatsFn(regular(45, 0.16)), 'Sinus bradycardia: normal pattern, rate under 60'),
    tachy: () => strip(beatsFn(regular(125, 0.14)), 'Sinus tachycardia: normal pattern, rate over 100'),
    svt: () => strip(beatsFn(regular(190, 0, { noP: true })), 'SVT: narrow, regular, very fast (150–250), P waves hidden'),
    afib: () => { const iv = [0.62, 0.84, 0.48, 1.02, 0.58, 0.74, 0.5, 0.92, 0.66]; let t = 0.3; const b = []; iv.forEach(i => { b.push({ q: t }); t += i; }); return strip(beatsFn(b, t => 2.2 * Math.sin(t * 41) + 1.6 * Math.sin(t * 67 + 1) + 1.2 * Math.sin(t * 23 + 2)), 'Atrial fibrillation: no P waves, wavy baseline, irregularly irregular'); },
    flutter: () => { const b = []; for (let t = 0.35; t < 6.2; t += 0.8) b.push({ q: t }); return strip(beatsFn(b, t => { const ph = (t % 0.2) / 0.2; return 7 - 14 * (ph < 0.75 ? ph / 0.75 : (1 - ph) / 0.25) * 0.5 - 3.5; }), 'Atrial flutter: sawtooth flutter waves, often 4 for every QRS'); },
    pvc: () => { const b = regular(75, 0.16).filter((_, i) => i !== 3 && i !== 4); b.push({ q: 2.35, wide: true }); b.push({ p: 3.4, q: 3.56 }); return strip(beatsFn(b), 'PVC: an early, wide, bizarre beat with no P wave, then a pause'); },
    vt: () => { const b = []; for (let t = 0.1; t < 6.2; t += 0.33) b.push({ q: t, wide: true }); return strip(beatsFn(b), 'Ventricular tachycardia: wide, fast, regular, no P waves'); },
    vf: () => strip(t => 12 * Math.sin(t * 29) * (0.6 + 0.4 * Math.sin(t * 3.1)) + 7 * Math.sin(t * 47 + 1) + 5 * Math.sin(t * 13 + 2), 'Ventricular fibrillation: chaotic wavy line, no QRS = no pulse'),
    asystole: () => strip(t => 1.2 * Math.sin(t * 2.2) + 0.6 * Math.sin(t * 9), 'Asystole: flat line. Not shockable: CPR + epinephrine'),
    block1: () => strip(beatsFn(regular(70, 0.32)), '1st-degree AV block: PR over 0.20 sec, every P conducted'),
    block2a: () => { const b = []; const prs = [0.16, 0.24, 0.32, null]; let t = 0.15, i = 0; while (t < 6.2) { const pr = prs[i % 4]; b.push({ p: t, q: pr == null ? null : t + pr }); t += 0.75; i++; } return strip(beatsFn(b), '2nd-degree type I: PR longer, longer, then a dropped QRS'); },
    block2b: () => { const b = []; let t = 0.15, i = 0; while (t < 6.2) { b.push({ p: t, q: i % 3 === 2 ? null : t + 0.18 }); t += 0.7; i++; } return strip(beatsFn(b), '2nd-degree type II: constant PR, then a sudden dropped QRS'); },
    block3: () => { const b = []; for (let t = 0.1; t < 6.2; t += 0.72) b.push({ p: t }); for (let t = 0.5; t < 6.2; t += 1.6) b.push({ q: t, wide: true }); return strip(beatsFn(b), '3rd-degree block: P waves and QRS unrelated; slow, wide QRS'); }
  };
  function ecg(...types) { return types.map(k => wrap(R[k]())).join(''); }

  /* ---------- Chest tube ---------- */
  function chestTube() {
    return wrap(`<svg viewBox="0 0 600 270" class="diag" role="img" aria-label="Chest tube drainage system">
<path d="M20 40 C 60 40, 70 70, 95 70" class="ln"/><text x="8" y="30" class="sm">From client’s chest</text>
<rect x="95" y="60" width="140" height="170" rx="8" class="box"/><rect x="97" y="190" width="136" height="38" class="fluid blood"/>
${[0, 1, 2, 3, 4].map(i => `<line x1="95" y1="${100 + i * 25}" x2="110" y2="${100 + i * 25}" class="ln"/>`).join('')}
<text x="165" y="85" class="hd" text-anchor="middle">1 · Collection</text><text x="165" y="160" class="sm" text-anchor="middle">Mark level + time</text><text x="165" y="175" class="sm" text-anchor="middle">each shift</text>
<path d="M235 80 H 285 V 180" class="ln"/>
<rect x="255" y="60" width="140" height="170" rx="8" class="box"/><rect x="257" y="170" width="136" height="58" class="fluid"/>
<text x="325" y="85" class="hd" text-anchor="middle">2 · Water seal</text><text x="325" y="105" class="sm" text-anchor="middle">2 cm water = valve</text>
<text x="325" y="125" class="sm" text-anchor="middle">Tidaling = normal</text><text x="325" y="140" class="sm" text-anchor="middle">Constant bubbling = leak</text>
${[0, 1, 2].map(i => `<circle cx="${292 + i * 6}" cy="${190 - i * 9}" r="3" class="bub"/>`).join('')}
<path d="M395 80 H 445 V 200" class="ln"/>
<rect x="415" y="60" width="140" height="170" rx="8" class="box"/><rect x="417" y="130" width="136" height="98" class="fluid"/>
<text x="485" y="85" class="hd" text-anchor="middle">3 · Suction control</text><text x="485" y="105" class="sm" text-anchor="middle">Water level (often 20 cm)</text><text x="485" y="120" class="sm" text-anchor="middle">sets the suction</text>
${[0, 1, 2, 3, 4].map(i => `<circle cx="${452 + (i % 2) * 7}" cy="${210 - i * 14}" r="3.5" class="bub"/>`).join('')}
<text x="485" y="250" class="sm" text-anchor="middle">Gentle continuous bubbling = normal</text>
<path d="M555 70 H 590" class="ln"/><text x="560" y="58" class="sm">To wall suction</text>
<text x="300" y="265" class="sm" text-anchor="middle">Keep the whole unit upright and BELOW the chest · no dependent loops · don’t clamp routinely</text></svg>`, 'Three-chamber chest tube drainage system: what is normal in each chamber.');
  }

  /* ---------- Fetal heart rate ---------- */
  function fhr(kind) {
    const W = 600, top = 20, Hf = 100, cBase = 215;
    const yF = v => top + (180 - v) * (Hf / 90); // 90–180 bpm
    const contr = t => [100, 300, 500].reduce((a, c) => a + g(t, c, 30, 55), 0);
    const f = t => {
      let v = 145 + 2.5 * Math.sin(t * 0.9) + 1.5 * Math.sin(t * 2.3);
      if (kind === 'early') v -= [100, 300, 500].reduce((a, c) => a + g(t, c, 30, 22), 0);
      if (kind === 'late') v -= [100, 300, 500].reduce((a, c) => a + g(t, c + 45, 28, 20), 0);
      if (kind === 'variable') v -= [[130, 8, 55], [260, 6, 45], [420, 10, 60], [540, 7, 40]].reduce((a, x) => a + g(t, x[0], x[1], x[2]), 0);
      if (kind === 'accel') v += [120, 330, 470].reduce((a, c) => a + g(t, c, 14, 22), 0);
      return v;
    };
    let dF = '', dC = '';
    for (let t = 0; t <= W; t += 2) { dF += (t ? 'L' : 'M') + t + ' ' + yF(f(t)).toFixed(1); dC += (t ? 'L' : 'M') + t + ' ' + (cBase - contr(t)).toFixed(1); }
    const names = { early: 'Early decelerations: mirror the contraction (head compression) → no action needed', late: 'Late decelerations: start AFTER the peak, recover after it ends (placental insufficiency) → act', variable: 'Variable decelerations: abrupt V/U shapes, any timing (cord compression) → reposition', accel: 'Accelerations: reassuring, a well-oxygenated baby' };
    return wrap(`<svg viewBox="0 0 ${W} 235" class="diag" role="img" aria-label="${names[kind]}">
<line x1="0" y1="${yF(145)}" x2="${W}" y2="${yF(145)}" class="dash"/><text x="4" y="${yF(145) - 4}" class="sm">FHR baseline ~145</text>
<path d="${dF}" class="trace"/><line x1="0" y1="130" x2="${W}" y2="130" class="ln" />
<path d="${dC}" class="trace2"/><text x="4" y="228" class="sm">Uterine contractions</text></svg>`, names[kind]);
  }

  /* ---------- Pressure injury stages ---------- */
  function pressure() {
    const panel = (x, depth, label, sub, sub2) => {
      const layers = `<rect x="${x}" y="40" width="130" height="10" class="epi"/><rect x="${x}" y="50" width="130" height="30" class="der"/><rect x="${x}" y="80" width="130" height="40" class="fat"/><rect x="${x}" y="120" width="130" height="35" class="mus"/><rect x="${x}" y="155" width="130" height="20" class="bone"/>`;
      const hole = depth === 0 ? `<rect x="${x + 35}" y="40" width="60" height="10" class="red"/>` : `<path d="M${x + 30} 40 Q ${x + 65} ${40 + depth * 2} ${x + 100} 40 Z" class="hole"/>`;
      return layers + hole + `<text x="${x + 65}" y="22" class="hd" text-anchor="middle">${label}</text><text x="${x + 65}" y="190" class="sm" text-anchor="middle">${sub}</text><text x="${x + 65}" y="203" class="sm" text-anchor="middle">${sub2}</text>`;
    };
    return wrap(`<svg viewBox="0 0 600 244" class="diag" role="img" aria-label="Pressure injury stages">
${panel(10, 0, "Stage 1", "Intact skin,", "red, won’t blanch")}${panel(158, 14, "Stage 2", "Shallow, pink base;", "dermis exposed")}${panel(306, 30, "Stage 3", "Full thickness,", "fat visible")}${panel(454, 60, "Stage 4", "Muscle, tendon", "or bone exposed")}
<text x="10" y="222" class="sm">Layers: epidermis · dermis · subcutaneous fat · muscle · bone.</text><text x="10" y="236" class="sm">Unstageable = base covered by slough/eschar · Deep tissue injury = purple/maroon intact skin or blood blister.</text></svg>`, 'Pressure injury stages: depth decides the stage. Never “reverse stage” as it heals (a healing stage 3 is still a stage 3).');
  }

  /* ---------- Rule of nines ---------- */
  function nines() {
    return wrap(`<svg viewBox="0 0 600 260" class="diag" role="img" aria-label="Rule of nines">
<circle cx="150" cy="40" r="24" class="body"/><text x="150" y="45" class="hd" text-anchor="middle">9%</text>
<rect x="115" y="68" width="70" height="95" rx="8" class="body"/><text x="150" y="105" class="hd" text-anchor="middle">18%</text><text x="150" y="122" class="sm" text-anchor="middle">front</text><text x="150" y="137" class="sm" text-anchor="middle">(back 18%)</text>
<rect x="80" y="70" width="30" height="95" rx="10" class="body"/><text x="95" y="122" class="hd" text-anchor="middle">9%</text>
<rect x="190" y="70" width="30" height="95" rx="10" class="body"/><text x="205" y="122" class="hd" text-anchor="middle">9%</text>
<rect x="117" y="167" width="31" height="88" rx="10" class="body"/><text x="132" y="215" class="hd" text-anchor="middle">18</text>
<rect x="152" y="167" width="31" height="88" rx="10" class="body"/><text x="167" y="215" class="hd" text-anchor="middle">18</text>
<text x="150" y="165" class="sm" text-anchor="middle">1% perineum</text>
<text x="260" y="40" class="hd">Adult (total 100%)</text>
<text x="260" y="62" class="sm">Head &amp; neck 9 · each arm 9 · front trunk 18 · back trunk 18</text>
<text x="260" y="80" class="sm">each leg 18 (front 9 + back 9) · perineum 1</text>
<text x="260" y="115" class="hd">Child: bigger head, smaller legs</text>
<text x="260" y="137" class="sm">Head about 18% · each leg about 14% (use Lund-Browder chart)</text>
<text x="260" y="172" class="hd">Count only partial- and full-thickness burns</text>
<text x="260" y="194" class="sm">Superficial (sunburn-type) burns are NOT counted.</text>
<text x="260" y="226" class="sm">Small burns: client’s palm ≈ 1% of body surface area.</text></svg>`, 'Rule of nines: quick estimate of total body surface area (TBSA) burned, used for fluid calculations.');
  }

  /* ---------- Maslow ---------- */
  function maslow() {
    const rows = [['Self-actualization', 'Growth, goals'], ['Esteem', 'Independence, dignity'], ['Love & belonging', 'Family, support'], ['Safety & security', 'Falls, infection, abuse, meds'], ['Physiological', 'Airway, breathing, circulation, food, fluid, elimination, temperature, pain']];
    let s = ''; const n = rows.length;
    rows.forEach((r, i) => { const y = 10 + i * 46, wt = 120 + i * 95, wb = 120 + (i + 1) * 95, cx = 300; s += `<path d="M${cx - wt / 2} ${y} H ${cx + wt / 2} L ${cx + wb / 2} ${y + 44} H ${cx - wb / 2} Z" class="lvl l${i}"/><text x="${cx}" y="${y + 20}" class="hd" text-anchor="middle">${r[0]}</text><text x="${cx}" y="${y + 36}" class="sm" text-anchor="middle">${r[1]}</text>`; });
    return wrap(`<svg viewBox="0 0 600 245" class="diag" role="img" aria-label="Maslow hierarchy">${s}</svg>`, 'Maslow: meet the bottom first. Physiological needs (ABCs) come before safety, and safety before psychosocial needs. Exception: a psychosocial need that is a safety threat (active suicide plan) is urgent.');
  }

  /* ---------- Fundal height by week ---------- */
  function fundus() {
    // torso outline (front view); y=230 symphysis, y=140 umbilicus, y=40 xiphoid
    const marks = [[12, 214, 'Just above symphysis'], [16, 182, 'Halfway: symphysis → umbilicus'], [20, 140, 'At the UMBILICUS'], [28, 104, '≈ 28 cm'], [36, 46, 'Near xiphoid (highest)'], [40, 66, 'Drops (lightening)']];
    let s = `<path d="M110 20 C 70 60, 62 150, 78 238 L 222 238 C 238 150, 230 60, 190 20" class="body"/>
<circle cx="150" cy="140" r="4" class="ln"/><text x="158" y="144" class="sm">umbilicus</text>
<line x1="120" y1="232" x2="180" y2="232" class="ln"/><text x="150" y="252" class="sm" text-anchor="middle">symphysis pubis</text>
<path d="M135 32 L150 42 L165 32" class="ln" fill="none"/><text x="150" y="16" class="sm" text-anchor="middle">xiphoid</text>`;
    marks.forEach(([wk, y, txt], i) => {
      const dash = wk === 40 ? ' stroke-dasharray="5 4"' : '';
      s += `<path d="M${112 + (230 - y) * 0.12} ${y} Q 150 ${y - 16} ${188 - (230 - y) * 0.12} ${y}" class="${wk === 40 ? "ln" : "c" + ((i % 4) + 1)}" fill="none"${dash}/>
<line x1="200" y1="${y - 6}" x2="300" y2="${y - 6}" class="ln" stroke-dasharray="2 3"/><text x="306" y="${y - 2}" class="hd">${wk} wk</text><text x="362" y="${y - 2}" class="sm">${txt}</text>`;
    });
    return wrap(`<svg viewBox="0 0 600 260" class="diag" role="img" aria-label="Fundal height by week of pregnancy">${s}</svg>`, 'Fundal height: from 20 to 36 weeks, the height in centimeters (symphysis to top of fundus) ≈ weeks of pregnancy (±2 cm). Larger than dates: twins, polyhydramnios, big baby, wrong dates, molar pregnancy. Smaller: growth restriction, oligohydramnios.');
  }

  /* ---------- Priority decision ladder ---------- */
  function ladder() {
    const steps = [['1', 'Is anyone dying right now?', 'Airway → Breathing → Circulation (CAB if no pulse)'], ['2', 'Unstable or sudden change?', 'Unexpected for this diagnosis = act first'], ['3', 'Safety threat?', 'Suicide, falls, violence, wrong drug, infection spread'], ['4', 'Acute before chronic', 'New problem beats a long-standing one'], ['5', 'Actual before potential', 'A problem that exists beats a risk'], ['6', 'Then Maslow upward', 'Psychosocial, teaching, comfort, discharge']];
    let s = '';
    steps.forEach(([n, a, b], i) => { const y = 8 + i * 40, x = 20 + i * 22; s += `<rect x="${x}" y="${y}" width="${560 - i * 44}" height="34" rx="8" class="lvl l${4 - Math.min(i, 4)}"/><text x="${x + 14}" y="${y + 15}" class="hd">${n}. ${a}</text><text x="${x + 14}" y="${y + 29}" class="sm">${b}</text>`; });
    return wrap(`<svg viewBox="0 0 600 252" class="diag" role="img" aria-label="Priority decision ladder">${s}</svg>`, 'Climb down the ladder and stop at the FIRST step where an option fits. That option is your answer.');
  }

  /* ---------- Insulin curves ---------- */
  function insulin() {
    const W = 600, x = h => 40 + h * 22, y = v => 190 - v * 150;
    const curve = (fn) => { let d = ''; for (let h = 0; h <= 24; h += 0.1) d += (h ? 'L' : 'M') + x(h).toFixed(1) + ' ' + y(fn(h)).toFixed(1); return d; };
    const bump = (h, pk, k) => (h <= 0 ? 0 : Math.pow(h / pk, k) * Math.exp(k * (1 - h / pk)));
    const rapid = h => bump(h, 1.2, 2.5), regular = h => 0.85 * bump(h, 2.8, 2.5), nph = h => 0.6 * bump(h, 7, 3);
    const glar = h => 0.28 * (1 - Math.exp(-h / 1.3)) * (h > 22 ? Math.max(0, 1 - (h - 22) / 4) : 1);
    let ax = `<line x1="40" y1="190" x2="${x(24)}" y2="190" class="ln"/><line x1="40" y1="190" x2="40" y2="20" class="ln"/>`;
    [0, 4, 8, 12, 16, 20, 24].forEach(h => ax += `<text x="${x(h)}" y="205" class="sm" text-anchor="middle">${h}h</text>`);
    return wrap(`<svg viewBox="0 0 ${W} 215" class="diag" role="img" aria-label="Insulin action curves">${ax}
<path d="${curve(rapid)}" class="c1"/><path d="${curve(regular)}" class="c2"/><path d="${curve(nph)}" class="c3"/><path d="${curve(glar)}" class="c4"/>
<text x="${x(1.6)}" y="${y(1) - 2}" class="sm c1t">Rapid (lispro, aspart)</text><text x="${x(3.4)}" y="${y(0.85) + 4}" class="sm c2t">Short (regular)</text>
<text x="${x(7)}" y="${y(0.6) - 6}" class="sm c3t">Intermediate (NPH)</text><text x="${x(14)}" y="${y(0.28) - 6}" class="sm c4t">Long (glargine, detemir): no real peak</text></svg>`, 'Insulin action over time. Hypoglycemia risk is highest at the PEAK. Rapid-acting: give with the meal (within 15 min).');
  }

  /* ---------- interactive helpers ---------- */
  let tabN = 0;
  function tabs(items, cap) {
    const id = 'tb' + (++tabN);
    return `<div class="itabs" id="${id}"><div class="itab-btns">${items.map((it, i) => `<button type="button" class="itab${i ? '' : ' on'}" data-i="${i}">${it[0]}</button>`).join('')}</div>${items.map((it, i) => `<div class="itab-panel${i ? '' : ' on'}" data-i="${i}">${it[1]}</div>`).join('')}${cap ? `<div class="itab-cap">${cap}</div>` : ''}</div>`;
  }
  function ecgGallery(keys) {
    const info = {
      nsr: 'Rate 60–100, regular, P before each QRS, PR 0.12–0.20, narrow QRS. The goal rhythm.',
      brady: 'Treat only if symptomatic (dizzy, hypotensive, confused): atropine → pacing. Hold beta-blockers/digoxin and ask.',
      tachy: 'A response, not a disease: look for fever, pain, bleeding, hypovolemia, hypoxia, anxiety. Treat the cause.',
      svt: 'Stable: vagal maneuvers → adenosine rapid push + flush. Unstable: synchronized cardioversion.',
      afib: 'Risk = STROKE (clots form in quivering atria). Rate control, rhythm control, anticoagulation.',
      flutter: 'Same management and stroke risk as atrial fibrillation.',
      pvc: 'Occasional = benign. Frequent/coupled = check K, Mg, O2, ischemia.',
      vt: 'Pulse + stable: amiodarone. Pulse + unstable: synchronized cardioversion. No pulse: CPR + DEFIBRILLATE.',
      vf: 'Cardiac arrest. Check the client → CPR → defibrillate ASAP → epinephrine, amiodarone.',
      asystole: 'Confirm in 2 leads. CPR + epinephrine. Never shock.',
      block1: 'Usually harmless. Monitor and review slowing meds.',
      block2a: 'Usually benign. Monitor; treat if symptomatic.',
      block2b: 'Dangerous: can progress to complete block. Pacing pads ready, pacemaker.',
      block3: 'Emergency if symptomatic: transcutaneous pacing, then permanent pacemaker.'
    };
    const names = { nsr: 'Normal', brady: 'Brady', tachy: 'Tachy', svt: 'SVT', afib: 'A-fib', flutter: 'Flutter', pvc: 'PVC', vt: 'V-tach', vf: 'V-fib', asystole: 'Asystole', block1: '1st° block', block2a: '2nd° I', block2b: '2nd° II', block3: '3rd° block' };
    return tabs(keys.map(k => [names[k], ecg(k) + `<p class="fig-note"><b>Nursing:</b> ${info[k]}</p>`]), 'Tap a rhythm to see its strip and the nursing action. Tap the strip to replay it.');
  }
  function qc(pairs) {
    return `<div class="qc-wrap"><h4>🧩 Quick check: tap each card</h4><div class="qc-grid">${pairs.map(p => `<button type="button" class="qc"><span class="qc-q">${p[0]}</span><span class="qc-a">${p[1]}</span></button>`).join('')}</div></div>`;
  }

  return { ecg, chestTube, fhr, pressure, nines, maslow, insulin, fundus, ladder, tabs, ecgGallery, qc };
})();
