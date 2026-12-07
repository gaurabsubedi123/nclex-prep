/* NCLEX Prep — NGN-format set s27 (original). Pediatric gap topics: heart defects, rheumatic fever, GU, orthopedic, neuromuscular, childhood cancers, communicable and skin conditions, ENT/eye, growth and development, disruptive behavior. */
window.NCLEX_QUESTIONS.push(

/* ===== pad-peds1: cardiac ===== */
{ id: 's27pa1', cat: 'pa', lesson: 'pad-peds1', type: 'highlight', diff: 3, topic: 'Coarctation of the aorta',
  stem: 'A 9-year-old is seen for a sports physical. The nurse reviews the record. <b>Click to highlight the findings that require follow-up.</b>',
  segments: [
    'BP right arm 142/88 mm Hg.',
    'BP right thigh 116/74 mm Hg.',
    'Radial pulses 3+ bilaterally; femoral pulses 1+ bilaterally.',
    'HR 86/min, RR 18/min, SpO₂ 99% on room air.',
    'Parent reports several nosebleeds this month.',
    'Child says his legs cramp when he runs at recess.',
    'Weight and height both at the 55th percentile.',
    'Immunizations are up to date.'
  ],
  answer: [0, 1, 2, 4, 5],
  rationale: 'These findings fit <b>coarctation of the aorta</b>: a narrowing that raises pressure above it (arms, head) and lowers flow below it (legs). Normally leg BP is equal to or higher than arm BP, so a thigh reading lower than the arm reading is abnormal. Bounding upper pulses with weak femoral pulses, nosebleeds and headaches from high upper-body pressure, and leg cramps with exercise all point to it. Normal vitals, growth, and immunizations need no follow-up.',
  tip: 'Arms high, legs low: compare arm and leg BP and feel the femoral pulses.' },

{ id: 's27pa2', cat: 'pa', lesson: 'pad-peds1', type: 'mc', diff: 2, topic: 'Patent ductus arteriosus: evaluating treatment',
  stem: 'A preterm infant born at 28 weeks has a continuous “machinery” murmur, bounding pulses, and a pulse pressure of 38 mm Hg. The infant receives IV ibuprofen lysine to close a patent ductus arteriosus. Which finding <b>best indicates</b> the medication has been effective?',
  options: ['The murmur is no longer heard and the pulse pressure has narrowed', 'Urine output has decreased to 0.5 mL/kg/hr', 'Pedal pulses are bounding and easy to palpate', 'The infant now needs more oxygen to keep SpO₂ above 90%'],
  answer: 0,
  why: ['Correct. Closing the duct stops the left-to-right shunt, so the murmur disappears and pulse pressure narrows.', 'Low urine output is an adverse effect (NSAIDs reduce kidney blood flow), not a sign of effectiveness.', 'Bounding pulses reflect runoff through an open duct.', 'Rising oxygen needs suggest worsening pulmonary overcirculation or heart failure.'],
  rationale: 'In PDA, blood shunts from the aorta to the pulmonary artery, causing a continuous murmur, <b>bounding pulses, and a wide pulse pressure</b>. NSAIDs (ibuprofen or indomethacin) block prostaglandins and help the duct close. Success means the murmur goes away and pulse pressure narrows. Watch urine output, creatinine, and bleeding, because NSAIDs reduce kidney blood flow and platelet function.',
  tip: 'Evaluate outcomes by asking: did the sign of the problem go away?' },

{ id: 's27pa3', cat: 'pa', lesson: 'pad-peds1', type: 'sata', diff: 2, topic: 'Rheumatic fever discharge teaching',
  stem: 'A 10-year-old is being discharged after treatment for acute rheumatic fever with carditis and Sydenham chorea. Which statements by the parent indicate the teaching was <b>understood</b>? <b>Select all that apply.</b>',
  options: ['“She will need a penicillin shot about every 4 weeks for several years.”', '“The jerky movements in her arms should fade over the next few months.”', '“Once her joints stop hurting, she can stop the antibiotic shots.”', '“If she gets a sore throat, we’ll have her checked for strep right away.”', '“The swollen joints will probably leave her with permanent arthritis.”', '“She should stick to quiet activities while her heart is still inflamed.”'],
  answer: [0, 1, 3, 5],
  why: ['Correct. Long-term monthly benzathine penicillin G prevents repeat strep infections and further heart damage.', 'Correct. Sydenham chorea is temporary and resolves over weeks to months.', 'Prophylaxis continues for years (longer when carditis occurred), not just until symptoms end.', 'Correct. Prompt treatment of strep throat prevents recurrence.', 'Rheumatic arthritis is migratory and heals without lasting joint damage.', 'Correct. Rest during active carditis lowers cardiac workload.'],
  rationale: 'Rheumatic fever is an immune reaction 2–6 weeks after a <b>group A strep</b> throat infection. The heart (carditis) is the main threat because it can lead to lasting valve damage. Teaching focuses on <b>secondary prophylaxis</b> (usually monthly IM penicillin for years), quick testing of future sore throats, and rest during active carditis. Joint pain and chorea go away without permanent damage.',
  tip: 'Rheumatic fever: the joints heal, the heart may not. Prevent the next strep infection.' },

/* ===== pad-peds2: GU and orthopedic ===== */
{ id: 's27pa4', cat: 'pa', lesson: 'pad-peds2', type: 'mc', diff: 1, topic: 'Hypospadias',
  stem: 'The nurse is teaching the parents of a newborn boy with hypospadias. Which statement by a parent indicates <b>understanding</b>?',
  options: ['“We will not have him circumcised, because the foreskin may be used to repair the opening.”', '“The opening is on the top of his penis, so the urine stream will go upward.”', '“Surgery is put off until he is toilet trained, around age 4.”', '“He will always have to sit down to urinate.”'],
  answer: 0,
  why: ['Correct. The foreskin is often used in the repair, so circumcision is delayed.', 'This describes epispadias (opening on the dorsal, or top, surface).', 'Repair is usually done between 6 and 18 months, before body image and toilet training concerns.', 'The goal of repair is a normal stream so he can stand to urinate.'],
  rationale: 'In <b>hypospadias</b> the urethral opening is on the <b>underside (ventral)</b> of the penis; in <b>epispadias</b> it is on the top (dorsal). Circumcision is avoided because the foreskin may be needed for the repair. Surgery is usually done in late infancy to allow normal urination standing up and normal sexual function, and before the child is old enough to worry about body image.',
  tip: 'Hypo = below. Do not circumcise; repair in infancy.' },

{ id: 's27pa5', cat: 'pa', lesson: 'pad-peds2', type: 'mc', diff: 2, topic: 'Clubfoot: serial casting and bracing',
  stem: 'An infant with congenital clubfoot is being treated with weekly serial casts. Which statement by the parent indicates a <b>need for more teaching</b>?',
  options: ['“After the last cast comes off, his foot is fixed and he won’t need anything else.”', '“I’ll check that his toes are pink and warm several times a day.”', '“Each new cast moves his foot a little closer to the normal position.”', '“I’ll keep the cast dry and call if it smells bad or his toes swell.”'],
  answer: 0,
  why: ['Correct. Needs teaching: after casting, a foot abduction brace is worn full time for months and then at night and naps for several years to prevent relapse.', 'Accurate. Neurovascular checks detect a cast that is too tight.', 'Accurate. Serial casting gradually corrects the deformity.', 'Accurate. Odor, drainage, or swelling can mean skin breakdown or a tight cast.'],
  rationale: 'Clubfoot is usually corrected with <b>serial casting</b> (often with a minor heel cord release), followed by a <b>foot abduction brace</b> (“boots and bar”). The brace is worn almost all day at first, then during sleep for years. Relapse is common when bracing is stopped early. Cast care includes neurovascular checks and keeping the cast clean and dry.',
  tip: 'Clubfoot treatment does not end with the cast: bracing prevents relapse.' },

{ id: 's27pa6', cat: 'pa', lesson: 'pad-peds2', type: 'matrix', diff: 1, topic: 'Pavlik harness teaching',
  stem: 'A 6-week-old with developmental dysplasia of the hip is fitted with a Pavlik harness. For each instruction, indicate whether it is <b>appropriate</b> or <b>inappropriate</b> to include in the parents’ teaching.',
  cols: ['Appropriate', 'Inappropriate'],
  rows: [
    { text: 'Put a thin cotton undershirt under the chest straps', answer: 0 },
    { text: 'Tighten the straps at home if the harness looks loose', answer: 1 },
    { text: 'Check the skin under the straps two or three times a day', answer: 0 },
    { text: 'Dust powder on the skin under the straps to prevent rubbing', answer: 1 },
    { text: 'Put the diaper on under the straps', answer: 0 },
    { text: 'Take the harness off at night so the baby can sleep comfortably', answer: 1 }
  ],
  rationale: 'The Pavlik harness keeps the hips <b>flexed and abducted</b> so the femoral head stays in the socket. It is usually worn full time unless the provider says otherwise, and <b>only the provider adjusts the straps</b>. Clothing under the straps and frequent skin checks prevent breakdown. Lotions and powders cake and irritate the skin. The diaper goes under the straps so the harness stays clean.',
  tip: 'Pavlik harness: on full time, provider adjusts, no lotions or powders.' },

{ id: 's27bcc1', cat: 'bcc', lesson: 'pad-peds2', type: 'sata', diff: 2, topic: 'Scoliosis brace teaching',
  stem: 'A 12-year-old with a 28-degree idiopathic scoliosis curve receives a thoracolumbosacral orthosis (TLSO) brace. Which statements by the adolescent indicate the teaching was <b>understood</b>? <b>Select all that apply.</b>',
  options: ['“I’ll wear a snug cotton T-shirt under the brace.”', '“I can take the brace off to shower.”', '“The brace will straighten my spine back to normal.”', '“I’ll look for red or sore spots where the brace presses.”', '“I’ll rub lotion on my skin under the brace so it won’t chafe.”', '“I only need to wear it during school, about 7 hours a day.”'],
  answer: [0, 1, 3],
  why: ['Correct. A seamless cotton layer protects the skin and absorbs sweat.', 'Correct. The brace is removed for bathing and skin care.', 'A brace stops the curve from getting worse; it does not reverse it.', 'Correct. Daily skin checks find pressure areas early.', 'Lotion softens skin and raises the risk of breakdown under the brace.', 'The brace is usually prescribed for most of the day (often 18 to 23 hours).'],
  rationale: 'Bracing is used for moderate curves in a growing child to <b>keep the curve from progressing</b>. It works only when worn as prescribed, usually most of the day. Teaching covers a cotton layer under the brace, skin checks, no lotions or powders under it, and taking it off for bathing. Body image is a major concern at this age, so include the teen in decisions and help with clothing choices.',
  tip: 'Scoliosis brace: halts the curve, does not fix it; wear time is what counts.' },

{ id: 's27pa7', cat: 'pa', lesson: 'pad-peds2', type: 'mc', diff: 3, topic: 'Duchenne muscular dystrophy: priority',
  stem: 'A 14-year-old with Duchenne muscular dystrophy who uses a power wheelchair is admitted with an upper respiratory infection. He has a weak, ineffective cough. SpO₂ 92% on room air, RR 26/min, temperature 100.6°F (38.1°C). Which intervention is the nurse’s <b>priority</b>?',
  options: ['Perform airway clearance with assisted cough techniques and monitor respiratory status closely', 'Perform passive range-of-motion exercises to all extremities every 4 hours', 'Plan a high-calorie diet to prevent further muscle wasting', 'Encourage the client to complete his own morning care to keep him independent'],
  answer: 0,
  why: ['Correct. Weak respiratory muscles and a poor cough put him at high risk for pneumonia and respiratory failure.', 'ROM helps prevent contractures but is not the priority when breathing is threatened.', 'Weight gain worsens mobility and breathing; calories do not prevent muscle wasting.', 'Independence matters, but it does not address the airway problem.'],
  rationale: 'Duchenne muscular dystrophy is an <b>X-linked</b> disorder that causes progressive muscle weakness, starting with the hips and legs (Gowers sign, calf enlargement) and later affecting the <b>respiratory and heart muscles</b>. In adolescence, respiratory infection is a leading cause of serious illness and death. Airway clearance and close respiratory monitoring come first, following the ABCs.',
  tip: 'Progressive neuromuscular disease + infection: think airway and breathing first.' },

{ id: 's27pa8', cat: 'pa', lesson: 'pad-peds2', type: 'mc', diff: 2, topic: 'Legg-Calvé-Perthes disease',
  stem: 'A 6-year-old boy is diagnosed with Legg-Calvé-Perthes disease after several weeks of an intermittent limp and knee pain. Which statement by the parent indicates <b>understanding</b> of the plan of care?',
  options: ['“He’ll need to avoid jumping and contact sports for a while, but swimming is a good choice.”', '“The hip should be completely healed in about 3 weeks.”', '“He needs IV antibiotics to clear the infection in his hip.”', '“Running every day will build up the muscles and help the hip heal faster.”'],
  answer: 0,
  why: ['Correct. Limiting impact protects the softened femoral head; low-impact activity keeps the joint moving.', 'Healing takes 2 to 4 years as the femoral head regrows.', 'The cause is loss of blood supply (avascular necrosis), not infection.', 'High-impact activity can flatten and deform the femoral head.'],
  rationale: 'In Legg-Calvé-Perthes disease, the femoral head loses its blood supply, softens, and slowly regrows over <b>2 to 4 years</b>. The goal is to keep the femoral head seated in the socket so it reshapes well. Care includes rest, limited weight bearing early, NSAIDs, range of motion, and sometimes a brace or surgery. Low-impact activities such as swimming are encouraged.',
  tip: 'Perthes: young boy, limp, long self-limiting course; protect the femoral head.' },

{ id: 's27pa9', cat: 'pa', lesson: 'pad-peds2', type: 'sata', diff: 3, topic: 'Slipped capital femoral epiphysis',
  stem: 'A 12-year-old boy with a BMI at the 97th percentile has had left knee pain and a limp for 3 weeks. Today he cannot bear weight, and his left leg lies externally rotated. An x-ray shows a slipped capital femoral epiphysis. Which interventions should the nurse include in the plan of care before surgery? <b>Select all that apply.</b>',
  options: ['Keep the client on bed rest with no weight bearing on the left leg', 'Help him walk to the bathroom to prevent blood clots', 'Prepare the client for surgical pin fixation of the hip', 'Massage the left knee to relieve the pain', 'Assess pain and neurovascular status of the left leg', 'Gently rotate the left hip inward every 4 hours to prevent stiffness'],
  answer: [0, 2, 4],
  why: ['Correct. Weight bearing can make the slip worse and damage the blood supply to the femoral head.', 'Walking puts weight on the unstable hip and can worsen the slip.', 'Correct. Prompt pinning stabilizes the femoral head.', 'The problem is in the hip; knee pain is referred pain.', 'Correct. Baseline and ongoing neurovascular checks detect complications.', 'Moving the hip can cause further slipping.'],
  rationale: 'SCFE is most common in <b>overweight adolescents during a growth spurt</b>. The femoral head slips off the femoral neck at the growth plate. Pain is often felt in the <b>knee or thigh</b>, which delays diagnosis. An unstable slip is urgent: keep the child <b>non-weight-bearing</b> and prepare for surgical pinning to lower the risk of avascular necrosis.',
  tip: 'Overweight teen + knee pain + limp: think hip. No weight bearing until it is pinned.' },

/* ===== pad-peds2: neuro ===== */
{ id: 's27bcc2', cat: 'bcc', lesson: 'pad-peds2', type: 'sata', diff: 2, topic: 'Cerebral palsy: feeding and mobility',
  stem: 'A 4-year-old with spastic quadriplegic cerebral palsy is admitted with aspiration pneumonia. A swallow study shows thin liquids are unsafe. Weight is at the 3rd percentile. Which interventions should the nurse include in the plan of care? <b>Select all that apply.</b>',
  options: ['Seat the child upright for meals and for 30 minutes afterward', 'Offer thin juice through a straw to improve fluid intake', 'Provide high-calorie foods and supplements', 'Perform passive range-of-motion and stretching exercises', 'Tilt the child’s head back to help food move down', 'Allow extra time for meals and give small bites'],
  answer: [0, 2, 3, 5],
  why: ['Correct. Upright positioning lowers aspiration risk.', 'Thin liquids were unsafe on the swallow study; liquids should be thickened as prescribed.', 'Correct. Spastic muscles use more energy, and feeding problems limit intake.', 'Correct. Stretching helps prevent contractures.', 'Tilting the head back opens the airway and raises aspiration risk; a slight chin tuck is safer.', 'Correct. Rushing increases choking and fatigue.'],
  rationale: 'Children with cerebral palsy often have <b>oral-motor problems</b> that cause aspiration and poor weight gain. Safe feeding means upright positioning, the texture shown to be safe on the swallow study, small bites, and plenty of time. High-calorie nutrition meets the increased energy needs of spastic muscles, and stretching and range of motion prevent contractures.',
  tip: 'CP feeding: upright, slow, thickened as prescribed, chin down.' },

{ id: 's27pa10', cat: 'pa', lesson: 'pad-peds2', type: 'sata', diff: 2, topic: 'Myelomeningocele: preoperative care',
  stem: 'A newborn with a lumbar myelomeningocele is awaiting surgical closure. The sac is intact. Which interventions should the nurse include in the plan of care? <b>Select all that apply.</b>',
  options: ['Position the newborn prone with the hips slightly flexed and abducted', 'Cover the sac with a sterile, moist, nonadherent dressing', 'Use only latex-free gloves and equipment', 'Measure the head circumference daily', 'Position the newborn supine on a rolled towel to protect the sac', 'Apply a dry sterile gauze dressing to the sac', 'Monitor for fever, irritability, and leaking fluid from the sac'],
  answer: [0, 1, 2, 3, 6],
  why: ['Correct. Prone positioning keeps pressure off the sac.', 'Correct. A moist sterile dressing keeps the sac from drying and cracking.', 'Correct. Children with spina bifida are at high risk for latex allergy; use a latex-free environment from birth.', 'Correct. Hydrocephalus often occurs with myelomeningocele.', 'Lying on the back puts pressure on the sac.', 'Dry gauze sticks to and dries the sac, which can cause it to rupture.', 'Correct. A leaking or broken sac can lead to meningitis.'],
  rationale: 'Before closure, the priorities are to <b>protect the sac</b> (prone position, sterile moist nonadherent dressing, keep stool away) and <b>prevent infection</b>. Watch for hydrocephalus with daily head circumference and fontanel checks. Because of repeated exposure to latex during procedures, these children are at high risk for latex allergy; use latex-free products from birth and teach families about related foods such as banana, kiwi, and avocado.',
  tip: 'Myelomeningocele: prone, moist sterile dressing, latex-free, measure the head.' },

/* ===== childhood cancers ===== */
{ id: 's27pa11', cat: 'pa', lesson: 'pad-peds2', type: 'cloze', diff: 3, topic: 'Neuroblastoma',
  stem: 'A 2-year-old has a firm abdominal mass, bluish bruising around both eyes, and weight loss. Neuroblastoma is suspected. Complete the statements.',
  text: 'Neuroblastoma develops from {{0}} cells, most often in the adrenal gland. Compared with a Wilms tumor, the abdominal mass is usually irregular and {{1}}. The bruising around the eyes most likely reflects {{2}}. The nurse should expect a urine test for {{3}}.',
  blanks: [
    { options: ['neural crest', 'renal tubule', 'bone marrow lymphoid', 'pancreatic islet'], answer: 0 },
    { options: ['crosses the midline', 'stays on one side of the midline', 'shrinks with fluid intake'], answer: 0 },
    { options: ['tumor spread to the orbits', 'physical abuse', 'a low platelet count from aspirin'], answer: 0 },
    { options: ['catecholamine breakdown products (VMA and HVA)', 'protein and red blood cells', 'ketones and glucose', 'myoglobin'], answer: 0 }
  ],
  rationale: 'Neuroblastoma arises from <b>neural crest</b> tissue in the adrenal medulla or along the sympathetic chain. The mass is often firm, irregular, and <b>crosses the midline</b>, while a Wilms tumor is usually smooth and on one side. Periorbital ecchymosis and bulging eyes come from <b>orbital metastasis</b> and can be mistaken for abuse. Most tumors release catecholamines, so urine <b>VMA and HVA</b> levels are high.',
  tip: 'Neuroblastoma: crosses the midline, raccoon eyes, high urine VMA/HVA.' },

{ id: 's27pa12', cat: 'pa', lesson: 'pad-sensory', type: 'mc', diff: 1, topic: 'Retinoblastoma: recognizing leukocoria',
  stem: 'During a well visit, the parent of an 18-month-old says, “In flash photos, one of her pupils looks white instead of red.” The child is otherwise well. Which action should the nurse take?',
  options: ['Report the finding so the child is referred promptly to an eye specialist', 'Explain that the camera flash often causes this and no follow-up is needed', 'Plan to recheck the eyes at the 2-year well visit', 'Teach the parent to patch the other eye for 2 hours a day'],
  answer: 0,
  why: ['Correct. A white pupillary reflex (leukocoria) is the classic sign of retinoblastoma and needs urgent evaluation.', 'A white reflex is not normal and should not be dismissed.', 'Waiting delays diagnosis of a possibly sight- and life-threatening tumor.', 'Patching treats amblyopia, which has not been diagnosed.'],
  rationale: '<b>Leukocoria</b> (a white “cat’s eye” reflex) is the most common sign of <b>retinoblastoma</b>, an eye cancer of young children. Strabismus can also be an early sign. Prompt referral matters because early treatment can save vision and life. The hereditary form is often bilateral, so siblings may need screening and the family may be offered genetic counseling.',
  tip: 'A white pupil in a young child is an urgent referral, not a camera problem.' },

/* ===== communicable diseases ===== */
{ id: 's27pa13', cat: 'pa', lesson: 'pad-peds2', type: 'mc', diff: 3, topic: 'Fifth disease: priority teaching',
  stem: 'A 6-year-old is diagnosed with erythema infectiosum (fifth disease). Which statement by the parent requires the nurse’s <b>immediate follow-up</b>?',
  options: ['“I’m 14 weeks pregnant and have been caring for him all week.”', '“The lacy rash on his arms gets brighter after a warm bath.”', '“His cheeks look like they were slapped.”', '“The school said he can come back now that the rash is here.”'],
  answer: 0,
  why: ['Correct. Parvovirus B19 can cause fetal anemia, hydrops, and miscarriage; she should contact her prenatal provider.', 'Expected. The rash fades and returns with heat, sunlight, or exercise.', 'Expected. A bright red facial rash is the classic first sign.', 'Accurate. The child is no longer contagious once the rash appears.'],
  rationale: 'Fifth disease is caused by <b>parvovirus B19</b>. A “slapped cheek” rash is followed by a lacy rash on the trunk and limbs that comes and goes. By the time the rash appears, the child is <b>no longer contagious</b>. The main risks are to <b>pregnant women</b> (fetal hydrops or loss) and children with chronic hemolytic anemias such as sickle cell disease (aplastic crisis). The pregnant parent needs follow-up.',
  tip: 'Fifth disease: the child is fine; worry about pregnancy and sickle cell disease.' },

{ id: 's27pa14', cat: 'pa', lesson: 'pad-peds2', type: 'matrix', diff: 2, topic: 'Roseola',
  stem: 'The parent of an 11-month-old calls the pediatric clinic. The child has had fevers up to 103.8°F (39.9°C) for 3 days. Roseola is suspected. For each finding, indicate whether it is <b>expected</b> with roseola or <b>requires follow-up</b>.',
  cols: ['Expected', 'Requires follow-up'],
  rows: [
    { text: 'Plays and smiles when the fever comes down', answer: 0 },
    { text: 'Pink, blanching rash on the trunk appeared as the fever went away', answer: 0 },
    { text: 'Stiffened and jerked all over for 2 minutes this morning', answer: 1 },
    { text: 'Only two wet diapers in the past 24 hours', answer: 1 },
    { text: 'Mild runny nose and fussiness', answer: 0 },
    { text: 'Anterior fontanel is bulging and the infant cries when moved', answer: 1 }
  ],
  rationale: 'Roseola (human herpesvirus 6) causes <b>3 to 5 days of high fever</b> in a child who often looks well, then a rosy rash on the trunk <b>as the fever breaks</b>. Mild cold symptoms and fussiness are common. A seizure needs evaluation (roseola is a common cause of <b>febrile seizures</b>). Few wet diapers suggest dehydration, and a bulging fontanel with pain on movement suggests meningitis. All three need follow-up.',
  tip: 'Roseola: fever first, rash after. Watch for febrile seizures.' },

{ id: 's27pa15', cat: 'pa', lesson: 'pad-peds2', type: 'matrix', diff: 2, topic: 'Scarlet fever follow-up',
  stem: 'A 7-year-old was treated with amoxicillin for scarlet fever. At a follow-up visit 2 weeks later, the nurse assesses the child. For each finding, indicate whether it is <b>expected</b> or <b>requires follow-up</b>.',
  cols: ['Expected', 'Requires follow-up'],
  rows: [
    { text: 'Peeling skin on the fingertips and palms', answer: 0 },
    { text: 'Urine that looks like cola', answer: 1 },
    { text: 'Puffy eyelids in the morning and BP 134/88 mm Hg', answer: 1 },
    { text: 'Finished all 10 days of the antibiotic', answer: 0 },
    { text: 'A swollen, painful knee last week and a swollen elbow this week', answer: 1 },
    { text: 'Tongue is no longer bright red and bumpy', answer: 0 }
  ],
  rationale: 'Scarlet fever is a <b>group A strep</b> infection with a sandpaper rash, strawberry tongue, and later <b>peeling of the hands and feet</b>, which is expected during recovery. Strep can trigger two later problems: <b>poststreptococcal glomerulonephritis</b> (dark urine, swelling around the eyes, high BP) and <b>rheumatic fever</b> (migrating joint pain, carditis). Both need follow-up.',
  tip: 'After strep, watch the kidneys (urine, BP, edema) and the joints and heart.' },

/* ===== pad-skin ===== */
{ id: 's27pa16', cat: 'pa', lesson: 'pad-skin', type: 'sata', diff: 2, topic: 'Impetigo home care',
  stem: 'A 4-year-old has honey-colored crusted lesions around the nose and mouth. Impetigo is diagnosed and mupirocin ointment is prescribed. Which instructions should the nurse include in the teaching? <b>Select all that apply.</b>',
  options: ['Gently soak and wash the crusts with soap and water before applying the ointment', 'Keep the child’s fingernails short', 'Use separate towels and washcloths for the child', 'Scrub the crusts firmly with a brush to remove them', 'The child can share the ointment tube with a sibling who has a similar spot', 'Stop the ointment once the crusts look better, even if it is early', 'The child may return to child care 24 hours after starting treatment'],
  answer: [0, 1, 2, 6],
  why: ['Correct. Softening and removing crusts lets the medicine reach the infection.', 'Correct. Short nails reduce scratching and spread to other areas.', 'Correct. Impetigo spreads through direct contact and shared items.', 'Scrubbing damages the skin and spreads bacteria.', 'Sharing medication spreads infection; a sibling needs his own evaluation.', 'Stopping early can lead to relapse; finish the full course.', 'Correct. Children are usually no longer contagious 24 hours after treatment begins.'],
  rationale: 'Impetigo is a contagious bacterial skin infection (staph or strep) with <b>honey-colored crusts</b>. Teaching focuses on gentle crust removal, applying the antibiotic as prescribed, finishing the course, and <b>preventing spread</b> through handwashing, short nails, and not sharing personal items. If strep is the cause, watch for later signs of glomerulonephritis.',
  tip: 'Impetigo: honey crusts, gentle washing, finish the antibiotic, do not share.' },

{ id: 's27pa17', cat: 'pa', lesson: 'pad-skin', type: 'sata', diff: 1, topic: 'Atopic dermatitis teaching',
  stem: 'The nurse teaches the parent of an 18-month-old with atopic dermatitis (eczema). Which statements by the parent indicate the teaching was <b>understood</b>? <b>Select all that apply.</b>',
  options: ['“I’ll put on the thick moisturizing cream within a few minutes after his bath.”', '“I’ll dress him in soft cotton instead of wool.”', '“I’ll give him long, hot bubble baths to soothe the itching.”', '“I’ll spread the steroid cream thickly all over his body twice a day.”', '“I’ll keep his fingernails short and smooth.”', '“I’ll use a scented lotion so his skin smells fresh.”'],
  answer: [0, 1, 4],
  why: ['Correct. Applying emollient right after a bath traps moisture in the skin.', 'Correct. Wool and rough fabrics irritate the skin and increase itching.', 'Hot water and bubble bath dry and irritate the skin; use short, lukewarm baths.', 'Topical steroids are applied in a thin layer only to affected areas as prescribed.', 'Correct. Short nails reduce skin damage and infection from scratching.', 'Fragrances are common irritants; use fragrance-free products.'],
  rationale: 'Eczema care focuses on <b>hydrating the skin and breaking the itch-scratch cycle</b>. Use short, lukewarm baths with mild fragrance-free cleanser, pat dry, and apply a thick emollient right away. Choose cotton clothing, keep nails short, and avoid overheating and known triggers. Topical steroids are used in a thin layer on affected areas only.',
  tip: 'Eczema: lukewarm, pat dry, moisturize fast, nothing scented or scratchy.' },

/* ===== pad-sensory: ENT and eye ===== */
{ id: 's27rrp1', cat: 'rrp', lesson: 'pad-sensory', type: 'bowtie', diff: 3, topic: 'Post-tonsillectomy hemorrhage',
  stem: 'A 6-year-old is brought to the emergency department 6 days after a tonsillectomy. The parent says he has been “swallowing over and over” and his saliva is streaked with bright red blood. He is pale and restless. HR 138/min, BP 94/56 mm Hg, RR 26/min, temperature 99.0°F (37.2°C), capillary refill 3 seconds. Complete the diagram by selecting the condition the client is most likely experiencing, 2 actions the nurse should take, and 2 parameters to monitor.',
  conditions: ['Postoperative hemorrhage', 'Dehydration from poor oral intake', 'Normal healing as the scabs separate', 'Peritonsillar abscess'],
  condAns: 0,
  actions: ['Place the child side-lying or sitting up and leaning forward', 'Suction the back of the throat firmly with a rigid catheter', 'Notify the surgeon and prepare the child for possible return to surgery', 'Have the child gargle with warm salt water', 'Offer a red ice pop to soothe the throat'],
  actAns: [0, 2],
  params: ['Heart rate', 'Frequency of swallowing and bleeding seen in the throat', 'Bowel sounds', 'Temperature', 'Pupil size'],
  parAns: [0, 1],
  rationale: 'Bleeding after tonsillectomy happens most often in the first 24 hours or <b>5 to 10 days</b> after surgery, when the scabs slough. <b>Frequent swallowing</b>, bright red blood, tachycardia, pallor, and restlessness signal hemorrhage, and low BP is a late sign in children. Position the child to let blood drain from the mouth, notify the surgeon, and prepare for surgery. Rigid suction and gargling can dislodge clots, and red foods hide bleeding.',
  tip: 'Swallowing over and over after tonsillectomy means bleeding until proven otherwise.' },

{ id: 's27pa18', cat: 'pa', lesson: 'pad-sensory', type: 'mc', diff: 2, topic: 'Amblyopia patching',
  stem: 'A 4-year-old with strabismus has developed amblyopia in the left eye. The provider prescribes patching. Which statement by the parent indicates a <b>need for more teaching</b>?',
  options: ['“We’ll put the patch over his left eye so the weak eye can rest.”', '“Treatment works best when it starts while he is young.”', '“If we skip the patching, he could lose vision in that eye for good.”', '“I’ll use a sticker chart to reward him for keeping the patch on.”'],
  answer: 0,
  why: ['Correct. Needs teaching: the patch goes over the stronger (right) eye to force the weaker eye to work.', 'Accurate. The visual system is most responsive in early childhood.', 'Accurate. Untreated amblyopia can cause permanent vision loss in that eye.', 'Accurate. Rewards help preschoolers cooperate with patching.'],
  rationale: 'In amblyopia (“lazy eye”), the brain ignores input from one eye, often because of strabismus. Treatment <b>covers the stronger eye</b> (patch or atropine drops) so the brain must use the weaker eye. It works best in early childhood and must be consistent. Without treatment, vision loss in the weak eye can become permanent.',
  tip: 'Patch the good eye to strengthen the weak one.' },

/* ===== hpmd-growth ===== */
{ id: 's27hpm1', cat: 'hpm', lesson: 'hpmd-growth', type: 'highlight', diff: 2, topic: 'Failure to thrive',
  stem: 'A 7-month-old is admitted for evaluation of poor weight gain. The nurse reviews the nurses’ notes. <b>Click to highlight the findings that require follow-up.</b>',
  segments: [
    'Weight has dropped from the 50th percentile at 2 months to below the 3rd percentile.',
    'Length is at the 40th percentile.',
    'Infant is stiff when held and avoids eye contact.',
    'Parent props the bottle in the crib and leaves the room during feedings.',
    'Parent states, “I add extra water to the formula to make it last longer.”',
    'HR 128/min, RR 32/min, temperature 98.8°F (37.1°C).',
    'Immunizations are up to date.',
    'Sits with support and transfers a toy from hand to hand.'
  ],
  answer: [0, 2, 3, 4],
  rationale: 'Falling across two or more major percentile lines for weight signals <b>failure to thrive (faltering growth)</b>. Avoiding eye contact and stiffness when held suggest a problem in the parent-infant relationship. Bottle propping raises choking and ear infection risk and reduces interaction, and diluted formula gives too few calories and can cause hyponatremia. Normal vitals, length, immunizations, and age-appropriate motor skills do not need follow-up.',
  tip: 'Failure to thrive: plot the growth curve and watch how the parent and infant interact during feeding.' },

{ id: 's27hpm2', cat: 'hpm', lesson: 'hpmd-growth', type: 'cloze', diff: 2, topic: 'Developmental theories',
  stem: 'A 4-year-old is admitted for a tonsillectomy. The child asks many questions, likes to help the nurse, and says that a sibling got sick “because he was bad.” Complete the statements.',
  text: 'According to Erikson, the child is in the stage of {{0}}. According to Piaget, the child is in the {{1}} stage, which explains the belief that illness is punishment. According to Freud, the child is in the {{2}} stage. According to Kohlberg, the child follows rules mainly {{3}}.',
  blanks: [
    { options: ['initiative vs. guilt', 'industry vs. inferiority', 'autonomy vs. shame and doubt', 'trust vs. mistrust'], answer: 0 },
    { options: ['preoperational', 'concrete operational', 'sensorimotor', 'formal operational'], answer: 0 },
    { options: ['phallic', 'latency', 'oral', 'genital'], answer: 0 },
    { options: ['to avoid punishment or get rewards', 'to keep social order and laws', 'because of personal ethical principles'], answer: 0 }
  ],
  rationale: 'Preschoolers (3–6 years) are in Erikson’s <b>initiative vs. guilt</b> stage, Piaget’s <b>preoperational</b> stage (magical, egocentric thinking, so illness may be seen as punishment), and Freud’s <b>phallic</b> stage. In Kohlberg’s <b>preconventional</b> level, young children follow rules to avoid punishment or earn rewards. Nursing care includes simple, honest explanations that the illness is not the child’s fault, and letting the child help with care.',
  tip: 'Preschooler: initiative, preoperational, phallic, preconventional.' },

/* ===== psyd-child ===== */
{ id: 's27psy1', cat: 'psy', lesson: 'psyd-child', type: 'mc', diff: 3, topic: 'Conduct disorder: limit setting',
  stem: 'A 14-year-old with conduct disorder is in a residential treatment program. He has a written behavior contract. When reminded about group therapy, he says, “Your rules are stupid. I’m not going, and you can’t make me.” Which response by the nurse is <b>best</b>?',
  options: ['“Group starts at 10. If you choose not to go, you lose your phone time tonight, as your contract says.”', '“Why do you always have to argue about everything?”', '“Fine, you can skip it today if you promise to go tomorrow.”', '“If you keep talking like that, you’ll be put in seclusion.”'],
  answer: 0,
  why: ['Correct. Calm, clear limits with the agreed consequence give him a choice and keep staff consistent.', '“Why” questions and arguing feed the power struggle.', 'Giving in rewards defiance and makes limits inconsistent.', 'Threatening seclusion is punitive; seclusion is only for imminent danger.'],
  rationale: 'Adolescents with <b>conduct disorder</b> (aggression, destroying property, lying or stealing, serious rule violations) and <b>oppositional defiant disorder</b> (angry, argumentative, defiant behavior without serious violation of others’ rights) respond best to <b>firm, consistent limits</b> with consequences stated ahead of time and enforced calmly by all staff. Avoid power struggles, offer choices within the limits, and reinforce positive behavior.',
  tip: 'Disruptive behavior: state the limit and the consequence calmly, then follow through.' }

);
