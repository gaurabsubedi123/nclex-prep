/* NCLEX Prep — more NGN case studies (original): sickle cell crisis, newborn first day, PE on heparin. */
window.NCLEX_CASES.push(
  { id: 'sickle', title: 'Teen in severe pain', subtitle: 'Sickle cell crisis · Physiological Adaptation',
    info: '<p><b>Emergency department, 02:00.</b> A 16-year-old with sickle cell disease has severe pain in his back, arms, and legs (9/10) after a weekend camping trip in cold weather where he "didn’t drink much." Weight 60 kg.</p>' +
          '<table class="vitals"><tr><th>T</th><th>HR</th><th>BP</th><th>RR</th><th>SpO2</th></tr><tr><td>38.4 °C</td><td>124</td><td>112/68</td><td>24</td><td>92% RA</td></tr></table>' +
          '<p>New cough and chest pain when breathing in. Hemoglobin 6.9 g/dL. His mother says, "Last time they thought he was just looking for drugs."</p>' },
  { id: 'newborn', title: 'First day of life', subtitle: 'Newborn transition · Health Promotion',
    info: '<p><b>Mother-baby unit.</b> A term baby boy, 4,450 g, was born vaginally 3 hours ago. The mother has gestational diabetes treated with insulin and is blood type O-positive. The baby is breastfeeding poorly.</p>' +
          '<table class="vitals"><tr><th>Axillary T</th><th>HR</th><th>RR</th><th>Glucose</th></tr><tr><td>36.2 °C</td><td>168</td><td>64</td><td>34 mg/dL</td></tr></table>' +
          '<p>Jittery, high-pitched cry, hands and feet blue, mild nasal flaring. At 20 hours old, the nurse notices yellow skin on his face and chest.</p>' },
  { id: 'pe', title: 'Short of breath after a long flight', subtitle: 'Pulmonary embolism on heparin · Pharmacology',
    info: '<p><b>Medical unit, 10:00.</b> A 34-year-old woman who takes combined oral contraceptives and smokes was admitted after a 14-hour flight with sudden shortness of breath and a swollen left calf. CT confirmed pulmonary embolism. Weight 70 kg.</p>' +
          '<table class="vitals"><tr><th>HR</th><th>BP</th><th>RR</th><th>SpO2</th></tr><tr><td>112</td><td>124/78</td><td>26</td><td>91% on 2 L</td></tr></table>' +
          '<p>Started on a weight-based IV heparin infusion. Baseline platelets 240,000, aPTT 30 seconds.</p>' }
);

window.NCLEX_QUESTIONS.push(

/* ───────────── SICKLE CELL ───────────── */
{ id: 'cs16q1', cat: 'pa', caseId: 'sickle', step: 1, lesson: 'pa-heme', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>immediate follow-up</b>.',
  segments: ['Pain 9/10 in back, arms, and legs.', 'Cold exposure and poor fluid intake.', 'New cough and pleuritic chest pain.', 'SpO2 92%, RR 24.', 'Temperature 38.4 °C.', 'Hemoglobin 6.9 g/dL.', 'Weight 60 kg.'],
  answer: [0, 2, 3, 4, 5],
  rationale: 'Vaso-occlusive crisis plus <b>new chest pain, cough, fever, and hypoxemia = possible acute chest syndrome</b>, a leading cause of death in sickle cell disease.',
  tip: '' },

{ id: 'cs16q2', cat: 'pa', caseId: 'sickle', step: 2, lesson: 'pa-heme', type: 'cloze', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Complete the sentence.',
  text: 'Cold and dehydration caused red cells to {{0}}, blocking small vessels. Chest pain with hypoxemia suggests {{1}}.',
  blanks: [
    { options: ['sickle', 'enlarge', 'multiply'], answer: 0 },
    { options: ['acute chest syndrome', 'asthma', 'anxiety'], answer: 0 }
  ],
  rationale: 'Triggers: <b>dehydration, cold, hypoxia, infection, stress, high altitude</b>.',
  tip: '' },

{ id: 'cs16q3', cat: 'pa', caseId: 'sickle', step: 3, lesson: 'pa-heme', type: 'mc', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Which concern is the <b>highest</b> priority?',
  options: ['Drug-seeking behavior', 'Impaired gas exchange from acute chest syndrome', 'School absence', 'Body image'],
  answer: 1,
  why: ['Biased assumption; treat pain.', 'Correct.', 'Later.', 'Later.'],
  rationale: 'Pain in sickle cell is real; <b>bias delays care</b>.',
  tip: '' },

{ id: 'cs16q4', cat: 'pa', caseId: 'sickle', step: 4, lesson: 'pa-heme', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which interventions are appropriate? <b>Select all that apply.</b>',
  options: ['IV fluids', 'Oxygen to keep SpO2 at 95% or above', 'IV opioids promptly, reassessing often', 'Cold compresses on painful joints', 'Blood cultures and antibiotics', 'Incentive spirometry'],
  answer: [0, 1, 2, 4, 5],
  why: ['Hydration.', 'Reduces sickling.', 'Severe pain treated quickly.', 'Cold causes sickling.', 'Fever and possible infection.', 'Prevents worsening chest syndrome.'],
  rationale: 'Sickle crisis: <b>fluids, O2, pain control, treat infection, incentive spirometry</b>; transfusion may be needed.',
  tip: '' },

{ id: 'cs16q5', cat: 'pa', caseId: 'sickle', step: 5, lesson: 'moc-comm', type: 'mc', diff: 2, topic: 'Take action',
  stem: '<b>Take action.</b> A staff member says, "He’s just drug-seeking." What is the nurse’s <b>best</b> response?',
  options: ['Agree and delay pain medication', '"Sickle cell pain is severe and real. Let’s treat it according to his pain plan and reassess."', 'Ignore the comment', 'Report the staff member to the police'],
  answer: 1,
  why: ['Harmful.', 'Correct. Advocacy.', 'Doesn’t advocate.', 'Not appropriate.'],
  rationale: 'Advocate for <b>timely, unbiased pain management</b>.',
  tip: '' },

{ id: 'cs16q6', cat: 'pa', caseId: 'sickle', step: 6, lesson: 'pa-heme', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> After 24 hours, for each finding indicate <b>improved</b> or <b>not improved</b>.',
  cols: ['Improved', 'Not improved'],
  rows: [
    { text: 'Pain 4/10', answer: 0 },
    { text: 'SpO2 96% on 2 L', answer: 0 },
    { text: 'New weakness on the right side and slurred speech', answer: 1 },
    { text: 'Temperature 37.2 °C', answer: 0 }
  ],
  rationale: 'Sickle cell can cause <b>stroke</b>: new neuro deficits are an emergency.',
  tip: '' },

/* ───────────── NEWBORN ───────────── */
{ id: 'cs17q1', cat: 'hpm', caseId: 'newborn', step: 1, lesson: 'hpm-newborn', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>follow-up</b>.',
  segments: ['Glucose 34 mg/dL.', 'Jittery with a high-pitched cry.', 'Temperature 36.2 °C.', 'Blue hands and feet.', 'RR 64 with mild nasal flaring.', 'Birth weight 4,450 g.', 'Breastfeeding poorly.'],
  answer: [0, 1, 2, 4, 6],
  rationale: 'Baby of a diabetic mother: <b>hypoglycemia, cold stress, mild respiratory distress, poor feeding</b>. Blue hands and feet are normal early.',
  tip: '' },

{ id: 'cs17q2', cat: 'hpm', caseId: 'newborn', step: 2, lesson: 'hpm-newborn', type: 'cloze', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Complete the sentence.',
  text: 'The baby is hypoglycemic because his own insulin level is {{0}} after birth. Cold stress {{1}} glucose use.',
  blanks: [
    { options: ['high', 'low', 'normal'], answer: 0 },
    { options: ['increases', 'decreases', 'does not affect'], answer: 0 }
  ],
  rationale: 'Mother’s high glucose → baby makes extra insulin → <b>drop in glucose after birth</b>.',
  tip: '' },

{ id: 'cs17q3', cat: 'hpm', caseId: 'newborn', step: 4, lesson: 'hpm-newborn', type: 'order', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> For the low glucose at 3 hours old, place the nurse’s actions in the best order.',
  items: ['Place skin-to-skin and cover with a warm blanket and hat', 'Feed the baby (or give dextrose gel per protocol)', 'Recheck glucose about 30 minutes after feeding', 'Notify the provider if glucose remains low'],
  rationale: 'Warm, feed, recheck, escalate (IV dextrose if needed).',
  tip: '' },

{ id: 'cs17q4', cat: 'hpm', caseId: 'newborn', step: 3, lesson: 'hpm-newborn', type: 'mc', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> At 20 hours old the baby looks yellow. Why is this concerning?',
  options: ['It is normal at any time', 'Jaundice in the first 24 hours is pathologic and needs bilirubin testing', 'It means the baby is cold', 'It means he needs a bath'],
  answer: 1,
  why: ['Not in the first 24 hours.', 'Correct. Possible ABO incompatibility (mother type O).', 'No.', 'No.'],
  rationale: 'Early jaundice: <b>check bilirubin, blood type, Coombs test</b>.',
  tip: '' },

{ id: 'cs17q5', cat: 'hpm', caseId: 'newborn', step: 5, lesson: 'hpm-newborn', type: 'sata', diff: 2, topic: 'Take action',
  stem: '<b>Take action.</b> Phototherapy is ordered. Which actions are appropriate? <b>Select all that apply.</b>',
  options: ['Eye protection', 'Diaper only to expose skin', 'Feed every 2–3 hours', 'Apply baby oil', 'Monitor temperature', 'Keep the baby swaddled in blankets under the lights'],
  answer: [0, 1, 2, 4],
  why: ['Protects eyes.', 'Maximum exposure.', 'Helps clear bilirubin.', 'Burn risk.', 'Temperature instability.', 'Blocks the light.'],
  rationale: 'Phototherapy care: <b>eyes covered, skin exposed, feed, temperature, hydration</b>.',
  tip: '' },

{ id: 'cs17q6', cat: 'hpm', caseId: 'newborn', step: 6, lesson: 'hpm-newborn', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> On day 2, for each finding indicate <b>improved</b> or <b>not improved</b>.',
  cols: ['Improved', 'Not improved'],
  rows: [
    { text: 'Glucose 62 mg/dL before feeds', answer: 0 },
    { text: 'Temperature 36.8 °C', answer: 0 },
    { text: 'Bilirubin rising quickly despite phototherapy', answer: 1 },
    { text: 'Latching well, 8 feeds in 24 hours', answer: 0 }
  ],
  rationale: 'Rapidly rising bilirubin may need <b>exchange transfusion or IVIG</b>.',
  tip: '' },

/* ───────────── PE ON HEPARIN ───────────── */
{ id: 'cs18q1', cat: 'pharm', caseId: 'pe', step: 1, lesson: 'pa-resp', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the risk factors for her PE.',
  segments: ['Takes combined oral contraceptives.', 'Smokes.', 'Recent 14-hour flight.', 'Age 34.', 'Swollen left calf.', 'Weight 70 kg.'],
  answer: [0, 1, 2, 4],
  rationale: 'VTE risks: <b>estrogen, smoking, immobility, DVT</b>.',
  tip: '' },

{ id: 'cs18q2', cat: 'pharm', caseId: 'pe', step: 2, lesson: 'ph-cardio', type: 'mc', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Six hours into the heparin infusion, the aPTT is 105 seconds (target 1.5–2.5 times control, about 45–75 seconds). What should the nurse do?',
  options: ['Increase the rate', 'Follow the heparin protocol to hold/decrease the infusion and assess for bleeding', 'Give vitamin K', 'Do nothing'],
  answer: 1,
  why: ['Too high already.', 'Correct.', 'For warfarin.', 'Unsafe.'],
  rationale: 'Heparin: <b>adjust per protocol</b>; antidote protamine.',
  tip: '' },

{ id: 'cs18q3', cat: 'pharm', caseId: 'pe', step: 3, lesson: 'ph-cardio', type: 'mc', diff: 3, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> On day 6, platelets are 95,000 and a new clot is found in her right arm. What is the most likely cause?',
  options: ['Normal recovery', 'Heparin-induced thrombocytopenia (HIT)', 'Vitamin K deficiency', 'Iron deficiency'],
  answer: 1,
  why: ['No.', 'Correct. Platelets dropped over 50% with a new clot.', 'No.', 'No.'],
  rationale: 'HIT: <b>stop all heparin</b>, switch to a non-heparin anticoagulant (e.g., argatroban).',
  tip: '' },

{ id: 'cs18q4', cat: 'pharm', caseId: 'pe', step: 4, lesson: 'ph-cardio', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which actions are appropriate after HIT is suspected? <b>Select all that apply.</b>',
  options: ['Stop the heparin infusion', 'Stop heparin flushes', 'Switch to enoxaparin', 'Add "heparin allergy/HIT" to the record', 'Start a non-heparin anticoagulant as prescribed'],
  answer: [0, 1, 3, 4],
  why: ['Required.', 'Even small amounts count.', 'Cross-reacts with heparin.', 'Prevents future exposure.', 'Still needs anticoagulation.'],
  rationale: 'HIT: <b>remove all heparin, alternative anticoagulant, document</b>.',
  tip: '' },

{ id: 'cs18q5', cat: 'pharm', caseId: 'pe', step: 5, lesson: 'ph-cardio', type: 'mc', diff: 2, topic: 'Take action',
  stem: '<b>Take action.</b> Before discharge on an oral anticoagulant, which teaching is <b>most</b> important about her birth control?',
  options: ['Continue the same pills', 'Discuss a non-estrogen contraception method with her provider', 'Stop all birth control', 'Double the dose'],
  answer: 1,
  why: ['Estrogen increases clot risk.', 'Correct.', 'Pregnancy risk with some anticoagulants.', 'Dangerous.'],
  rationale: 'After VTE: <b>avoid estrogen</b>; smoking cessation.',
  tip: '' },

{ id: 'cs18q6', cat: 'pharm', caseId: 'pe', step: 6, lesson: 'ph-cardio', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> For each statement, indicate whether teaching was <b>understood</b> or <b>needs more teaching</b>.',
  cols: ['Understood', 'Needs more teaching'],
  rows: [
    { text: '"I’ll get up and walk every hour or two on long flights."', answer: 0 },
    { text: '"I’ll use a soft toothbrush and electric razor."', answer: 0 },
    { text: '"I’ll take ibuprofen for my headaches."', answer: 1 },
    { text: '"I’ll join a quit-smoking program."', answer: 0 }
  ],
  rationale: 'Avoid <b>NSAIDs</b> with anticoagulants (bleeding risk); use acetaminophen.',
  tip: '' }
);
