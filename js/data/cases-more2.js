/* NCLEX Prep — more NGN case studies (original): DKA, preeclampsia, alcohol withdrawal. */
window.NCLEX_CASES.push(
  { id: 'dka', title: 'Teen with vomiting and fast breathing', subtitle: 'Diabetic ketoacidosis · Physiological Adaptation',
    info: '<p><b>Emergency department, 16:30.</b> A 17-year-old with type 1 diabetes has had the flu for 2 days. She "stopped taking insulin because she wasn’t eating." Weight 55 kg.</p>' +
          '<table class="vitals"><tr><th>T</th><th>HR</th><th>BP</th><th>RR</th><th>SpO2</th></tr><tr><td>37.8 °C</td><td>128</td><td>94/58</td><td>32, deep</td><td>98% RA</td></tr></table>' +
          '<p>Glucose 486 mg/dL, pH 7.18, HCO3 10 mEq/L, K 5.6 mEq/L, urine ketones large. Fruity breath, dry mucous membranes, drowsy but answers questions.</p>' },
  { id: 'preec', title: 'Headache at 35 weeks', subtitle: 'Preeclampsia with severe features · Health Promotion',
    info: '<p><b>Labor and delivery triage, 20:00.</b> A 24-year-old, G1 P0, at 35 weeks reports a headache that acetaminophen didn’t help and "seeing spots." Her face and hands became swollen over the past 2 days.</p>' +
          '<table class="vitals"><tr><th>BP</th><th>HR</th><th>RR</th><th>DTRs</th><th>FHR</th></tr><tr><td>168/112 (repeat 164/110)</td><td>96</td><td>18</td><td>3+, 2 beats of clonus</td><td>140, moderate variability</td></tr></table>' +
          '<p>Urine protein 3+. Platelets 92,000/mm³. AST and ALT twice normal. Reports pain under the right ribs.</p>' },
  { id: 'etoh', title: 'Shaky two days after surgery', subtitle: 'Alcohol withdrawal · Psychosocial Integrity',
    info: '<p><b>Orthopedic unit, 06:00.</b> A 52-year-old man had an open fracture repair 2 days ago. On admission he said he "drinks a couple beers on weekends." His wife now tells the nurse he drinks "about a fifth of vodka every day."</p>' +
          '<table class="vitals"><tr><th>T</th><th>HR</th><th>BP</th><th>RR</th></tr><tr><td>38.0 °C</td><td>122</td><td>172/100</td><td>24</td></tr></table>' +
          '<p>Hands tremble, sweating, agitated, pulling at his IV. Says, "Get those spiders off the wall!" Disoriented to time and place.</p>' }
);

window.NCLEX_QUESTIONS.push(

/* ───────────── DKA ───────────── */
{ id: 'cs7q1', cat: 'pa', caseId: 'dka', step: 1, lesson: 'pa-endo', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>immediate follow-up</b>.',
  segments: ['pH 7.18 and HCO3 10 mEq/L.', 'Respirations 32 and deep.', 'Glucose 486 mg/dL.', 'Temperature 37.8 °C.', 'BP 94/58, HR 128, dry mucous membranes.', 'SpO2 98% on room air.', 'Drowsy.'],
  answer: [0, 1, 2, 4, 6],
  rationale: 'Metabolic acidosis, Kussmaul breathing (compensation), hyperglycemia, dehydration, and decreased LOC = <b>DKA</b>. SpO2 is fine; a low-grade fever fits the flu.',
  tip: '' },

{ id: 'cs7q2', cat: 'pa', caseId: 'dka', step: 2, lesson: 'pa-endo', type: 'cloze', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Complete the sentence.',
  text: 'The client’s deep, rapid breathing is the body’s attempt to {{0}}. Her potassium of 5.6 is high because acidosis moves potassium {{1}}, but her total body potassium is likely {{2}}.',
  blanks: [
    { options: ['blow off CO2 to raise pH', 'get more oxygen', 'cool the body'], answer: 0 },
    { options: ['out of the cells', 'into the cells', 'into the urine only'], answer: 0 },
    { options: ['low', 'high', 'normal'], answer: 0 }
  ],
  rationale: 'Kussmaul respirations compensate for acidosis. Potassium shifts out of cells while being lost in urine. When insulin starts, <b>K drops fast</b>.',
  tip: '' },

{ id: 'cs7q3', cat: 'pa', caseId: 'dka', step: 3, lesson: 'pa-endo', type: 'mc', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Which problem is the <b>priority</b>?',
  options: ['Knowledge deficit about sick-day rules', 'Severe fluid volume deficit', 'Risk for infection', 'Hyperthermia'],
  answer: 1,
  why: ['Teach later.', 'Correct. Hypotension and tachycardia; restoring volume comes first.', 'Lower priority.', 'Mild.'],
  rationale: 'DKA treatment starts with <b>fluids</b>. Dehydration is often 5–7 L in adults.',
  tip: '' },

{ id: 'cs7q4', cat: 'pa', caseId: 'dka', step: 4, lesson: 'pa-endo', type: 'order', diff: 3, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Place the DKA treatment steps in the correct order.',
  items: ['IV 0.9% NaCl bolus', 'Check potassium level', 'Start a regular insulin infusion (K is 3.3 or higher)', 'Add dextrose to IV fluids when glucose reaches about 200–250 mg/dL'],
  rationale: '<b>Fluids → potassium check → insulin → dextrose</b> when glucose falls (continue insulin until the acidosis resolves).',
  tip: '' },

{ id: 'cs7q5', cat: 'pa', caseId: 'dka', step: 5, lesson: 'pa-endo', type: 'mc', diff: 3, topic: 'Take action',
  stem: '<b>Take action.</b> Four hours into treatment, the monitor shows flattened T waves and U waves, and the client reports leg cramps. What should the nurse do?',
  options: ['Increase the insulin rate', 'Check the potassium level and notify the provider; anticipate potassium replacement', 'Give calcium gluconate', 'Stop the IV fluids'],
  answer: 1,
  why: ['Worsens hypokalemia.', 'Correct. Signs of hypokalemia.', 'For hyperkalemia.', 'Fluids still needed.'],
  rationale: 'Insulin drives K into cells → <b>hypokalemia</b>. Check K every 1–2 hrs during treatment.',
  tip: '' },

{ id: 'cs7q6', cat: 'pa', caseId: 'dka', step: 6, lesson: 'pa-endo', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> At 12 hours, for each finding indicate whether treatment is <b>effective</b> or <b>not effective</b>.',
  cols: ['Effective', 'Not effective'],
  rows: [
    { text: 'pH 7.34, HCO3 19', answer: 0 },
    { text: 'RR 18, regular', answer: 0 },
    { text: 'Alert and oriented; asks for food', answer: 0 },
    { text: 'Says, "When I’m sick and not eating, I’ll skip my insulin again."', answer: 1 }
  ],
  rationale: 'Acidosis and LOC improved. She needs <b>sick-day teaching</b>: never skip basal insulin, check glucose and ketones every 3–4 hrs, drink fluids, call when ketones are moderate or large.',
  tip: '' },

/* ───────────── PREECLAMPSIA ───────────── */
{ id: 'cs8q1', cat: 'hpm', caseId: 'preec', step: 1, lesson: 'hpm-preg', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>immediate follow-up</b>.',
  segments: ['BP 168/112 and 164/110.', 'Headache not relieved by acetaminophen.', 'Seeing spots.', 'FHR 140 with moderate variability.', 'Platelets 92,000/mm³.', 'Pain under the right ribs.', 'DTRs 3+ with clonus.'],
  answer: [0, 1, 2, 4, 5, 6],
  rationale: 'Severe-range BP, neuro symptoms, low platelets, elevated liver enzymes, RUQ pain, and hyperreflexia = <b>preeclampsia with severe features</b> (possible HELLP). The FHR is reassuring.',
  tip: '' },

{ id: 'cs8q2', cat: 'hpm', caseId: 'preec', step: 2, lesson: 'hpm-preg', type: 'cloze', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Complete the sentence.',
  text: 'Low platelets, high liver enzymes, and RUQ pain suggest {{0}}. Hyperreflexia with clonus means the client is at risk for {{1}}.',
  blanks: [
    { options: ['HELLP syndrome', 'gestational diabetes', 'placenta previa'], answer: 0 },
    { options: ['eclamptic seizures', 'hypoglycemia', 'postpartum depression'], answer: 0 }
  ],
  rationale: 'HELLP = Hemolysis, Elevated Liver enzymes, Low Platelets. Hyperreflexia signals CNS irritability → <b>seizure risk</b>.',
  tip: '' },

{ id: 'cs8q3', cat: 'hpm', caseId: 'preec', step: 3, lesson: 'hpm-preg', type: 'mc', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> What is the nurse’s <b>priority</b> concern?',
  options: ['Preterm birth', 'Eclamptic seizure and stroke', 'Anxiety', 'Breastfeeding difficulty'],
  answer: 1,
  why: ['Concern, but not most urgent.', 'Correct. Severe BP + neuro signs threaten the mother’s life.', 'Lower priority.', 'Not relevant now.'],
  rationale: 'Severe-range BP (160/110+) must be treated <b>within 30–60 minutes</b> to prevent stroke.',
  tip: '' },

{ id: 'cs8q4', cat: 'hpm', caseId: 'preec', step: 4, lesson: 'hpm-preg', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which orders should the nurse anticipate? <b>Select all that apply.</b>',
  options: ['Magnesium sulfate IV loading dose then infusion', 'IV labetalol or hydralazine (or oral nifedipine)', 'Seizure precautions with a dark, quiet room', 'Calcium gluconate at the bedside', 'Methylergonovine after birth', 'Strict intake and output with an indwelling catheter'],
  answer: [0, 1, 2, 3, 5],
  why: ['Prevents seizures.', 'Lowers severe BP.', 'Reduces stimulation.', 'Antidote for magnesium toxicity.', 'Contraindicated in hypertension.', 'Magnesium is cleared by the kidneys; oliguria raises toxicity risk.'],
  rationale: 'Severe preeclampsia: <b>magnesium, antihypertensives, seizure precautions, I&O, plan for birth</b>.',
  tip: '' },

{ id: 'cs8q5', cat: 'hpm', caseId: 'preec', step: 5, lesson: 'hpm-preg', type: 'mc', diff: 3, topic: 'Take action',
  stem: '<b>Take action.</b> The client suddenly has a tonic-clonic seizure. What should the nurse do <b>first</b>?',
  options: ['Insert an oral airway', 'Turn the client to her side and protect her from injury; call for help', 'Check the fetal heart rate', 'Give calcium gluconate'],
  answer: 1,
  why: ['Nothing in the mouth during a seizure.', 'Correct. Then oxygen, magnesium per order, and FHR after.', 'After the mother is safe.', 'For toxicity, not seizures.'],
  rationale: 'Eclampsia: <b>protect airway (side-lying), prevent injury, call for help, magnesium</b>; then assess the fetus.',
  tip: '' },

{ id: 'cs8q6', cat: 'hpm', caseId: 'preec', step: 6, lesson: 'hpm-preg', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> While on magnesium, for each finding indicate whether it is <b>expected</b> or a sign of <b>toxicity</b>.',
  cols: ['Expected', 'Toxicity'],
  rows: [
    { text: 'Feeling warm and flushed', answer: 0 },
    { text: 'RR 10/min', answer: 1 },
    { text: 'Absent patellar reflexes', answer: 1 },
    { text: 'Urine output 20 mL/hr', answer: 1 },
    { text: 'Magnesium level 5.6 mEq/L', answer: 0 }
  ],
  rationale: 'Flushing is expected. <b>RR under 12, absent DTRs, urine under 30 mL/hr</b> = toxicity → stop, calcium gluconate. Therapeutic level about 4–7 mEq/L.',
  tip: '' },

/* ───────────── ALCOHOL WITHDRAWAL ───────────── */
{ id: 'cs9q1', cat: 'psy', caseId: 'etoh', step: 1, lesson: 'psy-sub', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>immediate follow-up</b>.',
  segments: ['Drinks about a fifth of vodka daily.', 'HR 122, BP 172/100.', 'Temperature 38.0 °C.', 'Seeing spiders on the wall.', 'Disoriented to time and place.', 'Open fracture repaired 2 days ago.', 'Pulling at his IV.'],
  answer: [0, 1, 2, 3, 4, 6],
  rationale: 'Heavy daily drinking + autonomic hyperactivity + hallucinations + disorientation 48 hrs after his last drink = <b>alcohol withdrawal, possibly delirium tremens</b>.',
  tip: '' },

{ id: 'cs9q2', cat: 'psy', caseId: 'etoh', step: 2, lesson: 'psy-sub', type: 'matrix', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> For each finding, indicate the most likely cause.',
  cols: ['Alcohol withdrawal', 'Possible infection', 'Post-op pain'],
  rows: [
    { text: 'Visual hallucinations of insects', answer: 0 },
    { text: 'Tremors and sweating', answer: 0 },
    { text: 'Fever with a red, draining incision', answer: 1 },
    { text: 'Guarding the leg and grimacing with movement', answer: 2 }
  ],
  rationale: 'Withdrawal can hide or mimic other problems. Fever may be withdrawal <b>or infection</b> after an open fracture, so assess both.',
  tip: '' },

{ id: 'cs9q3', cat: 'psy', caseId: 'etoh', step: 3, lesson: 'psy-sub', type: 'mc', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Which complication is the nurse <b>most</b> concerned about right now?',
  options: ['Liver cirrhosis', 'Withdrawal seizures and delirium tremens', 'Malnutrition', 'Family conflict'],
  answer: 1,
  why: ['Chronic.', 'Correct. Can be fatal.', 'Chronic.', 'Lower priority.'],
  rationale: 'Withdrawal seizures often occur 6–48 hrs after the last drink; <b>DTs 48–96 hrs</b>, with high mortality if untreated.',
  tip: '' },

{ id: 'cs9q4', cat: 'psy', caseId: 'etoh', step: 4, lesson: 'psy-sub', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which interventions should the nurse anticipate? <b>Select all that apply.</b>',
  options: ['Benzodiazepine per CIWA-Ar protocol', 'Thiamine IV before any glucose', 'Seizure precautions', 'Quiet, well-lit room with frequent reorientation', 'Restraints as the first intervention', 'Disulfiram'],
  answer: [0, 1, 2, 3],
  why: ['Treats withdrawal.', 'Prevents Wernicke encephalopathy.', 'Seizure risk.', 'Reduces misperceptions.', 'Last resort only.', 'Never during withdrawal.'],
  rationale: 'Withdrawal care: <b>benzodiazepines, thiamine, fluids and electrolytes (Mg, K), seizure precautions, calm environment</b>.',
  tip: '' },

{ id: 'cs9q5', cat: 'psy', caseId: 'etoh', step: 5, lesson: 'psy-comm', type: 'mc', diff: 2, topic: 'Take action',
  stem: '<b>Take action.</b> The client shouts, "Get those spiders off me!" Which response is <b>best</b>?',
  options: ['"There are no spiders. Stop shouting."', '"I don’t see spiders, but I can see you’re scared. You’re in the hospital and I’ll stay with you."', '"I’ll get the spiders off you."', '"Why do you think there are spiders?"'],
  answer: 1,
  why: ['Argues and dismisses.', 'Correct. Presents reality, acknowledges feelings, reorients.', 'Reinforces the hallucination.', 'Not helpful during delirium.'],
  rationale: 'Hallucinations: <b>don’t argue or agree; present reality, acknowledge feelings, ensure safety</b>.',
  tip: '' },

{ id: 'cs9q6', cat: 'psy', caseId: 'etoh', step: 6, lesson: 'psy-sub', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> On day 5, for each finding indicate whether the client is <b>improving</b> or <b>not improving</b>.',
  cols: ['Improving', 'Not improving'],
  rows: [
    { text: 'HR 88, BP 136/84', answer: 0 },
    { text: 'Oriented to person, place, and time', answer: 0 },
    { text: 'CIWA-Ar score dropped from 24 to 6', answer: 0 },
    { text: 'Says, "I can stop drinking on my own any time. I don’t need help."', answer: 1 }
  ],
  rationale: 'Withdrawal resolved. <b>Denial</b> is a barrier to recovery. Offer a referral to treatment and support groups before discharge.',
  tip: '' }
);
