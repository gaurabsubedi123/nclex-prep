/* NCLEX Prep — more NGN case studies (original): COPD exacerbation, hip fracture + delirium, AKI with hyperkalemia. */
window.NCLEX_CASES.push(
  { id: 'copd', title: 'Can’t catch his breath', subtitle: 'COPD exacerbation · Physiological Adaptation',
    info: '<p><b>Medical unit, 14:00.</b> A 71-year-old man with COPD (40 pack-years, quit 5 years ago) was admitted with a cold that "went to his chest." Home oxygen 2 L.</p>' +
          '<table class="vitals"><tr><th>T</th><th>HR</th><th>BP</th><th>RR</th><th>SpO2</th></tr><tr><td>38.3 °C</td><td>112</td><td>148/88</td><td>30</td><td>84% on 2 L</td></tr></table>' +
          '<p>Sitting forward with arms on the table, pursed-lip breathing, using neck muscles to breathe, wheezes throughout, thick yellow sputum. Speaking 3–4 words at a time. ABG: pH 7.30, PaCO2 62, PaO2 52, HCO3 30.</p>' },
  { id: 'hip', title: 'Grandmother who fell', subtitle: 'Hip fracture with delirium · Basic Care',
    info: '<p><b>Orthopedic unit, 23:00.</b> An 84-year-old woman fell at home and had surgery for a left hip fracture this morning. Lives alone; her daughter says she is "sharp as a tack" normally. Receiving oxycodone every 4 hrs PRN and has an indwelling urinary catheter.</p>' +
          '<table class="vitals"><tr><th>T</th><th>HR</th><th>BP</th><th>RR</th><th>SpO2</th></tr><tr><td>37.4 °C</td><td>98</td><td>118/70</td><td>18</td><td>93% RA</td></tr></table>' +
          '<p>Tonight she is trying to climb out of bed, pulling at her catheter, and says she has to "catch the bus to work." Last bowel movement 3 days ago. Has eaten very little today.</p>' },
  { id: 'aki', title: 'Weak and not urinating', subtitle: 'Acute kidney injury with hyperkalemia · Reduction of Risk',
    info: '<p><b>Medical unit, 08:00.</b> A 66-year-old man was admitted 3 days ago with pneumonia and has been receiving IV gentamicin. He also took ibuprofen at home for back pain. History: hypertension (lisinopril), type 2 diabetes.</p>' +
          '<table class="vitals"><tr><th>HR</th><th>BP</th><th>RR</th><th>Weight</th></tr><tr><td>54, irregular</td><td>164/96</td><td>22</td><td>+3 kg since admission</td></tr></table>' +
          '<p>Urine output 90 mL in the past 8 hours. Crackles in both lung bases, 2+ ankle edema. Reports muscle weakness. Labs: K 6.7 mEq/L, creatinine 3.4 mg/dL (1.0 on admission), BUN 58, HCO3 17. ECG: tall peaked T waves.</p>' }
);

window.NCLEX_QUESTIONS.push(

/* ───────────── COPD ───────────── */
{ id: 'cs10q1', cat: 'pa', caseId: 'copd', step: 1, lesson: 'pa-resp', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>immediate follow-up</b>.',
  segments: ['SpO2 84% on 2 L.', 'RR 30, using neck muscles to breathe.', 'Speaking 3–4 words at a time.', 'Pursed-lip breathing.', 'pH 7.30 and PaCO2 62.', 'Quit smoking 5 years ago.', 'Temperature 38.3 °C with thick yellow sputum.'],
  answer: [0, 1, 2, 4, 6],
  rationale: 'Hypoxemia, increased work of breathing, acute respiratory acidosis, and signs of infection = <b>COPD exacerbation</b>. Pursed-lip breathing is a helpful technique he already uses.',
  tip: '' },

{ id: 'cs10q2', cat: 'pa', caseId: 'copd', step: 2, lesson: 'abg', type: 'cloze', diff: 3, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Complete the sentence.',
  text: 'The ABG shows {{0}}. The elevated HCO3 suggests {{1}}, but the low pH shows the CO2 has risen {{2}}.',
  blanks: [
    { options: ['respiratory acidosis', 'metabolic acidosis', 'respiratory alkalosis'], answer: 0 },
    { options: ['chronic kidney compensation for CO2 retention', 'a new metabolic problem', 'lab error'], answer: 0 },
    { options: ['acutely, beyond his usual level', 'only slightly', 'because of vomiting'], answer: 0 }
  ],
  rationale: 'Chronic CO2 retainers have a high HCO3. When the pH drops, the CO2 has risen <b>acutely</b> on top of his baseline: "acute on chronic" respiratory acidosis.',
  tip: '' },

{ id: 'cs10q3', cat: 'pa', caseId: 'copd', step: 3, lesson: 'pa-resp', type: 'mc', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Which problem is the <b>priority</b>?',
  options: ['Impaired gas exchange and risk for respiratory failure', 'Infection risk to others', 'Nutrition', 'Activity intolerance'],
  answer: 0,
  why: ['Correct.', 'Lower priority.', 'Later.', 'Related but secondary.'],
  rationale: 'Breathing problems come first. Watch for <b>drowsiness</b>, which suggests worsening CO2 narcosis.',
  tip: '' },

{ id: 'cs10q4', cat: 'pa', caseId: 'copd', step: 4, lesson: 'pa-resp', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which interventions should the nurse anticipate? <b>Select all that apply.</b>',
  options: ['Titrate oxygen to SpO2 88–92% (e.g., Venturi mask)', 'Nebulized albuterol and ipratropium', 'Systemic corticosteroids', 'Antibiotics after sputum culture', 'Non-rebreather mask at 15 L to reach 100% SpO2', 'BiPAP if acidosis worsens'],
  answer: [0, 1, 2, 3, 5],
  why: ['Controlled oxygen.', 'Bronchodilators.', 'Reduce inflammation.', 'Signs of bacterial infection.', 'Excess oxygen can worsen CO2 retention in some clients.', 'Noninvasive ventilation reduces the need for intubation.'],
  rationale: 'COPD exacerbation: <b>controlled O2, bronchodilators, steroids, antibiotics if infected, noninvasive ventilation</b>.',
  tip: '' },

{ id: 'cs10q5', cat: 'pa', caseId: 'copd', step: 5, lesson: 'pa-resp', type: 'mc', diff: 3, topic: 'Take action',
  stem: '<b>Take action.</b> One hour later, the client is hard to wake and RR is 10. Repeat PaCO2 is 78. What should the nurse do <b>first</b>?',
  options: ['Let the client sleep; he’s exhausted', 'Call a rapid response and prepare for ventilatory support', 'Give a sedative for comfort', 'Increase the oxygen to 10 L'],
  answer: 1,
  why: ['Dangerous. These are signs of CO2 narcosis.', 'Correct.', 'Worsens it.', 'Doesn’t fix ventilation.'],
  rationale: 'Rising CO2 + decreased LOC + slowing RR = <b>respiratory failure</b> → BiPAP or intubation.',
  tip: '' },

{ id: 'cs10q6', cat: 'pa', caseId: 'copd', step: 6, lesson: 'pa-resp', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> After 2 days of BiPAP and treatment, for each finding indicate <b>improved</b> or <b>not improved</b>.',
  cols: ['Improved', 'Not improved'],
  rows: [
    { text: 'pH 7.37, PaCO2 52', answer: 0 },
    { text: 'Speaks in full sentences', answer: 0 },
    { text: 'SpO2 90% on 2 L', answer: 0 },
    { text: 'Says, "I’ll use my inhaler only when I feel really bad."', answer: 1 }
  ],
  rationale: 'Back to baseline. He needs teaching that <b>maintenance inhalers are daily</b>, plus vaccines and pulmonary rehab.',
  tip: '' },

/* ───────────── HIP + DELIRIUM ───────────── */
{ id: 'cs11q1', cat: 'bcc', caseId: 'hip', step: 1, lesson: 'psy-cog', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>follow-up</b>.',
  segments: ['Trying to climb out of bed.', 'Thinks she has to catch the bus to work.', 'Daughter says she is normally sharp.', 'Receiving oxycodone every 4 hrs.', 'No bowel movement for 3 days.', 'Indwelling urinary catheter.', 'BP 118/70.'],
  answer: [0, 1, 3, 4, 5],
  rationale: 'Sudden confusion in a previously sharp older adult = <b>delirium</b>. Contributing factors: opioids, constipation, the catheter (UTI risk, irritation), surgery, poor intake.',
  tip: '' },

{ id: 'cs11q2', cat: 'bcc', caseId: 'hip', step: 2, lesson: 'psy-cog', type: 'sata', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Which factors may be contributing to her delirium? <b>Select all that apply.</b>',
  options: ['Opioid medication', 'Constipation', 'Possible infection from the urinary catheter', 'Pain', 'Being 84 years old with normal cognition', 'Unfamiliar environment'],
  answer: [0, 1, 2, 3, 5],
  why: ['Common cause.', 'Common cause.', 'Common cause.', 'Untreated pain causes delirium too.', 'Age is a risk factor, but it is not something to treat; her baseline is normal.', 'Contributes.'],
  rationale: 'Delirium causes: <b>drugs, infection, retention/constipation, pain, hypoxia, dehydration, sleep loss, environment</b>.',
  tip: '' },

{ id: 'cs11q3', cat: 'bcc', caseId: 'hip', step: 3, lesson: 'psy-cog', type: 'mc', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Which risk is the nurse’s <b>priority</b> right now?',
  options: ['Falls and dislocation of the new hip', 'Long-term memory loss', 'Constipation', 'Family anxiety'],
  answer: 0,
  why: ['Correct. She is climbing out of bed after hip surgery.', 'Not the immediate risk.', 'Address soon.', 'Lower priority.'],
  rationale: 'Safety: <b>falls and hip dislocation</b> are immediate dangers.',
  tip: '' },

{ id: 'cs11q4', cat: 'bcc', caseId: 'hip', step: 4, lesson: 'psy-cog', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which actions are appropriate? <b>Select all that apply.</b>',
  options: ['Stay with the client or arrange a sitter', 'Reorient calmly and invite the daughter to stay', 'Ask the provider about removing the catheter and reviewing pain medications', 'Apply wrist restraints as the first intervention', 'Bed in low position with a bed alarm', 'Keep the room dark and silent all day'],
  answer: [0, 1, 2, 4],
  why: ['Safety.', 'Familiar faces help.', 'Treats causes.', 'Restraints increase agitation and injury; last resort.', 'Fall prevention.', 'Day-night orientation matters: light during the day.'],
  rationale: 'Delirium: <b>find and treat the cause, safety, reorientation, family, sleep-wake cycle, glasses and hearing aids</b>.',
  tip: '' },

{ id: 'cs11q5', cat: 'bcc', caseId: 'hip', step: 5, lesson: 'pa-musculo', type: 'mc', diff: 2, topic: 'Take action',
  stem: '<b>Take action.</b> The nurse finds the client’s left leg shortened and rotated inward, and she has severe pain. What should the nurse do?',
  options: ['Help her walk', 'Keep her still and notify the surgeon immediately', 'Massage the hip', 'Give a laxative'],
  answer: 1,
  why: ['Dangerous.', 'Correct. Possible hip dislocation.', 'Harmful.', 'Not relevant.'],
  rationale: 'Hip dislocation: <b>shortening, rotation, severe pain</b> → keep still, notify.',
  tip: '' },

{ id: 'cs11q6', cat: 'bcc', caseId: 'hip', step: 6, lesson: 'psy-cog', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> Three days later, for each finding indicate <b>improved</b> or <b>not improved</b>.',
  cols: ['Improved', 'Not improved'],
  rows: [
    { text: 'Knows she is in the hospital after hip surgery', answer: 0 },
    { text: 'Had a soft bowel movement', answer: 0 },
    { text: 'Catheter removed; voiding on her own', answer: 0 },
    { text: 'Pain 8/10; refuses physical therapy', answer: 1 }
  ],
  rationale: 'Delirium resolved as causes were treated. <b>Uncontrolled pain</b> blocks rehab: reassess pain management.',
  tip: '' },

/* ───────────── AKI + HYPERKALEMIA ───────────── */
{ id: 'cs12q1', cat: 'rrp', caseId: 'aki', step: 1, lesson: 'pa-renal', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>immediate follow-up</b>.',
  segments: ['K 6.7 mEq/L with peaked T waves.', 'HR 54, irregular.', 'Creatinine 3.4 (was 1.0).', 'Urine output 90 mL in 8 hours.', 'Crackles and +3 kg weight gain.', 'History of type 2 diabetes.', 'Muscle weakness.'],
  answer: [0, 1, 2, 3, 4, 6],
  rationale: 'Severe hyperkalemia with ECG changes is life-threatening. Rising creatinine and oliguria = <b>AKI</b>. Fluid overload is also present.',
  tip: '' },

{ id: 'cs12q2', cat: 'rrp', caseId: 'aki', step: 2, lesson: 'pa-renal', type: 'sata', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Which factors likely contributed to, or increased his risk for, the kidney injury? <b>Select all that apply.</b>',
  options: ['Gentamicin', 'Ibuprofen', 'Lisinopril', 'Pneumonia (infection)', 'Diabetes', 'Back pain'],
  answer: [0, 1, 2, 3, 4],
  why: ['Nephrotoxic.', 'NSAIDs reduce kidney blood flow.', 'ACE inhibitors reduce kidney perfusion pressure and raise K.', 'Infection and dehydration stress the kidneys.', 'Damages the kidneys over time.', 'Not a cause itself.'],
  rationale: 'Nephrotoxins: <b>aminoglycosides, NSAIDs, contrast, ACE inhibitors/ARBs (in volume depletion)</b>.',
  tip: '' },

{ id: 'cs12q3', cat: 'rrp', caseId: 'aki', step: 3, lesson: 'pa-renal', type: 'mc', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Which problem is the <b>most</b> immediately life-threatening?',
  options: ['Fluid overload', 'Hyperkalemia with cardiac changes', 'Metabolic acidosis', 'Hypertension'],
  answer: 1,
  why: ['Serious but less immediate.', 'Correct. Can cause cardiac arrest.', 'Serious but less immediate.', 'Less immediate.'],
  rationale: 'Peaked T waves + bradycardia = <b>imminent dysrhythmia risk</b>.',
  tip: '' },

{ id: 'cs12q4', cat: 'rrp', caseId: 'aki', step: 4, lesson: 'pa-renal', type: 'order', diff: 3, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Place the hyperkalemia treatments in the order they should be given.',
  items: ['Calcium gluconate IV (protect the heart)', 'Regular insulin IV with dextrose (shift K into cells)', 'Potassium binder or diuretic (remove K)', 'Prepare for dialysis if K remains high'],
  rationale: '<b>Protect → Shift → Remove</b>; dialysis if kidneys can’t clear potassium.',
  tip: '' },

{ id: 'cs12q5', cat: 'rrp', caseId: 'aki', step: 5, lesson: 'pa-renal', type: 'sata', diff: 2, topic: 'Take action',
  stem: '<b>Take action.</b> Which actions should the nurse take? <b>Select all that apply.</b>',
  options: ['Place the client on a continuous cardiac monitor', 'Hold the gentamicin and lisinopril and clarify with the provider', 'Give the scheduled potassium chloride supplement', 'Monitor glucose after the insulin dose', 'Strict intake and output and daily weight', 'Encourage bananas and orange juice'],
  answer: [0, 1, 3, 4],
  why: ['Dysrhythmia risk.', 'Nephrotoxic and raise K.', 'Dangerous.', 'Hypoglycemia risk after insulin.', 'Tracks fluid status.', 'High in potassium.'],
  rationale: 'AKI care: <b>monitor heart, stop nephrotoxins, watch glucose after insulin, I&O, weights, low-K diet</b>.',
  tip: '' },

{ id: 'cs12q6', cat: 'rrp', caseId: 'aki', step: 6, lesson: 'pa-renal', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> After treatment, for each finding indicate <b>effective</b> or <b>not effective</b>.',
  cols: ['Effective', 'Not effective'],
  rows: [
    { text: 'K 4.9 mEq/L; T waves normal', answer: 0 },
    { text: 'HR 78, regular', answer: 0 },
    { text: 'Glucose 54 mg/dL two hours after insulin', answer: 1 },
    { text: 'Urine output 50 mL/hr', answer: 0 }
  ],
  rationale: 'K corrected and output improving. <b>Hypoglycemia</b> after insulin/dextrose needs treatment and closer glucose checks.',
  tip: '' }
);
