/* NCLEX Prep — NGN-format set s29 (original). Gap topics: COVID-19, oncologic emergencies, transplant rejection, vector-borne and bioterrorism infections, Ebola, pregnancy topics, dissociative disorders, milieu therapy, filgrastim, Holter, PFTs, heat stroke, frostbite. */
window.NCLEX_QUESTIONS.push(

/* ===== Physiological adaptation ===== */
{ id: 's29pa1', cat: 'pa', lesson: 'pad-infect-resp', type: 'sata', diff: 2, topic: 'COVID-19 pneumonia: plan of care',
  stem: 'A client with COVID-19 pneumonia is admitted to a medical unit. The client is alert and oriented. SpO2 89% on 4 L/min nasal cannula, RR 26/min, HR 104/min, temperature 101.1°F (38.4°C). Which interventions should the nurse include in the plan of care? <b>Select all that apply.</b>',
  options: ['Wear an N95 (or higher) respirator, gown, gloves, and eye protection when entering the room', 'Help the client lie prone for periods as tolerated while monitoring SpO2', 'Keep the client in a single room with the door closed', 'Wear a surgical mask only, because COVID-19 is spread by large droplets', 'Keep the client flat on the back to lower oxygen demand', 'Teach the client to report new chest pressure, confusion, or worsening shortness of breath right away', 'Remove eye protection once the client puts on a mask'],
  answer: [0, 1, 2, 5],
  why: ['Correct. CDC recommends a respirator, gown, gloves, and eye protection for confirmed COVID-19.', 'Correct. Awake prone positioning improves ventilation-perfusion matching in an alert, hypoxemic client.', 'Correct. A single room with the door closed limits spread; an airborne infection isolation room is used for aerosol-generating procedures.', 'Small respiratory particles can stay in the air, so a respirator is required.', 'Lying flat on the back worsens oxygenation; semi-Fowler or prone positions are better.', 'Correct. These are warning signs of worsening disease that need prompt action.', 'Eye protection stays on for the whole time in the room.'],
  rationale: 'Care for a hospitalized client with COVID-19 combines <b>full PPE (N95 respirator, gown, gloves, eye protection)</b>, a single room with the door closed, and support for oxygenation. <b>Awake prone positioning</b> can raise SpO2 in an alert client who can change position alone. The client should report warning signs such as increasing dyspnea, chest pressure, or new confusion. A surgical mask is not enough, and lying flat worsens hypoxemia.',
  tip: 'COVID-19 PPE: respirator + gown + gloves + eye protection.' },

{ id: 's29pa2', cat: 'pa', lesson: 'pad-onc', type: 'mc', diff: 2, topic: 'Malignant spinal cord compression',
  stem: 'A client with prostate cancer that has spread to the spine reports back pain that has grown worse over 3 days and is worse when lying down. Today the client says, “My legs feel heavy, and I had trouble starting my urine.” Lower-extremity strength is 4/5 bilaterally (5/5 yesterday). Which action should the nurse take <b>first</b>?',
  options: ['Notify the provider immediately and anticipate high-dose dexamethasone and an urgent MRI', 'Give the prescribed PRN oxycodone and reassess the pain in 1 hour', 'Apply a warm pack to the back and help the client walk to the bathroom', 'Insert a straight catheter and document a possible urinary tract infection'],
  answer: 0,
  why: ['Correct. New weakness and bladder changes with back pain signal spinal cord compression, an emergency.', 'Pain relief is needed, but treating only the pain delays treatment that can save function.', 'Heat does not treat compression, and walking with new leg weakness is a fall risk.', 'Retention here is a neurologic sign, not a UTI; the provider must be notified first.'],
  rationale: 'Back pain that worsens lying down, followed by <b>new leg weakness and urinary hesitancy</b>, points to <b>malignant spinal cord compression</b>. It is an oncologic emergency: the outcome depends on how much function is present when treatment starts. The nurse notifies the provider at once and anticipates <b>IV dexamethasone</b> to reduce swelling, an urgent MRI, and then radiation or surgery. Pain medication and catheterization may follow but do not take priority.',
  tip: 'Cancer + back pain + new weakness or bladder change = cord compression until proven otherwise.' },

{ id: 's29pa3', cat: 'pa', lesson: 'pad-onc', type: 'highlight', diff: 3, topic: 'Superior vena cava syndrome',
  stem: 'A client with small cell lung cancer calls the oncology clinic and is brought in for evaluation. The nurse documents the assessment. <b>Click to highlight the findings that require follow-up.</b>',
  segments: ['Says shirt collars have felt tight over the past week.', 'Face and eyelids puffy, worse on waking.', 'Dilated veins visible across the upper chest.', 'Received chemotherapy 8 days ago; reports mild fatigue.', 'High-pitched sound heard on inspiration.', 'Bowel sounds active in all four quadrants.', 'Voice has been hoarse since yesterday.', 'Radial pulses 2+ and equal.'],
  answer: [0, 1, 2, 4, 6],
  rationale: 'A tumor pressing on the superior vena cava blocks blood return from the head and arms, causing <b>facial and periorbital edema</b>, a tight collar, and <b>distended chest wall veins</b>. <b>Stridor and hoarseness</b> mean the airway or larynx is affected, which makes this an emergency. The nurse places the client in high Fowler position, gives oxygen, avoids BP readings and IVs in the arms, and notifies the provider. Mild fatigue after chemotherapy, normal bowel sounds, and equal pulses are expected.',
  tip: 'SVC syndrome: puffy face, tight collar, chest veins; stridor = airway emergency.' },

{ id: 's29pa4', cat: 'pa', lesson: 'pad-kidney', type: 'matrix', diff: 3, topic: 'Kidney transplant rejection and immunosuppressants',
  stem: 'A client had a kidney transplant 4 months ago and takes tacrolimus, mycophenolate, and prednisone. The nurse reviews the clinic visit data. For each finding, indicate whether it is <b>expected or appropriate</b> or <b>requires follow-up</b>.',
  cols: ['Expected or appropriate', 'Requires follow-up'],
  rows: [
    { text: 'Serum creatinine 1.9 mg/dL (1.1 mg/dL last month)', answer: 1 },
    { text: 'Tenderness over the graft in the right lower abdomen', answer: 1 },
    { text: 'Weight up 3 lb (1.4 kg) in 2 days with ankle edema', answer: 1 },
    { text: 'Takes tacrolimus at 8 AM and 8 PM every day', answer: 0 },
    { text: 'Drinks a large glass of grapefruit juice each morning', answer: 1 },
    { text: 'Uses sunscreen and wears a hat when outdoors', answer: 0 },
    { text: 'Temperature 100.8°F (38.2°C)', answer: 1 }
  ],
  rationale: 'Signs of <b>acute rejection</b> include a rising creatinine, graft tenderness, fluid retention with weight gain, and fever; fever can also mean infection in an immunosuppressed client, so either way it is reported. <b>Grapefruit juice</b> raises tacrolimus levels and the risk of kidney and nerve toxicity. Taking tacrolimus at the same times every day and protecting the skin from the sun (immunosuppressants raise skin cancer risk) show correct self-care.',
  tip: 'Transplant client: fever, graft pain, rising creatinine, or weight gain = call now.' },

{ id: 's29pa5', cat: 'pa', lesson: 'pad-skin', type: 'highlight', diff: 3, topic: 'Lyme disease',
  stem: 'A client who hikes often comes to the clinic. The client removed a tick from behind the knee 12 days ago. The nurse documents the findings. <b>Click to highlight the findings that require follow-up.</b>',
  segments: ['Expanding red rash on the thigh, 6 in (15 cm) across, with central clearing.', 'BP 124/78 mm Hg, RR 16/min.', 'Reports fatigue, headache, and aching joints for 4 days.', 'Left side of the face droops when smiling.', 'HR 46/min; reports feeling lightheaded when standing.', 'Lungs clear to auscultation.', 'Uses insect repellent on most hikes.', 'Temperature 100.4°F (38°C).'],
  answer: [0, 2, 3, 4, 7],
  rationale: 'An expanding <b>erythema migrans</b> rash with flu-like symptoms (fever, fatigue, headache, joint aches) suggests Lyme disease after a tick bite. <b>Facial palsy</b> and a <b>slow heart rate with lightheadedness</b> suggest early spread to the nerves and heart (Lyme carditis can cause heart block), so the client needs prompt evaluation, an ECG, and antibiotics. Normal BP, clear lungs, and repellent use do not need follow-up.',
  tip: 'Lyme: bull’s-eye rash early; facial palsy or heart block = spread.' },

{ id: 's29pa6', cat: 'pa', lesson: 'pad-burns', type: 'bowtie', diff: 3, topic: 'Exertional heat stroke',
  stem: 'A roofer is brought to the emergency department after collapsing on a hot afternoon. He is confused and cannot say where he is. Rectal temperature 105.8°F (41°C), HR 136/min, BP 90/52 mm Hg, RR 30/min. Skin is hot and flushed. <b>Complete the diagram</b> by choosing the condition the client is most likely experiencing, 2 actions to take, and 2 parameters to monitor.',
  conditions: ['Heat stroke', 'Heat exhaustion', 'Heat cramps', 'Neuroleptic malignant syndrome'],
  condAns: 0,
  actions: ['Begin rapid cooling, such as cold-water immersion or ice packs to the neck, axillae, and groin', 'Start IV 0.9% sodium chloride as prescribed', 'Give acetaminophen to lower the temperature', 'Have the client drink a sports drink', 'Continue cooling until the temperature reaches 97°F (36.1°C)'],
  actAns: [0, 1],
  params: ['Continuous core temperature', 'Urine output and color', 'Peak expiratory flow', 'Hemoglobin A1C', 'Visual acuity'],
  parAns: [0, 1],
  rationale: 'A core temperature over 104°F (40°C) with <b>central nervous system changes</b> is <b>heat stroke</b>; heat exhaustion does not cause confusion. The priority is <b>rapid cooling</b> plus IV isotonic fluid for hypotension. Antipyretics do not work because the hypothalamic set point is normal, oral fluids are unsafe in a confused client, and cooling is stopped near 102°F (39°C) to avoid overshoot into hypothermia. Monitor <b>core temperature</b> continuously and <b>urine output and color</b>, because rhabdomyolysis can cause dark urine and acute kidney injury.',
  tip: 'Heat stroke = hot + confused; cool fast, skip the antipyretics.' },

{ id: 's29pa7', cat: 'pa', lesson: 'pad-burns', type: 'matrix', diff: 2, topic: 'Frostbite rewarming',
  stem: 'A client is brought to the emergency department after spending the night outdoors in freezing weather. Core temperature is 97.2°F (36.2°C). Both feet are white, hard, and numb. For each nursing action, indicate whether it is <b>indicated</b> or <b>contraindicated</b>.',
  cols: ['Indicated', 'Contraindicated'],
  rows: [
    { text: 'Immerse the feet in circulating water at 98.6 to 102.2°F (37 to 39°C)', answer: 0 },
    { text: 'Rub the feet briskly to restore circulation', answer: 1 },
    { text: 'Give an IV opioid analgesic as prescribed before and during rewarming', answer: 0 },
    { text: 'Place a heating pad on the feet to speed rewarming', answer: 1 },
    { text: 'Elevate the feet and protect them with loose, bulky dressings after thawing', answer: 0 },
    { text: 'Have the client walk on the thawed feet to promote blood flow', answer: 1 }
  ],
  rationale: 'Frostbitten tissue is rewarmed quickly in <b>circulating warm water (98.6 to 102.2°F; 37 to 39°C)</b> until it is soft and flushed. Rewarming is very painful, so <b>analgesics</b> are given. After thawing, the parts are elevated to reduce edema and protected with loose dressings. Rubbing damages ice-filled tissue, dry heat such as a heating pad can burn numb skin, and walking on thawed feet causes more injury.',
  tip: 'Frostbite: warm water bath, pain control, never rub or use dry heat.' },

/* ===== Safety and infection control ===== */
{ id: 's29sic1', cat: 'sic', lesson: 'sicd-precautions', type: 'sata', diff: 3, topic: 'Ebola: PPE and isolation',
  stem: 'A client who returned from an area with an Ebola outbreak 9 days ago is admitted with fever, vomiting, and diarrhea. Ebola virus disease is suspected. Which actions should the nurse take? <b>Select all that apply.</b>',
  options: ['Have a trained observer watch each step of putting on and taking off PPE', 'Wear PPE that leaves no skin exposed, including double gloves and an impermeable gown or coverall', 'Keep a log of everyone who enters the client’s room', 'Use dedicated, disposable equipment such as a stethoscope that stays in the room', 'Remove PPE quickly in the hallway to limit time in contaminated gear', 'Limit care to a small number of trained staff and avoid aerosol-generating procedures when possible', 'Wear a surgical mask because Ebola spreads by the airborne route'],
  answer: [0, 1, 2, 3, 5],
  why: ['Correct. CDC requires a trained observer to check each donning and doffing step.', 'Correct. No skin or mucous membranes may be exposed to blood or body fluids.', 'Correct. A log supports exposure tracking.', 'Correct. Dedicated disposable equipment prevents transfer of virus.', 'PPE is removed slowly, step by step, in a designated doffing area under observation; most self-contamination happens during removal.', 'Correct. Fewer staff means fewer exposures; aerosol-generating procedures raise risk.', 'Ebola spreads by direct contact with blood and body fluids; a respirator (N95 or PAPR) with a face shield is still worn.'],
  rationale: 'Ebola spreads through <b>direct contact with blood and body fluids</b>. CDC guidance calls for a single room with a private bathroom, a <b>limited number of trained staff</b>, a <b>log of entries</b>, dedicated disposable equipment, and PPE that covers all skin (N95 or PAPR, face shield, double gloves, impermeable gown or coverall, boot covers). A <b>trained observer</b> watches every donning and doffing step, because removal is when contamination most often occurs. PPE is never removed quickly or in a hallway.',
  tip: 'Ebola: no exposed skin, trained observer, slow doffing in a set area.' },

{ id: 's29sic2', cat: 'sic', lesson: 'sicd-precautions', type: 'mc', diff: 1, topic: 'West Nile virus precautions',
  stem: 'A client is admitted with fever, headache, neck stiffness, and confusion. West Nile virus encephalitis is confirmed. Which type of precautions should the nurse use?',
  options: ['Standard precautions', 'Airborne precautions in a negative-pressure room', 'Droplet precautions with a surgical mask', 'Contact precautions with a gown and gloves'],
  answer: 0,
  why: ['Correct. West Nile virus is spread by mosquito bites, not by contact between people.', 'The virus is not spread through the air.', 'The virus is not spread by respiratory droplets.', 'The virus is not spread by touching the client or surfaces.'],
  rationale: 'West Nile virus is spread mainly by the <b>bite of an infected mosquito</b>; it is not passed from person to person through casual contact (rare spread occurs through blood transfusion, organ transplant, or pregnancy). <b>Standard precautions</b> are enough. Nursing care focuses on neurologic checks, seizure and fall safety, and supportive care. Prevention teaching includes repellent, long sleeves at dawn and dusk, and draining standing water.',
  tip: 'Spread by mosquitoes = standard precautions.' },

/* ===== Management of care: bioterrorism ===== */
{ id: 's29moc1', cat: 'moc', lesson: 'mocd-disaster', type: 'sata', diff: 2, topic: 'Anthrax exposure',
  stem: 'Several workers were exposed to a white powder in an office mail room. One worker who was exposed a few days earlier is admitted with fever, chest pain, and a widened mediastinum, and inhalation anthrax is suspected. Which actions are appropriate? <b>Select all that apply.</b>',
  options: ['Use standard precautions when caring for the admitted worker', 'Have exposed workers remove their clothing, seal it in labeled plastic bags, and shower with soap and water', 'Anticipate oral ciprofloxacin or doxycycline to prevent illness in the exposed workers', 'Notify infection prevention and public health officials', 'Place the admitted worker in a negative-pressure room because anthrax spreads by coughing', 'Have exposed workers scrub their skin with full-strength bleach', 'Quarantine the admitted worker’s family members at home'],
  answer: [0, 1, 2, 3],
  why: ['Correct. Inhalation anthrax is not spread from person to person.', 'Correct. Removing clothing and washing with soap and water removes most spores.', 'Correct. Post-exposure prophylaxis with an antibiotic (plus vaccine) is given for 60 days.', 'Correct. A suspected bioterrorism agent must be reported right away.', 'Anthrax spores are not spread by coughing between people.', 'Bleach can injure skin; soap and water is used on people.', 'Family members are not at risk from the client because anthrax is not contagious.'],
  rationale: 'Anthrax is spread by contact with or inhalation of <b>spores</b>, not between people, so the admitted client needs only <b>standard precautions</b> and family quarantine is not needed. Exposed people remove and bag their clothing and <b>shower with soap and water</b>. Exposed people receive <b>ciprofloxacin or doxycycline for 60 days</b>, and suspected bioterrorism is reported to infection prevention and public health. Bleach is used on surfaces, not skin.',
  tip: 'Anthrax: not contagious; decontaminate with soap and water; 60 days of antibiotics.' },

{ id: 's29moc2', cat: 'moc', lesson: 'mocd-disaster', type: 'mc', diff: 2, topic: 'Suspected smallpox',
  stem: 'A client comes to the emergency department with a high fever and severe back pain that started 3 days ago. A rash of firm, deep pustules is now spreading over the face, arms, and palms, and all lesions look the same stage. Which action should the nurse take <b>first</b>?',
  options: ['Place the client in an airborne infection isolation room using airborne and contact precautions', 'Place the client in a semi-private room with droplet precautions', 'Obtain a detailed vaccination history before choosing precautions', 'Wait for laboratory confirmation before notifying infection prevention'],
  answer: 0,
  why: ['Correct. Smallpox spreads by respiratory particles and by contact with lesions and linens.', 'A shared room and droplet precautions do not protect against smallpox spread.', 'History can be taken after the client is isolated.', 'A single suspected case is a public health emergency and is reported right away.'],
  rationale: 'Firm, deep pustules that are <b>all at the same stage</b> and concentrated on the face and limbs (including palms) after a febrile prodrome suggest <b>smallpox</b>; chickenpox lesions appear in different stages and are concentrated on the trunk. The first action is to isolate the client in an <b>airborne infection isolation room with airborne and contact precautions</b> (N95 respirator, gown, gloves, eye protection). Infection prevention and public health are notified immediately, without waiting for lab results.',
  tip: 'Smallpox = same-stage pustules on face and limbs; airborne + contact.' },

/* ===== Health promotion: pregnancy and reproduction ===== */
{ id: 's29hpm1', cat: 'hpm', lesson: 'hpmd-pregcomp', type: 'mc', diff: 2, topic: 'Cervical cerclage teaching',
  stem: 'A client at 15 weeks’ gestation with a history of two painless second-trimester losses had a cervical cerclage placed today. Which statement by the client indicates the discharge teaching was understood?',
  options: ['“I’ll call right away if I have cramping, low back pain, bleeding, or leaking fluid.”', '“The stitch will stay in until labor starts on its own.”', '“I can go back to my usual running and sex as soon as I get home.”', '“Some fever and chills are expected for a week after the stitch.”'],
  answer: 0,
  why: ['Correct. These can signal preterm labor, rupture of membranes, or infection.', 'An elective cerclage is usually removed at about 36 to 37 weeks to allow vaginal birth.', 'Activity and intercourse are usually restricted as directed by the provider.', 'Fever may mean infection and must be reported.'],
  rationale: 'Painless second-trimester losses suggest <b>cervical insufficiency</b>, treated with a cerclage. After the procedure, the client should report <b>contractions or cramping, back pain, bleeding, leaking fluid, and fever</b>. The stitch is usually removed at <b>36 to 37 weeks</b> (or right away if labor or rupture occurs). Activity and pelvic rest are set by the provider, and fever is never expected.',
  tip: 'Cerclage: report cramps, fluid, bleeding, fever; removed around 36 to 37 weeks.' },

{ id: 's29hpm2', cat: 'hpm', lesson: 'hpmd-pregcomp', type: 'sata', diff: 2, topic: 'Preventing TORCH infections',
  stem: 'A client at 10 weeks’ gestation works at a child care center and has two cats. Prenatal labs show the client is not immune to rubella. Which instructions should the nurse include to reduce the risk of infections that can harm the fetus? <b>Select all that apply.</b>',
  options: ['Ask another person to clean the litter box; if that is not possible, wear gloves and wash hands afterward', 'Cook meat to a safe internal temperature and wash fruits and vegetables', 'Wash hands after changing diapers or wiping children’s noses and mouths', 'Receive the rubella vaccine today so the fetus is protected', 'Do not share forks, cups, or food with the young children', 'Rare steak is safe if the meat is fresh', 'Tell the provider about any history of genital herpes'],
  answer: [0, 1, 2, 4, 6],
  why: ['Correct. Cat feces can carry toxoplasmosis.', 'Correct. Undercooked meat and unwashed produce can carry toxoplasmosis.', 'Correct. CMV spreads through young children’s saliva and urine.', 'Rubella vaccine is a live vaccine and is not given during pregnancy; it is given after birth.', 'Correct. Sharing utensils with toddlers spreads CMV.', 'Undercooked meat can carry toxoplasmosis whether or not it is fresh.', 'Correct. A history of herpes guides suppressive antiviral therapy late in pregnancy and the birth plan.'],
  rationale: 'TORCH infections (toxoplasmosis, other, rubella, CMV, herpes) can cause birth defects or fetal loss. Teaching targets each route: avoid <b>cat litter and undercooked meat</b> (toxoplasmosis), use <b>handwashing and no sharing of utensils</b> with young children (CMV), and <b>report a herpes history</b>. A rubella non-immune client gets the <b>live rubella (MMR) vaccine after birth</b>, not during pregnancy.',
  tip: 'Non-immune to rubella in pregnancy: vaccinate postpartum, never during.' },

{ id: 's29hpm3', cat: 'hpm', lesson: 'hpmd-repro', type: 'mc', diff: 2, topic: 'Semen analysis teaching',
  stem: 'A couple is being evaluated for infertility after 14 months of trying to conceive. The nurse teaches the male partner how to collect a semen specimen. Which statement indicates the teaching was effective?',
  options: ['“I’ll keep the container close to my body and get it to the lab within an hour.”', '“I’ll avoid ejaculating for 2 weeks so the count is as high as possible.”', '“I’ll collect the sample in a regular latex condom.”', '“I’ll store the sample in the refrigerator overnight and bring it in the morning.”'],
  answer: 0,
  why: ['Correct. Sperm must stay near body temperature and be checked within about 1 hour.', 'Usual abstinence is about 2 to 5 days; longer periods lower sperm motility.', 'Standard condoms and many lubricants contain substances that harm sperm.', 'Cold and delay kill or slow sperm and make the results invalid.'],
  rationale: 'A semen analysis is one of the first infertility tests. The man <b>abstains for about 2 to 5 days</b>, collects the specimen into a clean container (not a standard condom or with lubricants), keeps it <b>near body temperature</b>, and delivers it <b>within about 1 hour</b>. Long abstinence, latex condoms, and refrigeration all distort the results.',
  tip: 'Semen sample: 2 to 5 days abstinent, body temperature, lab within 1 hour.' },

{ id: 's29hpm4', cat: 'hpm', lesson: 'hpmd-labor', type: 'cloze', diff: 3, topic: 'Bishop score and cervical ripening',
  stem: 'A client at 41 weeks’ gestation is admitted for induction of labor. Vaginal exam: cervix 1 cm dilated, 20% effaced, firm, posterior; station −3. The fetal heart rate tracing is category I. <b>Complete the sentences.</b>',
  text: 'The client’s Bishop score is {{0}}, which indicates {{1}}. The nurse anticipates {{2}}. After a dinoprostone vaginal insert is placed, the nurse should remove it and notify the provider if {{3}}.',
  blanks: [
    { options: ['1', '6', '9'], answer: 0 },
    { options: ['an unfavorable cervix that is unlikely to respond to oxytocin alone', 'a cervix that is ready for induction', 'that active labor has begun'], answer: 0 },
    { options: ['cervical ripening with a prostaglandin before oxytocin', 'immediate amniotomy', 'starting oxytocin at a high rate'], answer: 0 },
    { options: ['more than 5 contractions occur in 10 minutes', 'the client reports mild cramping', 'the FHR baseline is 140/min with moderate variability'], answer: 0 }
  ],
  rationale: 'The Bishop score rates dilation, effacement, station, consistency, and position. Here only dilation scores (1 to 2 cm = 1 point), so the total is <b>1</b>. A score of 6 or less (8 or more is favorable) means an <b>unfavorable cervix</b>, so <b>cervical ripening</b> with dinoprostone or misoprostol comes before oxytocin. <b>Tachysystole</b> (more than 5 contractions in 10 minutes averaged over 30 minutes) is the reason to remove the insert; mild cramping and a normal tracing are expected.',
  tip: 'Bishop 8 or more = ready; 6 or less = ripen first.' },

/* ===== Psychosocial ===== */
{ id: 's29psy1', cat: 'psy', lesson: 'psyd-anxiety', type: 'mc', diff: 2, topic: 'Dissociation: grounding',
  stem: 'A client with dissociative identity disorder is talking with the nurse. Suddenly the client begins speaking in a childlike voice, looks around the room, and says in a frightened tone, “Where am I? I want to go home.” Which response by the nurse is <b>best</b>?',
  options: ['“You are at Riverside Hospital, I’m your nurse Ana, and you are safe. Can you feel your feet on the floor?”', '“Let me talk to the adult part of you who was here a minute ago.”', '“Tell me about what happened to you when you were a child.”', '“I’ll leave you alone to rest until you feel more like yourself.”'],
  answer: 0,
  why: ['Correct. Orienting and grounding statements reduce fear and bring the client back to the present.', 'Demanding a switch is not therapeutic and can increase distress.', 'Probing trauma during a dissociative episode can deepen fear and dissociation.', 'Leaving a frightened, disoriented client alone is unsafe.'],
  rationale: 'During a dissociative episode, the nurse’s priority is <b>safety and grounding</b>: a calm voice, orientation to person, place, and safety, and sensory focus (feet on the floor, holding a cool object). Asking for a different identity, exploring trauma in the moment, or leaving the client alone can increase fear and risk of self-harm. Trauma work is done later, in planned therapy.',
  tip: 'Dissociation: orient and ground first; explore trauma later.' },

{ id: 's29psy2', cat: 'psy', lesson: 'psyd-comm', type: 'sata', diff: 2, topic: 'Therapeutic milieu',
  stem: 'A nurse is orienting a new staff member to an inpatient mental health unit that uses milieu therapy. Which features of the unit support a therapeutic milieu? <b>Select all that apply.</b>',
  options: ['Clients attend a daily community meeting and help make unit decisions', 'A posted daily schedule and unit rules that apply to everyone', 'Clients are assigned unit tasks, such as setting up for group', 'Staff model respectful communication and set consistent limits', 'Staff make all decisions for clients to reduce their stress', 'Rules are relaxed for clients who are well liked by staff', 'Clients are encouraged to spend most of the day alone in their rooms'],
  answer: [0, 1, 2, 3],
  why: ['Correct. Shared decision-making builds responsibility and social skills.', 'Correct. Structure and consistency make the unit predictable and safe.', 'Correct. Unit responsibilities build self-esteem and practice real-life skills.', 'Correct. Staff role modeling and consistent limits are core to the milieu.', 'Taking away all choices fosters dependence.', 'Inconsistent rules undermine trust and invite manipulation.', 'Isolation works against the social learning of the milieu.'],
  rationale: 'In <b>milieu therapy</b>, the whole unit environment is the treatment. Key features are <b>safety, structure, consistent rules</b>, client participation in <b>community meetings and decisions</b>, shared responsibilities, and staff who model healthy interaction. Taking away all choices, applying rules unevenly, and encouraging isolation defeat its purpose.',
  tip: 'Milieu = the unit is the therapy: structure, safety, participation, consistency.' },

/* ===== Pharmacology ===== */
{ id: 's29ph1', cat: 'pharm', lesson: 'phd-onc-immuno', type: 'mc', diff: 2, topic: 'Filgrastim adverse effects',
  stem: 'A client receiving chemotherapy has been on daily filgrastim injections for 6 days. Which finding requires the nurse’s <b>immediate</b> follow-up?',
  options: ['Pain in the left upper abdomen that spreads to the left shoulder', 'Aching in the sternum and hips', 'ANC 1,800/mm³, up from 400/mm³', 'Mild redness at the injection site'],
  answer: 0,
  why: ['Correct. Left upper quadrant pain with shoulder pain may signal splenic rupture.', 'Bone pain is a common, expected effect as the marrow makes more neutrophils; it is treated with a non-NSAID analgesic as directed.', 'A rising ANC shows the drug is working.', 'Mild injection-site reactions are common.'],
  rationale: 'Filgrastim (G-CSF) stimulates neutrophil production. A rising <b>ANC</b> shows it is effective, and <b>bone pain</b> in the sternum, hips, and back is common and expected. <b>Left upper quadrant or left shoulder pain</b> can mean an enlarged or <b>ruptured spleen</b>, a rare but life-threatening effect that must be reported immediately. Other serious effects to report are shortness of breath (ARDS) and signs of allergic reaction.',
  tip: 'Filgrastim: bone pain expected; left upper abdomen or left shoulder pain = spleen.' },

{ id: 's29ph2', cat: 'pharm', lesson: 'hpmd-immunize', type: 'cloze', diff: 2, topic: 'Rabies post-exposure prophylaxis',
  stem: 'A healthy 30-year-old was bitten on the hand by a raccoon an hour ago. The client has never received rabies vaccine and is not immunocompromised. The provider prescribes rabies post-exposure prophylaxis. <b>Complete the sentences.</b>',
  text: 'The first action for the wound is to {{0}}. Because the client has never been vaccinated, prophylaxis includes {{1}}. The nurse gives the vaccine {{2}}. The client must return for vaccine doses {{3}}.',
  blanks: [
    { options: ['wash it thoroughly with soap and water for about 15 minutes', 'close it tightly with sutures', 'apply an ice pack and wait for the provider'], answer: 0 },
    { options: ['human rabies immune globulin infiltrated into and around the wound plus rabies vaccine', 'rabies vaccine alone', 'human rabies immune globulin alone'], answer: 0 },
    { options: ['IM in the deltoid, at a site away from the immune globulin', 'IM in the gluteal muscle', 'subcutaneously in the abdomen'], answer: 0 },
    { options: ['on days 3, 7, and 14', 'every day for 14 days', 'only if symptoms appear'], answer: 0 }
  ],
  rationale: 'Thorough <b>wound washing with soap and water</b> is the first step and greatly lowers risk. For an unvaccinated person, CDC recommends <b>human rabies immune globulin (HRIG)</b> on day 0, infiltrated into and around the wound as much as possible, plus <b>4 doses of vaccine</b> on days 0, 3, 7, and 14 (a fifth dose on day 28 for immunocompromised clients). Vaccine goes IM in the <b>deltoid</b> (never the gluteal muscle) and away from the HRIG site. Waiting for symptoms is not an option because rabies is almost always fatal once symptoms start.',
  tip: 'Rabies PEP (unvaccinated): wash, HRIG day 0, vaccine days 0, 3, 7, 14 in the deltoid.' },

/* ===== Reduction of risk ===== */
{ id: 's29rrp1', cat: 'rrp', lesson: 'rrpd-diagnostics', type: 'mc', diff: 1, topic: 'Holter monitor teaching',
  stem: 'A client is going home with a 24-hour Holter monitor to evaluate palpitations. Which statement by the client indicates a need for <b>further teaching</b>?',
  options: ['“I’ll take my usual shower tomorrow morning while wearing the monitor.”', '“I’ll write down the time and what I was doing whenever I feel symptoms.”', '“I’ll keep up my normal activities, including my evening walk.”', '“I’ll keep the recorder away from electric blankets and magnets.”'],
  answer: 0,
  why: ['Correct. The device must stay dry; showering and bathing are avoided while it is worn.', 'This is correct; the diary links symptoms to the rhythm recorded at that time.', 'This is correct; usual activity shows what triggers symptoms.', 'This is correct; strong electrical or magnetic fields can interfere with the recording.'],
  rationale: 'A Holter monitor records the heart rhythm continuously, usually for 24 to 48 hours. The client keeps a <b>symptom and activity diary</b>, does <b>usual daily activities</b>, keeps electrodes in place, and avoids <b>getting the device wet</b> and strong magnetic or electrical sources. Planning to shower while wearing it shows the teaching needs to be reinforced.',
  tip: 'Holter: diary, normal activity, keep it dry.' },

{ id: 's29rrp2', cat: 'rrp', lesson: 'rrpd-diagnostics', type: 'sata', diff: 1, topic: 'Pulmonary function test preparation',
  stem: 'A client with suspected COPD is scheduled for pulmonary function tests (spirometry) tomorrow. Which instructions or actions should the nurse include? <b>Select all that apply.</b>',
  options: ['Hold inhaled bronchodilators for the length of time the provider specifies before the test', 'Wear loose clothing and avoid a heavy meal just before the test', 'Remain NPO after midnight', 'Measure and record the client’s height and weight', 'Expect a sedative before the test to promote relaxation', 'You will be asked to breathe gently and avoid forceful breaths during the test'],
  answer: [0, 1, 3],
  why: ['Correct. Bronchodilators change results unless the test is checking response to them.', 'Correct. Tight clothing and a full stomach limit chest expansion.', 'Fasting is not required for spirometry.', 'Correct. Predicted normal values are based on height, weight, age, and sex.', 'Sedation would reduce effort; the test needs full cooperation.', 'The client is coached to inhale deeply and exhale as hard and fast as possible.'],
  rationale: 'Spirometry measures volumes and flow rates and depends on <b>maximum effort</b>. Preparation includes holding bronchodilators as directed, avoiding smoking and heavy meals beforehand, wearing loose clothing, and recording <b>height and weight</b> to calculate predicted values. NPO status and sedation are not needed, and the client will be told to exhale <b>forcefully</b>, not gently.',
  tip: 'PFTs need effort: no sedation, no tight clothes, height and weight recorded.' }

);
