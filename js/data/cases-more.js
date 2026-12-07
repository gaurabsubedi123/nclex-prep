/* NCLEX Prep — additional NGN case studies (original): stroke, post-op hemorrhage, pediatric respiratory. */
window.NCLEX_CASES.push(
  { id: 'stroke', title: 'Sudden weakness at breakfast', subtitle: 'Acute ischemic stroke · Physiological Adaptation',
    info: '<p><b>Emergency department, 09:10.</b> A 67-year-old man is brought in by his wife. At breakfast (08:15) his speech suddenly became slurred and he dropped his coffee cup with his right hand. He was fine when he woke at 07:00. History: atrial fibrillation (stopped taking apixaban 2 weeks ago "because of the cost"), hypertension, type 2 diabetes. Weight 82 kg.</p>' +
          '<table class="vitals"><tr><th>T</th><th>HR</th><th>BP</th><th>RR</th><th>SpO2</th><th>Glucose</th></tr><tr><td>36.9 °C</td><td>104 irregular</td><td>192/104</td><td>18</td><td>96% RA</td><td>148 mg/dL</td></tr></table>' +
          '<p>Right facial droop, right arm drifts down, expressive aphasia. Alert, follows commands.</p>' },
  { id: 'postop', title: 'Restless after surgery', subtitle: 'Post-op hemorrhage · Reduction of Risk Potential',
    info: '<p><b>Surgical unit, 22:00.</b> A 58-year-old woman had an open abdominal hysterectomy at 14:00. History: hypertension (takes lisinopril), receives enoxaparin for VTE prophylaxis (first dose at 20:00). Weight 75 kg.</p>' +
          '<table class="vitals"><tr><th>Time</th><th>HR</th><th>BP</th><th>RR</th><th>SpO2</th></tr><tr><td>18:00</td><td>82</td><td>132/80</td><td>16</td><td>97%</td></tr><tr><td>22:00</td><td>118</td><td>102/64</td><td>24</td><td>94%</td></tr></table>' +
          '<p>The client says, "I just feel like something is wrong." She is restless and pale. Urine output 20 mL in the past 2 hours.</p>' },
  { id: 'bronch', title: 'Infant who won’t feed', subtitle: 'Bronchiolitis (RSV) · Pediatrics',
    info: '<p><b>Pediatric unit, 03:00.</b> A 4-month-old girl was admitted yesterday with RSV bronchiolitis. Born at 35 weeks. Weight 6 kg. Her mother says she "stopped taking the bottle" tonight and has had only 2 wet diapers in 12 hours.</p>' +
          '<table class="vitals"><tr><th>T</th><th>HR</th><th>RR</th><th>SpO2</th></tr><tr><td>38.2 °C</td><td>176</td><td>68</td><td>89% RA</td></tr></table>' +
          '<p>Thick nasal secretions, nasal flaring, subcostal and intercostal retractions, wheezes and crackles bilaterally. Anterior fontanel slightly sunken.</p>' }
);

window.NCLEX_QUESTIONS.push(

/* ───────────── CASE: STROKE ───────────── */
{ id: 'cs4q1', cat: 'pa', caseId: 'stroke', step: 1, lesson: 'pa-neuro', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>immediate follow-up</b>.',
  segments: [
    'Slurred speech that started suddenly at 08:15.',
    'Right facial droop and right arm drift.',
    'Stopped taking apixaban 2 weeks ago.',
    'Blood pressure 192/104 mmHg.',
    'Temperature 36.9 °C.',
    'Alert and follows commands.',
    'Heart rate 104, irregular.'
  ],
  answer: [0, 1, 2, 3, 6],
  rationale: 'Sudden one-sided deficits = <b>stroke until proven otherwise</b>. Untreated atrial fibrillation (irregular HR, stopped anticoagulant) is the likely source of a clot. BP over 185/110 must be lowered before thrombolytics. Normal temperature and alertness are reassuring.',
  tip: '' },

{ id: 'cs4q2', cat: 'pa', caseId: 'stroke', step: 2, lesson: 'pa-neuro', type: 'matrix', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> For each finding, indicate whether it supports or argues against giving a thrombolytic (alteplase), or needs correction first.',
  cols: ['Supports eligibility', 'Must be corrected first', 'Argues against'],
  rows: [
    { text: 'Last known well 08:15; now 09:10', answer: 0 },
    { text: 'BP 192/104 mmHg', answer: 1 },
    { text: 'Glucose 148 mg/dL', answer: 0 },
    { text: 'Non-contrast CT: no hemorrhage', answer: 0 }
  ],
  rationale: 'Within the <b>4.5-hour</b> window, glucose not low (hypoglycemia can mimic stroke), no bleed on CT → eligible. BP must be <b>under 185/110</b> before thrombolytics (labetalol or nicardipine).',
  tip: '' },

{ id: 'cs4q3', cat: 'pa', caseId: 'stroke', step: 3, lesson: 'pa-neuro', type: 'cloze', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Complete the sentence.',
  text: 'The client most likely has an {{0}} stroke affecting the {{1}} hemisphere, most likely caused by {{2}}.',
  blanks: [
    { options: ['ischemic', 'hemorrhagic', 'transient'], answer: 0 },
    { options: ['left', 'right'], answer: 0 },
    { options: ['an embolus from atrial fibrillation', 'hypoglycemia', 'a ruptured aneurysm'], answer: 0 }
  ],
  rationale: 'Right-sided weakness + aphasia = <b>left hemisphere</b> (language center). AF without anticoagulation → <b>cardioembolic</b> ischemic stroke. CT showed no bleed.',
  tip: 'Brain controls the opposite side of the body.' },

{ id: 'cs4q4', cat: 'pa', caseId: 'stroke', step: 4, lesson: 'pa-neuro', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which actions should the nurse plan before and during thrombolytic therapy? <b>Select all that apply.</b>',
  options: ['Give IV labetalol as prescribed to lower BP below 185/110', 'Keep the client NPO until a swallow screen is passed', 'Give aspirin 325 mg PO now', 'Perform frequent neuro checks and BP monitoring', 'Insert a urinary catheter immediately after the infusion is complete', 'Place two large-bore IVs'],
  answer: [0, 1, 3, 5],
  why: ['Required before alteplase.', 'Aspiration risk.', 'No antiplatelets or anticoagulants for 24 hrs after alteplase.', 'Detects bleeding and neuro decline.', 'Avoid invasive procedures (catheter, NG, arterial punctures) during and right after the infusion; insert before if needed.', 'Needed for medications and possible blood products.'],
  rationale: 'Thrombolytic care: <b>BP control, neuro checks, bleeding precautions, NPO until swallow screen, no antithrombotics for 24 hrs</b>.',
  tip: '' },

{ id: 'cs4q5', cat: 'pa', caseId: 'stroke', step: 5, lesson: 'pa-neuro', type: 'mc', diff: 3, topic: 'Take action',
  stem: '<b>Take action.</b> Thirty minutes into the alteplase infusion, the client develops a severe headache, vomits, and becomes drowsy. What should the nurse do <b>first</b>?',
  options: ['Give an antiemetic and continue', 'Stop the alteplase infusion', 'Lower the head of the bed flat', 'Recheck in 15 minutes'],
  answer: 1,
  why: ['Ignores a likely intracranial bleed.', 'Correct. Signs of intracranial hemorrhage: stop the infusion, notify the provider, prepare for an emergency CT.', 'Raises ICP.', 'Delays care.'],
  rationale: 'New headache, vomiting, decreased LOC, or rising BP during thrombolytics = suspect <b>intracranial hemorrhage</b>. Stop, notify, CT.',
  tip: '' },

{ id: 'cs4q6', cat: 'pa', caseId: 'stroke', step: 6, lesson: 'pa-neuro', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> CT showed no bleed and the infusion was completed. At 24 hours, for each finding, indicate whether it shows <b>improvement</b> or <b>no improvement / concern</b>.',
  cols: ['Improvement', 'No improvement / concern'],
  rows: [
    { text: 'Speech clearer; names objects correctly', answer: 0 },
    { text: 'Right arm holds position without drift', answer: 0 },
    { text: 'Coughs and has a wet voice when drinking water', answer: 1 },
    { text: 'BP 158/88 mmHg', answer: 0 },
    { text: 'Says, "I won’t restart that blood thinner; it’s too expensive."', answer: 1 }
  ],
  rationale: 'Neuro deficits are improving and BP is in range. A wet voice and cough = <b>aspiration risk</b> (keep NPO, speech therapy). Refusing anticoagulation risks another stroke: refer to case management and social work for cost help.',
  tip: '' },

/* ───────────── CASE: POST-OP HEMORRHAGE ───────────── */
{ id: 'cs5q1', cat: 'rrp', caseId: 'postop', step: 1, lesson: 'rrp-periop', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>immediate follow-up</b>.',
  segments: [
    'Heart rate rose from 82 to 118/min.',
    'Blood pressure fell from 132/80 to 102/64.',
    'Client says, "I just feel like something is wrong."',
    'Takes lisinopril at home.',
    'Restless and pale.',
    'Urine output 20 mL in 2 hours.',
    'Surgery 8 hours ago.'
  ],
  answer: [0, 1, 2, 4, 5],
  rationale: 'Rising HR, falling BP, restlessness, pallor, a sense of doom, and low urine output (under 0.5 mL/kg/hr = under 37 mL/hr for 75 kg) = early <b>hypovolemic shock</b>. For a hypertensive client, 102/64 is a big drop.',
  tip: 'Always compare to the client’s own baseline.' },

{ id: 'cs5q2', cat: 'rrp', caseId: 'postop', step: 2, lesson: 'rrp-periop', type: 'sata', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Which additional assessments will help the nurse confirm the cause? <b>Select all that apply.</b>',
  options: ['Inspect the abdominal dressing and under the client’s back', 'Check abdominal girth and firmness', 'Review the most recent hemoglobin and hematocrit', 'Check the time of the last enoxaparin dose', 'Assess pupil size', 'Ask about pain in the calf'],
  answer: [0, 1, 2, 3],
  why: ['Blood can pool under the client.', 'Internal bleeding can cause distension and firmness.', 'A falling hemoglobin supports bleeding (may lag at first).', 'An anticoagulant increases bleeding risk.', 'Not related to the likely cause.', 'DVT assessment is important but doesn’t explain shock.'],
  rationale: 'Suspected post-op bleeding: <b>look (dressing, drains, under the client), feel (abdomen), check labs and anticoagulants</b>.',
  tip: '' },

{ id: 'cs5q3', cat: 'rrp', caseId: 'postop', step: 3, lesson: 'rrp-periop', type: 'cloze', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Complete the sentence.',
  text: 'The client is most likely experiencing {{0}}, and the priority concern is {{1}}.',
  blanks: [
    { options: ['internal hemorrhage', 'pulmonary embolism', 'post-op atelectasis', 'opioid side effects'], answer: 0 },
    { options: ['hypovolemic shock', 'wound infection', 'pain', 'urinary retention'], answer: 0 }
  ],
  rationale: 'Timing (first 24 hours), anticoagulant, and the shock pattern point to <b>hemorrhage</b>. PE would cause sudden dyspnea and chest pain more than gradual shock.',
  tip: '' },

{ id: 'cs5q4', cat: 'rrp', caseId: 'postop', step: 4, lesson: 'rrp-periop', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which actions should the nurse take? <b>Select all that apply.</b>',
  options: ['Notify the surgeon using SBAR', 'Increase IV fluids per protocol or prescription', 'Apply oxygen', 'Give the next scheduled dose of enoxaparin', 'Ambulate the client to improve circulation', 'Prepare to draw stat CBC and type and crossmatch'],
  answer: [0, 1, 2, 5],
  why: ['The surgeon needs to know now.', 'Supports volume.', 'Supports oxygenation (SpO2 94% and falling).', 'Hold anticoagulants with suspected bleeding.', 'Unsafe; increases oxygen demand and fall risk.', 'Needed for possible transfusion.'],
  rationale: 'Hemorrhage: <b>call, fluids, oxygen, labs and blood, hold anticoagulants, position flat with legs elevated per protocol</b>.',
  tip: '' },

{ id: 'cs5q5', cat: 'rrp', caseId: 'postop', step: 5, lesson: 'moc-comm', type: 'order', diff: 2, topic: 'Take action',
  stem: '<b>Take action.</b> Place the parts of the nurse’s SBAR call to the surgeon in the correct order.',
  items: [
    'Situation: "Ms. R., post-op hysterectomy, is showing signs of possible hemorrhage."',
    'Background: "Surgery at 14:00; enoxaparin given at 20:00; history of hypertension."',
    'Assessment: "HR 118, BP 102/64 from 132/80, urine 20 mL in 2 hours, restless and pale."',
    'Recommendation: "Please come evaluate her now. Do you want a stat CBC, type and crossmatch, and a fluid bolus?"'
  ],
  rationale: 'SBAR: <b>Situation → Background → Assessment → Recommendation</b>, then read back any orders.',
  tip: '' },

{ id: 'cs5q6', cat: 'rrp', caseId: 'postop', step: 6, lesson: 'rrp-periop', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> After 2 units of packed red blood cells and a return to surgery, for each finding indicate whether it shows the treatment was <b>effective</b> or <b>not effective</b>.',
  cols: ['Effective', 'Not effective'],
  rows: [
    { text: 'HR 88/min, BP 128/76', answer: 0 },
    { text: 'Urine output 45 mL/hr', answer: 0 },
    { text: 'Hemoglobin 9.8 g/dL (was 7.2)', answer: 0 },
    { text: 'New crackles, dyspnea, and BP 168/96 during the second unit', answer: 1 }
  ],
  rationale: 'Stable vital signs, urine output above 0.5 mL/kg/hr, and rising hemoglobin = effective. Crackles + dyspnea + hypertension during a transfusion = <b>circulatory overload (TACO)</b>: slow or stop, sit up, diuretic per order.',
  tip: '' },

/* ───────────── CASE: BRONCHIOLITIS ───────────── */
{ id: 'cs6q1', cat: 'pa', caseId: 'bronch', step: 1, lesson: 'pa-peds', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>immediate follow-up</b>.',
  segments: [
    'SpO2 89% on room air.',
    'Respiratory rate 68/min with nasal flaring.',
    'Subcostal and intercostal retractions.',
    'Only 2 wet diapers in 12 hours.',
    'Born at 35 weeks.',
    'Anterior fontanel slightly sunken.',
    'Mother is staying at the bedside.'
  ],
  answer: [0, 1, 2, 3, 5],
  rationale: 'Hypoxemia, tachypnea with flaring and retractions = <b>respiratory distress</b>. Few wet diapers and a sunken fontanel = <b>dehydration</b>. Prematurity is a risk factor, not an acute finding.',
  tip: 'Infant normal RR is about 30–60.' },

{ id: 'cs6q2', cat: 'pa', caseId: 'bronch', step: 2, lesson: 'pa-peds', type: 'matrix', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> For each finding, indicate the problem it is most related to.',
  cols: ['Impaired gas exchange', 'Fluid deficit', 'Infection / fever'],
  rows: [
    { text: 'SpO2 89%', answer: 0 },
    { text: 'Sunken fontanel', answer: 1 },
    { text: 'Temperature 38.2 °C', answer: 2 },
    { text: 'Taking very little formula from the bottle', answer: 1 }
  ],
  rationale: 'Infants breathe through the nose. Congestion + tachypnea make feeding hard → <b>poor intake and dehydration</b>. Fever and tachypnea also increase fluid loss.',
  tip: '' },

{ id: 'cs6q3', cat: 'pa', caseId: 'bronch', step: 3, lesson: 'pa-peds', type: 'mc', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Which problem is the nurse’s <b>highest</b> priority?',
  options: ['Dehydration', 'Impaired gas exchange from airway secretions and obstruction', 'Fever', 'Parental anxiety'],
  answer: 1,
  why: ['Important but second.', 'Correct. Breathing (B) comes first.', 'Lower priority.', 'Psychosocial, lower priority.'],
  rationale: 'ABCs: airway and breathing problems come before fluids, fever, and anxiety.',
  tip: '' },

{ id: 'cs6q4', cat: 'pa', caseId: 'bronch', step: 4, lesson: 'pa-peds', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which interventions should the nurse anticipate? <b>Select all that apply.</b>',
  options: ['Gentle nasal suctioning, especially before feeds', 'Humidified oxygen to keep SpO2 at or above 90–92%', 'IV or NG fluids', 'Routine albuterol nebulizers every 2 hours', 'Contact and droplet precautions per facility policy', 'Elevate the head of the crib slightly'],
  answer: [0, 1, 2, 4, 5],
  why: ['Clears the nose for breathing and feeding.', 'Treats hypoxemia.', 'Infant can’t feed safely while tachypneic.', 'Not routinely recommended for bronchiolitis.', 'RSV spreads by contact and droplets; follow facility policy.', 'Eases breathing.'],
  rationale: 'Bronchiolitis care is <b>supportive</b>: suction, oxygen, hydration, positioning, isolation. Bronchodilators and steroids are not routine.',
  tip: '' },

{ id: 'cs6q5', cat: 'pa', caseId: 'bronch', step: 5, lesson: 'pa-peds', type: 'mc', diff: 3, topic: 'Take action',
  stem: '<b>Take action.</b> While being suctioned, the infant becomes limp with HR 72/min and SpO2 80%. What should the nurse do <b>first</b>?',
  options: ['Continue suctioning to clear the airway', 'Stop suctioning, give oxygen, and stimulate the infant; call for help', 'Recheck in 5 minutes', 'Give a feed to calm the infant'],
  answer: 1,
  why: ['Vagal stimulation and hypoxia are making it worse.', 'Correct. Bradycardia in an infant is an ominous sign of hypoxia. Begin bag-mask ventilation if not improving; compressions if HR under 60 with poor perfusion.', 'Delays care.', 'Aspiration risk.'],
  rationale: 'Infants decompensate quickly. <b>Bradycardia = hypoxia</b> until proven otherwise.',
  tip: '' },

{ id: 'cs6q6', cat: 'pa', caseId: 'bronch', step: 6, lesson: 'pa-peds', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> Twelve hours later, for each finding indicate whether the infant is <b>improving</b> or <b>not improving</b>.',
  cols: ['Improving', 'Not improving'],
  rows: [
    { text: 'RR 44/min, mild retractions', answer: 0 },
    { text: 'SpO2 95% on 1 L nasal cannula', answer: 0 },
    { text: '4 wet diapers in 8 hours', answer: 0 },
    { text: 'Grunting and head bobbing', answer: 1 }
  ],
  rationale: 'Lower RR, better oxygenation, and more wet diapers (goal about 1 mL/kg/hr) show improvement. <b>Grunting and head bobbing</b> are signs of worsening distress.',
  tip: '' }
);
