/* NCLEX Prep — NGN-format set s26 (original). Lesson-linked practice: child mental health, respiratory drugs, oncology/immunosuppressants, labor complications, immunizations, community health. */
window.NCLEX_QUESTIONS.push(

/* ===== psyd-child ===== */
{ id: 's26psy1', cat: 'psy', lesson: 'psyd-child', type: 'sata', diff: 2, topic: 'Hospitalized child with autism',
  stem: 'A 5-year-old with autism spectrum disorder is admitted after an appendectomy. The parent says he uses a picture board to communicate and becomes very upset when his routine changes. HR 104/min, temperature 99.1°F (37.3°C), pain controlled. Which interventions should the nurse include in the plan of care? <b>Select all that apply.</b>',
  options: ['Assign the same nurses to the child across shifts as much as possible', 'Ask the parent about triggers, calming strategies, and how the child communicates', 'Use a picture sequence to prepare the child before the dressing change', 'Encourage the child to join the group activity in the busy playroom', 'Take away his stuffed animal to lower the risk of wound infection', 'Give the child a warning before each transition, such as going for an x-ray', 'Approach quickly and hug the child to reassure him'],
  answer: [0, 1, 2, 5],
  why: ['Correct. Familiar caregivers keep the environment predictable.', 'Correct. Parents know the child’s triggers and communication methods best.', 'Correct. Pictures or social stories make procedures predictable.', 'A noisy, crowded room adds sensory overload; this is not the time for new social challenges.', 'A comfort object lowers distress; clean it rather than remove it.', 'Correct. Warnings before transitions reduce meltdowns.', 'Children with ASD often dislike sudden touch; approach slowly.'],
  rationale: 'For a hospitalized child with autism, the goal is a <b>predictable, low-stimulation environment</b> that follows the home routine. Consistent caregivers, parent input, visual preparation, and warnings before transitions all lower distress. A busy playroom, removing a comfort item, and sudden touch add overload and can trigger a meltdown.',
  tip: 'ASD in the hospital: same people, same routine, low stimulation, pictures.' },

{ id: 's26psy2', cat: 'psy', lesson: 'psyd-child', type: 'matrix', diff: 2, topic: 'Evaluating stimulant therapy',
  stem: 'An 8-year-old with ADHD has taken extended-release methylphenidate for 3 months. The nurse reviews the follow-up visit data. For each finding, indicate whether it is <b>expected/effective</b> or <b>requires follow-up</b>.',
  cols: ['Expected or effective', 'Requires follow-up'],
  rows: [
    { text: 'Teacher reports he now finishes most classwork', answer: 0 },
    { text: 'Weight has dropped from the 60th to the 30th percentile', answer: 1 },
    { text: 'Eats little at lunch but a large dinner; weight steady on his growth curve', answer: 0 },
    { text: 'Fainted during soccer practice last week', answer: 1 },
    { text: 'BP above the 95th percentile for age and height at two visits', answer: 1 },
    { text: 'Parent gives the dose at 7 AM with breakfast', answer: 0 }
  ],
  rationale: 'Better focus at school shows the drug is <b>working</b>, and mild lunchtime appetite loss is manageable if weight stays on the growth curve. A drop across growth percentiles, a sustained BP above the 95th percentile, and fainting are <b>report-now</b> findings: stimulants suppress appetite and raise BP and HR, and syncope may signal a cardiac problem. Morning dosing with breakfast is correct teaching.',
  tip: 'Stimulants: plot growth, check BP/HR, ask about fainting and chest pain.' },

{ id: 's26psy3', cat: 'psy', lesson: 'psyd-child', type: 'cloze', diff: 2, topic: 'Fluoxetine in adolescents',
  stem: 'A 16-year-old with major depressive disorder is starting fluoxetine. The nurse is planning teaching for the teen and family. <b>Complete the sentences.</b>',
  text: 'Fluoxetine has a boxed warning for {{0}}. The risk is highest {{1}}, so the nurse plans {{2}} early in treatment. The family should {{3}}.',
  blanks: [
    { options: ['increased suicidal thinking', 'hypertensive crisis with cheese', 'permanent growth slowing'], answer: 0 },
    { options: ['in the first weeks and after dose changes', 'only after 6 months of treatment', 'only when the drug is stopped'], answer: 0 },
    { options: ['weekly contact', 'a visit in 3 months', 'contact only if the teen asks'], answer: 0 },
    { options: ['lock up or remove firearms and medications and report agitation or new talk of death', 'give an extra dose if the teen seems irritable', 'stop the drug if the teen feels tired'], answer: 0 }
  ],
  rationale: 'Antidepressants carry a <b>boxed warning for increased suicidal thinking under age 25</b>, highest in the first weeks and after dose changes. Close (weekly) contact early lets the team catch worsening mood. Families should <b>lock up or remove firearms and medications</b> and report agitation or new suicidal talk. Extra doses or stopping on their own are unsafe.',
  tip: 'Teen + antidepressant = watch closely early; secure guns and pills.' },

{ id: 's26psy4', cat: 'psy', lesson: 'psyd-child', type: 'highlight', diff: 3, topic: 'Adolescent depression and suicide risk',
  stem: 'A 15-year-old is seen in the clinic for headaches. The nurse interviews the teen alone using HEADSSS and documents the findings. <b>Click to highlight the findings that require follow-up.</b>',
  segments: ['Lives with mother and younger brother.', 'Grades dropped from As and Bs to Ds this semester.', 'Quit the swim team and stopped seeing friends.', 'Plays guitar on weekends.', 'Says, “Everyone would be better off without me.”', 'Father keeps a handgun in an unlocked closet.', 'Sleeps about 9 hours on school nights.', 'Gave her favorite jacket and earbuds to friends last week.'],
  answer: [1, 2, 4, 5, 7],
  rationale: 'Teen depression often shows as <b>falling grades and withdrawal</b> rather than obvious sadness. Saying others would be better off without her and <b>giving away possessions</b> are suicide warning signs, and an <b>unlocked firearm</b> is access to lethal means. The nurse should ask directly about suicidal thoughts and a plan, and work with the family to lock up or remove the gun. Her living situation, a hobby, and normal sleep are not concerns.',
  tip: 'Ask directly about suicide; asking does not plant the idea.' },

{ id: 's26psy5', cat: 'psy', lesson: 'psyd-child', type: 'sata', diff: 2, topic: 'ODD: evaluating parent teaching',
  stem: 'The nurse teaches the parent of a 7-year-old with oppositional defiant disorder about behavior management. Which statements by the parent indicate the teaching was understood? <b>Select all that apply.</b>',
  options: ['“I’ll tell him the rules and the consequences ahead of time.”', '“His time-out will last about 7 minutes.”', '“I’ll praise him right away when he follows a rule.”', '“When he argues, I’ll keep going until he admits he’s wrong.”', '“The consequence can change depending on how tired I am that day.”', '“I’ll give him candy when he stops a tantrum so he calms down.”'],
  answer: [0, 1, 2],
  why: ['Correct. Clear rules and consequences stated in advance.', 'Correct. Time-out is about 1 minute per year of age.', 'Correct. Positive reinforcement of appropriate behavior.', 'This is a power struggle, which should be avoided.', 'Consequences must be consistent.', 'This rewards the tantrum and makes it more likely.'],
  rationale: 'Disruptive behavior responds to <b>clear, consistent rules and consequences stated in advance</b>, immediate praise for good behavior, and age-based time-outs (about 1 minute per year of age). Arguing until the child gives in is a power struggle, inconsistent consequences confuse the child, and treats after a tantrum reward the behavior.',
  tip: 'ODD/CD: consistent, predictable, positive, no power struggles.' },

{ id: 's26psy6', cat: 'psy', lesson: 'psyd-child', type: 'mc', diff: 3, topic: 'Guanfacine stopped abruptly',
  stem: 'A 9-year-old with ADHD takes guanfacine ER. At a clinic visit the parent says, “He seemed so tired that we stopped it 3 days ago.” The child has a headache. BP 138/92 mm Hg (previous visits 102/64), HR 98/min. Which action should the nurse take?',
  options: ['Notify the provider of the elevated BP and teach that guanfacine must not be stopped suddenly', 'Have the parent give a double dose today to make up for missed doses', 'Reassure the parent that headaches are common in children with ADHD', 'Recheck the blood pressure at the next routine visit in 1 month'],
  answer: 0,
  why: ['Correct. Abrupt stopping of an alpha-2 agonist causes rebound hypertension; the provider must decide how to restart or taper.', 'A double dose risks low BP, bradycardia, and heavy sedation.', 'This dismisses a real drug-related problem.', 'A large BP rise with headache needs action now, not in a month.'],
  rationale: 'Guanfacine and clonidine are alpha-2 agonists that lower BP and HR. Stopping them <b>suddenly causes rebound hypertension</b>, which explains the headache and BP well above this child’s baseline. The nurse reports the finding so the provider can direct restarting or tapering, and teaches the family not to stop the drug on their own. Tiredness is a known side effect to discuss with the provider, not a reason to stop.',
  tip: 'Alpha-2 agonists (guanfacine, clonidine): never stop abruptly.' },

/* ===== phd-resp ===== */
{ id: 's26ph1', cat: 'pharm', lesson: 'phd-resp', type: 'sata', diff: 1, topic: 'Acute asthma attack: actions',
  stem: 'A 24-year-old with asthma arrives at the emergency department. RR 30/min, HR 118/min, SpO2 89% on room air. The client speaks in short phrases, and peak flow is 40% of personal best. Which actions should the nurse anticipate? <b>Select all that apply.</b>',
  options: ['Place the client in high Fowler’s position', 'Apply oxygen to the prescribed SpO2 target', 'Give albuterol by nebulizer, often with ipratropium', 'Give a systemic corticosteroid early', 'Give salmeterol for fast relief', 'Give montelukast to stop the attack', 'Leave the client briefly to collect inhaler teaching materials'],
  answer: [0, 1, 2, 3],
  why: ['Correct. Upright positioning eases breathing.', 'Correct. The SpO2 is low.', 'Correct. A SABA is the rescue drug; ipratropium is often added in emergencies.', 'Correct. Steroids treat the inflammation and work over hours.', 'Salmeterol is a long-acting controller, not a rescue drug.', 'Montelukast is for prevention only.', 'Never leave a client in respiratory distress; teaching comes later.'],
  rationale: 'A peak flow under 50% of personal best is the <b>red zone</b>. Priority care is upright position, oxygen, a <b>short-acting beta-2 agonist</b> (often with ipratropium), and an early systemic steroid; IV magnesium is added for severe attacks. Salmeterol and montelukast do not relieve acute bronchospasm. The nurse stays with the client and delegates getting supplies.',
  tip: 'SABA saves; if it isn’t short-acting, it isn’t for an attack.' },

{ id: 's26ph2', cat: 'pharm', lesson: 'phd-resp', type: 'bowtie', diff: 3, topic: 'Silent chest in asthma',
  stem: 'A 10-year-old with asthma has received two albuterol treatments. An hour ago the child had loud wheezing. Now the wheezing is barely audible, the child is drowsy and cannot speak more than one word, and SpO2 is 87% on 2 L oxygen. RR 36/min, HR 142/min. ABG: pH 7.32, PaCO2 48 mm Hg. <b>Complete the diagram</b> by choosing the condition the client is most likely experiencing, 2 actions to take, and 2 parameters to monitor.',
  conditions: ['Impending respiratory failure from a severe asthma attack', 'Asthma that is improving with treatment', 'Anxiety-related hyperventilation', 'Expected side effects of albuterol'],
  condAns: 0,
  actions: ['Call the rapid response team and prepare for airway support', 'Give continuous albuterol and increase oxygen as prescribed', 'Document that the asthma is improving because the wheezing stopped', 'Give montelukast by mouth', 'Give diphenhydramine to help the child relax'],
  actAns: [0, 1],
  params: ['Level of consciousness and ability to speak', 'SpO2 and PaCO2', 'Serum lipase', 'Hemoglobin A1C', 'Urine specific gravity'],
  parAns: [0, 1],
  rationale: 'A <b>quiet chest</b> with drowsiness, one-word speech, falling SpO2, and a <b>rising PaCO2</b> means very little air is moving and the child is tiring out. Early in an attack PaCO2 is low from fast breathing; a normal or high PaCO2 signals <b>respiratory failure</b>. Escalate now: rapid response, continuous SABA, high-flow oxygen, and airway support. Montelukast does not treat an attack, and a sedating antihistamine could stop breathing.',
  tip: 'Wheezing that disappears while effort stays high is an emergency.' },

{ id: 's26ph3', cat: 'pharm', lesson: 'phd-resp', type: 'matrix', diff: 2, topic: 'Evaluating albuterol nebulizer',
  stem: 'Twenty minutes after an albuterol nebulizer treatment, the nurse reassesses a client with asthma. For each finding, indicate whether it <b>shows the treatment is effective</b>, is an <b>expected side effect</b>, or <b>requires follow-up</b>.',
  cols: ['Shows effectiveness', 'Expected side effect', 'Requires follow-up'],
  rows: [
    { text: 'Speaks in full sentences; RR 20/min (was 28/min)', answer: 0 },
    { text: 'Peak flow up from 45% to 82% of personal best', answer: 0 },
    { text: 'Fine hand tremor', answer: 1 },
    { text: 'HR 106/min (was 94/min)', answer: 1 },
    { text: 'Chest pain with an irregular pulse', answer: 2 },
    { text: 'Serum potassium 3.0 mEq/L', answer: 2 }
  ],
  rationale: 'Better airflow and less work of breathing (full sentences, slower RR, peak flow back in the <b>green zone</b>, 80–100%) show the drug worked. Beta-2 agonists also stimulate the heart and skeletal muscle, so a <b>fine tremor and a modest rise in HR</b> are expected. Chest pain with an irregular rhythm is a report-now finding. Albuterol shifts potassium into cells, and 3.0 mEq/L is below the 3.5–5.0 normal range.',
  tip: 'Judge albuterol by breathing and peak flow, not by side effects.' },

{ id: 's26ph4', cat: 'pharm', lesson: 'phd-resp', type: 'cloze', diff: 2, topic: 'Peak flow action plan',
  stem: 'A client with asthma has a personal best peak flow of 400 L/min. This morning the client is coughing, and the best of 3 readings is 260 L/min. <b>Complete the sentences.</b>',
  text: 'This reading is about {{0}} of the client’s personal best, which is the {{1}} zone. The client should {{2}}.',
  blanks: [
    { options: ['65%', '85%', '45%'], answer: 0 },
    { options: ['yellow', 'green', 'red'], answer: 0 },
    { options: ['use the rescue inhaler per the action plan and call the provider if the reading does not return to green', 'continue the controller only and recheck next week', 'stop the inhaled steroid until symptoms clear'], answer: 0 }
  ],
  rationale: '260 ÷ 400 = <b>65%</b>, which falls in the <b>yellow zone (50–79%)</b>. The client follows the action plan: use the rescue inhaler and call the provider if peak flow does not return to green. Green is 80–100% (continue controllers); red is under 50% (rescue inhaler and emergency care). Controllers should not be stopped during a flare.',
  tip: 'Peak flow zones: green 80–100, yellow 50–79, red under 50.' },

{ id: 's26ph5', cat: 'pharm', lesson: 'phd-resp', type: 'sata', diff: 2, topic: 'Respiratory drugs: report-now findings',
  stem: 'The nurse is reviewing messages from clients who take respiratory medications. Which findings should the nurse report to the provider? <b>Select all that apply.</b>',
  options: ['Dry mouth in a client using tiotropium', '72-year-old with BPH on tiotropium who has not urinated in 10 hours', 'Theophylline level 24 mcg/mL with nausea and restlessness', 'Mild hoarseness in a client using budesonide', 'White mouth patches that do not wipe off and painful swallowing in a client on fluticasone', 'Fine tremor after using albuterol'],
  answer: [1, 2, 4],
  why: ['Expected anticholinergic effect; sip water or use sugar-free candy.', 'Correct. Urinary retention is a report-now anticholinergic effect, especially with BPH.', 'Correct. Above the 10–20 mcg/mL range with toxicity signs: hold and report.', 'Mild hoarseness is an expected inhaled steroid effect.', 'Correct. Thrush that needs treatment.', 'Expected beta-2 agonist effect.'],
  rationale: 'The nurse separates <b>expected</b> effects (dry mouth, mild hoarseness, fine tremor) from <b>report-now</b> effects. Being unable to urinate on an anticholinergic, a theophylline level above 20 mcg/mL with toxicity signs (risk of seizures and dysrhythmias), and thrush with painful swallowing all need provider action.',
  tip: 'Dry mouth = expected; can’t urinate = report.' },

{ id: 's26ph6', cat: 'pharm', lesson: 'phd-resp', type: 'mc', diff: 1, topic: 'Inhaler teaching: evaluate',
  stem: 'The nurse has taught a client with asthma about albuterol, fluticasone, salmeterol, and a dry powder inhaler. Which statement indicates the client <b>needs more teaching</b>?',
  options: ['“I’ll use my salmeterol if I start wheezing at the gym.”', '“I rinse my mouth and spit after using fluticasone.”', '“I won’t shake my dry powder inhaler.”', '“Needing albuterol on 4 days this week means I should call my provider.”'],
  answer: 0,
  why: ['Correct choice. Salmeterol is a long-acting controller and is never used for an acute attack; albuterol is the rescue drug.', 'Correct teaching: prevents thrush.', 'Correct teaching: DPIs are not shaken; inhale fast and deep.', 'Correct teaching: rescue use more than 2 days a week means asthma is not controlled.'],
  rationale: 'Salmeterol is a <b>long-acting beta-2 agonist</b> that takes too long to work in an attack. The client should carry <b>albuterol</b> to the gym. Rinsing after an inhaled steroid, not shaking a DPI, and calling when rescue use is more than 2 days a week all show understanding.',
  tip: '“Needs more teaching” = choose the wrong statement.' },

/* ===== phd-onc-immuno ===== */
{ id: 's26ph7', cat: 'pharm', lesson: 'phd-onc-immuno', type: 'bowtie', diff: 3, topic: 'Febrile neutropenia',
  stem: 'A client with breast cancer is admitted 10 days after a cycle of chemotherapy. Temperature 101.3°F (38.5°C), HR 114/min, BP 102/60 mm Hg, RR 22/min. WBC 2,000/mm³ with 18% neutrophils and 2% bands. The client has an implanted port. <b>Complete the diagram</b> by choosing the condition the client is most likely experiencing, 2 actions to take, and 2 parameters to monitor.',
  conditions: ['Febrile neutropenia with risk of sepsis', 'Tumor lysis syndrome', 'Vesicant extravasation', 'Expected post-chemotherapy fatigue'],
  condAns: 0,
  actions: ['Obtain blood cultures from a peripheral site and from the port', 'Start broad-spectrum IV antibiotics within 1 hour', 'Give acetaminophen and recheck the temperature in 1 hour', 'Take a rectal temperature to confirm the fever', 'Encourage family to bring fresh flowers to lift the client’s mood'],
  actAns: [0, 1],
  params: ['Blood pressure and heart rate', 'Temperature and mental status', 'Serum uric acid', 'Bone density', 'Theophylline level'],
  parAns: [0, 1],
  rationale: 'ANC = 2,000 × (18 + 2) ÷ 100 = <b>400</b>, which is severe neutropenia, and day 10 is the usual <b>nadir</b>. A fever of 101°F or higher once in a neutropenic client is an emergency because fever may be the only sign of infection. The nurse notifies the provider, draws <b>cultures (peripheral and each line)</b>, and starts <b>IV antibiotics within 1 hour</b>, then watches for sepsis (BP, HR, temperature, mental status). Treating only the fever delays care, and rectal temperatures and fresh flowers are avoided in neutropenia.',
  tip: 'Neutropenic + fever = cultures and antibiotics within 1 hour.' },

{ id: 's26ph8', cat: 'pharm', lesson: 'phd-onc-immuno', type: 'cloze', diff: 2, topic: 'ANC and nadir',
  stem: 'A client receiving chemotherapy has these results: WBC 2,500/mm³, neutrophils 12%, bands 4%, platelets 162,000/mm³. <b>Complete the sentences.</b>',
  text: 'The client’s absolute neutrophil count is {{0}}, which means the client has {{1}}. The nurse teaches that blood counts are usually lowest about {{2}} after each dose.',
  blanks: [
    { options: ['400', '300', '1,600', '2,500'], answer: 0 },
    { options: ['severe neutropenia and the highest infection risk', 'a normal count with no precautions needed', 'mild neutropenia with low risk'], answer: 0 },
    { options: ['7–14 days', '24 hours', '6 weeks'], answer: 0 }
  ],
  rationale: 'ANC = WBC × (% neutrophils + % bands) ÷ 100 = 2,500 × 16 ÷ 100 = <b>400</b>. An ANC <b>under 500</b> is severe neutropenia with the highest infection risk; under 1,000 calls for neutropenic precautions. The <b>nadir</b> is about 7–14 days after a dose, often after the client is home, so teaching must happen before discharge.',
  tip: 'ANC = WBC × (segs + bands) ÷ 100.' },

{ id: 's26ph9', cat: 'pharm', lesson: 'phd-onc-immuno', type: 'matrix', diff: 1, topic: 'Neutropenic precautions plan',
  stem: 'A client with leukemia has an ANC of 380/mm³. The nurse is planning care. For each intervention, indicate whether it is <b>indicated</b> or <b>contraindicated</b>.',
  cols: ['Indicated', 'Contraindicated'],
  rows: [
    { text: 'Private room with strict hand hygiene for everyone who enters', answer: 0 },
    { text: 'Fresh flowers in a vase at the bedside', answer: 1 },
    { text: 'Rectal temperature every 4 hours', answer: 1 },
    { text: 'Inspect the mouth, skin, and IV sites daily', answer: 0 },
    { text: 'Intranasal live influenza vaccine for the client', answer: 1 },
    { text: 'Well-cooked foods per facility policy', answer: 0 }
  ],
  rationale: '“Low counts, low contact.” Neutropenic precautions include a <b>private room, strict hand hygiene</b>, daily inspection of common infection sites, and well-cooked food. Fresh flowers and standing water carry germs, rectal routes can injure the mucosa and introduce bacteria, and <b>live vaccines</b> (such as intranasal flu) are avoided in immunosuppressed clients.',
  tip: 'Neutropenia: no flowers, no rectal, no live vaccines.' },

{ id: 's26ph10', cat: 'pharm', lesson: 'phd-onc-immuno', type: 'highlight', diff: 3, topic: 'Tumor lysis syndrome',
  stem: 'A client with acute leukemia received the first cycle of induction chemotherapy 24 hours ago. The nurse reviews the record. <b>Click to highlight the findings that require follow-up.</b>',
  segments: ['Received first induction chemotherapy 24 hours ago.', 'Potassium 6.1 mEq/L.', 'Phosphate 6.9 mg/dL.', 'Calcium 7.3 mg/dL; reports tingling around the mouth.', 'Uric acid 11.4 mg/dL.', 'Urine output 18 mL/hr for the past 3 hours.', 'Hair beginning to thin on the pillow.', 'Mild fatigue; ate half of breakfast.'],
  answer: [1, 2, 3, 4, 5],
  rationale: 'Rapid death of cancer cells, often after the first cycle in blood cancers, releases cell contents: <b>high potassium, high phosphate, high uric acid, and low calcium</b>. This is <b>tumor lysis syndrome</b>, which causes dysrhythmias, tetany (perioral tingling), and kidney failure (low urine output). The nurse places the client on a cardiac monitor, notifies the provider, and expects more IV fluid and allopurinol or rasburicase. Hair thinning and mild fatigue are expected chemotherapy effects.',
  tip: 'TLS: K, phos, uric acid up; calcium down.' },

{ id: 's26ph11', cat: 'pharm', lesson: 'phd-onc-immuno', type: 'sata', diff: 3, topic: 'Tacrolimus teaching: evaluate',
  stem: 'A client who had a kidney transplant 2 months ago takes tacrolimus and mycophenolate. Which statements indicate the client understands the teaching? <b>Select all that apply.</b>',
  options: ['“I take tacrolimus at the same times every day.”', '“I stopped drinking grapefruit juice with breakfast.”', '“If I feel well, I can skip a dose now and then.”', '“I’ll call if my urine output drops or my new kidney feels tender.”', '“I’ll take my morning dose before I go to the lab for my tacrolimus level.”', '“I’ll check with the transplant team before starting any new medicine or supplement.”', '“I can get the MMR vaccine now that my kidney is working.”'],
  answer: [0, 1, 3, 5],
  why: ['Correct. Steady levels prevent rejection and toxicity.', 'Correct. Grapefruit raises tacrolimus levels.', 'Missed doses risk rejection.', 'Correct. Signs of rejection must be reported right away.', 'The level is a trough: it is drawn right before the dose.', 'Correct. Tacrolimus has many drug interactions.', 'MMR is a live vaccine and is avoided with immunosuppression.'],
  rationale: 'Tacrolimus needs <b>steady trough levels</b>: same times every day, no missed doses, <b>no grapefruit</b>, and a check before any new drug. The trough level is drawn <b>just before</b> a dose, so taking the dose first gives a falsely high result. Decreased urine, fever, graft tenderness, or weight gain may mean rejection. Live vaccines are avoided while immunosuppressed.',
  tip: 'Transplant drugs: same time daily, never skip, no grapefruit, no live vaccines.' },

{ id: 's26ph12', cat: 'pharm', lesson: 'phd-onc-immuno', type: 'sata', diff: 2, topic: 'Doxorubicin extravasation',
  stem: 'During a doxorubicin infusion through a peripheral IV in the forearm, the client reports burning at the site. The area is swollen and pale, and there is no blood return. Which actions should the nurse take? <b>Select all that apply.</b>',
  options: ['Stop the infusion', 'Leave the catheter in place and try to aspirate the remaining drug', 'Flush the line with normal saline to dilute the drug', 'Apply a cold pack to the site', 'Apply a warm compress to spread the drug', 'Notify the provider and prepare the antidote (dexrazoxane) per protocol', 'Elevate the arm'],
  answer: [0, 1, 3, 5, 6],
  why: ['Correct. Stop first to limit tissue damage.', 'Correct. Aspirating removes some of the vesicant.', 'Flushing pushes more drug into the tissue.', 'Correct. Cold is used for most vesicants, including anthracyclines.', 'Warm compresses are for vinca alkaloids, not doxorubicin.', 'Correct. Dexrazoxane is the antidote for anthracyclines.', 'Correct. Elevation reduces swelling.'],
  rationale: 'Doxorubicin is a <b>vesicant</b>. With extravasation the nurse <b>stops the infusion</b>, leaves the catheter in to <b>aspirate</b>, notifies the provider, gives the antidote per protocol (<b>dexrazoxane</b> for anthracyclines), applies <b>cold</b>, elevates, and documents with photos. Flushing spreads the drug, and warmth is used only for vinca alkaloids such as vincristine.',
  tip: 'Extravasation: stop, aspirate, antidote; cold for most, warm for vincas.' },

/* ===== hpmd-laborcomp ===== */
{ id: 's26hpm1', cat: 'hpm', lesson: 'hpmd-laborcomp', type: 'order', diff: 2, topic: 'Umbilical cord prolapse',
  stem: 'A client at 39 weeks is 5 cm dilated with the fetal head at −3 station when her membranes rupture. The FHR falls to 70/min, and the nurse sees a loop of cord at the vaginal opening. Place the nurse’s actions in order of priority.',
  items: [
    'Call for help with the emergency call light without leaving the client',
    'Insert a sterile gloved hand and lift the presenting part off the cord',
    'Place the client in knee-chest position (or steep Trendelenburg)',
    'Stop any oxytocin, give oxygen per protocol, and increase IV fluids',
    'Keep the hand in place while the client is moved for emergency cesarean'
  ],
  rationale: 'The nurse <b>calls for help without leaving</b>, then immediately <b>lifts the presenting part off the cord</b>; this direct relief is what restores blood flow. Knee-chest or Trendelenburg lets gravity help. Supportive measures follow, the exposed cord is covered with moist sterile gauze (never pushed back), and the hand stays in place until the baby is delivered by cesarean.',
  tip: 'Cord prolapse: call, lift, position; never push the cord back.' },

{ id: 's26hpm2', cat: 'hpm', lesson: 'hpmd-laborcomp', type: 'sata', diff: 2, topic: 'Shoulder dystocia',
  stem: 'A client with gestational diabetes is giving birth to an estimated 10-lb (4.5-kg) baby. The head delivers and then pulls back tightly against the perineum. Help has been called. Which actions should the nurse take? <b>Select all that apply.</b>',
  options: ['Note the time the head was born', 'Flatten the bed and sharply flex the client’s thighs toward her abdomen', 'Apply pressure just above the pubic bone as the provider directs', 'Push firmly on the top of the uterus', 'Place the client in steep Trendelenburg position', 'Pull firmly on the baby’s head'],
  answer: [0, 1, 2],
  why: ['Correct. Time matters because the baby’s oxygen is limited.', 'Correct. The McRoberts maneuver widens the pelvic outlet.', 'Correct. Suprapubic pressure frees the front shoulder.', 'Fundal pressure jams the shoulder further and can rupture the uterus.', 'Trendelenburg is for cord prolapse.', 'Strong traction can cause brachial plexus injury.'],
  rationale: 'The <b>turtle sign</b> means <b>shoulder dystocia</b>; macrosomia from diabetes is a key risk. Remember “thighs up, hand down, never from the top”: <b>McRoberts</b> and <b>suprapubic pressure</b>, with the time noted. Fundal pressure and strong pulling on the head make the injury worse. After birth, check the newborn for clavicle fracture, Erb palsy, and hypoglycemia.',
  tip: 'Shoulder dystocia: McRoberts + suprapubic; never fundal pressure.' },

{ id: 's26hpm3', cat: 'hpm', lesson: 'hpmd-laborcomp', type: 'highlight', diff: 3, topic: 'Uterine rupture during TOLAC',
  stem: 'A client is having a trial of labor after cesarean (TOLAC). The nurse reviews the latest nurses’ notes. <b>Click to highlight the findings that require immediate follow-up.</b>',
  segments: ['One prior low transverse cesarean; planned trial of labor.', 'Cervix 7 cm, membranes intact at 1300.', 'At 1340 reports sudden sharp pain: “Something ripped.”', 'Contractions no longer seen on the monitor.', 'FHR 80/min for the past 3 minutes.', 'Presenting part now at −2 station (was +1).', 'Reports new pain in the right shoulder.', 'Epidural catheter taped securely in place.'],
  answer: [2, 3, 4, 5, 6],
  rationale: 'Sudden tearing pain, <b>contractions stopping</b>, <b>fetal bradycardia</b>, <b>loss of station</b>, and shoulder pain from blood irritating the diaphragm point to <b>uterine rupture</b>. The nurse stops oxytocin if running, calls the emergency team, starts large-bore IV access and fluids, and prepares for immediate cesarean. A low transverse scar is the scar that allows TOLAC, and a secure epidural and normal progress are not concerns.',
  tip: 'In TOLAC, contractions that suddenly stop are bad news.' },

{ id: 's26hpm4', cat: 'hpm', lesson: 'hpmd-laborcomp', type: 'mc', diff: 3, topic: 'Maternal arrest in labor',
  stem: 'A client at 39 weeks in active labor suddenly says, “Something is wrong,” becomes cyanotic, and loses consciousness. BP 60/30 mm Hg, SpO2 78%. Moments later she has no pulse. A code is called and chest compressions are started. Which additional action is most important during CPR?',
  options: ['Manually displace the uterus to the left during compressions', 'Massage the fundus to control bleeding', 'Pause compressions every minute to check the fetal heart rate', 'Start the IV access in a foot vein'],
  answer: 0,
  why: ['Correct. Moving the uterus off the vena cava lets compressions move blood back to the heart.', 'Fundal massage treats postpartum uterine atony, not this collapse.', 'Pauses reduce blood flow; high-quality compressions continue.', 'IV access should be above the diaphragm, because the uterus blocks venous return from the legs.'],
  rationale: 'Sudden hypoxia, collapse, and loss of pulse in labor suggest <b>amniotic fluid embolism</b>. During CPR in late pregnancy, <b>manual left uterine displacement</b> moves the uterus off the vena cava so compressions can circulate blood. Access goes above the diaphragm, and the team aims to deliver within about 5 minutes if circulation does not return. Fundal massage and pauses for fetal checks do not help maternal circulation.',
  tip: 'Pregnant arrest: push the uterus left, IV above the diaphragm.' },

{ id: 's26hpm5', cat: 'hpm', lesson: 'hpmd-laborcomp', type: 'matrix', diff: 2, topic: 'After cesarean with spinal morphine',
  stem: 'The nurse assesses clients who had a cesarean birth with spinal morphine. For each finding, indicate whether it is <b>expected</b> or <b>requires immediate follow-up</b>.',
  cols: ['Expected', 'Requires immediate follow-up'],
  rows: [
    { text: '6 hours post-op: itching of the face and chest', answer: 0 },
    { text: '8 hours post-op: RR 9/min, hard to arouse, SpO2 89%', answer: 1 },
    { text: 'Day 1: incisional pain 4/10, relieved by oral pain medicine', answer: 0 },
    { text: 'Day 2: gas pains, passing flatus, bowel sounds present', answer: 0 },
    { text: 'Day 2: dressing saturated and wound edges separating', answer: 1 },
    { text: 'Day 3: temperature 101.6°F (38.7°C) and calf pain', answer: 1 }
  ],
  rationale: 'Spinal morphine can cause <b>delayed respiratory depression up to about 24 hours</b>; RR under 10–12 with sedation and falling SpO2 needs stimulation, oxygen, help, and naloxone per order. Itching, controlled incisional pain, and gas pains are expected. A saturated dressing with separating edges suggests dehiscence, and a fever after 24 hours with calf pain suggests infection or a clot.',
  tip: 'Spinal morphine: check RR, sedation, and SpO2 for 24 hours.' },

{ id: 's26hpm6', cat: 'hpm', lesson: 'hpmd-laborcomp', type: 'sata', diff: 2, topic: 'Labor complications: teaching',
  stem: 'The nurse has taught clients about cord prolapse, recovery after cesarean, and labor after a prior cesarean. Which statements indicate the teaching was understood? <b>Select all that apply.</b>',
  options: ['“If my water breaks and I feel something in my vagina, I’ll get on my knees with my chest down and call 911.”', '“If I can feel the cord, I should gently push it back inside.”', '“I’ll press a pillow against my incision when I cough.”', '“I can lift my toddler as long as I bend my knees.”', '“Staying in bed for a few days will help my incision heal.”', '“Because I have a uterine scar, I’ll come in right away if I feel sudden sharp pain during labor.”'],
  answer: [0, 2, 5],
  why: ['Correct. Knee-chest takes pressure off the cord while help comes.', 'Never push the cord back; it causes kinking and spasm.', 'Correct. Splinting reduces pain and strain on the incision.', 'Lift nothing heavier than the baby after cesarean.', 'Early walking prevents clots and helps bowel function.', 'Correct. Sudden sharp pain can signal uterine rupture.'],
  rationale: 'Correct statements show the client knows the <b>knee-chest position</b> for a suspected cord prolapse, <b>splinting</b> the incision, and that sudden sharp pain with a uterine scar needs immediate care. After a cesarean, clients avoid lifting anything heavier than the baby and walk early to prevent clots. A prolapsed cord is never pushed back.',
  tip: '' },

/* ===== hpmd-immunize ===== */
{ id: 's26hpm7', cat: 'hpm', lesson: 'hpmd-immunize', type: 'mc', diff: 1, topic: 'Mild illness and vaccines',
  stem: 'A 4-month-old is due for DTaP, IPV, Hib, PCV, and rotavirus vaccines. The infant has had an ear infection for 3 days and is taking amoxicillin. Temperature 100.1°F (37.8°C), active, feeding well. What should the nurse do?',
  options: ['Give all of the scheduled vaccines today', 'Hold all vaccines until the antibiotic course is finished', 'Give the injected vaccines but hold the oral rotavirus vaccine', 'Give acetaminophen first to prevent fever, then give the vaccines'],
  answer: 0,
  why: ['Correct. Mild illness, low-grade fever, and antibiotics are not contraindications.', 'Antibiotics do not affect vaccine response; delaying leaves the infant unprotected.', 'There is no reason to hold rotavirus for a mild ear infection.', 'Routine premedication is not recommended and may slightly lower the antibody response.'],
  rationale: 'A <b>mild illness</b> (ear infection, low-grade fever) and <b>taking antibiotics</b> are not reasons to delay vaccines. Only moderate or severe illness or a true contraindication would change the plan. Delaying risks a missed visit and leaves the infant unprotected. Acetaminophen can be used afterward for discomfort if needed, not before.',
  tip: 'Cold, ear infection, antibiotics: vaccinate.' },

{ id: 's26hpm8', cat: 'hpm', lesson: 'hpmd-immunize', type: 'sata', diff: 3, topic: 'Questioning vaccine orders',
  stem: 'The nurse reviews vaccine orders for several clients. For which clients should the nurse question the order before giving the vaccine? <b>Select all that apply.</b>',
  options: ['Adult with a kidney transplant on tacrolimus; varicella vaccine ordered', 'Child who received high-dose IVIG for Kawasaki disease 2 months ago; MMR ordered', 'Breastfeeding client 1 day after birth who is rubella non-immune; MMR ordered', 'Toddler whose sibling is receiving chemotherapy; MMR ordered', '4-year-old with asthma who wheezed last week; intranasal influenza vaccine ordered', 'Infant who is 16 weeks old and has never had rotavirus vaccine; first rotavirus dose ordered', 'Adult with a severe egg allergy; inactivated influenza vaccine ordered'],
  answer: [0, 1, 4, 5],
  why: ['Correct. Live vaccine in a client on transplant immunosuppressants.', 'Correct. Antibodies in IVIG block live vaccines; delay up to about 11 months.', 'MMR is given after delivery to non-immune clients and is safe with breastfeeding.', 'Household contacts of immunocompromised people can receive MMR.', 'Correct. LAIV is contraindicated in children 2–4 with asthma or recent wheezing.', 'Correct. The first rotavirus dose must be given by 14 weeks 6 days.', 'Egg allergy of any severity is not a reason to skip flu vaccine.'],
  rationale: 'Live vaccines (MMR, varicella, rotavirus, intranasal flu) are <b>contraindicated with severe immunosuppression</b>, are blocked by recent <b>IVIG</b>, and LAIV is not given to young children with asthma or recent wheezing. Rotavirus has strict age limits: no first dose after <b>14 weeks 6 days</b>. Postpartum MMR, MMR for a household contact, and flu vaccine with egg allergy are all appropriate.',
  tip: 'Ask: is it live, and is there a true contraindication?' },

{ id: 's26hpm9', cat: 'hpm', lesson: 'hpmd-immunize', type: 'matrix', diff: 2, topic: 'Vaccine reactions',
  stem: 'Parents and clients call the clinic after vaccinations. For each report, indicate whether it is an <b>expected reaction</b> or <b>requires immediate follow-up</b>.',
  cols: ['Expected reaction', 'Requires immediate follow-up'],
  rows: [
    { text: 'Redness and soreness at the Tdap site the next day', answer: 0 },
    { text: 'Mild rash and low-grade fever 9 days after MMR', answer: 0 },
    { text: 'Infant crying nonstop for more than 3 hours after DTaP', answer: 1 },
    { text: 'Infant drawing up legs with red, jelly-like stools 5 days after rotavirus vaccine', answer: 1 },
    { text: 'Hives and wheezing 5 minutes after influenza vaccine', answer: 1 },
    { text: 'Aches and headache for 2 days after Shingrix', answer: 0 }
  ],
  rationale: 'Local soreness, a mild rash and fever 7–12 days after MMR (live virus replicating), and short-lived aches after Shingrix are <b>expected</b>. <b>Inconsolable crying 3+ hours</b> after DTaP must be reported before the next dose. Currant-jelly stools and colicky pain after rotavirus suggest <b>intussusception</b>, and hives with wheezing minutes after a shot is <b>anaphylaxis</b> needing IM epinephrine.',
  tip: 'Rotavirus + currant-jelly stool = intussusception: go now.' },

{ id: 's26hpm10', cat: 'hpm', lesson: 'hpmd-immunize', type: 'cloze', diff: 2, topic: 'Vaccines in pregnancy',
  stem: 'A client at 30 weeks’ gestation comes to a prenatal visit in October. Her rubella IgG is negative. <b>Complete the sentences.</b>',
  text: 'The nurse recommends {{0}} today and also plans {{1}}, which is given between 27 and 36 weeks of each pregnancy. Because she is rubella non-immune, MMR should be given {{2}}, and she should avoid becoming pregnant for {{3}} after the dose.',
  blanks: [
    { options: ['inactivated influenza vaccine', 'intranasal live influenza vaccine', 'MMR vaccine'], answer: 0 },
    { options: ['Tdap', 'HPV vaccine', 'varicella vaccine'], answer: 0 },
    { options: ['after delivery, even if she is breastfeeding', 'now, in the third trimester', 'only after she stops breastfeeding'], answer: 0 },
    { options: ['4 weeks', '1 week', '1 year'], answer: 0 }
  ],
  rationale: 'Inactivated flu vaccine is safe in any trimester, and <b>Tdap at 27–36 weeks</b> of every pregnancy passes antibodies that protect the newborn from pertussis. MMR is <b>live</b>, so it is given <b>after delivery</b> (safe while breastfeeding), and pregnancy is avoided for <b>4 weeks</b> afterward. Intranasal flu and varicella are live and HPV is delayed until after pregnancy.',
  tip: 'Pregnancy: flu + Tdap yes; live vaccines wait until after birth.' },

{ id: 's26hpm11', cat: 'hpm', lesson: 'hpmd-immunize', type: 'mc', diff: 2, topic: 'Tetanus after a dirty wound',
  stem: 'An adult who recently moved to the US steps on a rusty nail while gardening. The client does not know whether they ever received tetanus vaccines and has no records. After the wound is cleaned, what should the nurse anticipate?',
  options: ['Td or Tdap vaccine plus tetanus immune globulin', 'Td or Tdap vaccine only', 'Tetanus immune globulin only', 'No tetanus protection unless signs of infection appear'],
  answer: 0,
  why: ['Correct. A dirty wound with an unknown history needs both the vaccine and immune globulin.', 'The vaccine alone is enough only if the person has had 3 or more doses.', 'Immune globulin gives short-term protection; the vaccine is needed to build immunity.', 'Tetanus is prevented, not treated after symptoms; waiting is unsafe.'],
  rationale: 'For a <b>dirty wound</b> (soil, puncture, rust), a person with <b>fewer than 3 lifetime doses or an unknown history</b> needs <b>Td/Tdap plus tetanus immune globulin</b>. If the person had the full series, only a booster is given if the last dose was 5 or more years ago. For a clean minor wound, a booster is given if the last dose was 10 or more years ago.',
  tip: 'Dirty wound + unknown history = vaccine + TIG.' },

{ id: 's26hpm12', cat: 'hpm', lesson: 'hpmd-immunize', type: 'sata', diff: 2, topic: 'Older adult vaccines: evaluate',
  stem: 'The nurse teaches a healthy 67-year-old about recommended adult vaccines. Which statements indicate the teaching was understood? <b>Select all that apply.</b>',
  options: ['“I need two Shingrix shots, 2 to 6 months apart.”', '“I had shingles 2 years ago, so I don’t need Shingrix.”', '“I should get a pneumococcal vaccine because I’m over 50.”', '“A high-dose or adjuvanted flu shot is preferred at my age.”', '“Shingrix is a live vaccine, so I must stay away from my new grandbaby.”', '“I only need a tetanus shot if I step on a nail.”'],
  answer: [0, 2, 3],
  why: ['Correct. Shingrix is a 2-dose series.', 'Shingrix is given even after an episode of shingles.', 'Correct. Pneumococcal vaccine is recommended for all adults 50 and older.', 'Correct. High-dose or adjuvanted flu vaccine is preferred at 65+.', 'Shingrix is recombinant, not live.', 'Td or Tdap is recommended every 10 years.'],
  rationale: 'Shingrix is a <b>non-live, 2-dose</b> vaccine for adults 50+, given even if the person had shingles. <b>Pneumococcal vaccine is recommended for all adults 50+</b>, and <b>high-dose or adjuvanted flu vaccine</b> is preferred at 65+. Adults also need a Td/Tdap booster every 10 years, not only after an injury.',
  tip: 'Current Shingrix is not live; the old Zostavax was.' },

/* ===== hpmd-community ===== */
{ id: 's26hpm13', cat: 'hpm', lesson: 'hpmd-community', type: 'highlight', diff: 2, topic: 'Home safety visit, older adult',
  stem: 'A home health nurse makes a first visit to an 81-year-old who lives alone after a hospital stay for pneumonia. <b>Click to highlight the findings that require follow-up.</b>',
  segments: ['Throw rugs in the hallway between the bedroom and bathroom.', 'Takes diphenhydramine every night for sleep.', 'Daughter fills a pill organizer once a week.', 'Water heater set at 140°F.', 'Smoke detector chirping; battery is low.', 'Walks with a walker and wears nonskid shoes.', 'Timed Up and Go test: 9 seconds.', 'Two bottles of lisinopril from two different pharmacies.'],
  answer: [0, 1, 3, 4, 7],
  rationale: 'Throw rugs are a fall hazard, and <b>diphenhydramine</b> is on the Beers list (confusion, urinary retention, falls). Water heaters should be set at <b>120°F or lower</b> to prevent burns, and smoke detectors must work. Duplicate prescriptions from two pharmacies risk double dosing and call for a brown-bag review and one pharmacy. A weekly pill organizer, a walker with nonskid shoes, and a Timed Up and Go under 12 seconds are safe findings.',
  tip: 'On home visits, look for falls, fire, burns, and medication errors.' },

{ id: 's26hpm14', cat: 'hpm', lesson: 'hpmd-community', type: 'cloze', diff: 2, topic: 'Elevated blood lead',
  stem: 'A 2-year-old who lives in a house built in 1940 has a finger-stick blood lead level of 8 mcg/dL at a well-child visit. <b>Complete the sentences.</b>',
  text: 'The nurse’s next step is to {{0}}. The nurse teaches the parent to {{1}} and to serve regular meals rich in {{2}}. Chelation therapy is usually reserved for levels of about {{3}}.',
  blanks: [
    { options: ['obtain a venous blood lead level to confirm the result', 'start oral succimer today', 'repeat the finger-stick in 1 year'], answer: 0 },
    { options: ['wet-mop floors and wet-wipe window sills', 'dry-sweep paint chips every day', 'sand down loose paint before it falls'], answer: 0 },
    { options: ['iron, calcium, and vitamin C', 'fat and sugar', 'sodium and potassium'], answer: 0 },
    { options: ['45 mcg/dL or higher', '3.5 mcg/dL or higher', '10 mcg/dL or higher'], answer: 0 }
  ],
  rationale: 'A finger-stick above the CDC reference value of <b>3.5 mcg/dL</b> is confirmed with a <b>venous sample</b>, because skin contamination can falsely raise it. Wet cleaning traps lead dust, while dry sweeping and sanding spread it. Iron, calcium, and vitamin C with regular meals reduce lead absorption. Chelation is usually reserved for levels of about <b>45 mcg/dL</b> or higher.',
  tip: 'Lead: confirm with venous, wet-clean, feed iron/calcium/vitamin C.' },

{ id: 's26hpm15', cat: 'hpm', lesson: 'hpmd-community', type: 'mc', diff: 2, topic: 'Carbon monoxide poisoning',
  stem: 'During a winter power outage, an older couple ran a gasoline generator in their attached garage. Both now report headache, nausea, and dizziness, and the wife is confused. SpO2 is 98% for both. Which action should the nurse take first?',
  options: ['Give 100% oxygen by non-rebreather mask and obtain carboxyhemoglobin levels', 'Reassure them that the normal SpO2 rules out a breathing problem', 'Give an antiemetic and encourage oral fluids', 'Teach them to place the generator 20 feet from the house before discharge'],
  answer: 0,
  why: ['Correct. Oxygen shortens the CO half-life, and carboxyhemoglobin confirms the diagnosis.', 'Pulse oximetry reads CO-bound hemoglobin as oxygenated, so it is falsely normal.', 'This treats symptoms and misses the cause.', 'Prevention teaching is important but comes after treatment.'],
  rationale: 'Headache, nausea, and confusion in <b>several people in the same home</b> with an indoor fuel source point to <b>carbon monoxide poisoning</b>. SpO2 is <b>falsely normal</b>, so the nurse gives <b>100% oxygen by non-rebreather</b> and gets a carboxyhemoglobin level; hyperbaric oxygen may be used for severe cases. Teaching about generator placement and CO detectors comes before discharge.',
  tip: 'CO poisoning: do not trust the pulse oximeter.' },

{ id: 's26hpm16', cat: 'hpm', lesson: 'hpmd-community', type: 'matrix', diff: 1, topic: 'Levels of prevention',
  stem: 'A community health nurse is planning programs for the county. For each program, indicate the <b>level of prevention</b>.',
  cols: ['Primary', 'Secondary', 'Tertiary'],
  rows: [
    { text: 'Fluoridating the public water supply', answer: 0 },
    { text: 'Blood lead screening of 1- and 2-year-olds', answer: 1 },
    { text: 'Cardiac rehabilitation after a heart attack', answer: 2 },
    { text: 'Bike helmet campaign at elementary schools', answer: 0 },
    { text: 'Mobile mammography van', answer: 1 },
    { text: 'Support group for adults living with diabetes', answer: 2 }
  ],
  rationale: '<b>Primary</b> prevention stops disease before it starts (fluoride, helmets, vaccines). <b>Secondary</b> prevention finds disease early through screening (lead levels, mammograms). <b>Tertiary</b> prevention limits disability and complications in people who already have a disease (cardiac rehab, diabetes support groups).',
  tip: 'Primary = prevent, secondary = screen, tertiary = rehab.' },

{ id: 's26hpm17', cat: 'hpm', lesson: 'hpmd-community', type: 'sata', diff: 2, topic: 'Home oxygen safety plan',
  stem: 'A client with COPD is going home on oxygen 2 L/min by nasal cannula. The client lives with a spouse who smokes and cooks on a gas stove. Which safety measures should the nurse include in the discharge plan? <b>Select all that apply.</b>',
  options: ['Post “No smoking” signs and have no one smoke in the home', 'Keep the oxygen and tubing at least 10 feet from the gas stove and candles', 'Use petroleum jelly inside the nose for dryness', 'Use a water-based lip balm', 'Store oxygen tanks upright and secured', 'Notify the electric company and the local fire department', 'Keep a space heater 1 foot from the oxygen concentrator for warmth'],
  answer: [0, 1, 3, 4, 5],
  why: ['Correct. Oxygen makes fire spread rapidly.', 'Correct. Stay at least 10 feet from open flames and heat sources.', 'Oil-based products are flammable with oxygen.', 'Correct. Water-based products are safe.', 'Correct. Prevents tanks from falling and being damaged.', 'Correct. Ensures priority service in power outages and alerts responders.', 'Heat sources must be kept well away from oxygen.'],
  rationale: 'Home oxygen safety means <b>no smoking or open flames</b>, staying <b>10 feet from heat sources</b>, using <b>water-based</b> rather than oil-based products on the face, securing tanks upright, and notifying the electric company and fire department. Petroleum jelly and a nearby space heater are fire hazards.',
  tip: 'Oxygen feeds fire: no smoking, no flames, no oil-based products.' },

{ id: 's26hpm18', cat: 'hpm', lesson: 'hpmd-community', type: 'sata', diff: 3, topic: 'Fall prevention: evaluate teaching',
  stem: 'A home health nurse taught the daughter of an 84-year-old with a recent fall about home safety and medications. Which statements by the daughter indicate the teaching was effective? <b>Select all that apply.</b>',
  options: ['“I took up the throw rugs and put night lights between her bedroom and the bathroom.”', '“She can carry the laundry basket down the stairs since she holds the handrail.”', '“I’ll give her diphenhydramine on nights she can’t sleep.”', '“I’ll bring all of her bottles, including vitamins and herbs, to your next visit.”', '“The rugs keep her from slipping on the wood floor, so we’ll keep them.”', '“A handyman is putting grab bars next to the toilet and tub this week.”'],
  answer: [0, 3, 5],
  why: ['Correct. Removes a trip hazard and lights the night-time path.', 'Carrying a basket blocks the view of the steps and takes a hand off the rail.', 'Diphenhydramine is on the Beers list (confusion, falls).', 'Correct. A brown-bag review finds duplicates and fall-risk drugs.', 'Rugs are a trip hazard; nonslip flooring or nonskid shoes are safer.', 'Correct. Grab bars support safe transfers.'],
  rationale: 'Effective fall prevention removes trip hazards, adds <b>lighting</b> and <b>grab bars</b>, and includes a <b>brown-bag medication review</b> of all prescriptions, OTC drugs, and supplements. Carrying loads on stairs, using a first-generation antihistamine for sleep, and keeping throw rugs all raise fall risk.',
  tip: 'Evaluate teaching: pick statements that remove a hazard.' }

);
