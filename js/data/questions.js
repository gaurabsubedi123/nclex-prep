/* NCLEX Prep — original practice questions.
   All questions are written for this app and organized by the NCSBN NCLEX-RN
   Client Needs categories. Types: mc, sata, matrix, cloze, highlight, bowtie, order.
   diff: 1 = easier, 2 = moderate, 3 = harder. */

window.NCLEX_CATEGORIES = [
  { id: 'moc',   name: 'Management of Care',                  short: 'Mgmt of Care',   range: '15–21%', mid: 18, notes: ['s:priority', 's:delegation'] },
  { id: 'sic',   name: 'Safety and Infection Prevention and Control', short: 'Safety & Infection', range: '10–16%', mid: 13, notes: ['infection'] },
  { id: 'hpm',   name: 'Health Promotion and Maintenance',    short: 'Health Promotion', range: '6–12%',  mid: 9,  notes: ['maternity', 'peds'] },
  { id: 'psy',   name: 'Psychosocial Integrity',              short: 'Psychosocial',   range: '6–12%',  mid: 9,  notes: ['mental'] },
  { id: 'bcc',   name: 'Basic Care and Comfort',              short: 'Basic Care',     range: '6–12%',  mid: 9,  notes: ['positioning'] },
  { id: 'pharm', name: 'Pharmacological and Parenteral Therapies', short: 'Pharmacology', range: '13–19%', mid: 16, notes: ['meds'] },
  { id: 'rrp',   name: 'Reduction of Risk Potential',         short: 'Risk Reduction', range: '9–15%',  mid: 12, notes: ['labs', 'abg', 'electrolytes'] },
  { id: 'pa',    name: 'Physiological Adaptation',            short: 'Physiological Adapt.', range: '11–17%', mid: 14, notes: ['cardiac', 'respiratory', 'neuro', 'endocrine'] }
];

window.NCLEX_QUESTIONS = [

/* ───────────── MANAGEMENT OF CARE ───────────── */
{ id: 'moc1', cat: 'moc', type: 'mc', diff: 2, topic: 'Prioritization',
  stem: 'After receiving the change-of-shift report, which client should the nurse assess <b>first</b>?',
  options: [
    'A client with type 1 diabetes whose pre-breakfast glucose is 210 mg/dL',
    'A client with COPD whose oxygen saturation is 90% on 2 L/min nasal cannula',
    'A client 2 hours after a thyroidectomy who reports tingling around the mouth',
    'A client with heart failure who has gained 0.5 kg (1.1 lb) since yesterday'
  ],
  answer: 2,
  why: [
    'Elevated but not immediately life-threatening; it can be treated with sliding-scale insulin after the priority client is seen.',
    'An SpO2 of 88–92% is an acceptable target for many clients with COPD. This is an expected finding.',
    'Perioral tingling after thyroidectomy suggests hypocalcemia from parathyroid injury, which can rapidly progress to tetany and laryngospasm (an airway threat).',
    'Report a gain of more than 1 kg (2 lb) in a day or 2 kg (5 lb) in a week; 0.5 kg (1.1 lb) is below that threshold and is not urgent.'
  ],
  rationale: 'Look for the <b>unexpected, acute finding that threatens the airway</b>. Hypocalcemia after thyroid surgery can cause laryngeal spasm, so this client is the priority.',
  tip: 'Ask: "Which finding is unexpected for this condition AND could kill the client soonest?"' },

{ id: 'moc2', cat: 'moc', type: 'mc', diff: 1, topic: 'Delegation',
  stem: 'The RN is working with an unlicensed assistive personnel (UAP). Which task is <b>most appropriate</b> to delegate to the UAP?',
  options: [
    'Assessing the skin of a client admitted 1 hour ago',
    'Teaching a client how to self-administer insulin',
    'Ambulating a stable client on postoperative day 2 after an appendectomy',
    'Evaluating a client’s response to IV morphine'
  ],
  answer: 2,
  why: [
    'Initial assessment of a new admission is an RN responsibility.',
    'Teaching requires RN knowledge and cannot be delegated to a UAP.',
    'Ambulating a stable client is a routine task with a predictable outcome and is within UAP scope.',
    'Evaluation is part of the nursing process and is an RN responsibility.'
  ],
  rationale: 'RNs keep <b>A</b>ssessment, <b>T</b>eaching, <b>E</b>valuation, and care of <b>U</b>nstable clients. UAPs can do routine tasks for stable clients: ADLs, ambulation, hygiene, I&O, and vital signs on stable clients.',
  tip: 'Remember: you cannot delegate what you EAT (Evaluate, Assess, Teach) or the Unstable.' },

{ id: 'moc3', cat: 'moc', type: 'sata', diff: 2, topic: 'Informed consent',
  stem: 'A client is scheduled for surgery. Which actions are appropriate for the nurse regarding informed consent? <b>Select all that apply.</b>',
  options: [
    'Explain the risks and benefits of the surgical procedure to the client',
    'Witness the client’s signature on the consent form',
    'Notify the surgeon if the client states, "I’m not sure what they are going to do."',
    'Verify that the client has not received opioid sedation before signing',
    'Have the spouse sign the form because the client appears anxious'
  ],
  answer: [1, 2, 3],
  why: [
    'Explaining the procedure, risks, benefits, and alternatives is the provider’s responsibility.',
    'The nurse commonly witnesses the signature, confirming the client signed voluntarily.',
    'If the client does not understand, the nurse stops and notifies the provider before the procedure.',
    'The client must be competent when signing; sedating medications can invalidate consent.',
    'Anxiety does not make an adult incompetent. A competent adult signs for themselves.'
  ],
  rationale: 'The provider <b>obtains</b> informed consent by explaining the procedure. The nurse <b>witnesses</b> the signature, confirms understanding and competence, and advocates for the client if anything is unclear.',
  tip: 'Nurses don’t explain the surgery; nurses make sure the client understood the surgeon’s explanation.' },

{ id: 'moc4', cat: 'moc', type: 'mc', diff: 2, topic: 'Assignment',
  stem: 'Which client assignment is <b>most appropriate</b> for a licensed practical nurse (LPN/LVN)?',
  options: [
    'A client newly diagnosed with type 2 diabetes who needs teaching about diet',
    'A client with stable chronic heart failure who needs scheduled oral medications',
    'A client admitted 30 minutes ago with acute chest pain',
    'A client receiving a blood transfusion who reports new back pain'
  ],
  answer: 1,
  why: [
    'Initial teaching for a new diagnosis is an RN responsibility.',
    'A stable client with a predictable condition who needs routine medications is appropriate for the LPN.',
    'A new admission with acute chest pain is unstable and needs RN assessment.',
    'Back pain during a transfusion suggests a hemolytic reaction; this client is unstable.'
  ],
  rationale: 'LPNs care for <b>stable clients with predictable outcomes</b> and can give most oral, IM, and subcutaneous medications. RNs handle new admissions, unstable clients, initial teaching, and care plans.',
  tip: 'Stable + predictable + routine = LPN. New, unstable, or teaching = RN.' },

{ id: 'moc5', cat: 'moc', type: 'mc', diff: 2, topic: 'Disaster triage',
  stem: 'During a mass casualty incident, the nurse uses START triage. A client is not walking, has a respiratory rate of 34/min, a palpable radial pulse, and follows commands. Which triage category should the nurse assign?',
  options: [
    'Green (minor)',
    'Yellow (delayed)',
    'Red (immediate)',
    'Black (expectant/deceased)'
  ],
  answer: 2,
  why: [
    'Green is for the "walking wounded." This client cannot walk.',
    'Yellow applies when RR is 30 or less, radial pulse is present, and the client follows commands.',
    'In START, a respiratory rate over 30/min alone makes the client Red (immediate).',
    'Black is for clients who do not breathe even after the airway is repositioned.'
  ],
  rationale: 'START uses <b>RPM: Respirations, Perfusion, Mental status</b>. RR over 30, absent radial pulse or capillary refill over 2 seconds, or inability to follow commands means Red.',
  tip: 'In disaster triage, do the greatest good for the greatest number. Treat those who will die without immediate care but can be saved.' },

{ id: 'moc6', cat: 'moc', type: 'mc', diff: 1, topic: 'Client rights',
  stem: 'A competent adult client who is a Jehovah’s Witness refuses a prescribed blood transfusion for a hemoglobin of 6.8 g/dL. Which action should the nurse take?',
  options: [
    'Explain that the transfusion is required because the hemoglobin is critically low',
    'Ask the client’s family to persuade the client to accept the transfusion',
    'Respect the client’s decision, notify the provider, and document the refusal',
    'Administer the transfusion because it is a life-threatening situation'
  ],
  answer: 2,
  why: [
    'A competent adult has the right to refuse treatment; pressuring the client violates autonomy.',
    'Using family to coerce the client violates autonomy and confidentiality.',
    'Correct. Respect autonomy, notify the provider so alternatives can be discussed (e.g., erythropoietin, iron, volume expanders), and document.',
    'Giving blood against a competent client’s refusal is battery.'
  ],
  rationale: '<b>Autonomy:</b> competent adults may refuse any treatment, even life-saving treatment. The nurse advocates, informs the provider, and documents.',
  tip: 'On ethics questions, the answer usually respects the competent client’s wishes and involves the provider.' },

/* ───────────── SAFETY & INFECTION CONTROL ───────────── */
{ id: 'sic1', cat: 'sic', type: 'mc', diff: 2, topic: 'C. difficile',
  stem: 'A client has <i>Clostridioides difficile</i> infection. Which action by the UAP requires the nurse to <b>intervene</b>?',
  options: [
    'Putting on a gown and gloves before entering the room',
    'Using a dedicated stethoscope that stays in the client’s room',
    'Cleaning the hands with alcohol-based hand rub after leaving the room',
    'Cleaning the bedside commode with a bleach-based disinfectant'
  ],
  answer: 2,
  why: [
    'Correct for contact precautions.',
    'Dedicated equipment prevents spread. This is correct.',
    'Alcohol does not kill <i>C. diff</i> spores. Hands must be washed with soap and water.',
    'Bleach-based (sporicidal) products are recommended for <i>C. diff</i>.'
  ],
  rationale: '<i>C. diff</i> needs <b>contact precautions</b> (contact-plus in many facilities), <b>soap-and-water handwashing</b>, and <b>bleach-based cleaning</b> because its spores resist alcohol.',
  tip: '"Requires intervention" means find the WRONG action.' },

{ id: 'sic2', cat: 'sic', type: 'sata', diff: 1, topic: 'Isolation precautions',
  stem: 'Which conditions require <b>airborne</b> precautions? <b>Select all that apply.</b>',
  options: ['Pulmonary tuberculosis', 'Influenza', 'Measles (rubeola)', 'MRSA wound infection', 'Varicella (chickenpox)', 'Pertussis'],
  answer: [0, 2, 4],
  why: [
    'Airborne: negative-pressure room and N95 respirator.',
    'Influenza is droplet precautions.',
    'Measles is airborne.',
    'MRSA is contact precautions.',
    'Varicella is airborne (plus contact until lesions crust).',
    'Pertussis is droplet precautions.'
  ],
  rationale: 'Airborne precautions are for <b>"MTV": Measles, TB, Varicella</b> (also disseminated zoster). Use a negative-pressure room, an N95 or PAPR, and keep the door closed.',
  tip: 'Memorize MTV for airborne. Droplet covers most "respiratory bugs" spread by coughing (flu, pertussis, mumps, meningococcus).' },

{ id: 'sic3', cat: 'sic', type: 'order', diff: 2, topic: 'PPE removal',
  stem: 'The nurse is leaving the room of a client on contact and droplet precautions. Place the steps for removing PPE in the correct order.',
  items: ['Remove gloves', 'Remove goggles or face shield', 'Remove gown', 'Remove mask', 'Perform hand hygiene'],
  rationale: 'CDC sequence: <b>Gloves → Goggles/face shield → Gown → Mask/respirator</b>, then hand hygiene. Remove the most contaminated items first, and remove the mask last, by its ties or straps, after leaving the room. (Donning order: gown → mask → goggles → gloves.)',
  tip: 'Removal is alphabetical: Gloves, Goggles, Gown, then Mask.' },

{ id: 'sic4', cat: 'sic', type: 'mc', diff: 2, topic: 'Restraints',
  stem: 'A client is in bilateral wrist restraints prescribed for safety. Which action by the nurse is <b>correct</b>?',
  options: [
    'Tie the restraints to the side rails so they can be adjusted easily',
    'Secure the restraints to the bed frame with a quick-release knot',
    'Check circulation and remove the restraints every 4 hours',
    'Obtain a PRN restraint prescription to use as needed'
  ],
  answer: 1,
  why: [
    'Raising or lowering the side rail can pull on the restraint and injure the client.',
    'Correct. Use the bed frame (which moves with the client) and a quick-release knot for emergencies.',
    'Restrained clients need frequent monitoring (commonly at least every 15 min to 2 hours per policy), with release for ROM and toileting at least every 2 hours.',
    'Restraint prescriptions can never be PRN. They must be time-limited and renewed.'
  ],
  rationale: 'Restraints are a last resort. Use the least restrictive option, never a PRN order, tie to the bed frame with a quick-release knot, keep two fingers of space under the restraint, monitor frequently, and document.',
  tip: 'Any answer containing "PRN restraints" is wrong.' },

{ id: 'sic5', cat: 'sic', type: 'mc', diff: 1, topic: 'Fire safety',
  stem: 'The nurse discovers a fire in a client’s room. Which action should the nurse take <b>first</b>?',
  options: ['Activate the fire alarm', 'Remove the client from immediate danger', 'Close the doors on the unit', 'Use the fire extinguisher'],
  answer: 1,
  why: ['This is the "A" in RACE, the second step.', 'This is the "R" in RACE: Rescue anyone in immediate danger first.', 'This is the "C" in RACE: Confine.', 'This is the "E" in RACE: Extinguish. Use the extinguisher with PASS (Pull, Aim, Squeeze, Sweep).'],
  rationale: '<b>RACE: Rescue, Alarm, Confine, Extinguish/Evacuate.</b> Clients in immediate danger come first.',
  tip: 'RACE then PASS.' },

{ id: 'sic6', cat: 'sic', type: 'mc', diff: 2, topic: 'Fall prevention',
  stem: 'An older adult client with dementia attempts to get out of bed repeatedly at night. Which intervention is <b>most appropriate</b>?',
  options: [
    'Raise all four side rails',
    'Apply a vest restraint at night',
    'Place the bed in the lowest position and activate the bed alarm',
    'Administer a sedative at bedtime'
  ],
  answer: 2,
  why: [
    'Four side rails count as a restraint and increase injury from climbing over them.',
    'Restraints are a last resort, not first-line, and increase agitation and injury.',
    'This is least restrictive and reduces injury risk. Combine it with hourly rounding and scheduled toileting.',
    'Sedatives increase fall risk and confusion in older adults.'
  ],
  rationale: 'Choose the <b>least restrictive</b> intervention first: low bed, bed or chair alarm, frequent rounding, toileting schedule, night light, and nonskid footwear.',
  tip: 'Least restrictive before restrictive, and nonpharmacologic before medication.' },

{ id: 'sic7', cat: 'sic', type: 'mc', diff: 1, topic: 'Needlestick injury',
  stem: 'A nurse sustains a needlestick from a used needle. What should the nurse do <b>first</b>?',
  options: [
    'Report the incident to employee health',
    'Wash the site with soap and water',
    'Squeeze the puncture site to make it bleed',
    'Ask the client to consent to HIV and hepatitis testing'
  ],
  answer: 1,
  why: ['Report promptly, but after washing.', 'Immediate first aid: wash with soap and water.', 'Squeezing or "milking" the wound is not recommended.', 'Follow-up testing is arranged per policy after first aid and reporting.'],
  rationale: 'After a needlestick: <b>wash with soap and water → report immediately → baseline testing and post-exposure prophylaxis</b> (ideally within 2 hours for HIV PEP).',
  tip: 'First aid comes before paperwork.' },

/* ───────────── HEALTH PROMOTION & MAINTENANCE ───────────── */
{ id: 'hpm1', cat: 'hpm', type: 'mc', diff: 2, topic: 'Postpartum',
  stem: 'Four hours after a vaginal birth, the nurse finds the client’s fundus firm, 1 cm above the umbilicus, and deviated to the right. What is the nurse’s <b>best</b> action?',
  options: ['Massage the fundus vigorously', 'Assist the client to empty her bladder', 'Notify the provider of possible hemorrhage', 'Document this as an expected finding'],
  answer: 1,
  why: [
    'The fundus is already firm, so massage is not indicated.',
    'A firm fundus that is high and deviated (usually to the right) indicates a full bladder. Voiding lets the uterus contract properly.',
    'The fundus is firm. Reassess after voiding.',
    'Deviation is not expected. A full bladder can lead to uterine atony and bleeding.'
  ],
  rationale: '<b>Boggy fundus → massage. Firm but displaced fundus → empty the bladder.</b> A distended bladder pushes the uterus up and to the side, which can lead to hemorrhage.',
  tip: 'Read every detail: "firm" changes the answer.' },

{ id: 'hpm2', cat: 'hpm', type: 'mc', diff: 1, topic: 'Prenatal danger signs',
  stem: 'A client at 32 weeks’ gestation calls the clinic. Which report requires the <b>most immediate</b> follow-up?',
  options: ['Swelling of the ankles at the end of the day', 'Heartburn after meals', 'A severe headache with blurred vision', 'Irregular, painless tightening of the abdomen'],
  answer: 2,
  why: ['Dependent edema is common in the third trimester.', 'Heartburn is common due to progesterone and uterine pressure.', 'This may indicate preeclampsia with severe features, which risks eclampsia and stroke.', 'These are likely Braxton Hicks contractions.'],
  rationale: '<b>Severe headache, visual changes, epigastric/RUQ pain, and sudden facial or hand edema</b> are warning signs of preeclampsia. Check BP and evaluate immediately.',
  tip: 'Separate normal pregnancy discomforts from danger signs.' },

{ id: 'hpm3', cat: 'hpm', type: 'sata', diff: 1, topic: 'Safe infant sleep',
  stem: 'The nurse teaches the parents of a newborn about reducing the risk of sudden infant death syndrome (SIDS). Which instructions should the nurse include? <b>Select all that apply.</b>',
  options: [
    'Place the infant on the back for every sleep',
    'Use a firm, flat mattress with a fitted sheet',
    'Place soft bumper pads around the crib',
    'Room-share without bed-sharing',
    'Offer a pacifier at nap time and bedtime',
    'Place the infant prone after feedings to prevent aspiration'
  ],
  answer: [0, 1, 3, 4],
  why: ['Supine sleep is the single most important measure.', 'A firm, flat surface is recommended.', 'Bumpers, pillows, and soft bedding increase suffocation risk.', 'Room-sharing (not bed-sharing) is recommended.', 'Pacifier use at sleep is associated with lower SIDS risk.', 'Supine sleep does not increase aspiration risk in healthy infants.'],
  rationale: 'Safe sleep: <b>back to sleep, firm flat surface, nothing soft in the crib, room-share, pacifier, no smoke exposure, avoid overheating</b>.',
  tip: '' },

{ id: 'hpm4', cat: 'hpm', type: 'matrix', diff: 2, topic: 'Fetal monitoring',
  stem: 'The nurse reviews the fetal heart rate (FHR) tracing of a client in active labor. For each finding, indicate whether it is <b>reassuring</b> or <b>requires intervention</b>.',
  cols: ['Reassuring', 'Requires intervention'],
  rows: [
    { text: 'Baseline FHR 135/min', answer: 0 },
    { text: 'Moderate variability (6–25/min)', answer: 0 },
    { text: 'Late decelerations with each contraction', answer: 1 },
    { text: 'Early decelerations that mirror contractions', answer: 0 },
    { text: 'Minimal variability for 60 minutes', answer: 1 },
    { text: 'Accelerations of 15/min lasting 15 seconds', answer: 0 }
  ],
  rationale: 'Normal baseline is 110–160/min. Moderate variability and accelerations are reassuring. <b>VEAL CHOP:</b> <b>V</b>ariable = <b>C</b>ord compression, <b>E</b>arly = <b>H</b>ead compression (benign), <b>A</b>ccelerations = <b>O</b>K, <b>L</b>ate = <b>P</b>lacental insufficiency. For late decels: turn to the left side, stop oxytocin, give an IV fluid bolus, apply O2 if prescribed, and notify the provider.',
  tip: 'VEAL CHOP is worth memorizing.' },

{ id: 'hpm5', cat: 'hpm', type: 'mc', diff: 2, topic: 'Rh immune globulin',
  stem: 'Which postpartum client should the nurse expect to receive Rho(D) immune globulin?',
  options: [
    'Rh-positive mother, Rh-negative newborn',
    'Rh-negative mother, Rh-positive newborn, negative indirect Coombs test',
    'Rh-negative mother, Rh-negative newborn',
    'Rh-negative mother, Rh-positive newborn, positive indirect Coombs test'
  ],
  answer: 1,
  why: ['An Rh-positive mother cannot become sensitized to Rh antigen.', 'Correct. She is not yet sensitized (negative Coombs), and the newborn’s Rh-positive cells could sensitize her.', 'There is no Rh-positive blood exposure, so no sensitization risk.', 'She is already sensitized. RhoGAM will not help.'],
  rationale: 'Give Rho(D) immune globulin to an <b>Rh-negative, unsensitized (Coombs-negative) mother</b> at 28 weeks and within <b>72 hours</b> after birth of an Rh-positive infant. It is also given after miscarriage, amniocentesis, or abdominal trauma.',
  tip: '' },

{ id: 'hpm6', cat: 'hpm', type: 'mc', diff: 1, topic: 'Growth & development',
  stem: 'Which toy is <b>most appropriate</b> for a 6-month-old infant?',
  options: ['Crayons and a coloring book', 'A push-pull toy', 'A large, brightly colored rattle', 'A simple board game'],
  answer: 2,
  why: ['Crayons suit toddlers and preschoolers, and small objects are a choking risk.', 'Push-pull toys suit toddlers who are walking (about 12–18 months).', 'Good for grasping, hand-to-mouth exploration, and visual and auditory stimulation.', 'Board games suit preschool and school-age children.'],
  rationale: 'Infants learn by <b>sensorimotor</b> exploration (Piaget). Choose large, safe toys that stimulate the senses: rattles, mobiles, soft blocks, and mirrors.',
  tip: '' },

{ id: 'hpm7', cat: 'hpm', type: 'mc', diff: 1, topic: 'Screening',
  stem: 'A 46-year-old client with no personal or family history of colorectal cancer asks when to begin screening. Which response by the nurse is <b>most accurate</b>?',
  options: ['"Screening begins at age 50."', '"Screening is recommended starting now, at age 45."', '"You only need screening if you have symptoms."', '"Screening starts at 60 for people with average risk."'],
  answer: 1,
  why: ['This is outdated guidance.', 'Current USPSTF guidance recommends screening average-risk adults starting at age 45.', 'Screening is for people WITHOUT symptoms. Symptoms require diagnostic testing.', 'Incorrect.'],
  rationale: 'Average-risk adults begin colorectal cancer screening at <b>45</b>: colonoscopy every 10 years, or stool-based tests at shorter intervals.',
  tip: '' },

/* ───────────── PSYCHOSOCIAL INTEGRITY ───────────── */
{ id: 'psy1', cat: 'psy', type: 'mc', diff: 1, topic: 'Suicide assessment',
  stem: 'A client with major depressive disorder says, "I don’t see the point of anything anymore." Which response by the nurse is <b>best</b>?',
  options: ['"Things will look better once your medication starts working."', '"Are you thinking about killing yourself?"', '"Why do you feel that way?"', '"Let’s talk about the things you have to live for."'],
  answer: 1,
  why: ['False reassurance dismisses the client’s feelings.', 'Asking directly about suicide is safe and necessary. It does not "put the idea" in the client’s head.', '"Why" questions make clients defensive.', 'This changes the subject before assessing risk.'],
  rationale: 'When a client hints at hopelessness, <b>assess for suicide directly</b>: ask about ideation, then a plan, the means, and the timeline.',
  tip: 'Avoid "why" questions and false reassurance. Safety assessment comes first.' },

{ id: 'psy2', cat: 'psy', type: 'mc', diff: 2, topic: 'Alcohol withdrawal',
  stem: 'A client’s last drink of alcohol was 2 days ago. The client is now diaphoretic and tremulous, sees insects on the wall, and has HR 124/min and temperature 38.4 °C (101.1 °F). Which prescribed intervention should the nurse implement <b>first</b>?',
  options: ['Administer thiamine 100 mg IM', 'Administer lorazepam IV', 'Encourage oral fluids', 'Place the client in a quiet, dimly lit room'],
  answer: 1,
  why: ['Thiamine prevents Wernicke encephalopathy and is important, but it does not treat acute withdrawal.', 'Benzodiazepines are the first-line treatment for alcohol withdrawal and prevent seizures and progression of delirium tremens.', 'Hydration is supportive, not the priority.', 'Reducing stimulation helps, but medication addresses the life-threatening process. (Dim lighting can also worsen visual hallucinations; moderate lighting is preferred.)'],
  rationale: '<b>Alcohol withdrawal timeline:</b> symptoms begin 6–24 hours after the last drink, seizures can occur at 12–48 hours, and delirium tremens occurs at 48–72 hours. Give benzodiazepines (lorazepam, chlordiazepoxide), use seizure precautions, and give thiamine, folate, and fluids.',
  tip: 'Pick the intervention that treats the physiologic, life-threatening problem.' },

{ id: 'psy3', cat: 'psy', type: 'mc', diff: 1, topic: 'Hallucinations',
  stem: 'A client with schizophrenia says, "The voices are telling me I’m worthless." Which response by the nurse is <b>most therapeutic</b>?',
  options: ['"Those voices aren’t real. Try to ignore them."', '"What else are the voices telling you?"', '"I don’t hear the voices, but I can see you’re upset. Are they telling you to hurt yourself?"', '"Let’s go play cards to take your mind off it."'],
  answer: 2,
  why: ['This dismisses the client’s experience, which feels real to them.', 'This encourages focus on the hallucination without addressing safety.', 'This presents reality, acknowledges feelings, and assesses for command hallucinations (a safety risk).', 'Distraction can help later, but it misses the safety assessment.'],
  rationale: 'For hallucinations: <b>don’t argue, present reality, acknowledge feelings, and assess for command hallucinations</b>.',
  tip: '' },

{ id: 'psy4', cat: 'psy', type: 'sata', diff: 2, topic: 'Suicide warning signs',
  stem: 'Which client behaviors should the nurse recognize as warning signs of suicide risk? <b>Select all that apply.</b>',
  options: ['Giving away valued possessions', 'Sudden calmness after a period of severe depression', 'Asking to attend group therapy', 'Saying, "Everyone would be better off without me."', 'Writing a will unexpectedly', 'Requesting a snack at bedtime'],
  answer: [0, 1, 3, 4],
  why: ['A classic warning sign of final arrangements.', 'Sudden calm or improved mood may mean the client has decided on a plan. Risk can rise as energy returns with antidepressants.', 'Seeking help is a protective behavior.', 'Expressing being a burden is a strong risk indicator.', 'Putting affairs in order is a warning sign.', 'This is a normal request.'],
  rationale: 'Warning signs include <b>giving things away, final arrangements, talk of being a burden, sudden mood lift, withdrawal, and acquiring means</b>.',
  tip: '' },

{ id: 'psy5', cat: 'psy', type: 'mc', diff: 2, topic: 'Eating disorders',
  stem: 'The nurse is caring for an adolescent with anorexia nervosa who was admitted for refeeding. Which finding requires <b>immediate</b> action?',
  options: ['Weight 82% of expected body weight', 'Lanugo on the arms and back', 'Serum potassium 2.8 mEq/L', 'Amenorrhea for 4 months'],
  answer: 2,
  why: ['This is low but expected on admission.', 'Lanugo is an expected finding with starvation.', 'Hypokalemia can cause fatal dysrhythmias. Refeeding can also drop potassium and phosphate further.', 'Amenorrhea is expected with anorexia.'],
  rationale: 'Physiologic stability comes first: <b>electrolytes (K, Phos, Mg), cardiac rhythm, and vital signs</b>. Watch for <b>refeeding syndrome</b> (hypophosphatemia) during the first days of nutrition.',
  tip: 'Many findings are "expected for the disease." Find the one that is dangerous.' },

{ id: 'psy6', cat: 'psy', type: 'mc', diff: 1, topic: 'De-escalation',
  stem: 'A client on the mental health unit is pacing, clenching fists, and shouting at staff. What should the nurse do <b>first</b>?',
  options: ['Call security to place the client in seclusion', 'Use a calm voice to acknowledge the client’s anger and offer choices', 'Administer a PRN antipsychotic IM', 'Apply four-point restraints'],
  answer: 1,
  why: ['Seclusion is used only after less restrictive measures fail.', 'Verbal de-escalation is the least restrictive first step.', 'Medication follows de-escalation attempts unless there is imminent danger.', 'Restraints are a last resort.'],
  rationale: 'Escalation ladder: <b>verbal de-escalation → PRN oral medication → seclusion or chemical restraint → physical restraint</b>. Keep a safe distance and an exit path.',
  tip: '' },

/* ───────────── BASIC CARE & COMFORT ───────────── */
{ id: 'bcc1', cat: 'bcc', type: 'mc', diff: 1, topic: 'Enteral feeding',
  stem: 'A client is receiving continuous enteral feedings through a nasogastric tube. Which action is <b>most</b> important to prevent aspiration?',
  options: ['Flush the tube with 30 mL of water every 4 hours', 'Keep the head of the bed elevated at least 30 degrees', 'Change the feeding bag every 24 hours', 'Check the client’s weight daily'],
  answer: 1,
  why: ['This maintains patency but does not prevent aspiration.', 'Keeping the HOB at 30–45° is the key aspiration-prevention measure.', 'This is infection control, not aspiration prevention.', 'This monitors nutrition status.'],
  rationale: 'Keep the <b>HOB at 30–45°</b> during feeding and for 30–60 minutes after intermittent feeds. Verify placement with x-ray initially, then by pH and marking.',
  tip: '' },

{ id: 'bcc2', cat: 'bcc', type: 'mc', diff: 2, topic: 'Pressure injury staging',
  stem: 'The nurse assesses a sacral wound with full-thickness skin loss. Subcutaneous fat is visible, but bone, tendon, and muscle are not. How should the nurse document this pressure injury?',
  options: ['Stage 1', 'Stage 2', 'Stage 3', 'Stage 4'],
  answer: 2,
  why: ['Stage 1 is intact skin with non-blanchable redness.', 'Stage 2 is partial-thickness loss with exposed dermis (shallow, pink-red, or a blister).', 'Stage 3 is full-thickness loss with visible fat; slough or eschar may be present.', 'Stage 4 has exposed bone, tendon, muscle, or cartilage.'],
  rationale: 'Fat visible = Stage 3. Bone, tendon, or muscle visible = Stage 4. Base obscured by slough or eschar = <b>unstageable</b>. Purple or maroon intact skin = <b>deep tissue injury</b>.',
  tip: '' },

{ id: 'bcc3', cat: 'bcc', type: 'mc', diff: 1, topic: 'Crutches',
  stem: 'Which statement by a client learning to use axillary crutches indicates <b>correct</b> understanding?',
  options: ['"I will rest my armpits on the crutch pads when I stand."', '"I will bear my weight on my hands."', '"The crutch pads should touch my armpits."', '"I will look down at my feet while walking."'],
  answer: 1,
  why: ['Pressure on the axillae can cause brachial nerve damage ("crutch palsy").', 'Correct. Weight is borne on the hands, with elbows flexed 20–30°.', 'There should be 2–3 finger-widths (about 5 cm) between the axilla and the pad.', 'The client should look ahead to maintain balance.'],
  rationale: 'Crutch fit: <b>2–3 finger-widths below the axilla, elbows flexed 20–30°, weight on the hands</b>. On stairs: "up with the good, down with the bad."',
  tip: '' },

{ id: 'bcc4', cat: 'bcc', type: 'mc', diff: 1, topic: 'Urinary catheter',
  stem: 'A client with an indwelling urinary catheter has had no urine output for 2 hours. What should the nurse do <b>first</b>?',
  options: ['Notify the provider', 'Irrigate the catheter', 'Check the tubing for kinks or obstruction', 'Increase the IV fluid rate'],
  answer: 2,
  why: ['Assess for a simple cause before calling.', 'Irrigation requires a prescription and is not the first step.', 'Assess first. A kinked tube or dependent loop is the most common cause.', 'This requires a prescription and the problem has not been assessed.'],
  rationale: 'Use the <b>nursing process</b>: assess equipment and the client (bladder distention, tubing) before intervening or calling.',
  tip: 'When an answer says "check" or "assess" and nothing is life-threatening, it is often first.' },

{ id: 'bcc5', cat: 'bcc', type: 'sata', diff: 2, topic: 'Dysphagia',
  stem: 'A client with dysphagia after a stroke is eating lunch. Which actions help prevent aspiration? <b>Select all that apply.</b>',
  options: ['Position the client upright at 90 degrees', 'Instruct the client to tuck the chin when swallowing', 'Provide thin liquids through a straw', 'Offer thickened liquids as recommended by speech therapy', 'Check the mouth for pocketed food after meals', 'Have the client lie flat for 30 minutes after eating'],
  answer: [0, 1, 3, 4],
  why: ['An upright position uses gravity and protects the airway.', 'A chin tuck helps close the airway during swallowing.', 'Thin liquids and straws increase aspiration risk.', 'Thickened liquids are easier to control.', 'Clients often pocket food on the affected side.', 'Keep the client upright 30–60 minutes after eating.'],
  rationale: 'Dysphagia care: <b>upright, chin tuck, small bites, thickened liquids per SLP, no straws, check for pocketing, stay upright after meals</b>.',
  tip: '' },

{ id: 'bcc6', cat: 'bcc', type: 'mc', diff: 1, topic: 'Sodium-restricted diet',
  stem: 'Which meal choice by a client with heart failure on a 2-g sodium diet indicates <b>understanding</b> of the diet?',
  options: ['Canned chicken noodle soup with crackers', 'Ham and cheese sandwich with a dill pickle', 'Grilled fresh chicken breast with steamed vegetables and rice', 'Frozen pepperoni pizza'],
  answer: 2,
  why: ['Canned soups are very high in sodium.', 'Processed meats, cheese, and pickles are high in sodium.', 'Fresh, unprocessed foods are lowest in sodium.', 'Frozen and processed foods are high in sodium.'],
  rationale: 'High-sodium foods: <b>canned, processed, cured, pickled, and frozen meals, plus fast food and condiments</b> (soy sauce, ketchup). Fresh is best.',
  tip: '' },

/* ───────────── PHARMACOLOGICAL & PARENTERAL ───────────── */
{ id: 'ph1', cat: 'pharm', type: 'mc', diff: 1, topic: 'Digoxin',
  stem: 'Before giving digoxin 0.25 mg PO, the nurse finds an apical pulse of 56/min. The client reports nausea and "yellowish halos" around lights. What should the nurse do?',
  options: ['Give the dose and recheck the pulse in 1 hour', 'Hold the dose, notify the provider, and anticipate a digoxin level and potassium level', 'Give half the dose', 'Give the dose with food to reduce nausea'],
  answer: 1,
  why: ['The findings suggest toxicity. Giving the dose could be dangerous.', 'Correct. Bradycardia plus GI and visual changes suggest digoxin toxicity. Hypokalemia increases toxicity risk.', 'Nurses do not change doses without a prescription.', 'This ignores signs of toxicity.'],
  rationale: 'Digoxin: <b>check the apical pulse for 1 full minute; hold if under 60 (adult)</b>. Toxicity signs: anorexia, N/V, visual changes (yellow-green halos), and dysrhythmias. Therapeutic level is about 0.5–2.0 ng/mL. Antidote: digoxin immune fab.',
  tip: '' },

{ id: 'ph2', cat: 'pharm', type: 'mc', diff: 2, topic: 'Lithium',
  stem: 'A client taking lithium carbonate has a serum lithium level of 1.9 mEq/L, diarrhea, and a coarse hand tremor. What is the nurse’s <b>priority</b> action?',
  options: ['Give the next dose and encourage fluids', 'Hold the medication and notify the provider', 'Restrict sodium intake', 'Document these as expected side effects'],
  answer: 1,
  why: ['The level is toxic, so the dose should not be given.', 'Correct. A level above 1.5 mEq/L with GI symptoms and coarse tremor indicates toxicity.', 'Low sodium INCREASES lithium retention and toxicity. Clients need normal sodium and 2–3 L of fluid per day.', 'A FINE tremor can be expected; a coarse tremor plus GI symptoms is toxicity.'],
  rationale: 'Lithium therapeutic range is about <b>0.6–1.2 mEq/L</b>. Toxicity begins around 1.5. Teach consistent sodium and fluid intake, and avoid NSAIDs and diuretics, which raise levels.',
  tip: '' },

{ id: 'ph3', cat: 'pharm', type: 'mc', diff: 1, topic: 'Anticoagulant antidotes',
  stem: 'A client taking warfarin has an INR of 6.2 and bleeding gums. Which medication should the nurse anticipate having available?',
  options: ['Protamine sulfate', 'Vitamin K (phytonadione)', 'Naloxone', 'Flumazenil'],
  answer: 1,
  why: ['Protamine reverses heparin.', 'Vitamin K reverses warfarin. Severe bleeding may also need prothrombin complex concentrate (PCC) or plasma.', 'Naloxone reverses opioids.', 'Flumazenil reverses benzodiazepines.'],
  rationale: 'Warfarin: monitor <b>INR (therapeutic 2–3</b> for most indications); antidote is <b>vitamin K</b>. Heparin: monitor <b>aPTT</b>; antidote is <b>protamine</b>.',
  tip: 'Remember: W = warfarin, its partner is K (vitamin K). H = heparin, its partner is P (protamine).' },

{ id: 'ph4', cat: 'pharm', type: 'sata', diff: 2, topic: 'Insulin',
  stem: 'Which statements about insulin administration are <b>correct</b>? <b>Select all that apply.</b>',
  options: ['Draw up regular (clear) insulin before NPH (cloudy) insulin when mixing', 'Insulin glargine should not be mixed with other insulins', 'Insulin lispro is given within 15 minutes of a meal', 'Shake the NPH vial vigorously before drawing it up', 'Insulin glargine peaks 2–4 hours after injection', 'Regular insulin is the insulin used for continuous IV infusions (e.g., in DKA)'],
  answer: [0, 1, 2, 5],
  why: ['"Clear before cloudy" prevents contaminating the regular vial with NPH.', 'Glargine must not be mixed. It is given alone.', 'Rapid-acting insulin starts in about 15 minutes, so give it with meals.', 'Roll NPH gently. Shaking causes bubbles and inaccurate doses.', 'Glargine is a long-acting basal insulin with no pronounced peak.', 'Regular insulin is the standard insulin for IV infusions (e.g., DKA). Rapid-acting analogs are given subcutaneously in routine practice.'],
  rationale: 'Rapid (lispro, aspart): onset about 15 min, peak about 1 hour. Short (regular): onset 30–60 min, peak 2–3 hours, <b>IV-capable</b>. Intermediate (NPH): peak 4–12 hours. Long (glargine, detemir): no peak.',
  tip: 'Hypoglycemia risk is greatest at the insulin’s PEAK.' },

{ id: 'ph5', cat: 'pharm', type: 'mc', diff: 1, topic: 'ACE inhibitors',
  stem: 'A client started lisinopril 3 days ago. Which report requires the nurse’s <b>immediate</b> action?',
  options: ['A dry, nagging cough', 'Dizziness when standing up quickly', 'Swelling of the lips and tongue', 'A mild headache'],
  answer: 2,
  why: ['A dry cough is a common side effect. Report it, but it is not an emergency.', 'Orthostatic hypotension: teach the client to rise slowly.', 'Angioedema is an airway emergency. Stop the drug and get emergency care.', 'A mild headache is a common side effect.'],
  rationale: 'ACE inhibitors (<b>-pril</b>): watch for dry cough, <b>angioedema</b>, hyperkalemia, first-dose hypotension, and renal effects. They are contraindicated in pregnancy.',
  tip: 'Airway threats (angioedema, anaphylaxis) beat all other side effects.' },

{ id: 'ph6', cat: 'pharm', type: 'mc', diff: 2, topic: 'Vancomycin',
  stem: 'Ten minutes into an IV vancomycin infusion, a client develops flushing and a red rash on the face, neck, and upper chest. What should the nurse do <b>first</b>?',
  options: ['Stop the infusion', 'Administer epinephrine IM', 'Increase the infusion rate to finish quickly', 'Document the expected reaction and continue'],
  answer: 0,
  why: ['Correct. This is vancomycin infusion reaction ("red man syndrome"). Stop the infusion, notify the provider, give an antihistamine if prescribed, and restart at a slower rate.', 'Epinephrine is for anaphylaxis (airway, hypotension). The findings here are flushing only.', 'A faster rate worsens the reaction, which is rate-related.', 'The infusion should not continue at the same rate.'],
  rationale: 'Infuse vancomycin <b>over at least 60 minutes</b>. Monitor trough levels, kidney function (nephrotoxic), and hearing (ototoxic).',
  tip: '' },

{ id: 'ph7', cat: 'pharm', type: 'cloze', diff: 2, topic: 'IV potassium',
  stem: 'Complete the statement about intravenous potassium chloride.',
  text: 'IV potassium chloride must never be given by {{0}}. Through a peripheral line, the rate generally should not exceed {{1}}. Before giving it, the nurse should confirm adequate {{2}}.',
  blanks: [
    { options: ['IV push', 'infusion pump', 'diluted infusion'], answer: 0 },
    { options: ['10 mEq/hr', '40 mEq/hr', '60 mEq/hr'], answer: 0 },
    { options: ['urine output', 'blood glucose', 'oxygen saturation'], answer: 0 }
  ],
  rationale: 'IV push potassium can cause <b>fatal cardiac arrest</b>. Always dilute it and use a pump: about 10 mEq/hr peripherally (higher rates only via central line with cardiac monitoring, per policy). Potassium is excreted by the kidneys, so confirm urine output of at least 30 mL/hr first.',
  tip: '' },

{ id: 'ph8', cat: 'pharm', type: 'mc', diff: 1, topic: 'Opioid overdose',
  stem: 'A postoperative client receiving IV morphine is difficult to arouse, has a respiratory rate of 7/min, and has pinpoint pupils. Which medication should the nurse prepare to administer?',
  options: ['Flumazenil', 'Naloxone', 'Atropine', 'Acetylcysteine'],
  answer: 1,
  why: ['Flumazenil reverses benzodiazepines.', 'Naloxone reverses opioid respiratory depression. Its duration may be shorter than the opioid’s, so monitor for recurrence.', 'Atropine treats bradycardia and organophosphate poisoning.', 'Acetylcysteine is the antidote for acetaminophen.'],
  rationale: 'Opioid toxicity triad: <b>decreased LOC, respiratory depression, pinpoint pupils</b>. Stimulate the client, support the airway and ventilation, and give naloxone.',
  tip: '' },

{ id: 'ph9', cat: 'pharm', type: 'mc', diff: 2, topic: 'Dosage calculation',
  stem: 'Heparin is prescribed at 1,000 units/hour. The bag contains 25,000 units of heparin in 250 mL of D5W. At what rate should the nurse set the pump?',
  options: ['5 mL/hr', '10 mL/hr', '25 mL/hr', '100 mL/hr'],
  answer: 1,
  why: ['Incorrect.', 'Correct. 25,000 units ÷ 250 mL = 100 units/mL, and 1,000 ÷ 100 = 10 mL/hr.', 'Incorrect.', 'Incorrect.'],
  rationale: 'Find the concentration first: <b>units ÷ mL = units/mL</b>. Then divide the dose per hour by the concentration.',
  tip: 'Always write the units in every step. Units catch mistakes.' },

{ id: 'ph10', cat: 'pharm', type: 'mc', diff: 1, topic: 'Loop diuretics',
  stem: 'Before administering furosemide 40 mg IV, the nurse reviews the client’s labs. Which result should be reported before giving the medication?',
  options: ['Sodium 138 mEq/L', 'Potassium 3.1 mEq/L', 'Glucose 104 mg/dL', 'Calcium 9.4 mg/dL'],
  answer: 1,
  why: ['Normal (135–145).', 'Low (normal 3.5–5.0). Furosemide wastes potassium and would worsen the hypokalemia, raising dysrhythmia risk.', 'Near normal.', 'Normal (9.0–10.5).'],
  rationale: 'Loop diuretics cause <b>hypokalemia</b>, hyponatremia, dehydration, hypotension, and ototoxicity (with rapid IV push). Monitor K, BP, I&O, and daily weights.',
  tip: '' },

{ id: 'ph11', cat: 'pharm', type: 'mc', diff: 1, topic: 'Levothyroxine',
  stem: 'Which instruction should the nurse give a client starting levothyroxine?',
  options: ['"Take it at bedtime with a snack."', '"Take it in the morning on an empty stomach, 30–60 minutes before breakfast."', '"Take it with your calcium supplement."', '"Stop taking it once you feel better."'],
  answer: 1,
  why: ['Food decreases absorption.', 'Correct. Take it consistently on an empty stomach.', 'Calcium, iron, and antacids decrease absorption. Separate them by 4 hours.', 'Therapy is usually lifelong.'],
  rationale: 'Levothyroxine: empty stomach in the morning, lifelong use. Overdose causes <b>hyperthyroid signs</b> such as tachycardia, palpitations, heat intolerance, and insomnia.',
  tip: '' },

{ id: 'ph12', cat: 'pharm', type: 'mc', diff: 2, topic: 'Metformin & contrast',
  stem: 'A client who takes metformin is scheduled for a CT scan with IV iodinated contrast. What should the nurse anticipate?',
  options: ['Double the metformin dose the day of the scan', 'Withhold metformin at the time of the procedure and for 48 hours after, until kidney function is confirmed', 'Give metformin with the contrast to prevent hyperglycemia', 'No change is needed'],
  answer: 1,
  why: ['Never adjust doses without a prescription, and this is unsafe.', 'Correct. Contrast can cause acute kidney injury, metformin then accumulates, and lactic acidosis can result.', 'Unsafe.', 'This ignores the risk of lactic acidosis.'],
  rationale: 'Metformin: risk of <b>lactic acidosis</b>. Hold it around iodinated contrast and resume after renal function is rechecked (commonly 48 hours). It rarely causes hypoglycemia on its own.',
  tip: '' },

/* ───────────── REDUCTION OF RISK POTENTIAL ───────────── */
{ id: 'rrp1', cat: 'rrp', type: 'mc', diff: 1, topic: 'Critical labs',
  stem: 'Which laboratory result should the nurse report to the provider <b>immediately</b>?',
  options: ['Sodium 138 mEq/L', 'Potassium 6.2 mEq/L', 'Fasting glucose 96 mg/dL', 'BUN 18 mg/dL'],
  answer: 1,
  why: ['Normal (135–145 mEq/L).', 'Hyperkalemia (normal 3.5–5.0) can cause peaked T waves and fatal dysrhythmias.', 'Normal (70–99 mg/dL).', 'Normal (10–20 mg/dL).'],
  rationale: 'Potassium is the electrolyte most likely to <b>kill quickly</b> through cardiac effects. Know your normal ranges cold.',
  tip: '' },

{ id: 'rrp2', cat: 'rrp', type: 'mc', diff: 2, topic: 'Cardiac catheterization',
  stem: 'One hour after a cardiac catheterization through the right femoral artery, which finding requires the nurse’s <b>immediate</b> action?',
  options: ['The client reports needing to urinate', 'The right foot is cool and pale with a weak pedal pulse', 'The client asks for something to eat', 'BP 128/78 mmHg'],
  answer: 1,
  why: ['Contrast is a diuretic, so this is expected. Assist with a urinal or bedpan.', 'These are signs of arterial occlusion (thrombus or embolus) or hematoma compromising circulation. Notify the provider immediately.', 'Expected. Encourage fluids to flush the contrast.', 'Stable.'],
  rationale: 'After cardiac catheterization: <b>keep the leg straight, check the site for bleeding or hematoma, and check distal pulses, color, temperature, and sensation</b> frequently. Watch for retroperitoneal bleeding (back or flank pain, hypotension).',
  tip: '' },

{ id: 'rrp3', cat: 'rrp', type: 'matrix', diff: 2, topic: 'Thyroidectomy',
  stem: 'The nurse is caring for a client 12 hours after a total thyroidectomy. For each finding, indicate whether it is <b>expected</b> or <b>requires follow-up</b>.',
  cols: ['Expected', 'Requires follow-up'],
  rows: [
    { text: 'Mild hoarseness', answer: 0 },
    { text: 'Tingling of the fingers and around the mouth', answer: 1 },
    { text: 'High-pitched sound on inspiration (stridor)', answer: 1 },
    { text: 'Discomfort with swallowing', answer: 0 },
    { text: 'Positive Chvostek sign', answer: 1 }
  ],
  rationale: 'Mild hoarseness and sore throat (from swelling and the endotracheal tube) are expected. <b>Tingling and a positive Chvostek or Trousseau sign mean hypocalcemia</b>. Keep IV calcium gluconate available. <b>Stridor means airway obstruction</b>, an emergency. Keep a tracheostomy tray at the bedside.',
  tip: '' },

{ id: 'rrp4', cat: 'rrp', type: 'mc', diff: 2, topic: 'Chest tubes',
  stem: 'A client’s chest tube becomes disconnected from the drainage system. What should the nurse do <b>first</b>?',
  options: ['Clamp the chest tube close to the chest wall', 'Submerge the end of the chest tube in a bottle of sterile water (about 2 cm)', 'Call the provider', 'Remove the chest tube'],
  answer: 1,
  why: ['Clamping can cause a tension pneumothorax and is generally not recommended.', 'This creates a temporary water seal and prevents air from entering the pleural space.', 'Do this after restoring the seal.', 'Never remove it.'],
  rationale: 'Chest tubes: <b>tidaling</b> in the water-seal chamber is normal. <b>Continuous bubbling</b> in the water-seal chamber means an air leak. If the tube is pulled out, cover the site with sterile occlusive gauze taped on 3 sides.',
  tip: '' },

{ id: 'rrp5', cat: 'rrp', type: 'mc', diff: 1, topic: 'Blood transfusion',
  stem: 'Fifteen minutes into a blood transfusion, the client reports chills and low back pain. Temperature has risen from 37 °C to 38.3 °C. What is the nurse’s <b>first</b> action?',
  options: ['Slow the transfusion rate', 'Stop the transfusion and keep the IV open with 0.9% saline using new tubing', 'Give acetaminophen and continue the transfusion', 'Notify the blood bank'],
  answer: 1,
  why: ['Any suspected reaction means STOP, not slow.', 'Correct. Stop the transfusion immediately and maintain IV access with normal saline through new tubing.', 'Continuing could be fatal (possible acute hemolytic reaction).', 'This is done after stopping and stabilizing.'],
  rationale: 'Transfusion reaction steps: <b>stop → saline via new tubing → stay with the client and assess → notify provider and blood bank → return the bag and tubing → send blood and urine samples</b>. Use only 0.9% NaCl with blood, and complete transfusion within 4 hours.',
  tip: '' },

{ id: 'rrp6', cat: 'rrp', type: 'mc', diff: 2, topic: 'ABGs',
  stem: 'A client’s arterial blood gas shows pH 7.31, PaCO2 52 mmHg, and HCO3 25 mEq/L. How should the nurse interpret these results?',
  options: ['Respiratory acidosis, uncompensated', 'Metabolic acidosis, uncompensated', 'Respiratory alkalosis, partially compensated', 'Metabolic acidosis, partially compensated'],
  answer: 0,
  why: ['Correct. pH is low (acidosis), PaCO2 is high (respiratory cause), and HCO3 is normal (no compensation).', 'Metabolic acidosis would have a low HCO3.', 'The pH is acidotic, not alkalotic.', 'HCO3 is normal, so the cause is not metabolic.'],
  rationale: '<b>ROME: Respiratory Opposite, Metabolic Equal.</b> Normals: pH 7.35–7.45, PaCO2 35–45, HCO3 22–26. If the other value is abnormal in the compensating direction, there is partial compensation. If pH is normal, compensation is full.',
  tip: '' },

{ id: 'rrp7', cat: 'rrp', type: 'mc', diff: 1, topic: 'Paracentesis',
  stem: 'Which action should the nurse take <b>immediately before</b> a paracentesis?',
  options: ['Keep the client NPO for 12 hours', 'Have the client empty the bladder', 'Place the client in a prone position', 'Administer a cleansing enema'],
  answer: 1,
  why: ['Prolonged NPO is not usually required.', 'Correct. An empty bladder reduces the risk of puncturing it.', 'The client sits upright or in high Fowler’s position.', 'Not indicated.'],
  rationale: 'Paracentesis: void first, sit upright, measure weight and abdominal girth before and after, and watch for <b>hypotension and hypovolemia</b> after large-volume removal (albumin may be given).',
  tip: '' },

{ id: 'rrp8', cat: 'rrp', type: 'highlight', diff: 3, topic: 'Postoperative complications',
  stem: 'The nurse reviews the nurse’s note for a client on postoperative day 1 after open abdominal surgery. <b>Click to highlight the findings that require follow-up.</b>',
  segments: [
    'Incision edges approximated with a small amount of serosanguineous drainage.',
    'Reports pain 4/10 after oxycodone.',
    'Right calf is warm, swollen, and tender to touch.',
    'Heart rate 88/min.',
    'Bowel sounds hypoactive in all four quadrants.',
    'Urine output 40 mL/hr.',
    'Newly restless, with SpO2 89% on room air.'
  ],
  answer: [2, 6],
  rationale: 'Calf warmth, swelling, and tenderness suggest <b>DVT</b>. New restlessness with hypoxemia may mean a <b>pulmonary embolism</b> or other respiratory compromise. Serosanguineous drainage, controlled pain, hypoactive bowel sounds on POD 1, and urine output of at least 30 mL/hr are expected.',
  tip: 'On highlight items, judge each finding by itself: is it expected for THIS client at THIS point in time?' },

/* ───────────── PHYSIOLOGICAL ADAPTATION ───────────── */
{ id: 'pa1', cat: 'pa', type: 'mc', diff: 2, topic: 'DKA',
  stem: 'A client is admitted with diabetic ketoacidosis (glucose 560 mg/dL, pH 7.18, Kussmaul respirations). Which prescription should the nurse implement <b>first</b>?',
  options: ['0.9% sodium chloride IV bolus', 'Regular insulin IV infusion', 'Potassium chloride IV', 'Sodium bicarbonate IV'],
  answer: 0,
  why: ['Correct. Severe dehydration is the first problem to correct, so isotonic fluids come first.', 'Insulin is started after fluids are running and potassium is confirmed to be at least 3.3 mEq/L.', 'Potassium is replaced based on levels, but fluids come first.', 'Bicarbonate is reserved for severe acidosis (pH below about 6.9).'],
  rationale: 'DKA order: <b>fluids → check K → insulin → K replacement as needed</b>. Insulin drives K into the cells, so watch for hypokalemia. Add dextrose to the IV fluids when glucose falls to about 200–250 mg/dL.',
  tip: '' },

{ id: 'pa2', cat: 'pa', type: 'mc', diff: 1, topic: 'Hypoglycemia',
  stem: 'A client with diabetes is shaky, diaphoretic, and alert, with a blood glucose of 58 mg/dL. What should the nurse do <b>first</b>?',
  options: ['Give 1 mg glucagon IM', 'Give 4 oz (120 mL) of fruit juice', 'Give a peanut butter sandwich', 'Recheck the glucose in 1 hour'],
  answer: 1,
  why: ['Glucagon is for clients who cannot swallow safely.', 'Correct. 15 g of fast-acting carbohydrate, then recheck in 15 minutes.', 'Fat and protein slow absorption. Give this AFTER glucose rises to sustain it.', 'Treat now, then recheck in 15 minutes.'],
  rationale: '<b>Rule of 15:</b> give 15 g of simple carbs, recheck in 15 minutes, and repeat if still under 70. Then give a snack with protein. For an unconscious client, give IV dextrose 50% or IM/SC glucagon.',
  tip: '' },

{ id: 'pa3', cat: 'pa', type: 'mc', diff: 2, topic: 'Stroke',
  stem: 'A client arrives in the emergency department with right-sided weakness and slurred speech that began 1 hour ago. Which prescription should the nurse anticipate <b>first</b>?',
  options: ['Alteplase IV infusion', 'Noncontrast CT scan of the head', 'Aspirin 325 mg PO', 'MRI of the brain'],
  answer: 1,
  why: ['Thrombolytics are given only after hemorrhage is ruled out.', 'Correct. CT quickly rules out hemorrhagic stroke before thrombolytics.', 'Aspirin is held until hemorrhage is ruled out, and a swallow screen is needed first.', 'MRI takes longer. CT is the rapid first study.'],
  rationale: 'Ischemic stroke: alteplase within <b>3–4.5 hours</b> of symptom onset after CT excludes bleeding. Keep the client NPO until the swallow screen. Know the time of last known well.',
  tip: '' },

{ id: 'pa4', cat: 'pa', type: 'sata', diff: 2, topic: 'Increased ICP',
  stem: 'Which findings indicate <b>increasing</b> intracranial pressure? <b>Select all that apply.</b>',
  options: ['Decreasing level of consciousness', 'Widening pulse pressure', 'Bradycardia', 'Tachycardia with narrowing pulse pressure', 'Irregular respirations', 'Sluggish, dilating pupil'],
  answer: [0, 1, 2, 4, 5],
  why: ['A change in LOC is the EARLIEST and most sensitive sign.', 'Part of Cushing’s triad.', 'Part of Cushing’s triad.', 'This pattern suggests shock, not increased ICP.', 'Part of Cushing’s triad.', 'Compression of cranial nerve III.'],
  rationale: '<b>Cushing’s triad</b> (a LATE sign): hypertension with widening pulse pressure, bradycardia, and irregular respirations. To manage ICP: HOB 30°, head midline, avoid hip flexion, avoid suctioning longer than 10 seconds, and keep the environment quiet.',
  tip: '' },

{ id: 'pa5', cat: 'pa', type: 'mc', diff: 1, topic: 'Myocardial infarction',
  stem: 'Which laboratory test is <b>most specific</b> for myocardial injury?',
  options: ['Myoglobin', 'Troponin', 'C-reactive protein', 'LDH'],
  answer: 1,
  why: ['Myoglobin rises early but is not cardiac-specific.', 'Correct. Troponin is the most specific marker of cardiac injury and stays elevated for days.', 'CRP is a marker of inflammation.', 'LDH is not specific.'],
  rationale: 'Troponin (I or T) is the gold standard. For a STEMI, the goal is reperfusion (PCI door-to-balloon time of 90 minutes or less).',
  tip: '' },

{ id: 'pa6', cat: 'pa', type: 'bowtie', diff: 3, topic: 'Pulmonary embolism',
  stem: 'A client on postoperative day 3 after a total hip arthroplasty suddenly reports sharp chest pain that worsens with breathing and says, "I feel like something terrible is happening." HR is 118/min, RR 30/min, SpO2 87% on room air, and BP 104/68. Complete the diagram by choosing the condition the client is most likely experiencing, 2 actions the nurse should take, and 2 parameters to monitor.',
  conditions: ['Pneumonia', 'Pulmonary embolism', 'Myocardial infarction', 'Anxiety attack'],
  condAns: 1,
  actions: ['Encourage ambulation in the hallway', 'Administer oxygen', 'Massage the affected calf', 'Prepare to administer anticoagulant therapy', 'Administer furosemide IV'],
  actAns: [1, 3],
  params: ['Oxygen saturation and respiratory status', 'Blood glucose', 'Coagulation studies (e.g., anti-Xa or aPTT)', 'Urine specific gravity'],
  parAns: [0, 2],
  rationale: 'Sudden dyspnea, pleuritic chest pain, tachycardia, hypoxemia, and a sense of doom after orthopedic surgery are classic for <b>PE</b>. Raise the HOB, give oxygen, notify the rapid response team or provider, and prepare for CT pulmonary angiography and anticoagulation (heparin). Monitor SpO2, respiratory status, and coagulation labs. Never massage a calf with a suspected DVT.',
  tip: 'Bowtie: decide on the condition FIRST, then choose actions and monitoring that match it.' },

{ id: 'pa7', cat: 'pa', type: 'mc', diff: 3, topic: 'Burns',
  stem: 'A 70-kg client has partial- and full-thickness burns over 30% of the total body surface area. Using the Parkland formula, how much lactated Ringer’s should the client receive in the <b>first 8 hours</b> after the burn?',
  options: ['2,100 mL', '4,200 mL', '8,400 mL', '6,300 mL'],
  answer: 1,
  why: ['Incorrect.', 'Correct. 4 mL × 70 kg × 30% = 8,400 mL in 24 hours. Half (4,200 mL) is given in the first 8 hours from the time of the burn.', 'This is the 24-hour total.', 'Incorrect.'],
  rationale: '<b>Parkland formula: 4 mL × kg × %TBSA.</b> Give ½ in the first 8 hours (counted from the time of the burn, not arrival) and ½ over the next 16 hours. Titrate to urine output of 0.5 mL/kg/hr (adults).',
  tip: '' },

{ id: 'pa8', cat: 'pa', type: 'mc', diff: 1, topic: 'Hyperkalemia',
  stem: 'Which ECG change should the nurse expect in a client with a potassium level of 6.8 mEq/L?',
  options: ['Prominent U waves', 'Tall, peaked T waves', 'ST depression', 'Prolonged QT interval with flat T waves'],
  answer: 1,
  why: ['U waves suggest hypokalemia.', 'Correct. Peaked T waves can progress to wide QRS, sine wave, and asystole.', 'Associated with hypokalemia or ischemia.', 'Flat T waves suggest hypokalemia.'],
  rationale: 'Hyperkalemia treatment: <b>calcium gluconate</b> (protects the heart), <b>insulin plus dextrose</b> and albuterol (shift K into cells), and <b>sodium polystyrene sulfonate, diuretics, or dialysis</b> (remove K).',
  tip: '' },

{ id: 'pa9', cat: 'pa', type: 'mc', diff: 2, topic: 'Tension pneumothorax',
  stem: 'A client with a chest injury becomes acutely short of breath. Which finding <b>most</b> suggests a tension pneumothorax?',
  options: ['Crackles in both lung bases', 'Trachea shifted toward the unaffected side', 'Productive cough with green sputum', 'Bilateral expiratory wheezes'],
  answer: 1,
  why: ['Suggests fluid (pulmonary edema, pneumonia).', 'Correct. Pressure pushes the mediastinum toward the opposite side.', 'Suggests infection.', 'Suggests bronchospasm.'],
  rationale: 'Tension pneumothorax: <b>tracheal deviation away from the affected side</b>, absent breath sounds on the affected side, hypotension, and distended neck veins. It is an emergency that needs needle decompression and then a chest tube.',
  tip: '' },

{ id: 'pa10', cat: 'pa', type: 'mc', diff: 2, topic: 'SIADH',
  stem: 'A client with small-cell lung cancer develops SIADH. Which finding and intervention should the nurse expect?',
  options: ['Serum sodium 150 mEq/L; encourage fluids', 'Serum sodium 125 mEq/L; restrict fluids', 'Large volume of dilute urine; give desmopressin', 'Serum osmolality 310 mOsm/kg; give hypotonic fluids'],
  answer: 1,
  why: ['This describes hypernatremia, as seen in diabetes insipidus.', 'Correct. Excess ADH retains water, causing dilutional hyponatremia and concentrated urine. Restrict fluids and use seizure precautions.', 'This describes diabetes insipidus.', 'SIADH lowers serum osmolality.'],
  rationale: '<b>SIADH = Soaked inside</b>: water retention, low Na, concentrated urine, weight gain. <b>DI = Dry inside</b>: dilute polyuria, high Na. Correct sodium slowly to avoid osmotic demyelination.',
  tip: '' },

{ id: 'pa11', cat: 'pa', type: 'order', diff: 2, topic: 'Basic life support',
  stem: 'The nurse finds an adult client unresponsive in a hallway. Place the actions in the correct order.',
  items: ['Check for responsiveness and ensure scene safety', 'Shout for help, activate the emergency response, and get an AED', 'Check for breathing and a carotid pulse (no more than 10 seconds)', 'Begin chest compressions at 100–120/min', 'Apply the AED as soon as it is available'],
  rationale: 'Adult BLS: <b>scene safety → responsiveness → call for help and AED → check breathing and pulse → CPR (30:2) → AED</b>. Compress 2–2.4 inches deep and allow full chest recoil.',
  tip: '' },

{ id: 'pa12', cat: 'pa', type: 'mc', diff: 2, topic: 'Heart failure',
  stem: 'Which assessment finding is <b>most</b> consistent with left-sided heart failure?',
  options: ['Jugular venous distention', 'Crackles in the lungs and orthopnea', 'Dependent edema in the legs', 'Hepatomegaly and ascites'],
  answer: 1,
  why: ['JVD is a sign of right-sided failure.', 'Correct. Left-sided failure backs blood up into the lungs.', 'Peripheral edema is a sign of right-sided failure.', 'This is a sign of right-sided failure (venous congestion).'],
  rationale: '<b>Left = Lungs</b> (crackles, dyspnea, orthopnea, pink frothy sputum). <b>Right = Rest of the body</b> (JVD, edema, weight gain, hepatomegaly).',
  tip: '' },

/* ───────────── NGN CASE STUDY 1: SEPSIS ───────────── */
{ id: 'cs1q1', cat: 'pa', caseId: 'sepsis', step: 1, type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>immediate follow-up</b>.',
  segments: [
    'Temperature 39.1 °C (102.4 °F).',
    'Heart rate 118/min.',
    'Blood pressure 86/50 mmHg.',
    'Respiratory rate 26/min.',
    'SpO2 95% on room air; lungs clear bilaterally.',
    'Oriented to person only (daughter reports she is normally fully oriented).',
    'History of osteoarthritis of both knees.',
    'Urine output 30 mL in the last 2 hours.'
  ],
  answer: [0, 1, 2, 3, 5, 7],
  rationale: 'Fever, tachycardia, hypotension, tachypnea, <b>acute</b> confusion (a change from baseline), and oliguria (under 0.5 mL/kg/hr; for 70 kg, under 35 mL/hr) all point to <b>sepsis with hypoperfusion</b>. Normal oxygenation and chronic osteoarthritis do not need immediate follow-up.',
  tip: 'Compare to BASELINE. New confusion in an older adult is often the first sign of infection.' },

{ id: 'cs1q2', cat: 'pa', caseId: 'sepsis', step: 2, type: 'matrix', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Lab results are now available. For each result, indicate whether it is <b>consistent with sepsis</b> or <b>not consistent</b>.',
  cols: ['Consistent with sepsis', 'Not consistent'],
  rows: [
    { text: 'Lactate 4.2 mmol/L', answer: 0 },
    { text: 'WBC 18,500/mm³', answer: 0 },
    { text: 'Urinalysis positive for nitrites and leukocyte esterase', answer: 0 },
    { text: 'Potassium 4.1 mEq/L', answer: 1 },
    { text: 'Hemoglobin 13.2 g/dL', answer: 1 }
  ],
  rationale: 'Lactate above 2 mmol/L reflects tissue hypoperfusion (4 or higher is severe). Leukocytosis signals infection, and the urinalysis identifies the likely <b>source: a UTI</b>. Normal potassium and hemoglobin do not support the diagnosis.',
  tip: '' },

{ id: 'cs1q3', cat: 'pa', caseId: 'sepsis', step: 3, type: 'cloze', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Complete the sentence.',
  text: 'The client is most likely experiencing {{0}} secondary to {{1}}, and the nurse’s priority is to restore {{2}}.',
  blanks: [
    { options: ['sepsis', 'dehydration', 'acute stroke', 'heart failure'], answer: 0 },
    { options: ['urinary tract infection', 'pneumonia', 'cellulitis'], answer: 0 },
    { options: ['tissue perfusion', 'mobility', 'nutrition'], answer: 0 }
  ],
  rationale: 'Infection plus SIRS signs, hypotension, and high lactate means sepsis, likely <b>septic shock</b> if the hypotension persists after fluids. The source is urinary. The immediate threat is <b>poor perfusion</b> to organs (brain, kidneys).',
  tip: '' },

{ id: 'cs1q4', cat: 'pa', caseId: 'sepsis', step: 4, type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which prescriptions should the nurse anticipate? <b>Select all that apply.</b>',
  options: ['Obtain blood cultures', 'Infuse 30 mL/kg of IV crystalloid', 'Administer broad-spectrum antibiotics within 1 hour', 'Restrict fluids to 1,000 mL/day', 'Administer furosemide IV', 'Repeat the lactate level'],
  answer: [0, 1, 2, 5],
  why: ['Blood cultures are drawn before antibiotics whenever possible (without delaying them).', 'Correct. For hypotension or lactate of 4 or higher: 30 mL/kg (2,100 mL for 70 kg).', 'Each hour of delay increases mortality.', 'The client is hypovolemic. This would worsen perfusion.', 'Diuresis would worsen hypotension.', 'Remeasure lactate if the initial level is above 2 to track response.'],
  rationale: '<b>Sepsis "hour-1 bundle":</b> measure lactate, blood cultures before antibiotics, broad-spectrum antibiotics, 30 mL/kg crystalloid for hypotension or lactate of 4 or higher, and vasopressors if MAP stays under 65 after fluids.',
  tip: '' },

{ id: 'cs1q5', cat: 'pa', caseId: 'sepsis', step: 5, type: 'mc', diff: 2, topic: 'Take action',
  stem: '<b>Take action.</b> IV access is established and the fluid bolus is infusing. Which prescription should the nurse carry out <b>next</b>?',
  options: ['Administer IV ceftriaxone', 'Obtain blood cultures from two sites', 'Begin a norepinephrine infusion', 'Insert an indwelling urinary catheter'],
  answer: 1,
  why: ['Give it right after the cultures are drawn. Antibiotics first could cause false-negative cultures.', 'Correct. Draw cultures before the first antibiotic dose.', 'Vasopressors are used if MAP stays under 65 despite adequate fluid resuscitation.', 'Monitor urine output, but cultures and antibiotics are time-critical.'],
  rationale: 'The order matters: <b>cultures → antibiotics</b>, and neither should delay the other by much. Vasopressors (norepinephrine first-line) come after fluids if the client remains hypotensive.',
  tip: '' },

{ id: 'cs1q6', cat: 'pa', caseId: 'sepsis', step: 6, type: 'matrix', diff: 3, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> Six hours later, the nurse reassesses the client. For each finding, indicate whether treatment has been <b>effective</b> or <b>not effective</b>.',
  cols: ['Effective', 'Not effective'],
  rows: [
    { text: 'Mean arterial pressure 70 mmHg', answer: 0 },
    { text: 'Lactate 1.9 mmol/L', answer: 0 },
    { text: 'Urine output 20 mL/hr', answer: 1 },
    { text: 'Oriented to person, place, and time', answer: 0 },
    { text: 'RR 30/min, SpO2 88%, new crackles in both lung bases', answer: 1 }
  ],
  rationale: 'MAP of 65 or higher, lactate under 2, and a return to baseline mental status show improved perfusion. Urine output is still under 0.5 mL/kg/hr (35 mL/hr for 70 kg). New crackles and hypoxemia suggest <b>fluid overload or ARDS</b>. Report these and reassess the fluid plan.',
  tip: 'Evaluation items ask: did THIS finding move toward the goal?' },

/* ───────────── NGN CASE STUDY 2: POSTPARTUM HEMORRHAGE ───────────── */
{ id: 'cs2q1', cat: 'hpm', caseId: 'pph', step: 1, type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that require <b>immediate follow-up</b>.',
  segments: [
    'Fundus boggy, 2 cm above the umbilicus.',
    'Perineal pad saturated in 15 minutes.',
    'Heart rate 112/min (was 84/min on admission).',
    'Blood pressure 98/60 mmHg (was 118/76 on admission).',
    'Episiotomy edges approximated, no hematoma.',
    'Client reports feeling dizzy when sitting up.',
    'Breastfeeding initiated; newborn latched well.'
  ],
  answer: [0, 1, 2, 3, 5],
  rationale: 'A boggy fundus, saturating a pad in 15 minutes, rising HR, falling BP, and dizziness point to <b>hemorrhage</b>. Tachycardia usually appears BEFORE the BP drops. An intact episiotomy and successful breastfeeding are expected.',
  tip: '' },

{ id: 'cs2q2', cat: 'hpm', caseId: 'pph', step: 2, type: 'sata', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Which factors in this client’s history increase her risk for postpartum hemorrhage? <b>Select all that apply.</b>',
  options: ['Birth weight of 4,300 g', 'Labor lasting 18 hours', 'Oxytocin augmentation of labor', 'Maternal age of 32', 'History of asthma', 'Breastfeeding'],
  answer: [0, 1, 2],
  why: ['Macrosomia overdistends the uterus.', 'Prolonged labor fatigues the uterine muscle.', 'Prolonged oxytocin use can desensitize oxytocin receptors and cause atony.', 'Not a risk factor at this age.', 'Asthma does not increase hemorrhage risk, but it matters for medication choice.', 'Breastfeeding releases oxytocin, which HELPS the uterus contract.'],
  rationale: 'Atony risks are the <b>"over-stretched or over-worked uterus"</b>: macrosomia, multiples, polyhydramnios, prolonged or augmented labor, grand multiparity, and magnesium sulfate use.',
  tip: '' },

{ id: 'cs2q3', cat: 'hpm', caseId: 'pph', step: 3, type: 'cloze', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Complete the sentence.',
  text: 'The client’s findings are most consistent with postpartum hemorrhage caused by {{0}}, and the priority concern is {{1}}.',
  blanks: [
    { options: ['uterine atony', 'a perineal laceration', 'uterine inversion', 'normal involution'], answer: 0 },
    { options: ['hypovolemic shock', 'infection', 'impaired bonding', 'urinary retention'], answer: 0 }
  ],
  rationale: 'Uterine atony causes about 70–80% of postpartum hemorrhages. A <b>boggy</b> uterus means atony. A FIRM uterus with continued bleeding suggests a laceration. The life-threat is <b>hypovolemic shock</b>.',
  tip: '' },

{ id: 'cs2q4', cat: 'hpm', caseId: 'pph', step: 4, type: 'mc', diff: 1, topic: 'Take action',
  stem: '<b>Take action.</b> What should the nurse do <b>first</b>?',
  options: ['Massage the fundus firmly', 'Administer methylergonovine IM', 'Increase the IV fluid rate', 'Call the provider'],
  answer: 0,
  why: ['Correct. Fundal massage is the immediate nursing action for a boggy uterus. Support the lower uterine segment with the other hand.', 'This requires a prescription and follows first-line measures.', 'Do this soon, but it does not stop the bleeding.', 'Call for help while massaging; massage comes first because it acts immediately.'],
  rationale: 'For PPH from atony: <b>massage the fundus → call for help → empty the bladder → IV access and fluids → uterotonics as prescribed</b>. Weigh pads (1 g = 1 mL) for quantitative blood loss.',
  tip: '' },

{ id: 'cs2q5', cat: 'hpm', caseId: 'pph', step: 5, type: 'sata', diff: 3, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> The fundus remains boggy after massage. Which medications should the nurse anticipate for this client? <b>Select all that apply.</b>',
  options: ['Oxytocin IV infusion', 'Methylergonovine IM', 'Carboprost tromethamine IM', 'Tranexamic acid IV', 'Magnesium sulfate IV', 'Terbutaline SC'],
  answer: [0, 1, 3],
  why: ['First-line uterotonic.', 'Appropriate: the client is NOT hypertensive (BP 98/60). Methylergonovine is contraindicated in hypertension and preeclampsia.', 'Contraindicated in asthma because it can cause bronchospasm. This client has asthma.', 'An antifibrinolytic recommended within 3 hours of birth for PPH.', 'Magnesium RELAXES the uterus and would worsen atony.', 'Terbutaline is a tocolytic that relaxes the uterus.'],
  rationale: 'Uterotonics: <b>oxytocin</b> (first line), <b>methylergonovine</b> (not with hypertension), <b>carboprost</b> (not with asthma), <b>misoprostol</b>. Add <b>TXA</b>. Always check contraindications against the history.',
  tip: 'NGN cases hide key history details. Re-read the case before answering medication questions.' },

{ id: 'cs2q6', cat: 'hpm', caseId: 'pph', step: 6, type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> One hour after treatment, the nurse reassesses. For each finding, indicate whether treatment was <b>effective</b> or <b>not effective</b>.',
  cols: ['Effective', 'Not effective'],
  rows: [
    { text: 'Fundus firm, at the umbilicus, midline', answer: 0 },
    { text: 'Heart rate 86/min', answer: 0 },
    { text: 'Moderate lochia rubra; less than one pad saturated in the past hour', answer: 0 },
    { text: 'Blood pressure 114/72 mmHg', answer: 0 },
    { text: 'Urine output 18 mL/hr', answer: 1 }
  ],
  rationale: 'A firm, midline fundus, normalized vital signs, and moderate lochia show effective treatment. Urine output under 30 mL/hr still suggests <b>inadequate renal perfusion</b>, so continue monitoring and report it.',
  tip: '' }
];

window.NCLEX_CASES = [
  { id: 'sepsis', title: 'Older adult with new confusion', subtitle: 'Sepsis · Physiological Adaptation',
    info: '<p><b>Emergency department, 10:00.</b> A 78-year-old woman is brought in by her daughter for new confusion that started yesterday. Weight 70 kg. History: hypertension, osteoarthritis. The daughter says her mother has had "burning when she pees" for 3 days.</p>' +
          '<table class="vitals"><tr><th>T</th><th>HR</th><th>BP</th><th>RR</th><th>SpO2</th></tr><tr><td>39.1 °C</td><td>118</td><td>86/50</td><td>26</td><td>95% RA</td></tr></table>' +
          '<p>Urine in the collection bag is cloudy and foul-smelling.</p>' },
  { id: 'pph', title: 'Bleeding after birth', subtitle: 'Postpartum hemorrhage · Health Promotion',
    info: '<p><b>Postpartum unit, 1 hour after birth.</b> A 32-year-old client, G3 P3, had a vaginal birth of a 4,300 g (9 lb 8 oz) newborn after an 18-hour labor augmented with oxytocin. Medical history: <b>asthma</b> (uses an albuterol inhaler). Admission BP 118/76, HR 84.</p>' +
          '<p>The client calls the nurse saying, "I feel a gush of blood and I’m lightheaded."</p>' }
];
