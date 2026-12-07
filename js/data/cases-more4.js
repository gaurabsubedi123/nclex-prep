/* NCLEX Prep — more NGN case studies (original): suicide risk/depression, GI bleed, burns. */
window.NCLEX_CASES.push(
  { id: 'dep', title: 'Quiet client on the medical unit', subtitle: 'Depression with suicide risk · Psychosocial Integrity',
    info: '<p><b>Medical unit, 15:00.</b> A 45-year-old man was admitted after a car crash (single vehicle, dry road, daytime) with rib fractures. He lost his job 2 months ago and his wife recently moved out. He has been refusing meals and visitors.</p>' +
          '<p>Today he tells the nurse, "It doesn’t matter if these ribs heal. Nothing is going to get better." He asks how many of his oxycodone tablets "it would take to sleep for a long time." He has a hunting rifle at home.</p>' +
          '<table class="vitals"><tr><th>HR</th><th>BP</th><th>RR</th><th>Pain</th></tr><tr><td>88</td><td>128/80</td><td>16</td><td>5/10</td></tr></table>' },
  { id: 'gib', title: 'Dizzy with black stools', subtitle: 'Upper GI bleed · Physiological Adaptation',
    info: '<p><b>Emergency department, 11:00.</b> A 62-year-old woman with osteoarthritis takes naproxen twice daily and low-dose aspirin. She reports 2 days of black, sticky stools and fainted at home this morning. Weight 70 kg.</p>' +
          '<table class="vitals"><tr><th>HR</th><th>BP lying</th><th>BP standing</th><th>RR</th><th>SpO2</th></tr><tr><td>118</td><td>104/62</td><td>82/50 with dizziness</td><td>22</td><td>97% RA</td></tr></table>' +
          '<p>Pale, cool, clammy skin. Hemoglobin 7.1 g/dL. She vomits a small amount of coffee-ground material.</p>' },
  { id: 'burn', title: 'Kitchen fire', subtitle: 'Major burns · Physiological Adaptation',
    info: '<p><b>Emergency department, 19:30 (burn occurred at 19:00).</b> A 38-year-old man, 80 kg, was burned in a kitchen fire. Partial- and full-thickness burns to the entire front of the torso and both front arms. Face red with singed eyebrows and nasal hair. Voice is hoarse.</p>' +
          '<table class="vitals"><tr><th>HR</th><th>BP</th><th>RR</th><th>SpO2</th></tr><tr><td>126</td><td>110/70</td><td>28</td><td>94% RA</td></tr></table>' +
          '<p>Coughing up black-tinged sputum. Pain 10/10.</p>' }
);

window.NCLEX_QUESTIONS.push(

/* ───────────── DEPRESSION / SUICIDE ───────────── */
{ id: 'cs13q1', cat: 'psy', caseId: 'dep', step: 1, lesson: 'psy-crisis', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that suggest <b>suicide risk</b>.',
  segments: ['Single-vehicle crash on a dry road in daytime.', 'Lost his job and his wife moved out.', 'Says nothing is going to get better.', 'Asks how many pills it would take to sleep for a long time.', 'Has a hunting rifle at home.', 'Pain 5/10.', 'Refusing meals and visitors.'],
  answer: [0, 1, 2, 3, 4, 6],
  rationale: 'Possible prior attempt (unexplained crash), losses, hopelessness, asking about lethal doses, access to a firearm, and withdrawal = <b>high suicide risk</b>.',
  tip: '' },

{ id: 'cs13q2', cat: 'psy', caseId: 'dep', step: 2, lesson: 'psy-crisis', type: 'mc', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Which statement by the nurse is the <b>best</b> next step?',
  options: ['"You shouldn’t talk like that."', '"Are you thinking about killing yourself? Do you have a plan?"', '"Things will get better, I promise."', '"Let’s talk about your rib pain instead."'],
  answer: 1,
  why: ['Shuts down communication.', 'Correct. Ask directly about intent and plan.', 'False reassurance.', 'Avoids the issue.'],
  rationale: 'Assess <b>ideation, plan, means, intent, timeline</b>. Asking directly doesn’t plant the idea.',
  tip: '' },

{ id: 'cs13q3', cat: 'psy', caseId: 'dep', step: 3, lesson: 'psy-crisis', type: 'cloze', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Complete the sentence.',
  text: 'The client’s risk of suicide is {{0}}, and the nurse’s priority is {{1}}.',
  blanks: [
    { options: ['high', 'low', 'unclear and can wait'], answer: 0 },
    { options: ['client safety', 'pain control', 'nutrition'], answer: 0 }
  ],
  rationale: 'A plan with access to means (opioids, firearm) = <b>high risk</b>. Safety first.',
  tip: '' },

{ id: 'cs13q4', cat: 'psy', caseId: 'dep', step: 4, lesson: 'psy-crisis', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which actions are appropriate? <b>Select all that apply.</b>',
  options: ['Arrange continuous one-to-one observation', 'Remove potentially harmful items from the room', 'Check that he swallows each oral medication', 'Notify the provider and request a psychiatric consult', 'Promise to keep his statements secret', 'Leave his pills at the bedside for easy access'],
  answer: [0, 1, 2, 3],
  why: ['Safety.', 'Environmental safety.', 'Prevents hoarding pills.', 'Needs evaluation.', 'Safety statements must be shared with the team.', 'Unsafe.'],
  rationale: 'Suicide precautions: <b>constant observation, safe environment, medication checks, psychiatric evaluation</b>.',
  tip: '' },

{ id: 'cs13q5', cat: 'psy', caseId: 'dep', step: 5, lesson: 'psy-crisis', type: 'mc', diff: 2, topic: 'Take action',
  stem: '<b>Take action.</b> Before discharge, which intervention <b>most</b> reduces his risk at home?',
  options: ['A list of hobbies', 'Safety planning that includes removing the firearm from the home (e.g., stored with a relative) and crisis line numbers', 'A prescription for 60 oxycodone tablets', 'Telling him to call if he feels sad'],
  answer: 1,
  why: ['Not enough.', 'Correct. Restricting access to lethal means saves lives.', 'Dangerous.', 'Too vague.'],
  rationale: 'Safety plan: <b>warning signs, coping steps, contacts, crisis line (988 in the US), lethal means removal</b>.',
  tip: '' },

{ id: 'cs13q6', cat: 'psy', caseId: 'dep', step: 6, lesson: 'psy-mood', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> For each finding, indicate whether it shows <b>progress</b> or <b>continued concern</b>.',
  cols: ['Progress', 'Continued concern'],
  rows: [
    { text: 'Agrees his brother will keep the rifle', answer: 0 },
    { text: 'Eating 75% of meals', answer: 0 },
    { text: 'Suddenly calm and giving away his watch', answer: 1 },
    { text: 'Can name two people to call in a crisis', answer: 0 }
  ],
  rationale: 'Sudden calm and giving away belongings can signal a <b>decision to die</b>; reassess immediately.',
  tip: '' },

/* ───────────── GI BLEED ───────────── */
{ id: 'cs14q1', cat: 'pa', caseId: 'gib', step: 1, lesson: 'pa-gi', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>immediate follow-up</b>.',
  segments: ['Black, sticky stools for 2 days.', 'Fainted at home.', 'HR 118, BP drops to 82/50 when standing.', 'Hemoglobin 7.1 g/dL.', 'History of osteoarthritis.', 'Coffee-ground vomit.', 'SpO2 97%.'],
  answer: [0, 1, 2, 3, 5],
  rationale: 'Melena, syncope, tachycardia, orthostatic hypotension, low hemoglobin, coffee-ground emesis = <b>upper GI bleed with hypovolemia</b>.',
  tip: '' },

{ id: 'cs14q2', cat: 'pa', caseId: 'gib', step: 2, lesson: 'pa-gi', type: 'sata', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Which factors increased her risk for a GI bleed? <b>Select all that apply.</b>',
  options: ['Naproxen twice daily', 'Daily aspirin', 'Age over 60', 'Osteoarthritis itself', 'SpO2 of 97%'],
  answer: [0, 1, 2],
  why: ['NSAIDs damage the stomach lining.', 'Antiplatelet + NSAID raises risk further.', 'Older age increases risk.', 'The disease doesn’t; the NSAIDs do.', 'Not related.'],
  rationale: 'GI bleed risks: <b>NSAIDs, aspirin, anticoagulants, steroids, H. pylori, alcohol, older age</b>.',
  tip: '' },

{ id: 'cs14q3', cat: 'pa', caseId: 'gib', step: 3, lesson: 'pa-shock', type: 'mc', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> What is the <b>priority</b> problem?',
  options: ['Hypovolemic shock from blood loss', 'Knowledge deficit about NSAIDs', 'Joint pain', 'Constipation'],
  answer: 0,
  why: ['Correct.', 'Later.', 'Lower priority.', 'Not relevant.'],
  rationale: 'Circulation is the priority: <b>restore volume and stop the bleeding</b>.',
  tip: '' },

{ id: 'cs14q4', cat: 'pa', caseId: 'gib', step: 4, lesson: 'pa-gi', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which orders should the nurse anticipate? <b>Select all that apply.</b>',
  options: ['Two large-bore IVs with crystalloid', 'Type and crossmatch; transfuse packed red blood cells', 'IV pantoprazole', 'NPO and prepare for urgent endoscopy', 'Continue naproxen for her arthritis pain', 'Fall precautions'],
  answer: [0, 1, 2, 3, 5],
  why: ['Volume.', 'Hemoglobin 7.1 with active bleeding.', 'Reduces acid and helps clots form.', 'Diagnose and stop the bleeding.', 'Must stop.', 'Orthostatic hypotension and syncope.'],
  rationale: 'GI bleed: <b>IV access, fluids, blood, PPI, NPO, endoscopy, stop NSAIDs</b>.',
  tip: '' },

{ id: 'cs14q5', cat: 'pa', caseId: 'gib', step: 5, lesson: 'ph-iv', type: 'mc', diff: 2, topic: 'Take action',
  stem: '<b>Take action.</b> Ten minutes into the first unit of blood, she reports chills and low back pain; temperature rises from 37.0 to 38.4 °C. What should the nurse do <b>first</b>?',
  options: ['Slow the transfusion', 'Stop the transfusion and infuse 0.9% NaCl through new tubing', 'Give acetaminophen and continue', 'Finish the unit quickly'],
  answer: 1,
  why: ['Not enough.', 'Correct. Possible acute hemolytic reaction.', 'Unsafe.', 'Dangerous.'],
  rationale: 'Transfusion reaction: <b>stop, saline with new tubing, stay, notify the provider and blood bank, send back the bag</b>.',
  tip: '' },

{ id: 'cs14q6', cat: 'pa', caseId: 'gib', step: 6, lesson: 'pa-gi', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> After endoscopy and treatment, for each finding indicate <b>improved</b> or <b>not improved</b>.',
  cols: ['Improved', 'Not improved'],
  rows: [
    { text: 'HR 86; no orthostatic drop', answer: 0 },
    { text: 'Hemoglobin stable at 9.0 over 12 hours', answer: 0 },
    { text: 'New bright red blood in vomit', answer: 1 },
    { text: 'Says she will use acetaminophen instead of naproxen', answer: 0 }
  ],
  rationale: 'New hematemesis = <b>rebleeding</b>; notify immediately.',
  tip: '' },

/* ───────────── BURNS ───────────── */
{ id: 'cs15q1', cat: 'pa', caseId: 'burn', step: 1, lesson: 'pa-shock', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>immediate follow-up</b>.',
  segments: ['Singed eyebrows and nasal hair.', 'Hoarse voice.', 'Black-tinged sputum.', 'Burns to the front torso and front of both arms.', 'HR 126.', 'Weight 80 kg.', 'Pain 10/10.'],
  answer: [0, 1, 2, 3, 4, 6],
  rationale: 'Singed hair, hoarseness, and carbonaceous sputum = <b>inhalation injury</b> (airway can swell shut). Large burns cause fluid shifts and severe pain.',
  tip: '' },

{ id: 'cs15q2', cat: 'pa', caseId: 'burn', step: 2, lesson: 'pa-shock', type: 'cloze', diff: 3, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Complete the sentence using the rule of nines.',
  text: 'The front torso is {{0}}% and the front of both arms is {{1}}%, for a total of about {{2}}% TBSA.',
  blanks: [
    { options: ['18', '9', '36'], answer: 0 },
    { options: ['9', '18', '4.5'], answer: 0 },
    { options: ['27', '36', '18'], answer: 0 }
  ],
  rationale: 'Front torso 18%; each arm 9% (front of each arm 4.5%) → both front arms 9% → total <b>27%</b>.',
  tip: '' },

{ id: 'cs15q3', cat: 'pa', caseId: 'burn', step: 3, lesson: 'pa-shock', type: 'mc', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> What is the <b>first</b> priority?',
  options: ['Fluid resuscitation', 'Airway: risk of obstruction from inhalation injury', 'Pain control', 'Infection prevention'],
  answer: 1,
  why: ['Second.', 'Correct.', 'Important but after airway.', 'Later.'],
  rationale: 'Burns: <b>Airway → Breathing → Circulation (fluids) → pain → infection</b>.',
  tip: '' },

{ id: 'cs15q4', cat: 'pa', caseId: 'burn', step: 4, lesson: 'pa-shock', type: 'mc', diff: 3, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Using the Parkland formula (4 mL × kg × %TBSA) for 27% TBSA, how much lactated Ringer’s should be given by 03:00 (8 hours after the burn)?',
  options: ['4,320 mL', '8,640 mL', '2,160 mL', '6,480 mL'],
  answer: 0,
  why: ['Correct. 4 × 80 × 27 = 8,640 mL; half by 8 hrs after the burn = 4,320 mL.', 'The 24-hour total.', 'Incorrect.', 'Incorrect.'],
  rationale: 'Time starts <b>from the burn (19:00)</b>, not from arrival. Titrate to urine output 0.5 mL/kg/hr (40 mL/hr for 80 kg).',
  tip: '' },

{ id: 'cs15q5', cat: 'pa', caseId: 'burn', step: 5, lesson: 'pa-shock', type: 'sata', diff: 2, topic: 'Take action',
  stem: '<b>Take action.</b> Which actions should the nurse take? <b>Select all that apply.</b>',
  options: ['Prepare for early intubation', 'Give 100% oxygen (possible carbon monoxide)', 'IV opioids for pain', 'Insert a urinary catheter to monitor output', 'Apply ice directly to the burns', 'Give IM pain medication'],
  answer: [0, 1, 2, 3],
  why: ['Airway swelling.', 'CO poisoning; SpO2 can read falsely normal.', 'IV route works; IM absorption is unreliable.', 'Guides fluid therapy.', 'Causes hypothermia and tissue damage.', 'Poorly absorbed in burns.'],
  rationale: 'Early burn care: <b>airway, 100% O2, IV fluids, IV opioids, catheter, keep warm</b>.',
  tip: '' },

{ id: 'cs15q6', cat: 'pa', caseId: 'burn', step: 6, lesson: 'pa-shock', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> At 8 hours, for each finding indicate whether fluid resuscitation is <b>adequate</b> or <b>not adequate</b>.',
  cols: ['Adequate', 'Not adequate'],
  rows: [
    { text: 'Urine output 45 mL/hr', answer: 0 },
    { text: 'HR 104, BP 118/72', answer: 0 },
    { text: 'Urine output 15 mL/hr and dark', answer: 1 },
    { text: 'Alert and oriented', answer: 0 }
  ],
  rationale: 'Goal urine output <b>0.5 mL/kg/hr</b> (40 mL/hr for 80 kg). Low, dark urine → increase fluids per protocol.',
  tip: '' }
);
