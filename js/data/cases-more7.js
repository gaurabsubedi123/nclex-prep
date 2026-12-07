/* NCLEX Prep — more NGN case studies (original): delirium with fall risk, C. difficile with a shared room, immobile client after hip fracture. */
window.NCLEX_CASES.push(
  { id: 'sic-falls', title: 'Climbing over the rails at night', subtitle: 'Delirium and fall risk · Safety & Infection Control',
    info: '<p><b>Medical unit, 02:30.</b> An 84-year-old woman was admitted yesterday at 14:00 with pneumonia. At home she lives alone, walks with a walker, and wears glasses and hearing aids (both left at home). She has fallen twice in the past 6 months. On admission she was calm and oriented. At 22:00 she received diphenhydramine 25 mg PO “to help her sleep.”</p>' +
          '<table class="vitals"><tr><th>T</th><th>HR</th><th>BP</th><th>RR</th><th>SpO2</th><th>Glucose</th></tr><tr><td>38.2 °C</td><td>104</td><td>108/62</td><td>22</td><td>90% (cannula off her nose)</td><td>112 mg/dL</td></tr></table>' +
          '<p>Now she is oriented to self only, picks at the sheets, pulls at her IV (ceftriaxone due at 08:00), and is trying to climb over the side rails, saying, “I have to get home to feed my cat.” Last void 6 hours ago; bladder scan shows 650 mL. Morse Fall Scale score 75. Her daughter visits each day after work.</p>' },
  { id: 'sic-cdiff', title: 'Diarrhea in a shared room', subtitle: 'C. difficile infection · Safety & Infection Control',
    info: '<p><b>Medical unit, 09:00.</b> A 72-year-old man finished a 10-day course of clindamycin for leg cellulitis 4 days ago. He also takes omeprazole daily. He was admitted overnight with 8 watery, foul-smelling stools in 24 hours and crampy lower abdominal pain. He is in a semiprivate room and shares a bathroom with a 68-year-old roommate who is 2 days after hip replacement surgery.</p>' +
          '<table class="vitals"><tr><th>T</th><th>HR</th><th>BP</th><th>WBC</th><th>Creatinine</th></tr><tr><td>38.3 °C</td><td>108</td><td>100/60</td><td>18,000/mm³</td><td>1.6 mg/dL (baseline 1.0)</td></tr></table>' +
          '<p>Mouth is dry; urine is dark. He had stool incontinence in bed overnight. The stool test is positive for <i>C. difficile</i> toxin, and oral vancomycin is ordered. His wife sits on the roommate’s chair, uses the shared bathroom, and says, “I use the hand gel every time I leave. It kills everything.”</p>' },
  { id: 'bcc-immobile', title: 'She won’t let us turn her', subtitle: 'Immobility after hip fracture · Basic Care & Comfort',
    info: '<p><b>Orthopedic unit, day 4 after surgery.</b> An 81-year-old woman had a left hip hemiarthroplasty (posterior approach) after a fall. She may bear weight as tolerated but stays in bed, lying on her back with the head of the bed at 45 degrees most of the day. She asks for oxycodone 5 mg PO about every 4 hours. Weight 52 kg (55 kg on admission).</p>' +
          '<table class="vitals"><tr><th>T</th><th>HR</th><th>BP</th><th>RR</th><th>SpO2</th><th>Pain</th></tr><tr><td>37.4 °C</td><td>92</td><td>128/74</td><td>18</td><td>95% RA</td><td>8/10 with movement</td></tr></table>' +
          '<p>Braden score 12. A shallow open area, 2.5 × 2 cm, with a pink-red wound bed and no slough is on her sacrum. She is incontinent of urine at times and wears briefs. She eats about 30% of meals and drinks about 800 mL a day. Last bowel movement was 4 days ago; her abdomen is firm and mildly distended with hypoactive bowel sounds, and small amounts of liquid stool are leaking. She says, “Please don’t move me, it hurts too much.”</p>' }
);

window.NCLEX_QUESTIONS.push(

/* ───────────── DELIRIUM AND FALL RISK ───────────── */
{ id: 'cs22q1', cat: 'sic', caseId: 'sic-falls', step: 1, lesson: 'sicd-falls', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> The nurse reviews the 02:30 assessment. <b>Click to highlight the findings that require follow-up.</b>',
  segments: ['Oriented to self only; was oriented on admission.', 'Picks at the sheets and pulls at her IV.', 'Glucose 112 mg/dL.', 'Trying to climb over the side rails.', 'Diphenhydramine 25 mg PO at 22:00.', 'Daughter visits each day after work.', 'SpO2 90% with the cannula off her nose.', 'Bladder scan 650 mL; last void 6 hours ago.'],
  answer: [0, 1, 3, 4, 6, 7],
  rationale: 'A <b>sudden change in orientation</b> with picking and line pulling, <b>climbing over rails</b> (high fall risk), an <b>anticholinergic sleep aid</b>, <b>hypoxemia</b>, and <b>urinary retention</b> all need action now. The glucose is normal, and daily family visits are a strength, not a problem.',
  tip: 'Compare with baseline: “was oriented on admission” turns confusion into an acute change.' },

{ id: 'cs22q2', cat: 'sic', caseId: 'sic-falls', step: 2, lesson: 'psyd-cognitive', type: 'cloze', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Complete the statement.',
  text: 'Confusion that began within hours in a client who was oriented on admission is most consistent with {{0}}. Likely causes include fever, low oxygen, urinary retention, and {{1}}, a drug older adults should avoid. With a Morse score of 75, her fall risk is {{2}}.',
  blanks: [
    { options: ['delirium', 'dementia', 'depression'], answer: 0 },
    { options: ['diphenhydramine', 'ceftriaxone', 'acetaminophen'], answer: 0 },
    { options: ['high', 'moderate', 'low'], answer: 0 }
  ],
  rationale: '<b>Delirium</b> starts suddenly (hours to days) and fluctuates; dementia develops slowly over months to years. <b>Diphenhydramine</b> is strongly anticholinergic (confusion, urinary retention) and is on the Beers list. A Morse score of 45 or more means high fall risk.',
  tip: 'Sudden + fluctuating = delirium; look for a cause you can fix.' },

{ id: 'cs22q3', cat: 'sic', caseId: 'sic-falls', step: 3, lesson: 'psyd-cognitive', type: 'mc', diff: 3, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> A staff member says, “She’s just sundowning; older people get confused at night.” Which statement best explains why the nurse treats this as an urgent problem?',
  options: ['Her new confusion developed over hours, which points to delirium with physical causes that can be reversed.', 'Confusion at night is expected in older adults, so it only needs to be documented.', 'She most likely has undiagnosed dementia that is now showing.', 'Her behavior is best explained by worry about her cat.'],
  answer: 0,
  why: ['Correct. Acute onset plus fever, hypoxemia, retention, and an anticholinergic drug = delirium needing a search for causes.', 'Delirium is not normal aging; dismissing it delays treatment.', 'Dementia is gradual; she was oriented yesterday afternoon.', 'Worry does not explain fever, picking, and rapid disorientation.'],
  rationale: 'Delirium is a <b>medical emergency</b> linked to falls, longer stays, and death. Labeling it “sundowning” hides treatable causes: <b>hypoxemia, infection, urinary retention, and medications</b>.',
  tip: 'Never accept “confusion is normal for age” on the NCLEX.' },

{ id: 'cs22q4', cat: 'sic', caseId: 'sic-falls', step: 4, lesson: 'sicd-falls', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which <b>least-restrictive</b> measures should the nurse include in the plan of care? <b>Select all that apply.</b>',
  options: ['Move her to a room close to the nurses’ station.', 'Ask the daughter to bring her glasses and hearing aids.', 'Keep the bed in the lowest position with floor mats and a bed alarm on.', 'Raise all four side rails.', 'Offer toileting on a schedule and report the bladder scan to the provider.', 'Ask the provider for a PRN order for diphenhydramine at bedtime.', 'Cover the IV site with a sleeve and keep the tubing out of her sight.'],
  answer: [0, 1, 2, 4, 6],
  why: ['Closer observation.', 'Sensory aids lower confusion.', 'Lowers the distance and injury if she gets up.', 'Four rails are a restraint, and climbing over them causes worse falls.', 'Treats retention and the urge to get up.', 'Anticholinergic; worsens delirium.', 'Out of sight, less likely to be pulled.'],
  rationale: 'Try <b>alternatives first</b>: observation, sensory aids, low bed with alarm and mats, scheduled toileting, and hiding lines. Four raised rails count as a <b>restraint</b> and raise injury risk. Anticholinergic sleep aids make delirium worse.',
  tip: 'Restraints and sedation are last resorts, not first steps.' },

{ id: 'cs22q5', cat: 'sic', caseId: 'sic-falls', step: 5, lesson: 'sicd-falls', type: 'matrix', diff: 3, topic: 'Take action',
  stem: '<b>Take action.</b> At 04:00, despite these measures, she pulls out her IV and repeatedly removes her oxygen. The provider examines her and writes a time-limited order for soft wrist restraints. For each action, indicate whether it is <b>appropriate</b> or <b>not appropriate</b>.',
  cols: ['Appropriate', 'Not appropriate'],
  rows: [
    { text: 'Tie the restraint with a quick-release knot.', answer: 0 },
    { text: 'Secure the restraint to the side rail.', answer: 1 },
    { text: 'Make sure two fingers fit under the restraint.', answer: 0 },
    { text: 'Ask the provider to make the order PRN for future agitation.', answer: 1 },
    { text: 'Release one limb at a time, check skin and circulation, and offer fluids and toileting at least every 2 hours.', answer: 0 },
    { text: 'Document her behavior, the alternatives tried, and each check.', answer: 0 }
  ],
  rationale: 'Tie restraints to the <b>movable bed frame</b> (not the side rail) with a <b>quick-release knot</b>, allow two fingers of space, and release and check at least every 2 hours. Restraint orders are <b>never PRN</b>. Document the reason, alternatives tried, and monitoring.',
  tip: 'Restraint rules: order (never PRN), frame not rail, quick-release, 2 fingers, every 2 hours.' },

{ id: 'cs22q6', cat: 'sic', caseId: 'sic-falls', step: 6, lesson: 'sicd-falls', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> Two days later, for each finding indicate whether it shows the plan is <b>effective</b> or <b>needs follow-up</b>.',
  cols: ['Effective', 'Needs follow-up'],
  rows: [
    { text: 'Oriented to person, place, and time; follows the conversation.', answer: 0 },
    { text: 'Skin on the right wrist where the restraint was is red and does not blanch.', answer: 1 },
    { text: 'Restraints removed; no falls or lines pulled in 24 hours.', answer: 0 },
    { text: 'Gets up alone at night to walk to the bathroom without her walker.', answer: 1 },
    { text: 'Voided 350 mL; post-void bladder scan 40 mL.', answer: 0 },
    { text: 'SpO2 95% on room air.', answer: 0 }
  ],
  rationale: 'Clearing confusion, restraint removal without injury, normal emptying, and normal oxygen show improvement. <b>Non-blanching redness</b> is a stage 1 pressure injury from the restraint, and getting up alone without her walker is still a <b>fall risk</b>.',
  tip: '' },

/* ───────────── C. DIFFICILE ───────────── */
{ id: 'cs23q1', cat: 'sic', caseId: 'sic-cdiff', step: 1, lesson: 'sicd-hai', type: 'highlight', diff: 1, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> <b>Click to highlight the findings that require follow-up.</b>',
  segments: ['Finished clindamycin 4 days ago.', '8 watery, foul-smelling stools in 24 hours.', 'Wears reading glasses.', 'WBC 18,000/mm³.', 'Creatinine 1.6 mg/dL (baseline 1.0).', 'Shares a bathroom with a roommate after surgery.', 'Lives with his wife in a one-story home.', 'Wife cleans her hands only with alcohol gel.'],
  answer: [0, 1, 3, 4, 5, 7],
  rationale: 'Recent <b>clindamycin</b> plus frequent watery stools, a high <b>WBC</b>, and rising <b>creatinine</b> suggest a serious <i>C. difficile</i> infection with fluid loss. A <b>shared bathroom</b> and <b>alcohol-only hand hygiene</b> let spores spread. Glasses and home layout are not concerns now.',
  tip: 'Antibiotics + diarrhea = think C. diff.' },

{ id: 'cs23q2', cat: 'sic', caseId: 'sic-cdiff', step: 2, lesson: 'sicd-precautions', type: 'matrix', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> For each finding, indicate whether it points mainly to <b>fluid volume deficit</b> or <b>risk of spreading infection</b>.',
  cols: ['Fluid volume deficit', 'Spread of infection'],
  rows: [
    { text: 'HR 108 and BP 100/60', answer: 0 },
    { text: 'Shared bathroom with the roommate', answer: 1 },
    { text: 'Dry mouth and dark urine', answer: 0 },
    { text: 'Wife relies only on alcohol hand gel', answer: 1 },
    { text: 'Creatinine up from 1.0 to 1.6 mg/dL', answer: 0 },
    { text: 'Stool incontinence on the bed linens overnight', answer: 1 }
  ],
  rationale: 'Tachycardia, low BP, dry mouth, dark urine, and a rising creatinine show <b>fluid loss</b> from diarrhea. <i>C. difficile</i> <b>spores</b> survive for months on surfaces and are not killed by alcohol, so shared toilets, soiled linens, and gel-only hand hygiene spread them.',
  tip: '' },

{ id: 'cs23q3', cat: 'sic', caseId: 'sic-cdiff', step: 3, lesson: 'sicd-hai', type: 'cloze', diff: 1, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Complete the statement.',
  text: 'The nurse’s two highest priorities are the client’s {{0}} and preventing {{1}}.',
  blanks: [
    { options: ['fluid volume deficit', 'body image', 'knowledge about diet'], answer: 0 },
    { options: ['spread of spores to the roommate and others', 'a fall', 'a pressure injury'], answer: 0 }
  ],
  rationale: 'Fluid loss with tachycardia and a rising creatinine threatens <b>circulation and kidney function</b>. The roommate, who just had surgery and is likely receiving antibiotics, is at high risk if spores spread. Teaching and other risks come after these.',
  tip: '' },

{ id: 'cs23q4', cat: 'sic', caseId: 'sic-cdiff', step: 4, lesson: 'sicd-precautions', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which interventions should the nurse include in the plan? <b>Select all that apply.</b>',
  options: ['Place him on contact precautions (gown and gloves to enter).', 'Move him to a private room with his own bathroom.', 'Clean the room with a sporicidal (bleach-based) disinfectant.', 'Keep a dedicated stethoscope and blood pressure cuff in his room.', 'Give loperamide to slow the diarrhea.', 'Wear an N95 respirator when entering the room.', 'Request a negative-pressure room.'],
  answer: [0, 1, 2, 3],
  why: ['Spread is by contact.', 'Private room; no shared toilet.', 'Spores need a sporicidal agent.', 'Shared equipment carries spores.', 'Antimotility drugs can keep the toxin in the colon and worsen the illness.', 'Not airborne.', 'Used for airborne diseases, not C. diff.'],
  rationale: '<i>C. difficile</i> needs <b>contact precautions</b>, a <b>private room</b> (or one shared only with another client with C. diff), <b>bleach-based cleaning</b>, dedicated equipment, and <b>soap-and-water</b> hand washing. It is not airborne. Avoid antimotility drugs.',
  tip: 'C. diff: gown, gloves, soap and water, bleach, own room.' },

{ id: 'cs23q5', cat: 'sic', caseId: 'sic-cdiff', step: 5, lesson: 'sicd-precautions', type: 'order', diff: 2, topic: 'Take action',
  stem: '<b>Take action.</b> The nurse enters his private room to change soiled linens and then leaves. Place the steps in the correct order.',
  items: ['Perform hand hygiene.', 'Put on the gown.', 'Put on gloves pulled over the gown cuffs.', 'Change the linens and give care.', 'Remove the gloves.', 'Remove the gown by rolling it inside out, then leave the room.', 'Wash hands with soap and water.'],
  rationale: 'Put on: <b>hand hygiene, gown, then gloves</b> over the cuffs. Take off (inside the room): <b>gloves first</b> (most contaminated), then the gown, rolling it inside out. Then wash with <b>soap and water</b>, because alcohol does not kill spores.',
  tip: 'Gloves go on last and come off first.' },

{ id: 'cs23q6', cat: 'sic', caseId: 'sic-cdiff', step: 6, lesson: 'sicd-hai', type: 'sata', diff: 3, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> Three days later, which findings show that the plan is <b>working</b>? <b>Select all that apply.</b>',
  options: ['Wife says, “I wash my hands with soap and water before I leave his room.”', 'Wife says, “It’s fine for me to use the bathroom in the room next door.”', 'Two soft, formed stools in the past 24 hours.', 'The former roommate has no diarrhea.', 'The AP wipes the bed rail with an alcohol wipe after care.', 'Creatinine is 1.1 mg/dL.', 'The nurse plans to stop precautions as soon as the first formed stool appears.'],
  answer: [0, 2, 3, 5],
  why: ['Correct hand hygiene.', 'Using other clients’ bathrooms spreads spores; she should use a visitor or public restroom.', 'Diarrhea is resolving.', 'No spread.', 'Alcohol does not kill spores; needs bleach-based wipes.', 'Kidney function back near baseline.', 'Precautions continue at least 48 hours after diarrhea stops (or per policy).'],
  rationale: 'Effective outcomes: <b>correct hand hygiene by the visitor</b>, fewer and formed stools, <b>no spread</b>, and normal kidney function. Alcohol wipes and early removal of precautions show that more teaching is needed.',
  tip: '' },

/* ───────────── IMMOBILE CLIENT ───────────── */
{ id: 'cs24q1', cat: 'bcc', caseId: 'bcc-immobile', step: 1, lesson: 'bccd-skin', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> The nurse reviews the day-4 assessment. <b>Click to highlight the findings that require follow-up.</b>',
  segments: ['Shallow open area on the sacrum with a pink-red wound bed.', 'Temperature 37.4 °C.', 'Last bowel movement 4 days ago; liquid stool leaking.', 'Eats about 30% of meals; lost 3 kg.', 'SpO2 95% on room air.', 'Pain 8/10 with movement; refuses to turn.', 'Head of the bed at 45 degrees most of the day.', 'Wears well-fitting dentures.'],
  answer: [0, 2, 3, 5, 6],
  rationale: 'She has a <b>stage 2 pressure injury</b>, likely <b>constipation with impaction</b> (liquid stool can leak around a hard mass), <b>poor nutrition</b>, <b>poorly controlled pain</b> that keeps her from moving, and a high head of bed that causes <b>shear</b>. Temperature, SpO2, and dentures are acceptable.',
  tip: 'Liquid stool after days without a bowel movement = suspect impaction, not diarrhea.' },

{ id: 'cs24q2', cat: 'bcc', caseId: 'bcc-immobile', step: 2, lesson: 'bccd-mobility', type: 'matrix', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> For each factor, indicate what it contributes to: <b>pressure injury</b>, <b>constipation</b>, or <b>both</b>.',
  cols: ['Pressure injury', 'Constipation', 'Both'],
  rows: [
    { text: 'Oxycodone about every 4 hours', answer: 1 },
    { text: 'Head of the bed at 45 degrees', answer: 0 },
    { text: 'Staying in bed and not moving', answer: 2 },
    { text: 'Urinary incontinence in briefs', answer: 0 },
    { text: 'Eats little protein', answer: 0 },
    { text: 'Finds the bedpan painful, so she ignores the urge to pass stool', answer: 1 }
  ],
  rationale: '<b>Opioids</b> slow the bowel, and ignoring the urge lets stool harden. <b>Shear</b> (high head of bed), <b>moisture</b>, and <b>low protein</b> damage skin. <b>Immobility</b> causes both pressure injury and slow bowel movement.',
  tip: '' },

{ id: 'cs24q3', cat: 'bcc', caseId: 'bcc-immobile', step: 3, lesson: 'bccd-bowel', type: 'bowtie', diff: 3, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Complete the diagram: the condition the client is most likely experiencing, 2 actions the nurse should take, and 2 parameters to monitor.',
  conditions: ['Fecal impaction', 'C. difficile infection', 'Bowel perforation', 'Normal return of bowel function'],
  condAns: 0,
  actions: ['Check gently for impaction by digital exam, per protocol', 'Give loperamide for the liquid stool', 'Ask the provider for a scheduled bowel regimen (for example, a stimulant laxative)', 'Stop all pain medicine', 'Insert a nasogastric tube'],
  actAns: [0, 2],
  params: ['Frequency and consistency of bowel movements', 'Abdominal distension and bowel sounds', 'Pupil size', 'Capillary blood glucose', 'Hearing'],
  parAns: [0, 1],
  rationale: 'Four days without a bowel movement, opioids, immobility, a firm distended abdomen, and <b>liquid stool seeping</b> suggest <b>impaction</b>. Check for it and start a scheduled bowel regimen. Loperamide would worsen it, and stopping pain medicine would stop her from moving. No fever, rigid abdomen, or new antibiotics point to perforation or C. diff.',
  tip: 'Opioid ordered? Bowel regimen should be ordered too.' },

{ id: 'cs24q4', cat: 'bcc', caseId: 'bcc-immobile', step: 4, lesson: 'bccd-skin', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which interventions should the nurse include in the plan of care? <b>Select all that apply.</b>',
  options: ['Reposition at least every 2 hours using a 30-degree side tilt, with a pillow between the knees.', 'Keep the head of the bed at 30 degrees or lower unless contraindicated.', 'Give the oral analgesic about 30 minutes before turning and therapy.', 'Massage the red skin around the sacral wound.', 'Use a donut-shaped cushion when she sits in the chair.', 'Request a dietitian consult for high-protein, high-calorie supplements.', 'Float her heels off the bed with a pillow under her calves.'],
  answer: [0, 1, 2, 5, 6],
  why: ['Relieves pressure; pillow keeps the new hip from crossing midline (posterior approach).', 'Lowers shear on the sacrum.', 'Pain control makes turning and walking possible.', 'Massage damages fragile tissue.', 'Donut cushions cut off blood flow around the ring.', 'Protein and calories are needed for healing.', 'Heels are at high risk.'],
  rationale: 'Plan: <b>turn regularly</b>, <b>low head of bed</b>, <b>premedicate before activity</b>, <b>protein and calories</b>, and <b>float heels</b>. Never massage reddened bony areas or use donut cushions.',
  tip: '' },

{ id: 'cs24q5', cat: 'bcc', caseId: 'bcc-immobile', step: 5, lesson: 'bccd-pain', type: 'matrix', diff: 3, topic: 'Take action',
  stem: '<b>Take action.</b> For each nursing action, indicate whether it is <b>indicated</b> or <b>contraindicated</b> for this client.',
  cols: ['Indicated', 'Contraindicated'],
  rows: [
    { text: 'Reassess pain and sedation 30 to 60 minutes after the oral oxycodone dose.', answer: 0 },
    { text: 'Pack the sacral wound with wet-to-dry gauze.', answer: 1 },
    { text: 'Help her to the bedside commode 30 minutes after breakfast.', answer: 0 },
    { text: 'Withhold the analgesic because opioids cause constipation.', answer: 1 },
    { text: 'Cover the sacral wound with a foam or hydrocolloid dressing.', answer: 0 },
    { text: 'Clean the skin and apply a moisture barrier after each incontinence episode.', answer: 0 }
  ],
  rationale: 'Reassess oral opioids at about <b>30–60 minutes</b> (peak effect). A stage 2 wound needs a <b>moist, protective dressing</b>, not wet-to-dry gauze, which tears healthy tissue. Using the commode after a meal takes advantage of the <b>gastrocolic reflex</b>. Treat pain and constipation together rather than withholding pain relief.',
  tip: '' },

{ id: 'cs24q6', cat: 'bcc', caseId: 'bcc-immobile', step: 6, lesson: 'bccd-nutrition', type: 'sata', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> One week later, which findings show that the plan is <b>effective</b>? <b>Select all that apply.</b>',
  options: ['Sacral wound now 1.5 × 1 cm, pink, with edges closing.', 'Soft, formed bowel movement every 1 to 2 days.', 'Eats about 75% of meals plus two supplements a day.', 'Pain 3/10 and turns herself when reminded.', 'New purple, intact area over the left heel.', 'Sleeps most of the day; RR 10 after oxycodone.', 'Liquid stool continues to leak.'],
  answer: [0, 1, 2, 3],
  why: ['Wound healing.', 'Regular bowel pattern.', 'Better intake.', 'Pain controlled; she moves.', 'Possible deep tissue pressure injury.', 'Oversedation; respiratory depression.', 'Impaction may still be present.'],
  rationale: 'Effective care shows a <b>smaller wound</b>, <b>regular soft stools</b>, <b>better intake</b>, and <b>controlled pain with more movement</b>. A purple intact heel area, oversedation with RR 10, and ongoing leaking stool all need follow-up.',
  tip: 'In evaluation items, a new problem means the plan is not fully working.' }
);
