/* NCLEX Prep — more NGN case studies (original): charge nurse assignment, legal/ethical day, depression with suicide risk. */
window.NCLEX_CASES.push(
  { id: 'moc-assign', title: 'Five clients, one LPN, one AP', subtitle: 'Prioritization & delegation · Management of Care',
    info: '<p><b>Medical-surgical unit, 07:30.</b> The RN is the charge nurse today and also has a team of 5 clients. An LPN and an assistive personnel (AP) share the team. Another RN on the unit has a lighter assignment. Handoff and first rounds show:</p>' +
          '<table class="vitals"><tr><th>Bed</th><th>Client</th><th>Findings</th></tr>' +
          '<tr><td>1</td><td>68-year-old man, COPD exacerbation, day 3</td><td>SpO2 90% on 2 L (baseline 88–92%), RR 22, says breathing is "about the same as usual." Scheduled oral prednisone and inhaler due.</td></tr>' +
          '<tr><td>2</td><td>61-year-old woman, day 2 after open bowel resection</td><td>Has refused to walk since surgery. Sudden sharp chest pain when breathing in, HR 122, RR 30, SpO2 88% on room air. Says, "I can’t get enough air."</td></tr>' +
          '<tr><td>3</td><td>79-year-old woman, ischemic stroke 5 days ago, awaiting rehab</td><td>Stable vital signs, left-sided weakness, needs help bathing and moving to the chair.</td></tr>' +
          '<tr><td>4</td><td>47-year-old man, new type 2 diabetes, discharge today on insulin</td><td>Glucose 164 mg/dL. Asks to "learn how to give my own shots before I go."</td></tr>' +
          '<tr><td>5</td><td>74-year-old woman, heart failure</td><td>Weight up 1.8 kg (4 lb) since yesterday, new crackles in both lung bases, mild ankle edema. Apical pulse 74, potassium 4.1 mEq/L.</td></tr></table>' },
  { id: 'moc-ethics', title: 'Consent, code status, and a wrong dose', subtitle: 'Legal & ethical practice · Management of Care',
    info: '<p><b>Medical unit, 09:30.</b> An 81-year-old man with metastatic lung cancer was admitted last night with a large pleural effusion. A thoracentesis is planned for 11:00. On admission he was alert and oriented and clearly explained his wishes. His advance directive names his wife as health care agent and states he does not want CPR or intubation. A DNR order is on the chart.</p>' +
          '<p>At 08:30 the nurse gave IV hydromorphone 1 mg; the prescription was for 0.5 mg. At 09:00 he received lorazepam 1 mg IV for anxiety.</p>' +
          '<table class="vitals"><tr><th>HR</th><th>BP</th><th>RR</th><th>SpO2</th><th>Sedation</th></tr><tr><td>84</td><td>116/70</td><td>12</td><td>92% on 2 L</td><td>Drowsy, wakes to voice</td></tr></table>' +
          '<p>The provider doing the procedure calls: "Just get him to sign the consent so we stay on schedule." His daughter, who just arrived from out of state, says, "I want everything done. Cancel that DNR now." A caller who says he is the client’s nephew asks the unit clerk "how bad it really is."</p>' },
  { id: 'psy-suicide', title: 'Goodbye note on her laptop', subtitle: 'Depression with suicide risk · Psychosocial Integrity',
    info: '<p><b>Inpatient psychiatric unit, day 2, 10:00.</b> A 19-year-old college student was admitted voluntarily after her roommate found a bag of about 40 saved acetaminophen and diphenhydramine tablets and a goodbye note on her laptop. Her relationship ended 3 weeks ago and she is failing two classes. Her father died by suicide 4 years ago. She has 5–6 drinks most weekends.</p>' +
          '<table class="vitals"><tr><th>HR</th><th>BP</th><th>Sleep</th><th>Weight change</th><th>PHQ-9</th></tr><tr><td>76</td><td>112/70</td><td>3 h/night</td><td>−5 kg in 1 month</td><td>23</td></tr></table>' +
          '<p>Sertraline 50 mg daily was started yesterday. She avoids eye contact and says quietly, "Everyone would be better off without me." Later she asks the nurse for a razor to shave her legs.</p>' }
);

window.NCLEX_QUESTIONS.push(

/* ───────────── CHARGE NURSE ASSIGNMENT ───────────── */
{ id: 'cs19q1', cat: 'moc', caseId: 'moc-assign', step: 1, lesson: 'mocd-priority', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> The nurse reviews the findings from first rounds. Click to highlight the findings that require <b>follow-up</b>.',
  segments: ['Bed 1: SpO2 90% on 2 L; says breathing is "about the same as usual."', 'Bed 2: HR 122, RR 30, SpO2 88% on room air.', 'Bed 2: sudden sharp chest pain when breathing in; "I can’t get enough air."', 'Bed 3: stable vital signs; needs help bathing and moving to the chair.', 'Bed 4: glucose 164 mg/dL; wants to learn to give his own insulin.', 'Bed 5: weight up 1.8 kg (4 lb) since yesterday.', 'Bed 5: new crackles in both lung bases.', 'Bed 5: apical pulse 74, potassium 4.1 mEq/L.'],
  answer: [1, 2, 5, 6],
  rationale: 'Bed 2 has <b>sudden pleuritic chest pain, tachycardia, tachypnea, and hypoxemia</b>, which is a new and unstable change. Bed 5’s <b>overnight gain of more than 1 kg (2–3 lb) with new crackles</b> signals worsening heart failure. Bed 1’s SpO2 is within his COPD baseline, Bed 3 is stable, Bed 4’s glucose and teaching request are routine, and Bed 5’s pulse and potassium are within normal limits.',
  tip: 'Compare each finding with the client’s own baseline: "new" and "sudden" are the words that matter.' },

{ id: 'cs19q2', cat: 'moc', caseId: 'moc-assign', step: 2, lesson: 'mocd-priority', type: 'cloze', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Complete the sentences.',
  text: 'Bed 2’s sudden pleuritic chest pain and hypoxemia after days of not walking most likely point to {{0}}. Bed 5’s weight gain and new crackles point to {{1}}. Bed 1’s SpO2 of 90% is {{2}}.',
  blanks: [
    { options: ['pulmonary embolism', 'incisional pain', 'anxiety after surgery'], answer: 0 },
    { options: ['fluid volume excess', 'dehydration', 'expected aging changes'], answer: 0 },
    { options: ['near his usual baseline', 'a sign of acute respiratory failure', 'a reason to raise his oxygen to 6 L'], answer: 0 }
  ],
  rationale: 'Immobility after abdominal surgery raises the risk of DVT, and a clot that travels to the lung causes <b>sudden dyspnea, pleuritic pain, tachycardia, and hypoxemia</b>. Incisional pain or anxiety would not explain an SpO2 of 88%. In heart failure, rapid weight gain plus crackles means <b>fluid overload</b>. Clients with chronic CO2 retention usually have a target SpO2 of 88–92%, so high-flow oxygen is not indicated for Bed 1.',
  tip: '' },

{ id: 'cs19q3', cat: 'moc', caseId: 'moc-assign', step: 3, lesson: 'mocd-priority', type: 'mc', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Which client should the nurse see <b>first</b>?',
  options: ['Bed 1, the client with COPD and SpO2 90% on 2 L', 'Bed 2, the client 2 days after bowel resection', 'Bed 4, the client who needs insulin teaching before discharge', 'Bed 5, the client with heart failure and new crackles'],
  answer: 1,
  why: ['Within his baseline; stable.', 'Correct. Sudden, unstable change in breathing and circulation.', 'Important, but teaching can wait until unstable clients are safe.', 'Needs assessment soon, but she is not as unstable as Bed 2.'],
  rationale: 'Use <b>ABCs plus "acute and unexpected beats chronic and expected."</b> Bed 2 has a sudden drop in oxygenation with tachycardia, which can quickly become life-threatening. Bed 5 is worsening but more slowly and is second. Bed 1 is at his baseline, and Bed 4’s teaching is important but not urgent.',
  tip: 'The client with a sudden change in airway, breathing, or circulation goes first.' },

{ id: 'cs19q4', cat: 'moc', caseId: 'moc-assign', step: 4, lesson: 'mocd-delegation', type: 'matrix', diff: 3, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> The nurse plans the team’s work. For each task, indicate the team member who is the <b>most appropriate</b> to do it.',
  cols: ['RN', 'LPN', 'AP'],
  rows: [
    { text: 'Assess Bed 5’s lung sounds and edema and call the provider about the weight gain', answer: 0 },
    { text: 'Give Bed 1’s scheduled oral prednisone and inhaler', answer: 1 },
    { text: 'Help Bed 3 bathe and move to the chair', answer: 2 },
    { text: 'Teach Bed 4 how to draw up and inject insulin for the first time', answer: 0 },
    { text: 'Reinforce pursed-lip breathing that Bed 1 was taught yesterday', answer: 1 },
    { text: 'Measure and record Bed 5’s intake and output', answer: 2 },
    { text: 'Stay with Bed 2 and assess her until the rapid response team arrives', answer: 0 }
  ],
  rationale: 'The RN keeps <b>assessment, initial teaching, evaluation, and unstable clients</b> (Beds 2 and 5, and first-time insulin teaching for Bed 4). The LPN can give <b>scheduled medications to stable clients</b> and <b>reinforce</b> teaching already given. The AP does <b>routine care for stable clients</b>: hygiene, mobility, and measuring intake and output. The RN stays accountable for every task delegated.',
  tip: 'LPNs reinforce, RNs teach. APs do tasks, not judgment.' },

{ id: 'cs19q5', cat: 'moc', caseId: 'moc-assign', step: 5, lesson: 'mocd-collab', type: 'sata', diff: 2, topic: 'Take action',
  stem: '<b>Take action.</b> In Bed 2’s room, her SpO2 is now 86% and she is more anxious. Which actions should the nurse take? <b>Select all that apply.</b>',
  options: ['Call the rapid response team', 'Raise the head of the bed and apply oxygen per protocol', 'Ask the other RN to take charge duties and check Bed 5 while the nurse stays with Bed 2', 'Have the AP sit with her while the nurse reads her chart at the desk', 'Massage her calves to look for a tender area', 'Check that she has a working IV line', 'Give her next dose of enoxaparin now, before it is due'],
  answer: [0, 1, 2, 5],
  why: ['Correct. Unstable client needs a team now.', 'Correct. Eases breathing and treats hypoxemia.', 'Correct. Reassign work so other clients stay safe.', 'An unstable client needs the RN at the bedside.', 'Massage can dislodge a clot.', 'Correct. Needed for anticoagulants and emergency drugs.', 'Never change a dose or time without a prescription.'],
  rationale: 'A client whose oxygenation is falling needs the <b>RN at the bedside, oxygen, positioning, IV access, and the rapid response team</b>. As charge nurse, the RN must <b>hand off charge duties</b> and ask another RN to cover the second-priority client. Leaving an unstable client with an AP is unsafe delegation. Rubbing the legs can move a clot, and giving an anticoagulant early is a medication error.',
  tip: 'Stay with the unstable client and move the other work to someone else.' },

{ id: 'cs19q6', cat: 'moc', caseId: 'moc-assign', step: 6, lesson: 'mocd-delegation', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> At 12:00 the nurse reviews the team’s work. For each finding, indicate whether the plan was <b>effective</b> or <b>needs follow-up</b>.',
  cols: ['Effective', 'Needs follow-up'],
  rows: [
    { text: 'Bed 2: transferred to step-down, on a heparin infusion; SpO2 95% on 4 L, HR 96', answer: 0 },
    { text: 'The AP reports at 12:00 that Bed 3’s BP was 182/100 at 08:00', answer: 1 },
    { text: 'The LPN reports Bed 1 used pursed-lip breathing correctly; SpO2 91%', answer: 0 },
    { text: 'Bed 4 drew up and injected his insulin correctly while the nurse watched', answer: 0 },
    { text: 'The AP did not record Bed 5’s output because "the unit was busy"', answer: 1 },
    { text: 'Bed 5: 1,100 mL urine after IV furosemide; crackles decreased', answer: 0 }
  ],
  rationale: 'Stable oxygenation, correct return demonstration, and diuresis show the interventions worked. A BP of 182/100 in a client with a recent stroke had to be <b>reported right away</b>, not 4 hours later, so the RN must check the client now and clarify reporting expectations with the AP. Missing intake and output means the RN cannot judge Bed 5’s response to the diuretic. Delegation includes giving <b>clear instructions on what to report and when</b>, then following up.',
  tip: 'When you delegate, say exactly which values to report and by what time.' },

/* ───────────── LEGAL & ETHICAL ───────────── */
{ id: 'cs20q1', cat: 'moc', caseId: 'moc-ethics', step: 1, lesson: 'mocd-legal', type: 'highlight', diff: 2, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> The nurse reviews the client’s record and the morning events. Click to highlight the findings that require <b>follow-up</b>.',
  segments: ['Alert and oriented on admission.', 'Advance directive names his wife as health care agent.', 'Received hydromorphone 1 mg IV; prescribed dose was 0.5 mg.', 'RR 12, drowsy, wakes to voice.', 'Lorazepam 1 mg IV given at 09:00.', 'DNR order is on the chart.', 'Daughter says, "Cancel that DNR now."', 'Caller says he is the nephew and asks how bad it is.'],
  answer: [2, 3, 4, 6, 7],
  rationale: 'A <b>double dose of an opioid</b> plus a benzodiazepine, with a lowered RR and drowsiness, needs close monitoring and also means he <b>cannot give valid consent right now</b>. The daughter’s demand conflicts with the client’s own documented wishes, and the caller is an unverified person asking for protected information. A valid advance directive, a DNR order that matches it, and being alert on admission are not problems.',
  tip: '' },

{ id: 'cs20q2', cat: 'moc', caseId: 'moc-ethics', step: 2, lesson: 'mocd-legal', type: 'cloze', diff: 3, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Complete the sentences.',
  text: 'At 09:30 the client {{0}} give valid informed consent, because {{1}}. While he has decision-making capacity, his code status is decided by {{2}}.',
  blanks: [
    { options: ['cannot', 'can', 'only needs his daughter’s agreement to'], answer: 0 },
    { options: ['he recently received an opioid and a sedative and is drowsy', 'he is over 80 years old', 'he has a cancer diagnosis'], answer: 0 },
    { options: ['the client himself', 'his daughter', 'his wife, as health care agent'], answer: 0 }
  ],
  rationale: 'Informed consent requires a client who is <b>competent, informed, and acting voluntarily</b>; recent sedating drugs with drowsiness make his signature invalid. Age and diagnosis alone do not remove capacity. A health care agent makes decisions <b>only when the client lacks capacity</b>, and a relative who disagrees, like the daughter, cannot override a capable adult’s DNR choice.',
  tip: 'Sedated = no signature. Wait until the client is alert again.' },

{ id: 'cs20q3', cat: 'moc', caseId: 'moc-ethics', step: 3, lesson: 'mocd-priority', type: 'mc', diff: 2, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Which issue should the nurse address <b>first</b>?',
  options: ['The daughter’s request to cancel the DNR order', 'Risk for respiratory depression from the extra opioid dose', 'The provider’s request for a signed consent', 'Completing the incident report for the medication error'],
  answer: 1,
  why: ['Needs a meeting, but it is not a physical threat right now.', 'Correct. Breathing is the most urgent concern.', 'The procedure can be delayed; it is not urgent.', 'Done after the client is safe, the same shift.'],
  rationale: 'Physical safety comes first. A double opioid dose plus lorazepam with an RR of 12 and drowsiness can progress to <b>respiratory depression</b>, so the nurse assesses sedation, RR, and SpO2 and keeps naloxone available. A DNR order means no CPR or intubation if his heart or breathing stops; it does <b>not</b> mean withholding the treatment of a drug error. The consent, family conflict, and incident report follow.',
  tip: 'The client’s body first, the paperwork and conversations after.' },

{ id: 'cs20q4', cat: 'moc', caseId: 'moc-ethics', step: 4, lesson: 'mocd-quality', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which actions should the nurse include after the hydromorphone error? <b>Select all that apply.</b>',
  options: ['Monitor sedation level, RR, and SpO2 often and keep naloxone at hand', 'Notify the prescriber of the dose that was given', 'Complete an incident (occurrence) report per facility policy', 'Write "incident report completed" in the client’s progress notes', 'Chart the dose given and the client’s response factually in the record', 'Wait to report the error until it is clear whether he is harmed', 'Ask a coworker to co-sign that 0.5 mg was given'],
  answer: [0, 1, 2, 4],
  why: ['Correct. Detects respiratory depression early.', 'Correct. The provider may change the plan.', 'Correct. Used for quality improvement.', 'The incident report is not mentioned in the chart.', 'Correct. Facts only, no blame.', 'Report errors right away, harm or not.', 'Falsifying the record.'],
  rationale: 'After an error: <b>assess and monitor the client, notify the provider, document factually in the chart, and complete an incident report</b>. The incident report is a confidential quality-improvement tool, so it is <b>not referenced or filed in the medical record</b>. Errors are reported promptly even if no harm is seen, and false documentation is fraud.',
  tip: 'Chart what happened, not that a report was filed.' },

{ id: 'cs20q5', cat: 'moc', caseId: 'moc-ethics', step: 5, lesson: 'mocd-ethics', type: 'matrix', diff: 3, topic: 'Take action',
  stem: '<b>Take action.</b> For each nurse action, indicate whether it is <b>appropriate</b> or <b>not appropriate</b>.',
  cols: ['Appropriate', 'Not appropriate'],
  rows: [
    { text: 'Tell the provider, "He had extra hydromorphone and lorazepam and is drowsy. He can’t sign a valid consent now."', answer: 0 },
    { text: 'Have the client sign the consent while his daughter watches as a witness', answer: 1 },
    { text: 'Tell the clerk to give the caller no information and to take a message for the client or his wife', answer: 0 },
    { text: 'Tell the daughter the DNR will be canceled because a family member objects', answer: 1 },
    { text: 'Arrange a meeting with the client (once alert), his wife, the daughter, and the provider to discuss his wishes', answer: 0 },
    { text: 'Share the client’s condition with the caller once he gives the client’s date of birth', answer: 1 }
  ],
  rationale: 'The nurse is an <b>advocate</b>: delay a consent signed under sedation and tell the provider why. Health information goes only to people the <b>client has authorized</b>, and knowing a birth date does not verify a caller. A capable client’s DNR choice stands, but a family meeting (with the chaplain, palliative care, or ethics team if needed) helps the daughter understand and grieve. Obtaining consent is the provider’s duty; the nurse may witness the signature.',
  tip: 'Advocate for the client’s wishes, not the loudest family member.' },

{ id: 'cs20q6', cat: 'moc', caseId: 'moc-ethics', step: 6, lesson: 'mocd-legal', type: 'highlight', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> The nurse reviews the notes at 14:00. Click to highlight the findings that show the plan was <b>effective</b>.',
  segments: ['RR 16, SpO2 95% on 2 L, awake and oriented.', 'Client explained the risks, benefits, and alternatives of thoracentesis in his own words before signing.', 'Consent signed at 13:30; signature witnessed by the nurse.', 'Client repeated that he wants no CPR or intubation; daughter says she will respect his choice.', 'Incident report copy placed in the client’s chart.', 'Nephew called again and a float nurse read him the client’s lab results.'],
  answer: [0, 1, 2, 3],
  rationale: 'Normal breathing and alertness show the drug error caused no lasting harm, and an alert client who can <b>restate the procedure in his own words</b> gives valid consent. The client confirming his wishes and the daughter accepting them resolve the conflict. Putting the incident report in the chart and giving information to an unauthorized caller are new problems that need follow-up and staff education.',
  tip: '' },

/* ───────────── DEPRESSION WITH SUICIDE RISK ───────────── */
{ id: 'cs21q1', cat: 'psy', caseId: 'psy-suicide', step: 1, lesson: 'psyd-depression', type: 'highlight', diff: 1, topic: 'Recognize cues',
  stem: '<b>Recognize cues.</b> Click to highlight the findings that <b>increase her suicide risk</b> or require <b>immediate follow-up</b>.',
  segments: ['Saved about 40 tablets and wrote a goodbye note.', 'Father died by suicide.', 'Recent breakup and failing two classes.', 'Has 5–6 drinks most weekends.', 'HR 76, BP 112/70.', 'Says, "Everyone would be better off without me."', 'Asks for a razor to shave her legs.', 'Admitted voluntarily.'],
  answer: [0, 1, 2, 3, 5, 6],
  rationale: 'A <b>specific plan with a stockpiled means and a note</b> shows high lethality. Family history of suicide, recent losses, alcohol misuse, and feeling like a burden all add risk, and a razor is a sharp object not allowed under suicide precautions. Her vital signs are normal, and a voluntary admission does not add risk.',
  tip: '' },

{ id: 'cs21q2', cat: 'psy', caseId: 'psy-suicide', step: 2, lesson: 'psyd-depression', type: 'cloze', diff: 2, topic: 'Analyze cues',
  stem: '<b>Analyze cues.</b> Complete the sentences.',
  text: 'A plan with a gathered means and a note shows {{0}} suicide risk. In clients younger than 25, starting sertraline {{1}} the risk of suicidal thoughts in the first weeks, and the full effect on mood usually takes {{2}}.',
  blanks: [
    { options: ['high', 'low', 'no'], answer: 0 },
    { options: ['may increase', 'eliminates', 'has no effect on'], answer: 0 },
    { options: ['4–6 weeks', '1–2 days', '6 months'], answer: 0 }
  ],
  rationale: 'Plan, means, and preparation (a note) mean <b>high risk</b>. Antidepressants carry a <b>boxed warning for suicidal thinking in people younger than 25</b>, mostly in the first weeks and after dose changes. Energy can improve before mood does, which can give a client the energy to act on a plan, so close monitoring continues.',
  tip: 'Energy returns before mood lifts: watch closely in weeks 1–4.' },

{ id: 'cs21q3', cat: 'psy', caseId: 'psy-suicide', step: 3, lesson: 'psyd-depression', type: 'mc', diff: 1, topic: 'Prioritize hypotheses',
  stem: '<b>Prioritize hypotheses.</b> Which client problem is the <b>highest</b> priority?',
  options: ['Disturbed sleep pattern', 'Risk for suicide', 'Imbalanced nutrition: less than body requirements', 'Risk for alcohol withdrawal'],
  answer: 1,
  why: ['Real, but not life-threatening now.', 'Correct. Plan, means, and intent.', 'Addressed after safety.', 'Weekend drinking; low withdrawal risk on day 2.'],
  rationale: 'Safety is the top priority in psychiatric care. A recent plan with a gathered means makes <b>risk for suicide</b> the most urgent problem. Sleep and nutrition problems are symptoms of depression to address after safety. Her drinking is a risk factor, but withdrawal is unlikely and is not the main threat.',
  tip: '' },

{ id: 'cs21q4', cat: 'psy', caseId: 'psy-suicide', step: 4, lesson: 'psyd-depression', type: 'sata', diff: 2, topic: 'Generate solutions',
  stem: '<b>Generate solutions.</b> Which interventions should the nurse include in her plan of care? <b>Select all that apply.</b>',
  options: ['Ask directly, "Are you thinking about killing yourself?" and about her plan', 'Remove sharps, belts, cords, and other items she could use for self-harm', 'Maintain the observation level ordered, with checks at irregular times', 'Let her use a razor alone in the bathroom with the door closed', 'Promise to keep what she says about suicide a secret', 'Work with her on a written safety plan that includes 988', 'Rely on a signed no-suicide contract to keep her safe'],
  answer: [0, 1, 2, 5],
  why: ['Correct. Asking directly does not plant the idea.', 'Correct. Removes means.', 'Correct. Irregular checks cannot be predicted.', 'Unsafe; no sharps without direct supervision.', 'Safety information must be shared with the team.', 'Correct. Warning signs, coping steps, contacts, crisis line.', 'Not effective as the main safety measure.'],
  rationale: 'Suicide precautions mean <b>asking directly, removing means, close observation at unpredictable times, and a collaborative safety plan</b> (warning signs, coping strategies, people to contact, the 988 Suicide & Crisis Lifeline). The nurse cannot keep self-harm plans secret. No-suicide contracts are not proven to prevent suicide and can give staff false reassurance.',
  tip: 'Asking about suicide does not increase risk; not asking can miss it.' },

{ id: 'cs21q5', cat: 'psy', caseId: 'psy-suicide', step: 5, lesson: 'psyd-depression', type: 'bowtie', diff: 3, topic: 'Take action',
  stem: '<b>Take action.</b> On day 6 the client is suddenly calm and smiling. She has given her journal and a bracelet to another client and says, "I’ve finally figured everything out. I’m at peace now." She was sleeping 3 hours a night and is now sleeping 6. Complete the diagram: the condition she is most likely experiencing, 2 actions the nurse should take, and 2 parameters to monitor.',
  conditions: ['Full response to sertraline', 'Increased risk of a suicide attempt', 'Serotonin syndrome', 'Hypomania caused by the antidepressant'],
  condAns: 1,
  actions: ['Lower her observation level because her mood has improved', 'Grant an off-unit pass as a reward', 'Ask her directly about suicidal thoughts, plan, and intent', 'Hold the next dose of sertraline', 'Increase observation per policy and notify the provider'],
  actAns: [2, 4],
  params: ['Serum sodium', 'Statements about suicide, plan, and intent', 'Bowel sounds', 'Behaviors such as giving away items or saying goodbye', 'Deep tendon reflexes'],
  parAns: [1, 3],
  rationale: 'A <b>sudden calm after severe depression, giving away belongings, and "I’ve figured everything out"</b> can mean she has decided on suicide; a real response to sertraline happens gradually over weeks. Serotonin syndrome causes agitation, fever, tremor, and hyperreflexia, and hypomania causes pressured speech and less need for sleep, not peaceful withdrawal. The nurse <b>asks directly, increases observation, and tells the provider</b>, then keeps monitoring what she says and does. Lowering observation or giving a pass would be dangerous.',
  tip: 'A sudden "peace" after deep depression is a warning sign, not a cure.' },

{ id: 'cs21q6', cat: 'psy', caseId: 'psy-suicide', step: 6, lesson: 'psyd-depression', type: 'matrix', diff: 2, topic: 'Evaluate outcomes',
  stem: '<b>Evaluate outcomes.</b> Before discharge on day 12, the nurse reviews her teaching. For each statement, indicate whether it shows the teaching was <b>understood</b> or <b>needs more teaching</b>.',
  cols: ['Understood', 'Needs more teaching'],
  rows: [
    { text: '"I’ll keep taking sertraline even when I feel better and talk to my provider before stopping."', answer: 0 },
    { text: '"If it isn’t fully working in another week, I’ll just stop taking it."', answer: 1 },
    { text: '"If I start thinking about hurting myself, I’ll follow my safety plan and call or text 988."', answer: 0 },
    { text: '"My mom will lock up the medicines at home and hold my prescriptions."', answer: 0 },
    { text: '"A few drinks on the weekend will help me relax while I’m on this medicine."', answer: 1 },
    { text: '"I’ll tell my provider if I feel restless, agitated, or can’t sleep."', answer: 0 }
  ],
  rationale: 'Correct statements show she will <b>continue the SSRI, use her safety plan and 988, limit access to means, and report activation symptoms</b> such as restlessness or agitation. Sertraline needs 4–6 weeks for full effect and should not be stopped suddenly, because stopping can cause discontinuation symptoms and relapse. Alcohol is a depressant that worsens mood and raises suicide risk, so she needs more teaching on both points.',
  tip: '' }
);
