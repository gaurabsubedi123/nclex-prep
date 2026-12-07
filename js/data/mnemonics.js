/* NCLEX Prep — memory tricks & strategies, shown as visual cards. */
window.NCLEX_MNEMONICS = [
  { group: 'Test-taking strategy', title: 'Priority order', big: 'A → B → C', items: ['Airway, Breathing, Circulation first', 'Then Maslow: physiological → safety → love → esteem', 'CPR on a pulseless client: C-A-B'] },
  { group: 'Test-taking strategy', title: 'Who needs me first?', big: 'Acute · Unstable · Unexpected', items: ['New problem over chronic problem', 'Unstable over stable', 'Unexpected for THIS condition over expected'] },
  { group: 'Test-taking strategy', title: 'RN-only tasks', big: 'EAT + U', items: ['Evaluate', 'Assess (initial)', 'Teach (initial)', 'Unstable clients', 'You can’t delegate what you EAT'] },
  { group: 'Test-taking strategy', title: 'Bad communication answers', big: 'WARD', items: ['Why questions', 'false Assurance', 'Recommendations (advice)', 'Defending staff', 'Eliminate these first'] },
  { group: 'Test-taking strategy', title: 'Select all that apply', big: 'TRUE / FALSE', items: ['Judge every option on its own', 'Re-read the stem for each one', '1 to all options can be correct'] },
  { group: 'Test-taking strategy', title: 'Clinical judgment (NGN)', big: 'RAP GTE', items: ['Recognize cues', 'Analyze cues', 'Prioritize hypotheses', 'Generate solutions', 'Take action', 'Evaluate outcomes'] },

  { group: 'Labs & ABGs', title: 'ABG direction', big: 'ROME', items: ['Respiratory = Opposite (pH ↑ CO2 ↓)', 'Metabolic = Equal (pH ↓ HCO3 ↓)', 'pH 7.35–7.45 · CO2 35–45 · HCO3 22–26'] },
  { group: 'Labs & ABGs', title: 'Magic lab numbers', big: '135 · 3.5 · 9', items: ['Na 135–145', 'K 3.5–5.0', 'Ca 9–10.5', 'Mg 1.8–2.6', 'Glucose 70–99', 'Platelets 150K–400K'] },
  { group: 'Labs & ABGs', title: 'Hypercalcemia', big: 'Bones · Stones · Groans · Moans', items: ['Bone pain', 'Kidney stones', 'GI: constipation', 'Psychic: confusion, fatigue'] },
  { group: 'Labs & ABGs', title: 'Hyperkalemia treatment', big: 'C BIG K', items: ['Calcium gluconate (protects heart)', 'Bicarbonate', 'Insulin + Glucose (shifts K in)', 'Kayexalate / binders (removes K)', 'plus diuretics or dialysis'] },
  { group: 'Labs & ABGs', title: 'Potassium on ECG', big: 'Peak ↑ · U ↓', items: ['High K → tall PEAKED T waves', 'Low K → flat T, U waves'] },

  { group: 'Pharmacology', title: 'Antidote pairs', big: 'H-P · W-K · O-N', items: ['Heparin → Protamine', 'Warfarin → vitamin K', 'Opioids → Naloxone', 'Benzos → Flumazenil', 'Acetaminophen → Acetylcysteine', 'Digoxin → Digoxin immune fab', 'Mag sulfate → Calcium gluconate'] },
  { group: 'Pharmacology', title: 'Mixing insulin', big: 'Clear → Cloudy', items: ['Draw regular (clear) first, then NPH', 'Roll NPH, never shake', 'Never mix glargine', 'Hypoglycemia risk at PEAK time'] },
  { group: 'Pharmacology', title: 'Digoxin', big: 'Under 60 = Hold', items: ['Apical pulse for 1 full minute', 'Toxicity: N/V + yellow-green halos', 'Low K increases toxicity', 'Level 0.5–2.0 ng/mL'] },
  { group: 'Pharmacology', title: 'Magnesium sulfate toxicity', big: '3 R’s', items: ['Respirations under 12', 'Reflexes absent', 'uRine under 30 mL/hr', 'Stop the infusion → calcium gluconate'] },
  { group: 'Pharmacology', title: 'Lithium', big: 'Low salt = High lithium', items: ['Therapeutic 0.6–1.2', 'Keep sodium and fluids steady', 'Coarse tremor + vomiting = toxic'] },
  { group: 'Pharmacology', title: 'Drug name endings', big: '-pril · -sartan · -olol', items: ['-pril = ACE inhibitor (cough, angioedema)', '-sartan = ARB', '-olol = beta-blocker (HR, BP)', '-statin = lipids (muscle pain)', '-prazole = PPI'] },
  { group: 'Pharmacology', title: 'IV potassium', big: 'NEVER PUSH', items: ['Always diluted, on a pump', 'About 10 mEq/hr peripheral', 'Check urine output first'] },

  { group: 'Infection control', title: 'Airborne', big: 'MTV', items: ['Measles', 'TB', 'Varicella (and disseminated zoster)', 'N95 + negative-pressure room'] },
  { group: 'Infection control', title: 'Droplet', big: 'SPIDERMAN', items: ['Sepsis, Scarlet fever, Strep pharyngitis', 'Parvovirus B19, Pneumonia, Pertussis', 'Influenza', 'Diphtheria', 'Epiglottitis', 'Rubella', 'Mumps, Meningitis (N. meningitidis), Mycoplasma', 'Adenovirus'] },
  { group: 'Infection control', title: 'PPE off', big: 'G-G-G-M', items: ['Gloves', 'Goggles', 'Gown', 'Mask', 'then hand hygiene', '(on: gown → mask → goggles → gloves)'] },
  { group: 'Infection control', title: 'C. diff', big: 'Soap + Bleach', items: ['Alcohol rubs do NOT kill spores', 'Wash with soap and water', 'Clean with bleach', 'Contact precautions'] },
  { group: 'Infection control', title: 'Fire', big: 'RACE · PASS', items: ['Rescue, Alarm, Confine, Extinguish', 'Pull, Aim, Squeeze, Sweep'] },

  { group: 'Cardiac & respiratory', title: 'Heart failure', big: 'Left = Lungs', items: ['Left: crackles, dyspnea, orthopnea', 'Right = Rest of body: JVD, edema, liver', 'Daily weight: report gain over 1 kg/day or 2 kg/week'] },
  { group: 'Cardiac & respiratory', title: 'Shock', big: 'HR first, BP last', items: ['Early: tachycardia, restlessness, cool skin', 'Late: hypotension, oliguria', 'Urine under 30 mL/hr = poor perfusion'] },
  { group: 'Cardiac & respiratory', title: 'Tension pneumothorax', big: 'Trachea runs AWAY', items: ['Trachea shifts to the unaffected side', 'Absent breath sounds, hypotension, JVD', 'Needle decompression'] },
  { group: 'Cardiac & respiratory', title: 'Hypoxia', big: 'Restless = Hypoxic', items: ['Earliest sign: restlessness or anxiety', 'Then tachycardia, tachypnea', 'Cyanosis is LATE'] },

  { group: 'Neuro & endocrine', title: 'Increased ICP', big: 'Cushing triad', items: ['Widening pulse pressure (high systolic)', 'Bradycardia', 'Irregular respirations', 'EARLIEST sign = change in LOC', 'HOB 30°, head midline'] },
  { group: 'Neuro & endocrine', title: 'Stroke', big: 'BE FAST', items: ['Balance', 'Eyes', 'Face drooping', 'Arm weakness', 'Speech', 'Time: CT first, then alteplase (within 3–4.5 hr)'] },
  { group: 'Neuro & endocrine', title: 'Blood sugar', big: 'Cold & clammy → candy', items: ['Hypoglycemia: cold, clammy, shaky → give sugar', 'Hot and dry → sugar high', 'Rule of 15: 15 g, recheck in 15 min'] },
  { group: 'Neuro & endocrine', title: 'ADH problems', big: 'SIADH soaked · DI dry', items: ['SIADH: retains water, LOW Na → restrict fluids', 'DI: loses water, HIGH Na → desmopressin'] },
  { group: 'Neuro & endocrine', title: 'DKA order', big: 'Fluids → K → Insulin', items: ['0.9% NaCl first', 'Check K (at least 3.3) before insulin', 'IV regular insulin', 'Add dextrose at about 250 mg/dL'] },
  { group: 'Neuro & endocrine', title: 'Autonomic dysreflexia', big: 'SIT UP, then search', items: ['Sit upright, lower the legs', 'Check bladder → bowel → skin', 'Injury at T6 or above'] },

  { group: 'Maternity & peds', title: 'Fetal heart decelerations', big: 'VEAL CHOP', items: ['Variable → Cord compression (reposition)', 'Early → Head compression (OK)', 'Accelerations → OK', 'Late → Placental insufficiency (left side, stop oxytocin, fluids)'] },
  { group: 'Maternity & peds', title: 'Postpartum check', big: 'BUBBLE-HE', items: ['Breasts, Uterus, Bladder, Bowels', 'Lochia, Episiotomy', 'Homans/legs, Emotions', 'Boggy → massage; displaced → void'] },
  { group: 'Maternity & peds', title: 'Apgar', big: 'APGAR', items: ['Appearance (color)', 'Pulse', 'Grimace (reflexes)', 'Activity (tone)', 'Respiration', '7–10 normal'] },
  { group: 'Maternity & peds', title: 'Erikson', big: 'Trust → Autonomy → Initiative → Industry → Identity', items: ['Infant → Toddler → Preschool → School age → Teen'] },

  { group: 'Mental health', title: 'Depression symptoms', big: 'SIG E CAPS', items: ['Sleep, Interest, Guilt', 'Energy, Concentration', 'Appetite, Psychomotor', 'Suicidal thoughts'] },
  { group: 'Mental health', title: 'Alcohol withdrawal', big: '1-2-3 days', items: ['Day 1: shakes', 'Day 2: seizures', 'Day 3: delirium tremens', 'Benzodiazepines + thiamine + seizure precautions'] },
  { group: 'Mental health', title: 'Restraint renewal', big: '4 · 2 · 1', items: ['Adults: 4 hours', 'Ages 9–17: 2 hours', 'Under 9: 1 hour', 'Never PRN'] },
  { group: 'Mental health', title: 'Delirium vs dementia', big: 'Fast & Fixable', items: ['Delirium: sudden, fluctuating, reversible → find the cause', 'Dementia: slow, steady, progressive'] },
  { group: 'Mental health', title: 'Antipsychotic emergencies', big: 'Fever + Rigid = NMS', items: ['NMS: fever, rigidity, unstable vital signs', 'Dystonia: spasm → benztropine IM', 'Clozapine + sore throat → check ANC'] },

  { group: 'Basic care & mobility', title: 'Compartment syndrome', big: '6 P’s', items: ['Pain (worse with passive stretch)', 'Pressure', 'Paresthesia', 'Pallor', 'Pulselessness (late)', 'Paralysis (late)'] },
  { group: 'Basic care & mobility', title: 'Cane', big: 'COAL', items: ['Cane', 'Opposite', 'Affected', 'Leg', 'Cane moves with the weak leg'] },
  { group: 'Basic care & mobility', title: 'Crutches on stairs', big: 'Up good · Down bad', items: ['Going up: good leg first', 'Going down: bad leg (with crutches) first'] },
  { group: 'Basic care & mobility', title: 'Pressure injury stages', big: '1 Red · 2 Dermis · 3 Fat · 4 Bone', items: ['1: non-blanchable redness', '2: shallow, dermis or blister', '3: fat visible', '4: bone, tendon, or muscle', 'Covered by eschar: unstageable'] },
  { group: 'Basic care & mobility', title: 'Acute injury', big: 'RICE', items: ['Rest', 'Ice (20 min, first 24–48 hr)', 'Compression', 'Elevation'] },
  { group: 'Basic care & mobility', title: 'Hip replacement', big: 'No 90 · No cross · No turn-in', items: ['No hip flexion beyond 90°', 'No crossing the legs', 'No internal rotation', 'Abduction pillow'] }
];
