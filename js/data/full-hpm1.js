/* NCLEX Prep — IN-DEPTH lessons: Health Promotion & Maintenance part 1 (maternity & newborn). Original content. */
window.NCLEX_NOTES.push(

{ id: 'hpmd-prenatal', cat: 'hpm', full: true, title: 'Pregnancy & prenatal care: signs, GTPAL, Naegele, nutrition, tests, discomforts', quiz: /signs of pregnancy|GTPAL|Naegele|nutrition in pregnancy|folic acid|prenatal|kick counts|amniocentesis|biophysical|common discomforts|supine hypotension|Rh|pregnancy vaccines|preconception/i, html: `
<table class="tbl"><tr><th>Presumptive (mother notices)</th><th>Probable (examiner finds)</th><th>Positive (only the baby causes)</th></tr>
<tr><td>Amenorrhea, nausea/vomiting, breast tenderness, fatigue, urinary frequency, quickening (16–20 wks)</td><td><b>Goodell</b> (soft cervix), <b>Chadwick</b> (bluish cervix/vagina), <b>Hegar</b> (soft lower uterus), positive pregnancy test (hCG), ballottement, Braxton Hicks, uterine enlargement</td><td><b>Fetal heart sounds</b>, <b>fetal movement felt by examiner</b>, <b>ultrasound</b> of fetus</td></tr></table>
<div class="dz"><h4>Dates and numbers</h4>
<dl><dt>Naegele’s rule</dt><dd>First day of last menstrual period (LMP) <b>− 3 months + 7 days (+ 1 year)</b>. Example: LMP June 10 → March 17.</dd>
<dt>GTPAL</dt><dd><b>G</b>ravida (number of pregnancies including current), <b>T</b>erm births (37+ weeks), <b>P</b>reterm births (20–36 6/7 weeks), <b>A</b>bortions/miscarriages (before 20 weeks), <b>L</b>iving children. Twins count as 1 pregnancy/1 birth but 2 living children.</dd>
<dt>Fundal height</dt><dd>At 12 weeks just above symphysis; 20 weeks at <b>umbilicus</b>; 20–36 weeks: height in cm ≈ weeks of gestation.</dd>
<dt>Weight gain</dt><dd>Normal BMI: <b>25–35 lb</b> total (about 1 lb/week in 2nd–3rd trimester); underweight 28–40; overweight 15–25; obese 11–20.</dd>
<dt>Visits</dt><dd>Every 4 weeks until 28 weeks, every 2 weeks until 36, then weekly.</dd></dl></div>
${FIG.fundus()}
<h4>Practice: GTPAL and due dates</h4>
${FIG.tabs([
 ['GTPAL 1', '<p>A client is pregnant now. She had one baby born at 39 weeks (living), one baby born at 34 weeks (living), and one miscarriage at 10 weeks. Write her GTPAL.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Work it out, then tap</span><span class="qc-a"><b>G4 T1 P1 A1 L2.</b> 4 pregnancies counting this one; 1 term (39 wk); 1 preterm (34 wk); 1 abortion/miscarriage (before 20 wk); 2 living children.</span></button>'],
 ['GTPAL 2', '<p>A client is pregnant with her 3rd pregnancy. Her first pregnancy ended with twins at 36 weeks (both living). Her second was a stillbirth at 28 weeks.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Work it out, then tap</span><span class="qc-a"><b>G3 T0 P2 A0 L2.</b> Twins count as ONE birth (preterm at 36 wk) but TWO living children. The 28-week stillbirth is a preterm BIRTH (after 20 wk), not an abortion.</span></button>'],
 ['GTPAL 3', '<p>A client who is not pregnant now had a baby at 40 weeks (living) and an ectopic pregnancy at 8 weeks.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Work it out, then tap</span><span class="qc-a"><b>G2 T1 P0 A1 L1.</b> An ectopic pregnancy before 20 weeks counts under A. She is not pregnant now, so the current pregnancy isn’t added.</span></button>'],
 ['Due date 1', '<p>First day of the last menstrual period: <b>April 15</b>. What is the estimated date of birth?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Work it out, then tap</span><span class="qc-a"><b>January 22</b> of the next year. April − 3 months = January; 15 + 7 = 22.</span></button>'],
 ['Due date 2', '<p>LMP: <b>October 28</b>.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Work it out, then tap</span><span class="qc-a"><b>August 4</b> of the next year. October − 3 = July; July 28 + 7 days = August 4 (July has 31 days).</span></button>'],
 ['Fundal height', '<p>At 30 weeks the fundal height is 24 cm. What does this mean and what should the nurse do?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Work it out, then tap</span><span class="qc-a">Smaller than dates by 6 cm (normal is about 28–32 cm). Possible <b>growth restriction</b>, low amniotic fluid or wrong dates. <b>Report it</b>; expect an ultrasound.</span></button>']
], 'Do each one on paper first. These are easy points on the exam.')}
<div class="dz"><h4>Nutrition and lifestyle</h4>
<dl><dt>Needs</dt><dd>About <b>+340 kcal/day 2nd trimester, +450 3rd</b>; protein up; <b>folic acid 400 mcg</b> daily before conception and early pregnancy (600 mcg in pregnancy; 4 mg if prior neural tube defect); iron 27 mg (with vitamin C, not with milk/tea); calcium 1,000 mg; fluids.</dd>
<dt>Avoid</dt><dd>Alcohol (no safe amount), smoking, drugs; raw/undercooked meat, fish, eggs; unpasteurized dairy and soft cheeses, deli meats unless heated (<b>Listeria</b>); high-mercury fish (shark, swordfish, king mackerel, tilefish); limit caffeine to about 200 mg/day; <b>cat litter</b> and raw meat (toxoplasmosis); hot tubs/saunas.</dd>
<dt>Activity</dt><dd>Moderate exercise 150 min/week if no complications; avoid contact sports, lying flat on the back after first trimester, scuba diving.</dd>
<dt>Travel</dt><dd>Seat belt: lap belt <b>below the abdomen</b> across hips, shoulder belt between breasts; walk every 1–2 hrs on long trips.</dd>
<dt>Vaccines</dt><dd>Influenza (inactivated) any trimester; <b>Tdap at 27–36 weeks</b> each pregnancy; RSV vaccine 32–36 weeks (seasonal); COVID-19. <b>No live vaccines</b> (MMR, varicella) during pregnancy; give postpartum if non-immune.</dd></dl></div>
<table class="tbl"><tr><th>Common discomfort</th><th>Relief</th></tr>
<tr><td>Nausea/vomiting (1st trimester)</td><td>Dry crackers before rising, small frequent meals, avoid empty stomach and greasy/spicy foods, ginger, vitamin B6. <b>Hyperemesis gravidarum</b> (weight loss, dehydration, ketones) → IV fluids, antiemetics</td></tr>
<tr><td>Heartburn</td><td>Small meals, upright after eating, avoid spicy/fatty foods, low-sodium antacids (avoid sodium bicarbonate)</td></tr>
<tr><td>Constipation/hemorrhoids</td><td>Fiber, fluids, exercise, stool softeners, sitz baths</td></tr>
<tr><td>Leg cramps</td><td><b>Dorsiflex the foot</b> (pull toes toward knee), calcium intake</td></tr>
<tr><td>Back pain</td><td>Pelvic tilt exercises, good posture, low-heeled shoes</td></tr>
<tr><td>Ankle edema / varicose veins</td><td>Elevate legs, side-lying, avoid crossing legs/long standing, support hose. (Facial/hand edema = report: preeclampsia)</td></tr>
<tr><td>Urinary frequency</td><td>Normal 1st and 3rd trimester; void often, Kegels; report burning (UTI)</td></tr>
<tr><td><b>Supine hypotension</b></td><td>Uterus compresses vena cava when flat → dizziness, pallor, low BP → <b>turn to left side</b>; use a wedge under right hip</td></tr>
<tr><td>Round ligament pain</td><td>Sharp groin pain with movement: move slowly, flex knees to abdomen</td></tr></table>
<h4>Normal body changes in pregnancy</h4>
<p>Many “abnormal” numbers are normal in pregnancy. The exam tests whether you know which ones to leave alone.</p>
<table class="tbl"><tr><th>System</th><th>Normal change</th><th>Nursing meaning</th></tr>
<tr><td>Blood volume</td><td>Rises <b>40–50%</b> (peaks about 32 weeks)</td><td>A mother can lose a lot of blood before vital signs change: watch trends</td></tr>
<tr><td>Hemoglobin/hematocrit</td><td>Lower (<b>physiologic anemia</b>, plasma rises more than red cells); Hgb 11 or higher is normal</td><td>Hgb under 11 (1st/3rd trimester) or under 10.5 (2nd) = true anemia → iron</td></tr>
<tr><td>Heart</td><td>HR up 10–15 bpm; cardiac output up 30–50%; soft systolic murmur can be normal</td><td>Heart disease clients are at highest risk at 28–32 weeks and right after birth</td></tr>
<tr><td>Blood pressure</td><td>Drops slightly in 2nd trimester, back to baseline by term</td><td>BP 140/90 or higher is never normal: check for preeclampsia</td></tr>
<tr><td>Clotting</td><td>More clotting factors (hypercoagulable)</td><td>Higher risk of DVT/PE, especially postpartum</td></tr>
<tr><td>WBC</td><td>Up to 15,000 normal; higher in labor</td><td>Don’t assume infection from WBC alone</td></tr>
<tr><td>Breathing</td><td>Slight shortness of breath, diaphragm pushed up, mild respiratory alkalosis</td><td>Breathing deeper, not faster; sudden severe dyspnea is not normal</td></tr>
<tr><td>Kidneys</td><td>GFR up 50%, urinary frequency, small amounts of glucose in urine may occur</td><td>Higher UTI risk (urinary stasis): treat even asymptomatic bacteriuria</td></tr>
<tr><td>GI</td><td>Slower motility, relaxed esophageal sphincter</td><td>Heartburn, constipation; aspiration risk with anesthesia</td></tr>
<tr><td>Skin</td><td>Linea nigra, chloasma (“mask of pregnancy”), striae, spider veins</td><td>Normal; reassure; sunscreen for chloasma</td></tr>
<tr><td>Musculoskeletal</td><td>Lordosis, loose joints (relaxin), waddling gait</td><td>Back pain, fall risk: low-heeled shoes</td></tr>
<tr><td>Endocrine</td><td>Insulin resistance in 2nd–3rd trimester (placental hormones)</td><td>Insulin needs drop in the 1st trimester and rise later; screen for gestational diabetes at 24–28 weeks</td></tr>
<tr><td>Hormones</td><td>hCG (keeps the pregnancy going early, causes nausea), progesterone (relaxes smooth muscle), estrogen</td><td>Very high hCG: twins, molar pregnancy</td></tr></table>

<h4>Fetal development timeline</h4>
<table class="tbl"><tr><th>Week</th><th>Milestone</th></tr>
<tr><td>3–8 (embryo)</td><td><b>Organs forming</b>: most sensitive time to teratogens (alcohol, drugs, infections, radiation). Neural tube closes by about week 4 (why folic acid must be taken <b>before</b> conception). Heart beats by about week 5–6</td></tr>
<tr><td>10–12</td><td>Fetal heart audible by Doppler; external genitals forming; end of 1st trimester</td></tr>
<tr><td>16–20</td><td><b>Quickening</b> (mother feels movement); lanugo, vernix; fetal heart heard by fetoscope at about 18–20 weeks</td></tr>
<tr><td>20–24</td><td>Surfactant production begins; <b>24 weeks</b> = edge of viability</td></tr>
<tr><td>28</td><td>Eyes open; better survival if born; start kick counts</td></tr>
<tr><td>32–36</td><td>Fat stores, surfactant mature by about 35 weeks (L/S ratio 2:1)</td></tr>
<tr><td>37–42</td><td>Term. 39–40 weeks = full term (best outcomes)</td></tr></table>

<div class="dz"><h4>Psychological changes and support</h4>
<dl><dt>1st trimester</dt><dd><b>Ambivalence</b> (mixed feelings), even with a planned pregnancy: normal. Focus is on herself.</dd>
<dt>2nd trimester</dt><dd>Feels the baby move → focus shifts to the baby; body image changes; usually the “best” trimester.</dd>
<dt>3rd trimester</dt><dd>Preparing for birth, fears about labor and the baby’s health, nesting, discomfort and poor sleep.</dd>
<dt>Partner</dt><dd>Couvade syndrome (partner has pregnancy symptoms) can occur; include the partner in visits.</dd>
<dt>Screen every visit</dt><dd><b>Intimate partner violence</b> (often starts or worsens in pregnancy: ask privately, without the partner present), depression, substance use, food or housing insecurity.</dd>
<dt>Culture</dt><dd>Ask about food beliefs, birth practices, who makes decisions, modesty preferences; use a professional interpreter, not family.</dd></dl></div>
<div class="dz"><h4>Prenatal tests</h4>
<dl><dt>First trimester</dt><dd>Blood type, Rh, antibody screen, CBC, rubella immunity, hepatitis B, HIV, syphilis, urine culture; cell-free DNA (from 10 weeks); nuchal translucency ultrasound (11–14 weeks).</dd>
<dt>Quad screen / AFP</dt><dd>15–20 weeks: <b>high AFP</b> → neural tube defects; low AFP → Down syndrome risk (screen only; confirm with diagnostic test).</dd>
<dt>Glucose screening</dt><dd><b>24–28 weeks</b> (1-hr glucose challenge; if high → 3-hr OGTT).</dd>
<dt>Group B strep</dt><dd>Vaginal-rectal swab at <b>36–37 weeks</b>; positive → IV penicillin during labor.</dd>
<dt>Amniocentesis</dt><dd>15+ weeks for genetics; later for lung maturity. <b>Empty bladder</b> if over 20 weeks (full bladder for early ones per older guidance), ultrasound guided; afterward watch for cramping, leaking fluid, fever, bleeding, decreased fetal movement; <b>Rh immune globulin</b> if Rh-negative.</dd>
<dt>Chorionic villus sampling</dt><dd>10–13 weeks; genetics; small miscarriage risk.</dd>
<dt>Nonstress test (NST)</dt><dd><b>Reactive (good)</b>: 2+ FHR accelerations of 15 bpm for 15 sec within 20 min (after 32 weeks). Nonreactive → further testing (BPP or contraction stress test).</dd>
<dt>Biophysical profile (BPP)</dt><dd>NST + ultrasound of breathing, movement, tone, amniotic fluid; each 0 or 2; <b>8–10 normal</b>.</dd>
<dt>Kick counts</dt><dd>From about 28 weeks: <b>10 movements within 2 hours</b>; fewer → call provider.</dd></dl></div>
<div class="dz"><h4>Rh incompatibility</h4>
<dl><dt>Why</dt><dd>Rh-negative mother + Rh-positive baby → mother may form antibodies that attack future Rh-positive babies (hemolytic disease).</dd>
<dt>Prevent</dt><dd><b>Rh(D) immune globulin</b> at <b>28 weeks</b> and within <b>72 hours</b> after birth (if baby Rh-positive), and after miscarriage, abortion, ectopic, amniocentesis, abdominal trauma, bleeding. Only if mother is Rh-negative and not already sensitized (negative antibody screen). IM, deltoid.</dd></dl></div>
<div class="dz"><h4>Medications and teratogens</h4>
<dl><dt>Generally safe (as directed)</dt><dd><b>Acetaminophen</b> for pain/fever, prenatal vitamins, insulin, labetalol/nifedipine/methyldopa for BP, levothyroxine (dose often increases), many penicillins and cephalosporins, inactivated vaccines.</dd>
<dt>Avoid</dt><dd><b>NSAIDs</b> (especially after 20 weeks), <b>ACE inhibitors and ARBs</b> (fetal kidney damage), <b>warfarin</b> (use heparin/LMWH instead), <b>isotretinoin</b> (2 forms of birth control required before), <b>valproate</b>, phenytoin, carbamazepine (neural tube and other defects: don’t stop suddenly, talk to the provider), <b>tetracyclines</b> (teeth/bones), <b>methotrexate</b>, misoprostol, statins, lithium (heart defect: risk vs benefit), live vaccines, high-dose vitamin A.</dd>
<dt>Herbal products</dt><dd>Ask about all of them; many are untested in pregnancy.</dd>
<dt>Teaching</dt><dd>Check with the provider or pharmacist before any new medicine, including over-the-counter ones. Don’t stop a needed medicine (antiseizure, antidepressant, thyroid) without talking to the provider.</dd>
<dt>Radiation</dt><dd>Tell staff about pregnancy before X-rays; shielding; ultrasound and MRI without contrast are preferred.</dd></dl></div>

<div class="dz"><h4>What happens at every prenatal visit</h4>
<dl><dt>Measure</dt><dd>Weight (gain pattern), <b>blood pressure</b> (same arm, sitting), urine dipstick for <b>protein</b> and glucose, fundal height (from 20 weeks), fetal heart rate (normal <b>110–160</b>), fetal movement, edema.</dd>
<dt>Ask</dt><dd>Danger signs, contractions, leaking fluid, bleeding, headaches, vision changes, nausea, mood, home safety.</dd>
<dt>Teach by trimester</dt><dd>1st: nutrition, nausea, what to avoid, warning signs of miscarriage/ectopic. 2nd: fetal movement, glucose test, exercise. 3rd: preterm labor signs, kick counts, birth plan, breastfeeding, car seat, true vs false labor, when to go to the hospital.</dd></dl></div>
<div class="dz"><h4>Prenatal danger signs (call right away)</h4>
<dl><dt>List</dt><dd>Vaginal bleeding, gush/leak of fluid, severe headache, visual changes, epigastric/RUQ pain, sudden swelling of face/hands, decreased fetal movement, fever/chills, painful urination, persistent vomiting, regular contractions before 37 weeks, abdominal pain, seizures.</dd></dl></div>
<div class="trap">A woman at 32 weeks feels dizzy and nauseated lying flat for an ultrasound. Turn her to her <b>left side</b> (supine hypotension). Don’t raise the legs.</div>
${FIG.qc([["Positive signs of pregnancy?","Fetal heart sounds, fetal movement felt by examiner, ultrasound."],["Naegele’s rule?","LMP − 3 months + 7 days."],["G4 T1 P1 A1 L2 means?","4 pregnancies, 1 term, 1 preterm, 1 abortion/miscarriage, 2 living."],["Glucose screen timing?","24–28 weeks."],["GBS screen timing?","36–37 weeks."],["Reactive NST?","2 accelerations of 15 bpm × 15 sec in 20 min."],["RhoGAM timing?","28 weeks and within 72 hrs after birth (Rh-negative mother, Rh-positive baby)."],["Leg cramp relief?","Dorsiflex the foot."],["Fundal height at 20 weeks?","At the umbilicus."],["Hgb 11.2 at 28 weeks?","Normal (physiologic anemia)."],["Most sensitive time to teratogens?","Weeks 3–8 (organs forming)."],["BP medicine to avoid in pregnancy?","ACE inhibitors and ARBs."],["Anticoagulant in pregnancy?","Heparin/LMWH, not warfarin."],["Safe pain reliever?","Acetaminophen (avoid NSAIDs)."],["Ask about abuse how?","Privately, without the partner present."],["Kick counts?","10 movements within 2 hours."]])}` },

{ id: 'hpmd-pregcomp', cat: 'hpm', full: true, title: 'High-risk pregnancy: bleeding, preeclampsia, gestational diabetes, preterm labor, infections', quiz: /ectopic|placenta|abruption|preeclampsia|gestational diabetes|preterm|rupture of membranes|hyperemesis|magnesium sulfate|HELLP|miscarriage/i, html: `
<p class="callout"><b>High-risk pregnancy questions are priority and safety questions with a maternity label.</b> The NCLEX wants you to (1) spot which bleeding, blood pressure, sugar or contraction finding is dangerous, (2) know the one thing you must <b>never</b> do (a vaginal exam with suspected placenta previa, keeping a magnesium drip running when reflexes are gone), (3) pick the first action, and (4) judge whether treatment worked. Two lives are involved, but the rule holds: <b>stabilize the mother first</b>, because the baby’s oxygen comes from her blood flow.</p>

<h4>Bleeding: sort it by trimester</h4>
<p>Early bleeding usually comes from the pregnancy itself: a pregnancy that is failing (miscarriage), growing in the wrong place (ectopic), or abnormal tissue (molar). Later bleeding usually comes from the placenta (previa, abruption) or the uterus tearing (rupture). The mother has up to 50% more blood volume than before pregnancy, so she can lose a lot before her blood pressure drops. <b>A rising heart rate, restlessness, and fetal heart rate changes come first; low blood pressure is a late sign.</b></p>
<table class="tbl"><tr><th>When</th><th>Main causes</th><th>The clue that names it</th></tr>
<tr><td>1st trimester</td><td>Miscarriage, ectopic pregnancy, molar pregnancy</td><td>Cramping + tissue passed; one-sided pain + shoulder pain; uterus too big + very high hCG + dark brown spotting</td></tr>
<tr><td>2nd trimester</td><td>Cervical insufficiency, late miscarriage</td><td>Painless cervical opening with pelvic pressure</td></tr>
<tr><td>3rd trimester</td><td>Placenta previa, placental abruption, uterine rupture (in labor)</td><td>Painless bright red; painful with rigid uterus; sudden tearing pain with loss of station</td></tr></table>

<div class="dz"><h4>Miscarriage (spontaneous abortion, before 20 weeks)</h4>
<table class="tbl"><tr><th>Type</th><th>Cervix</th><th>What happens</th></tr>
<tr><td>Threatened</td><td>Closed</td><td>Spotting/cramping; pregnancy may continue. Pelvic rest per provider; report heavier bleeding or tissue.</td></tr>
<tr><td>Inevitable</td><td>Open</td><td>Bleeding and cramping, sometimes membranes rupture; loss cannot be stopped.</td></tr>
<tr><td>Incomplete</td><td>Open</td><td>Some tissue passed, some retained → heavy bleeding risk → D&amp;C or misoprostol.</td></tr>
<tr><td>Complete</td><td>Closed</td><td>All tissue passed; bleeding and cramping settle.</td></tr>
<tr><td>Missed</td><td>Closed</td><td>Embryo/fetus died but was not passed; may have no symptoms. Long retention raises DIC risk.</td></tr></table>
<dl><dt>Nursing care</dt><dd>Count and weigh pads (saturating 1 pad an hour = report), save any tissue passed, vital signs, Hgb/Hct, blood type and Rh, <b>Rh(D) immune globulin</b> within 72 hours if Rh-negative and unsensitized.</dd>
<dt>Grief care</dt><dd>A real loss at any week: use the family’s words (“your baby”), offer to see or hold and keepsakes; it was not caused by exercise or sex; avoid “at least you can have another.”</dd></dl></div>

<div class="dz"><h4>Ectopic pregnancy</h4>
<dl><dt>What</dt><dd>The fertilized egg implants outside the uterus, almost always in a fallopian tube. The tube cannot stretch, so it eventually tears and bleeds into the abdomen.</dd>
<dt>Risk factors</dt><dd>Prior ectopic, pelvic infection, tubal surgery, IUD in place, fertility treatment, smoking.</dd>
<dt>Signs</dt><dd>Missed period, <b>one-sided lower abdominal pain</b>, light spotting. <b>Rupture</b>: sudden severe pain, <b>shoulder pain</b> (blood irritating the diaphragm, which shares nerves with the shoulder), dizziness, rising HR, falling BP → emergency surgery.</dd>
<dt>Tests</dt><dd>In a healthy early pregnancy hCG roughly doubles every 48 hours; with ectopic it rises slowly. Transvaginal ultrasound shows no pregnancy inside the uterus.</dd>
<dt>Methotrexate (unruptured, stable)</dt><dd>Stops the growing cells. Teach: no folic acid or prenatal vitamins (they block the drug), no alcohol, no NSAIDs, avoid sun, no sex until hCG is negative; some pain 2–7 days after the dose is common but <b>severe pain = go to the ED</b> (possible rupture); blood hCG checks until zero; wait to conceive per provider (often about 3 months).</dd></dl></div>

<div class="dz"><h4>Molar pregnancy and cervical insufficiency</h4>
<dl><dt>Molar pregnancy</dt><dd>Abnormal placental tissue instead of a normal pregnancy: very high hCG, severe vomiting, uterus larger than dates, dark brown bleeding, preeclampsia before 20 weeks. After evacuation, follow hCG until negative and use reliable contraception during follow-up (a new pregnancy would hide a rising hCG from cancer).</dd>
<dt>Cervical insufficiency</dt><dd>Painless 2nd-trimester cervical opening with pelvic pressure → <b>cerclage</b> or vaginal progesterone; report contractions or leaking; stitch removed at about 36–37 weeks.</dd></dl></div>

<h4>Placenta previa vs. placental abruption</h4>
<table class="tbl"><tr><th></th><th>Placenta previa</th><th>Placental abruption</th></tr>
<tr><td>What</td><td>Placenta lies over or near the cervix</td><td>Normally placed placenta tears away from the uterine wall early</td></tr>
<tr><td>Bleeding</td><td><b>Painless, bright red</b>, often after sex or in 3rd trimester</td><td>Dark red, may be hidden behind the placenta (amount can underestimate the loss)</td></tr>
<tr><td>Uterus</td><td><b>Soft</b>, relaxed, non-tender</td><td><b>Rigid, board-like</b>, tender, frequent contractions</td></tr>
<tr><td>Fetus</td><td>Usually fine unless mother is in shock; often breech or high</td><td>Fetal distress common (late decels, bradycardia)</td></tr>
<tr><td>Risks</td><td>Prior cesarean or uterine surgery, multiples, older age, smoking</td><td><b>Hypertension/preeclampsia</b>, <b>cocaine</b>, abdominal trauma (car crash, IPV), smoking, sudden decompression after ROM</td></tr>
<tr><td>Care</td><td><b>No vaginal or rectal exams</b>, nothing in the vagina, pelvic rest; cesarean birth</td><td>Emergency: shock and DIC watch, rapid birth</td></tr></table>
<div class="memo">Previa = <b>P</b>ainless and <b>P</b>lacenta in the <b>P</b>athway. Abruption = <b>A</b>gony, <b>A</b>bdomen hard, <b>A</b>way from the wall.</div>
<div class="flow"><div><b>1. Assess</b>Maternal HR, BP, SpO2, bleeding amount (weigh pads: 1 g = 1 mL), pain, uterine tone; FHR pattern.</div><div><b>2. Position and access</b>Side-lying (left or right lateral), large-bore IV (18 gauge), labs: CBC, type and crossmatch, coagulation studies.</div><div><b>3. Protect</b>No vaginal exam until previa is ruled out by ultrasound.</div><div><b>4. Notify</b>Provider with SBAR; oxygen per protocol; prepare for possible cesarean.</div><div><b>5. Rh</b>Rh-negative unsensitized → Rh immune globulin.</div></div>
<div class="dz"><h4>DIC: the bleeding-and-clotting crisis</h4>
<dl><dt>Why</dt><dd>Abruption, amniotic fluid embolism, HELLP, sepsis or a retained dead fetus trigger clotting everywhere, which uses up platelets and clotting factors, so she then bleeds everywhere: IV sites, gums, petechiae.</dd>
<dt>Labs and care</dt><dd>Low platelets, <b>low fibrinogen</b> (late pregnancy normal about 300–600 mg/dL; under 200 = high hemorrhage risk), long PT/PTT, high D-dimer. Treat the cause (birth), give blood products, avoid IM injections.</dd></dl></div>
<div class="trap">Common trap: a client at 34 weeks has painless bright red bleeding and the answer choice says “perform a cervical exam to check dilation.” Never. A finger through the cervix can tear the placenta and cause massive hemorrhage.</div>

<h4>Hypertensive disorders: why preeclampsia does what it does</h4>
<p>In preeclampsia the placenta’s blood vessels form poorly. The stressed placenta releases substances that injure the lining of the mother’s blood vessels everywhere. Injured vessels <b>spasm</b> (high BP) and <b>leak</b> (edema, protein loss). Follow the damage organ by organ and the signs make sense: kidneys → protein in urine, low urine output, rising creatinine; brain → headache, visual spots, brisk reflexes, clonus, seizures; liver → swelling that stretches its capsule → <b>epigastric or RUQ pain</b>, high AST/ALT; blood → platelets used up; lungs → pulmonary edema; placenta → poor fetal growth, low fluid, abruption. Delivery removes the placenta, which is why <b>birth is the only cure</b>.</p>
<table class="tbl"><tr><th>Disorder</th><th>Definition</th></tr>
<tr><td>Chronic hypertension</td><td>BP 140/90+ before pregnancy, before 20 weeks, or lasting beyond 12 weeks postpartum</td></tr>
<tr><td>Gestational hypertension</td><td>New BP 140/90+ after 20 weeks, no proteinuria or organ damage</td></tr>
<tr><td>Preeclampsia</td><td>New BP 140/90+ after 20 weeks + proteinuria (300 mg/24 hr, protein/creatinine ratio 0.3+, or dipstick 2+) <b>or</b> organ involvement</td></tr>
<tr><td>Severe features</td><td>BP <b>160/110+</b>, platelets under 100,000, AST/ALT twice normal or severe RUQ pain, creatinine over 1.1, pulmonary edema, new headache or visual changes</td></tr>
<tr><td>Eclampsia</td><td>Preeclampsia + new seizure</td></tr>
<tr><td>HELLP</td><td><b>H</b>emolysis (high LDH, low Hgb), <b>E</b>levated <b>L</b>iver enzymes, <b>L</b>ow <b>P</b>latelets; may occur with only mildly high BP; RUQ pain, nausea, malaise (can look like “the flu”)</td></tr></table>
<table class="tbl"><tr><th>Expected / keep monitoring</th><th>Report now</th></tr>
<tr><td>Ankle edema that improves with rest</td><td>Sudden swelling of face and hands, weight gain over about 2 lb/week</td></tr>
<tr><td>BP 140–159 / 90–109 without symptoms (per plan)</td><td>BP <b>160/110 or higher</b> on repeat within 15 minutes: severe-range BP should be treated promptly (within 30–60 minutes per protocol)</td></tr>
<tr><td>DTRs 2+</td><td>DTRs 4+ or ankle clonus (brain irritability); or absent DTRs on magnesium (toxicity)</td></tr>
<tr><td>Urine output 30 mL/hr or more</td><td>Urine under 30 mL/hr, creatinine over 1.1</td></tr>
<tr><td>Mild headache relieved by acetaminophen</td><td>Headache not relieved, visual spots/blurring, epigastric or RUQ pain, crackles, SpO2 falling</td></tr></table>
<div class="dz"><h4>Nursing care in preeclampsia</h4>
<dl><dt>Assess every hour or per protocol</dt><dd>LOC, headache, vision, epigastric pain, lung sounds, SpO2, DTRs and clonus, urine output (often indwelling catheter), daily weight, fetal monitoring (NST, BPP).</dd>
<dt>Seizure precautions</dt><dd>Quiet, dim room; limit visitors; cluster care; suction and oxygen at the bedside; side rails up; calcium gluconate available if on magnesium.</dd>
<dt>Antihypertensives</dt><dd><b>Labetalol IV</b> (hold/avoid with asthma, HR under 60, heart block), <b>hydralazine IV</b> (watch reflex tachycardia, headache), <b>nifedipine immediate-release by mouth</b> (flushing, headache). Goal is about 140–150/90–100, not “normal”: dropping BP too far reduces placental blood flow.</dd>
<dt>Prevention</dt><dd>High-risk clients: <b>low-dose aspirin 81 mg</b> daily starting at 12–28 weeks (best before 16) until birth.</dd>
<dt>After birth</dt><dd>Preeclampsia can start or worsen up to 6 weeks postpartum. Teach to call for severe headache, visual changes, shortness of breath, RUQ pain.</dd></dl></div>
<div class="dz"><h4>If an eclamptic seizure happens</h4><p>Stay, call for help, turn her to her side, guard her head, nothing in her mouth, no restraints. Afterward: suction, oxygen, SpO2, magnesium bolus per order, continuous FHR (bradycardia during the seizure often recovers once she is oxygenated), watch for abruption.</p></div>

<h4>Magnesium sulfate: the safety drug</h4>
<p>Magnesium calms irritable nerves and prevents eclamptic seizures (it is not mainly a blood pressure drug). It also relaxes smooth muscle, including the uterus, and is used before 32 weeks to protect the preterm baby’s brain. It leaves the body only through the <b>kidneys</b>, so low urine output lets it build up.</p>
<div class="dz"><h4>Giving it safely</h4>
<dl><dt>Dose pattern</dt><dd>Loading dose (often 4–6 g IV over 15–30 minutes) then maintenance (often 1–2 g/hr) on an infusion pump, as a secondary line; usually continued about 24 hours after birth.</dd>
<dt>Monitor (often every hour)</dt><dd>RR, DTRs, LOC, urine output, SpO2, lung sounds, magnesium levels, fetal heart rate.</dd>
<dt>Therapeutic level</dt><dd>About 4–7 mEq/L (labs may report mg/dL; use the facility range).</dd>
<dt>Expected</dt><dd>Warmth, flushing, sweating, mild drowsiness, nausea, slightly reduced FHR variability.</dd>
<dt>Toxic</dt><dd><b>Loss of DTRs (often the first sign)</b>, RR under 12, SpO2 dropping, urine under 30 mL/hr, slurred speech, extreme drowsiness, chest pain, cardiac arrest at very high levels.</dd>
<dt>Response</dt><dd><b>Stop the infusion</b> → call the provider → support breathing → <b>calcium gluconate</b> (often 1 g IV slowly) per order → draw magnesium level.</dd>
<dt>After birth</dt><dd>Uterine atony and postpartum hemorrhage risk is higher; newborn may be floppy with weak breathing.</dd></dl></div>
<div class="trap">Common trap: “Administer calcium gluconate” sounds like the hero answer for magnesium toxicity, but the <b>first</b> action is to stop the infusion that is causing the problem. Stop, then antidote.</div>

<h4>Gestational diabetes (GDM)</h4>
<p>Placental hormones make the mother resistant to insulin, mostly in the 2nd and 3rd trimesters. If her pancreas cannot keep up, her blood sugar rises. Glucose crosses the placenta but her insulin does not, so the baby makes extra insulin of its own. Extra glucose + extra insulin = <b>a big baby</b> (macrosomia → shoulder dystocia, birth injury, cesarean). After birth the mother’s sugar supply is cut off but the baby’s high insulin keeps working → <b>newborn hypoglycemia</b> in the first hours.</p>
<div class="dz"><h4>Screening, targets and treatment</h4>
<dl><dt>Screen</dt><dd><b>24–28 weeks</b> (earlier if high risk): 1-hour 50 g glucose challenge; if high → 3-hour fasting OGTT (or a one-step 2-hour 75 g test).</dd>
<dt>Risk factors</dt><dd>Obesity, prior GDM or baby over 9 lb, family history of type 2, PCOS, older age, certain ethnic groups.</dd>
<dt>Targets</dt><dd>Fasting under 95 mg/dL; 1 hour after meals under 140; 2 hours after meals under 120.</dd>
<dt>Treatment</dt><dd>Carbs spread over 3 meals and 2–3 snacks (including bedtime), walking after meals, glucose checks 4 times a day. <b>Insulin</b> is preferred if targets are not met (does not cross the placenta); metformin or glyburide are sometimes used.</dd>
<dt>Labor</dt><dd>Glucose checked often (often hourly) with insulin infusion if needed; newborn glucose checks.</dd>
<dt>After birth</dt><dd>Insulin needs drop sharply once the placenta is out: watch for maternal hypoglycemia; GDM insulin usually stops. Glucose test at <b>4–12 weeks</b>, then every 1–3 years; high lifetime risk of type 2 diabetes. Breastfeeding helps.</dd>
<dt>Hypoglycemia</dt><dd>Rule of 15: 15 g fast carbohydrate, recheck in 15 minutes, then a protein snack.</dd></dl></div>

<h4>Preterm labor (20 to 36 6/7 weeks)</h4>
<p>The goal of preterm labor care is often <b>not</b> to stop labor forever but to buy about 48 hours so steroids can mature the baby’s lungs.</p>
<div class="dz"><h4>Signs and first steps</h4>
<dl><dt>Signs</dt><dd>Contractions or tightening (often painless) every 10 minutes or more often, menstrual-like cramps, dull low backache, pelvic pressure, change in discharge (watery, mucus, bloody), leaking fluid.</dd>
<dt>At home</dt><dd>Empty bladder, drink 2–3 glasses of water, lie on the side for an hour; if contractions continue (often 6 or more in an hour) or fluid leaks → go to the hospital.</dd>
<dt>Hospital</dt><dd>Monitor contractions and FHR, check for infection, cervical length; <b>fetal fibronectin</b> (22–34 weeks): a <b>negative</b> result means birth within 2 weeks is unlikely; collect before any vaginal exam or lubricant.</dd>
<dt>Risk factors</dt><dd>Prior preterm birth (strongest), short cervix, multiples, infection, smoking. Strict bed rest is no longer routinely recommended (clot risk).</dd></dl></div>
<table class="tbl"><tr><th>Drug</th><th>Purpose</th><th>Key nursing points</th></tr>
<tr><td><b>Betamethasone</b> (12 mg IM, 2 doses 24 hrs apart)</td><td>Matures fetal lungs; also lowers brain bleed and gut injury risk</td><td>24–34 weeks (sometimes later per protocol); deep IM gluteal; can raise mother’s glucose for several days</td></tr>
<tr><td><b>Nifedipine</b></td><td>Tocolytic (relaxes uterus)</td><td>Check BP and HR before each dose; hypotension, flushing, headache, reflex tachycardia</td></tr>
<tr><td><b>Indomethacin</b></td><td>Tocolytic (prostaglandin blocker)</td><td>Only under 32 weeks and short term (48–72 hrs): can narrow the baby’s ductus arteriosus and lower amniotic fluid; give with food</td></tr>
<tr><td><b>Terbutaline</b></td><td>Short-term tocolytic, also for tachysystole</td><td>SubQ; causes maternal tachycardia, tremor, palpitations, high glucose; hold and report HR over about 120 or chest pain per protocol; not for prolonged use</td></tr>
<tr><td><b>Magnesium sulfate</b></td><td>Fetal neuroprotection under 32 weeks</td><td>Same toxicity monitoring as above</td></tr>
<tr><td>Penicillin G / ampicillin</td><td>GBS prophylaxis if status positive or unknown</td><td>Check allergies</td></tr></table>

<h4>Rupture of membranes and infection</h4>
<div class="dz"><h4>When the water breaks</h4>
<dl><dt>Confirm</dt><dd>Nitrazine paper turns <b>blue</b> (amniotic fluid is alkaline; blood, semen and some infections give false positives), ferning under the microscope, rapid protein tests.</dd>
<dt>Check first</dt><dd><b>FHR immediately</b> (cord prolapse can follow ROM), then fluid: <b>COAT</b> = Color, Odor, Amount, Time. Normal = clear or pale straw. Green = meconium. Cloudy, yellow or foul = infection.</dd>
<dt>PROM / PPROM</dt><dd>PROM = rupture before labor starts at term; PPROM = before 37 weeks. Infection risk rises with time. Avoid digital cervical exams unless needed, temperature every 2–4 hours, watch FHR baseline, latency antibiotics per protocol for PPROM, betamethasone if preterm.</dd>
<dt>Chorioamnionitis (intra-amniotic infection)</dt><dd>Maternal fever 100.4°F (38°C) or higher, <b>fetal tachycardia</b> (baseline over 160), maternal tachycardia, uterine tenderness, foul fluid → antibiotics, antipyretic, plan for birth; newborn sepsis evaluation.</dd></dl></div>

<div class="dz"><h4>Hyperemesis gravidarum</h4>
<dl><dt>What</dt><dd>Vomiting with weight loss of 5% or more, dehydration, <b>urine ketones</b>, low potassium.</dd>
<dt>Care</dt><dd>IV fluids, <b>thiamine before dextrose</b> (prevents Wernicke encephalopathy), potassium, antiemetics (doxylamine-pyridoxine, ondansetron, metoclopramide), I&amp;O, daily weight, then small, dry, bland meals. It worked when ketones clear, weight is stable and oral fluids stay down.</dd></dl></div>

<div class="dz"><h4>Infections and other high-risk situations</h4>
<dl><dt>TORCH</dt><dd>Toxoplasmosis, Other (syphilis, varicella, parvovirus, HIV, Zika), Rubella, CMV, Herpes: can cause birth defects or fetal death. Prevent: avoid cat litter and undercooked meat, wash hands (CMV from toddlers’ saliva/urine), check rubella immunity.</dd>
<dt>Herpes, HIV, hepatitis B</dt><dd>Herpes: suppressive antiviral from about 36 weeks; <b>active lesions in labor → cesarean</b>. HIV: antiretrovirals throughout; newborn prophylaxis; no breastfeeding per US guidance. Mother HBsAg-positive → newborn gets <b>hepatitis B vaccine + HBIG within 12 hours</b>.</dd>
<dt>UTI / pyelonephritis</dt><dd>Can trigger preterm labor; treat even asymptomatic bacteriuria.</dd>
<dt>Age extremes</dt><dd>Adolescents: preterm birth, low birth weight, anemia, preeclampsia. Age 35+: chromosomal problems, GDM, hypertension.</dd>
<dt>Substance use</dt><dd>Alcohol → fetal alcohol spectrum disorder; smoking → low birth weight, abruption; cocaine → abruption; opioids → neonatal opioid withdrawal. For opioid use disorder, <b>methadone or buprenorphine</b> is safer than withdrawal during pregnancy.</dd>
<dt>Heart disease</dt><dd>Highest risk at 28–32 weeks (peak blood volume) and right after birth (fluid shift back into circulation). Watch for crackles, dyspnea, cough, edema.</dd>
<dt>Trauma / IPV</dt><dd>Screen privately; any abdominal trauma → extended fetal monitoring (abruption can appear hours later) and Rh immune globulin if Rh-negative.</dd></dl></div>

<h4>Delegation, teaching and evaluation</h4>
<div class="vs"><div><b>AP may</b> (stable clients): vital signs and report results, weigh pads and measure I&amp;O, daily weight, hygiene, keep the room quiet and dim. <b>LPN may</b> (stable, predictable): reinforce teaching, give oral/IM meds such as a scheduled antihypertensive per state scope and policy, collect data.</div><div><b>RN only</b>: initial and ongoing assessment of unstable clients, magnesium and other high-alert IV drips, interpreting FHR tracings, DTR/clonus judgment, first dose teaching, evaluating response, care of a bleeding or seizing client.</div></div>
<table class="tbl"><tr><th>Teaching is effective</th><th>Needs more teaching</th></tr>
<tr><td>“I will call if I get a headache that Tylenol doesn’t fix or see spots.”</td><td>“Swelling in my face is normal this late, so I’ll just put my feet up.”</td></tr>
<tr><td>“I’ll eat a snack with protein at bedtime and check my sugar before breakfast.”</td><td>“If my sugar is high I’ll skip dinner.”</td></tr>
<tr><td>“If I have cramps every 10 minutes I’ll empty my bladder, drink water, lie on my side, and call if they continue.”</td><td>“Low back pain at 30 weeks is always normal, so I don’t need to time it.”</td></tr>
<tr><td>“Nothing goes in my vagina, including tampons or sex, with this placenta.”</td><td>“The bleeding doesn’t hurt, so it isn’t serious.”</td></tr></table>
<div class="trap">Common trap: “Edema” alone is not a diagnostic criterion for preeclampsia; many healthy pregnant women have ankle swelling. Choose the answer about BP, headache, visual changes, RUQ pain, platelets or urine output over the answer about swollen ankles.</div>
<div class="trap">Common trap: a mother with GDM is told “your baby will be born with diabetes.” Wrong. The newborn risk is <b>low</b> blood sugar right after birth, not diabetes.</div>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Who first?', '<p>The antepartum nurse receives report on four clients. Who is seen first? (A) 10 weeks, hyperemesis, urine ketones 1+, IV fluids running. (B) 34 weeks, known placenta previa, small amount of spotting, FHR 140 with accelerations. (C) 31 weeks, severe preeclampsia on magnesium, RR 11, patellar reflexes absent. (D) 27 weeks, GDM, glucose 148 one hour after lunch.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> Absent reflexes plus RR under 12 are signs of magnesium toxicity, which can progress to respiratory arrest; stop the infusion and get calcium gluconate ready. A is being treated and is stable. B has spotting with a reassuring FHR: monitor, but she is stable. D is slightly above target and needs teaching or a dose adjustment, not an emergency response.</span></button>'],
 ['Shoulder pain', '<p>A client at 7 weeks with known right-sided pelvic pain now reports sudden severe abdominal pain and pain in her right shoulder. HR 122, BP 92/58, skin pale and clammy. What is the best action?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Treat this as a ruptured ectopic: call the provider/rapid response, start a large-bore IV with fluids, draw type and crossmatch, keep NPO, and prepare for emergency surgery.</b> Shoulder pain is referred pain from blood under the diaphragm, and the vital signs show shock. Giving an opioid and reassessing delays rescue. Waiting for a repeat hCG is too slow. Methotrexate is only for a stable, unruptured ectopic.</span></button>'],
 ['SATA severe', '<p>A client at 35 weeks has preeclampsia. Which findings are <b>severe features</b> to report right away? Select all that apply. (1) BP 164/112 on two readings 15 minutes apart. (2) Bilateral ankle edema. (3) Platelets 88,000/mm³. (4) Headache not relieved by acetaminophen. (5) DTRs 2+. (6) Epigastric pain. (7) Urine output 45 mL/hr.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: 1, 3, 4, 6.</b> Severe-range BP (160/110+), platelets under 100,000, a headache that is not relieved, and epigastric/RUQ pain (liver swelling) are severe features. Ankle edema is common in normal pregnancy. DTRs 2+ are normal. 45 mL/hr is adequate urine output (concern is under 30).</span></button>'],
 ['Did Mg work?', '<p>A client with preeclampsia has been on magnesium sulfate for 6 hours. Which finding best shows the therapy is working safely? (A) Mg level 9.5 mEq/L. (B) RR 16, DTRs 2+, urine 40 mL/hr, no seizure activity. (C) BP 128/80. (D) Reflexes 4+ with 2 beats of clonus.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> The goal is seizure prevention without toxicity: normal breathing, reflexes present but not brisk, kidneys clearing the drug. A is above the therapeutic range (toxic). C is not the purpose of magnesium; BP drugs treat BP. D shows a still-irritable nervous system, so the dose may be too low: report it.</span></button>'],
 ['Car crash', '<p>A client at 32 weeks arrives after a car crash. She has dark red vaginal bleeding, constant abdominal pain, and a uterus that is hard between contractions. The monitor shows late decelerations. HR 112, BP 108/70. Which action comes first?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Turn her to her side, start oxygen per protocol and a large-bore IV with fluids, and notify the provider for likely emergency birth.</b> This is a placental abruption with fetal compromise. A vaginal exam is not the priority (and should wait until previa is ruled out). Waiting for an ultrasound delays birth, and ultrasound often misses abruption. Her normal BP is false comfort: HR is rising and the concealed bleeding can be large. Watch for DIC.</span></button>'],
 ['Preterm meds', '<p>A client at 30 weeks in preterm labor receives nifedipine and betamethasone. Which statement needs more teaching? (A) “The shots help my baby’s lungs get ready.” (B) “My second steroid shot is due tomorrow.” (C) “The nifedipine will keep my baby from being born early no matter what.” (D) “I should tell you if I feel dizzy or my heart is racing.”</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C needs more teaching.</b> Tocolytics usually only delay birth for about 48 hours so steroids can work; they do not guarantee a term birth. A and B are correct (2 doses 24 hours apart). D is correct: nifedipine can cause hypotension and reflex tachycardia.</span></button>'],
 ['Fever at 33 wk', '<p>A client at 33 weeks had PPROM 2 days ago. Today her temperature is 100.9°F, maternal HR 108, the FHR baseline has risen from 140 to 172, and the fluid now smells foul. What is the priority?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Report suspected chorioamnionitis now and expect IV antibiotics, an antipyretic, and plans for birth.</b> Fetal tachycardia is often the first sign of intrauterine infection. Encouraging fluids and rechecking in 4 hours delays treatment. A digital cervical exam adds infection risk. The newborn team should know so the baby can be evaluated for sepsis.</span></button>']
], 'Decide your answer before tapping. Say why each wrong option is wrong.')}

${FIG.qc([["Painless bright red bleeding in 3rd trimester?","Placenta previa: no vaginal exams."],["Board-like painful uterus + dark bleeding?","Placental abruption: watch for shock and DIC."],["Ruptured ectopic clues?","Sudden severe pain, shoulder pain, rising HR, falling BP."],["Teaching with methotrexate?","No folic acid, alcohol, NSAIDs or sun; follow hCG to zero; severe pain = ED."],["Why contraception after a molar pregnancy?","Pregnancy would raise hCG and hide a cancer during follow-up."],["Severe-range BP?","160/110 or higher; treat promptly per protocol."],["Why RUQ pain in preeclampsia?","Liver swelling stretches its capsule."],["HELLP stands for?","Hemolysis, Elevated Liver enzymes, Low Platelets."],["First sign of Mg toxicity?","Loss of deep tendon reflexes."],["Mg toxicity: first action?","Stop the infusion, then calcium gluconate per order."],["Mg is cleared by?","The kidneys: low urine output raises the level."],["GDM screening time?","24–28 weeks."],["Newborn risk after GDM?","Hypoglycemia (and macrosomia, shoulder dystocia)."],["Postpartum test after GDM?","Glucose test at 4–12 weeks."],["Betamethasone dosing?","2 IM doses 24 hrs apart; matures fetal lungs."],["Indomethacin limit?","Under 32 weeks, short term (ductus arteriosus)."],["After ROM, check first?","Fetal heart rate (cord prolapse)."],["Earliest sign of chorioamnionitis?","Often fetal tachycardia; then maternal fever."],["Hyperemesis: give what before dextrose?","Thiamine."]])}` },

{ id: 'hpmd-labor', cat: 'hpm', full: true, title: 'Labor & birth: stages, fetal monitoring, pain relief, nursing care', quiz: /labor|fetal|deceleration|Leopold|station|epidural|oxytocin|breathing in labor|second stage|cervical ripening|true labor|fetal heart rate|late decel|variable/i, html: `
<p class="callout"><b>Labor questions test two skills: knowing what is normal so you leave it alone, and spotting the few findings that mean the baby is not getting enough oxygen.</b> Expect questions on true vs. false labor, stages, station, reading fetal heart rate (FHR) patterns, what to do first for late or variable decelerations, oxytocin safety, and epidural care. The baby’s oxygen supply runs through the mother’s blood pressure, the uterus relaxing between contractions, and an uncompressed cord. Almost every labor intervention protects one of those three.</p>

<h4>True vs. false labor</h4>
<table class="tbl"><tr><th>True labor</th><th>False labor (Braxton Hicks)</th></tr>
<tr><td>Regular contractions getting <b>stronger, longer, closer</b></td><td>Irregular, do not intensify</td></tr>
<tr><td>Pain starts in the back and wraps to the front</td><td>Felt mainly in the front/lower abdomen</td></tr>
<tr><td><b>Walking makes them stronger</b></td><td>Walking, rest, a warm bath or hydration makes them fade</td></tr>
<tr><td><b>Cervical change</b> (dilation, effacement)</td><td><b>No cervical change</b> (the only sure difference)</td></tr></table>
<p><b>Go to the hospital</b> (common teaching): contractions every 5 minutes for 1 hour in a first labor (sooner for clients who have given birth before or live far away), membranes rupture (even without contractions), bright red bleeding, decreased fetal movement, constant severe pain.</p>

<h4>The forces of labor</h4>
<div class="dz"><h4>The “P”s that decide how labor goes</h4>
<dl><dt>Powers</dt><dd>Contractions and maternal pushing.</dd>
<dt>Passenger</dt><dd>Baby’s size, presentation, position; placenta.</dd>
<dt>Passage</dt><dd>The pelvis and soft tissues; a <b>full bladder</b> takes up room and slows descent.</dd>
<dt>Position and psyche</dt><dd>Upright positions use gravity; fear and tension increase pain and slow labor (adrenaline weakens contractions).</dd></dl></div>
<div class="dz"><h4>Timing contractions</h4>
<dl><dt>Frequency</dt><dd>From the <b>start</b> of one contraction to the <b>start</b> of the next.</dd>
<dt>Duration</dt><dd>From the start to the end of one contraction.</dd>
<dt>Intensity</dt><dd>By palpation: mild (feels like the tip of the nose), moderate (chin), strong (forehead). An intrauterine pressure catheter (IUPC) gives mmHg.</dd>
<dt>Resting tone</dt><dd>The uterus must <b>soften between contractions</b>; that rest period is when the placenta refills with oxygenated blood.</dd>
<dt>Tachysystole</dt><dd><b>More than 5 contractions in 10 minutes</b>, averaged over 30 minutes. Too little rest = less oxygen to the baby.</dd></dl></div>

<h4>Stages of labor</h4>
<table class="tbl"><tr><th>Stage</th><th>From → to</th><th>What you see</th><th>Key nursing</th></tr>
<tr><td><b>1st: latent</b></td><td>0–5 cm</td><td>Mild, irregular to regular contractions; talkative, excited</td><td>Teaching, walking, fluids/light intake per policy, comfort</td></tr>
<tr><td><b>1st: active</b></td><td>6–10 cm</td><td>Strong contractions every 2–3 min; focused, quieter</td><td>Pain relief, position changes every 30–60 min, <b>void every 2 hrs</b>, monitor FHR and vitals</td></tr>
<tr><td>Transition (end of active)</td><td>8–10 cm</td><td>Most intense: irritable, nausea/vomiting, shaking, “I can’t do this,” rectal pressure</td><td>Stay close, simple directions, pant-blow breathing if urge to push before 10 cm (pushing on a not-fully-open cervix causes swelling)</td></tr>
<tr><td><b>2nd</b></td><td>10 cm → birth of baby</td><td>Urge to push, bulging perineum, crowning</td><td>Open-glottis pushing with contractions, upright or side positions, FHR every 5–15 min, warm compresses to perineum</td></tr>
<tr><td><b>3rd</b></td><td>Baby → placenta (usually within 30 min)</td><td>Separation signs: gush of blood, cord lengthens, uterus rises and becomes globular</td><td>Oxytocin after the baby/placenta per protocol; inspect placenta is complete</td></tr>
<tr><td><b>4th</b></td><td>1–4 hrs after placenta</td><td>Chills, tired or elated</td><td>Fundus firm and midline, vitals and fundus/lochia every 15 min the first hour, skin-to-skin, first breastfeed</td></tr></table>
<div class="memo">Stage memory: <b>1 = Open</b> the door (cervix), <b>2 = Baby</b> out, <b>3 = Placenta</b> out, <b>4 = Recover</b> and watch the bleeding.</div>

<h4>Where is the baby? Position terms</h4>
<div class="dz"><h4>Station, presentation, position, Leopold</h4>
<dl><dt>Station</dt><dd>Presenting part vs. the ischial spines: 0 = at the spines (engaged); −1 to −5 above; +1 to +5 below (+4/+5 = crowning). A <b>high, floating</b> part when membranes rupture = cord prolapse risk.</dd>
<dt>Presentation</dt><dd>Cephalic/vertex (best), breech, shoulder (transverse lie: cannot deliver vaginally).</dd>
<dt>Position</dt><dd>Occiput anterior (LOA/ROA) is best. <b>Occiput posterior</b> → intense back labor: counter-pressure on the sacrum, hands-and-knees, side-lying, pelvic rocking.</dd>
<dt>Effacement and dilation</dt><dd>Thinning (0–100%) and opening (0–10 cm).</dd>
<dt>Leopold maneuvers</dt><dd>Have her void first, lie supine with a wedge under one hip. Palpate the fundus (which part is up), the sides (find the smooth back: FHR is loudest there), the presenting part, and descent.</dd>
<dt>Where to listen</dt><dd>Vertex: lower quadrants. Breech: at or above the umbilicus.</dd>
<dt>Cardinal movements</dt><dd>Engagement, descent, flexion, internal rotation, extension (head is born), external rotation (restitution), expulsion.</dd></dl></div>

<h4>Fetal heart rate monitoring</h4>
<p>The baby’s heart rate is a window into its oxygen and nervous system. <b>Baseline 110–160 bpm</b> (rounded to 5, over 10 minutes). <b>Moderate variability (6–25 bpm)</b> is the single most reassuring sign: it means the brain is well-oxygenated and adjusting the heart beat to beat. <b>Accelerations</b> (15 bpm for 15 seconds at 32+ weeks; 10 × 10 before 32 weeks) also mean the baby is not acidotic.</p>
<table class="tbl"><tr><th>Finding</th><th>Common causes</th></tr>
<tr><td>Tachycardia (over 160)</td><td><b>Maternal fever/infection</b>, early hypoxia, maternal dehydration, terbutaline, anxiety</td></tr>
<tr><td>Bradycardia (under 110)</td><td>Prolonged hypoxia, cord prolapse, maternal hypotension (epidural), uterine rupture, maternal hypothermia, beta-blockers</td></tr>
<tr><td>Minimal (5 or less) or absent variability</td><td>Hypoxia/acidosis (worrying), but also fetal sleep (up to about 40 min), opioids, magnesium, prematurity</td></tr>
<tr><td>Marked variability (over 25)</td><td>Can be early hypoxia: report and observe</td></tr></table>
${FIG.tabs([
 ['Accelerations', FIG.fhr('accel')],
 ['Early decels', FIG.fhr('early')],
 ['Late decels', FIG.fhr('late')],
 ['Variable decels', FIG.fhr('variable')]
], 'Tap each pattern. Compare the dip’s timing with the blue contraction curve.')}
<table class="tbl"><tr><th>Pattern</th><th>Looks like</th><th>Cause</th><th>Action</th></tr>
<tr><td>Early deceleration</td><td>Gradual dip that <b>mirrors</b> the contraction (lowest point at the peak)</td><td>Head compression (normal, often late 1st/2nd stage)</td><td>None; continue monitoring</td></tr>
<tr><td><b>Variable</b> deceleration</td><td><b>Abrupt</b> V, U or W shape, any timing</td><td><b>Cord compression</b></td><td><b>Change maternal position</b> first; if recurrent or severe: stop oxytocin, check for prolapse with a vaginal exam, notify, amnioinfusion per order</td></tr>
<tr><td><b>Late</b> deceleration</td><td>Gradual dip that <b>starts after</b> the contraction peaks and recovers after it ends</td><td><b>Uteroplacental insufficiency</b> (low O2 reserve)</td><td>Stop oxytocin, side-lying, IV fluid bolus, correct low BP, oxygen per protocol, notify provider, prepare for birth if it continues</td></tr>
<tr><td>Prolonged deceleration</td><td>Drop of 15+ bpm lasting 2–10 min</td><td>Cord prolapse, hypotension, tachysystole, rupture</td><td>Vaginal exam to check for cord, resuscitative steps, call provider now</td></tr></table>
<div class="memo"><b>VEAL CHOP</b>: <b>V</b>ariable → <b>C</b>ord compression; <b>E</b>arly → <b>H</b>ead compression; <b>A</b>ccelerations → <b>O</b>K; <b>L</b>ate → <b>P</b>lacental insufficiency.</div>
<div class="dz"><h4>The three-tier categories</h4>
<dl><dt>Category I (normal)</dt><dd>Baseline 110–160, moderate variability, no late or variable decels; early decels and accels may be present. Routine monitoring.</dd>
<dt>Category II (indeterminate)</dt><dd>Everything in between (e.g., minimal variability, recurrent variables with moderate variability, tachycardia). Intrauterine resuscitation, closer watch, notify.</dd>
<dt>Category III (abnormal)</dt><dd><b>Absent variability</b> with recurrent late decels, recurrent variables, or bradycardia; or a <b>sinusoidal</b> (smooth wave) pattern. Resuscitate and prepare for <b>rapid birth</b>.</dd></dl></div>
<div class="flow"><div><b>1. Stop</b>the oxytocin if it is running.</div><div><b>2. Turn</b>to a side-lying position (takes the uterus off the vena cava and may free the cord).</div><div><b>3. Fill</b>IV fluid bolus; treat hypotension per order.</div><div><b>4. Oxygen and tone</b>Oxygen per protocol; terbutaline for tachysystole per order.</div><div><b>5. Call and document</b>Notify the provider (SBAR), document the pattern, actions and response.</div></div>
<div class="memo">Intrauterine resuscitation in four words: <b>Stop – Turn – Fill – Call</b>.</div>

<h4>Expected vs. report now in labor</h4>
<table class="tbl"><tr><th>Expected</th><th>Report now</th></tr>
<tr><td>FHR 110–160 with moderate variability and accelerations</td><td>Recurrent late decels, absent variability, sinusoidal pattern, bradycardia, prolonged decel</td></tr>
<tr><td>Early decels in active labor</td><td>Recurrent variable decels not fixed by position change</td></tr>
<tr><td>Bloody show (pink mucus)</td><td>Bright red bleeding like a period or more (previa, abruption)</td></tr>
<tr><td>Clear, odorless amniotic fluid</td><td>Green (meconium) or cloudy, foul fluid; maternal temp 100.4°F (38°C) or higher</td></tr>
<tr><td>Uterus soft between contractions</td><td>Tachysystole, uterus not relaxing, sudden sharp constant pain</td></tr>
<tr><td>Mild BP rise during contractions</td><td>BP 160/110 or higher, headache, visual changes; BP under 90 systolic after epidural</td></tr></table>
<div class="dz"><h4>Admission and ongoing checks</h4>
<dl><dt>On arrival</dt><dd>FHR first, then contractions, maternal vitals, membrane status, bleeding, last oral intake, GBS status, prenatal record, birth plan, cervical exam (only after previa is ruled out if there is bleeding).</dd>
<dt>After membranes rupture</dt><dd><b>Check FHR immediately</b>, then COAT: Color, Odor, Amount, Time. Temp every 2 hours after rupture (every 4 hours with intact membranes).</dd>
<dt>FHR checks (low-risk, intermittent)</dt><dd>Often every 15–30 min in active labor and every 5–15 min while pushing, per facility protocol.</dd>
<dt>Bladder</dt><dd>Void every 2 hours; palpate above the symphysis; catheter if unable (common with epidural).</dd></dl></div>

<h4>Pain relief</h4>
<div class="dz"><h4>Non-drug comfort</h4>
<p>Slow-paced breathing early, faster light breathing later, pant-blow in transition; position changes, birthing ball, walking, hands-and-knees, counter-pressure, massage, warm shower or tub, focal point, continuous support person or doula. These lower fear, which lowers adrenaline and helps contractions work.</p></div>
<div class="dz"><h4>Medications</h4>
<dl><dt>IV opioids</dt><dd>Fentanyl, nalbuphine, butorphanol. Give at the <b>peak</b> of a contraction (less reaches the baby). Avoid close to birth: the newborn may have <b>respiratory depression</b> (support breathing first; naloxone per provider). Nalbuphine and butorphanol can trigger <b>withdrawal</b> in a mother with opioid use disorder. Raise side rails, fall precautions.</dd>
<dt>Epidural / combined spinal-epidural</dt><dd><b>Before</b>: informed consent, baseline vitals and FHR, check platelet count and anticoagulant use per anesthesia, IV access and fluid per protocol, void. Position: sitting hunched or side-lying curled. <b>After</b>: BP every 5 min for the first 15 min then per protocol. <b>Maternal hypotension</b> is the most common side effect → side-lying/left uterine displacement, IV fluid, vasopressor (ephedrine or phenylephrine) per order. Also: urinary retention (catheter), itching, fever, slower second stage, leg weakness (<b>fall risk</b>: no walking unassisted), turn side to side hourly.</dd>
<dt>Contraindications</dt><dd>Clotting disorder or low platelets, therapeutic anticoagulants, infection at the site, uncorrected hypovolemia, client refusal.</dd>
<dt>Nitrous oxide</dt><dd>50/50 with oxygen, self-held mask at the start of each contraction; client holds her own mask (safety: she drops it if drowsy).</dd>
<dt>Local / pudendal</dt><dd>For birth and repair; no effect on contraction pain.</dd></dl></div>
<div class="trap">Common trap: after an epidural the BP falls to 86/50 and the FHR drops. The answer is not “call anesthesia and wait.” First turn her to her side and increase IV fluids; then notify and give a vasopressor per order.</div>

<h4>Induction and augmentation</h4>
<div class="dz"><h4>Getting labor started</h4>
<dl><dt>Bishop score</dt><dd>Scores dilation, effacement, station, cervical softness and position. <b>8 or higher</b> = favorable (induction likely to succeed); lower → ripen the cervix first.</dd>
<dt>Prostaglandins</dt><dd><b>Misoprostol</b> (vaginal or oral) or <b>dinoprostone</b> insert/gel. Have her remain lying down about 30 min after insertion per product; monitor for <b>tachysystole</b>; remove the insert if it occurs. Wait the ordered interval before starting oxytocin (e.g., about 30 min after removing a dinoprostone insert, at least 4 hrs after the last misoprostol dose). <b>Avoid misoprostol with a prior cesarean scar</b> (rupture risk).</dd>
<dt>Mechanical</dt><dd>Balloon catheter through the cervix; membrane sweeping.</dd>
<dt>Amniotomy (AROM)</dt><dd>Head should be well applied to the cervix; check FHR <b>right after</b> (prolapse), note COAT.</dd></dl></div>
<table class="tbl"><tr><th>Oxytocin: what to know</th><th>Why</th></tr>
<tr><td><b>High-alert drug</b>: secondary line, infusion pump, piggybacked into the port closest to the client</td><td>So it can be stopped instantly while the main line keeps running</td></tr>
<tr><td>Start low, increase gradually per protocol</td><td>Uterine response varies widely</td></tr>
<tr><td>Continuous EFM; assess contractions and FHR before each increase</td><td>Detect tachysystole and decels early</td></tr>
<tr><td><b>Stop it</b> for tachysystole with abnormal FHR, late decels, uterus not relaxing</td><td>Restores rest time and placental blood flow</td></tr>
<tr><td>Strict I&amp;O; watch headache, nausea, confusion, low sodium</td><td>Oxytocin has an antidiuretic effect → <b>water intoxication</b> at high doses</td></tr>
<tr><td>Watch for postpartum hemorrhage afterward</td><td>A uterus stimulated for hours may tire (atony)</td></tr></table>
<div class="trap">Common trap: late decelerations appear while oxytocin is infusing. Several answers look helpful (oxygen, position, call provider), but the <b>first</b> action is to <b>stop the oxytocin</b>, because it is causing the problem.</div>

<h4>Delegation, teaching, special situations</h4>
<div class="vs"><div><b>AP may</b>: maternal vital signs on a stable client (report results), ice chips/clear fluids as ordered, hygiene, help with position changes and ambulation (not after an epidural without RN), empty and measure urine, bring warm blankets. <b>LPN</b> (per state and facility): may reinforce teaching and care for stable clients, but labor assessment is generally RN work.</div><div><b>RN only</b>: admission assessment, cervical exams, interpreting FHR tracings, titrating oxytocin, epidural monitoring, assessing response to interventions, teaching new content, any unstable client.</div></div>
<table class="tbl"><tr><th>Teaching is effective</th><th>Needs more teaching</th></tr>
<tr><td>“I’ll come in if my water breaks, even if I’m not having contractions.”</td><td>“If my contractions go away when I walk, it’s time to go to the hospital.”</td></tr>
<tr><td>“I should pant and blow if I feel like pushing before I’m fully open.”</td><td>“I should hold my breath and push as hard as I can as soon as I feel pressure.”</td></tr>
<tr><td>“After the epidural I’ll call before getting up.”</td><td>“Once the epidural is in, I can walk to the bathroom by myself.”</td></tr>
<tr><td>“I’ll try to empty my bladder every couple of hours.”</td><td>“I don’t need to pee because I haven’t had much to drink.”</td></tr></table>
<div class="dz"><h4>Special populations</h4>
<dl><dt>Adolescent</dt><dd>Fear of the unknown; simple, concrete explanations; respect privacy and her choice of support person.</dd>
<dt>Client who experienced sexual trauma</dt><dd>Exams can trigger flashbacks: explain before touching, ask permission, limit exams, let her stop a procedure.</dd>
<dt>Cultural preferences</dt><dd>Ask about positions, who should be present, modesty, food and pain-expression norms; a quiet client may still be in pain, so ask.</dd>
<dt>Opioid use disorder</dt><dd>Continue methadone or buprenorphine; avoid nalbuphine and butorphanol; neuraxial anesthesia works well.</dd></dl></div>
<div class="trap">Common trap: a laboring client has early decelerations at 8 cm. Choices include “turn to the left side” and “notify the provider.” Early decels are head compression and need no action besides continued monitoring.</div>

<h4>Worked cases</h4>
${FIG.tabs([
 ['First action', '<p>A client at 39 weeks receiving oxytocin has contractions every 90 seconds lasting 70 seconds. The FHR shows a baseline of 135 with minimal variability and a late deceleration after each contraction. What does the nurse do first?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Stop the oxytocin infusion.</b> She has tachysystole (more than 5 in 10 min) with late decels, so the uterus is not resting long enough to refill the placenta. After stopping it: side-lying, IV bolus, oxygen per protocol, terbutaline per order, notify the provider. Increasing the IV rate first leaves the cause running. Calling first delays a 2-second fix. A cervical exam does not treat late decels.</span></button>'],
 ['Variable decels', '<p>During active labor the FHR shows abrupt V-shaped drops to 90 bpm with quick recovery, not tied to contractions. Membranes ruptured 20 minutes ago. Which action is best first?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Reposition the client (side to side or hands-and-knees) to relieve cord compression.</b> Abrupt drops are variable decels (cord). Because the membranes just ruptured, also do a sterile vaginal exam to feel for a prolapsed cord if they continue. An IV bolus is aimed at late decels/hypotension. Documenting only ignores the pattern.</span></button>'],
 ['Who first?', '<p>The labor nurse has four clients. Whom does the nurse see first? (A) 4 cm, early decelerations. (B) 7 cm, temp 99.6°F, FHR 150 with moderate variability. (C) 5 cm, epidural placed 10 min ago, BP 84/48, FHR 100 for 3 minutes. (D) 9 cm, nauseated, shaking, says she can’t do this anymore.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> Epidural hypotension is reducing placental blood flow and the baby has a prolonged deceleration. Turn her, give fluid, get a vasopressor ordered. A is normal head compression. B is normal (temp under 100.4, reassuring FHR). D is classic transition: needs support, but is expected.</span></button>'],
 ['SATA epidural', '<p>Before and after an epidural, which actions are appropriate? Select all that apply. (1) Check the latest platelet count. (2) Have the client void. (3) Place her flat on her back after placement. (4) Monitor BP every 5 minutes at first. (5) Help her walk to the bathroom 30 minutes later. (6) Keep a vasopressor available per protocol. (7) Turn her side to side regularly.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: 1, 2, 4, 6, 7.</b> Low platelets raise the risk of a spinal hematoma. Voiding first helps because retention is common afterward. Frequent early BP checks catch hypotension. Supine positioning (3) compresses the vena cava and worsens hypotension. Walking (5) is unsafe with leg weakness. Turning spreads the block evenly and protects skin.</span></button>'],
 ['Interpret', '<p>A client at 40 weeks has an FHR baseline of 145, variability 10–15 bpm, and two accelerations of 20 bpm in 20 minutes. She asks, “Is my baby okay?” Which response is best?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: “Your baby’s heart rate pattern is reassuring. The rate is normal and it goes up with movement, which shows the baby is getting good oxygen.”</b> This is Category I. Saying “I can’t interpret the monitor” is false and unhelpful. “Let me call your doctor” suggests a problem that doesn’t exist. Promising “nothing will go wrong” is false reassurance.</span></button>'],
 ['Second stage', '<p>A client is fully dilated at +2 station with a strong urge to push. Which instruction does the nurse give?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Push with contractions using short open-glottis pushes (about 6–8 seconds while breathing out), in a position she chooses, resting between contractions.</b> Long breath-holding pushing (Valsalva for 10+ seconds) lowers maternal oxygen and placental blood flow. Pant-blow is for an urge to push <b>before</b> full dilation. Lying flat on the back compresses the vena cava.</span></button>']
], 'Decide your answer before tapping. Say why each wrong option is wrong.')}

${FIG.qc([["Only sure sign of true labor?","Cervical change (dilation/effacement)."],["Contraction frequency measured how?","Start of one to start of the next."],["Tachysystole?","More than 5 contractions in 10 min (averaged over 30 min)."],["Active labor starts at?","6 cm."],["Station 0 means?","Presenting part at the ischial spines (engaged)."],["Normal FHR baseline?","110–160 bpm."],["Most reassuring FHR feature?","Moderate variability (6–25 bpm)."],["Late decels mean?","Uteroplacental insufficiency."],["Variable decels: first action?","Change maternal position."],["Early decels: action?","None (head compression)."],["Category III examples?","Absent variability with recurrent lates/variables or bradycardia; sinusoidal."],["Fetal tachycardia: common cause?","Maternal fever/infection."],["Epidural most common side effect?","Maternal hypotension."],["Oxytocin and late decels?","Stop the oxytocin first."],["Oxytocin can cause?","Water intoxication (antidiuretic effect)."],["Favorable Bishop score?","8 or higher."],["Urge to push before 10 cm?","Pant-blow breathing."],["Placental separation signs?","Gush of blood, cord lengthens, uterus rises/globular."]])}` },

{ id: 'hpmd-laborcomp', cat: 'hpm', full: true, title: 'Labor complications: cord prolapse, shoulder dystocia, uterine rupture, emboli, cesarean', quiz: /cord prolapse|shoulder dystocia|uterine rupture|amniotic|cesarean|meconium|breech|dystocia|precipitous/i, html: `
<p class="callout"><b>Labor emergencies are rare in real life but common on the NCLEX because they test pure prioritization.</b> Each one cuts off the baby’s oxygen in a different place: the <b>cord</b> (prolapse), the <b>uterus</b> (rupture), the <b>birth canal</b> (shoulder dystocia), or the <b>mother’s circulation</b> (amniotic fluid embolism, hemorrhage). Learn the one hands-on action that buys time for each, what you must <b>never</b> do (push the cord back, apply fundal pressure), and how to care for the family afterward.</p>

<h4>Prolapsed umbilical cord</h4>
<p>If the membranes rupture before the baby’s head fills the pelvis, fluid can wash the cord down ahead of the baby. Then every contraction squeezes the cord between the head and the pelvis and blood flow to the baby stops. Your job is to <b>take the pressure off the cord</b> until the baby is born, usually by emergency cesarean.</p>
<div class="dz"><h4>Risks and recognition</h4>
<dl><dt>Risk factors</dt><dd>Rupture of membranes (spontaneous or amniotomy) with a high, unengaged presenting part; breech or transverse lie; polyhydramnios; preterm or small baby; multiples.</dd>
<dt>Recognize</dt><dd>Cord seen or felt in the vagina; sudden <b>severe variable decelerations or prolonged bradycardia</b> right after the membranes rupture.</dd></dl></div>
<div class="flow"><div><b>1. Call for help</b>Stay with her; use the emergency call; don’t leave to get anything.</div><div><b>2. Lift</b>Sterile gloved hand in the vagina, push the <b>presenting part up off the cord</b>, and keep it there until the baby is delivered.</div><div><b>3. Position</b>Knee-chest, or steep Trendelenburg / exaggerated Sims, so gravity moves the baby away from the pelvis.</div><div><b>4. Support</b>Stop oxytocin, oxygen per protocol, IV fluids; continuous FHR.</div><div><b>5. Protect the cord</b>If it is outside the body, cover with sterile saline-moistened gauze; do <b>not</b> push it back in; handle as little as possible (handling causes spasm).</div><div><b>6. Prepare</b>Emergency cesarean (or fastest vaginal birth if fully dilated and imminent).</div></div>
<div class="trap">Common trap: an answer says “gently replace the cord into the vagina.” Never. Replacing it kinks and spasms the cord. Relieve pressure on it instead.</div>

<h4>Shoulder dystocia</h4>
<p>The head is born but the front shoulder catches behind the mother’s pubic bone. The baby’s chest is squeezed and the cord is compressed, so there are only a few minutes to free it. The fix is to <b>widen the pelvis and change the shoulder’s angle</b>, never to push from above.</p>
<div class="dz"><h4>Risks, signs, actions</h4>
<dl><dt>Risks</dt><dd>Macrosomia (<b>gestational or pre-existing diabetes</b>), maternal obesity, post-term, prior shoulder dystocia, prolonged second stage, assisted vaginal birth.</dd>
<dt>Sign</dt><dd><b>“Turtle sign”</b>: the head delivers then retracts tight against the perineum.</dd>
<dt>Actions</dt><dd>Call for help (extra nurses, neonatal team); note the time the head delivered; <b>McRoberts maneuver</b> (flatten the bed, two people sharply flex her thighs up toward her abdomen); <b>suprapubic pressure</b> (heel of the hand just above the pubic bone, pushing the shoulder down and sideways) as directed by the provider; the provider may rotate the shoulders or deliver the posterior arm; hands-and-knees position can help.</dd>
<dt>Never</dt><dd><b>Fundal pressure</b> (jams the shoulder harder and can rupture the uterus); strong pulling on the head (nerve damage).</dd>
<dt>Newborn afterward</dt><dd>Check for <b>clavicle fracture</b> (crepitus, unequal Moro reflex) and <b>brachial plexus injury</b> (Erb palsy: arm limp at the side, internally rotated, “waiter’s tip”); asphyxia; hypoglycemia if the mother is diabetic.</dd>
<dt>Mother afterward</dt><dd>Postpartum hemorrhage and perineal lacerations are more likely.</dd></dl></div>
<div class="memo"><b>Thighs up, hand down, never from the top.</b> McRoberts (thighs up), suprapubic pressure (hand down just above the pubic bone), no fundal pressure.</div>

<h4>Uterine rupture and birth after cesarean</h4>
<p>The uterus tears, usually along an old scar. The baby and placenta lose their oxygen supply and the mother bleeds into the abdomen.</p>
<div class="dz"><h4>Uterine rupture</h4>
<dl><dt>Risks</dt><dd>Prior cesarean (especially a classical, vertical incision) or uterine surgery, <b>trial of labor after cesarean (TOLAC)</b>, tachysystole from oxytocin or prostaglandins (avoid misoprostol with a uterine scar), trauma, many prior births.</dd>
<dt>Recognize</dt><dd><b>Abnormal FHR (often the first sign): sudden bradycardia or prolonged decel</b>; sudden sharp or tearing pain (“something ripped”); contractions stop; <b>loss of fetal station</b> (the baby moves back up); fetal parts felt under the abdominal skin; shock; shoulder pain from bleeding.</dd>
<dt>Act</dt><dd>Stop oxytocin, call for help, large-bore IV, fluids/blood, oxygen, emergency cesarean (often with hysterectomy if repair fails).</dd>
<dt>TOLAC / VBAC</dt><dd>Possible with a low transverse uterine incision and a hospital ready for emergency cesarean. Continuous fetal monitoring; careful use of oxytocin.</dd></dl></div>

<h4>Amniotic fluid embolism and maternal arrest</h4>
<p>Amniotic fluid or fetal cells enter the mother’s circulation and set off a massive inflammatory reaction, a little like severe anaphylaxis. It is sudden and often fatal.</p>
<div class="dz"><h4>Recognize and act</h4>
<dl><dt>Classic picture</dt><dd>During labor, birth, or right after: sudden <b>dyspnea, hypoxia</b>, agitation or sense of doom, <b>hypotension/cardiovascular collapse</b>, seizures, then <b>DIC</b> with bleeding from everywhere.</dd>
<dt>Act</dt><dd>Call a code; airway and high-flow oxygen; CPR if pulseless (high-quality compressions 100–120/min); <b>manual left uterine displacement</b> during CPR (pushes the uterus off the vena cava so compressions can move blood); IV access above the diaphragm; massive transfusion protocol; prepare for emergency birth.</dd>
<dt>Perimortem cesarean</dt><dd>If no return of circulation, the team aims to deliver within about <b>5 minutes</b> of arrest: emptying the uterus improves maternal CPR and may save the baby.</dd></dl></div>
<div class="trap">Common trap: a client suddenly gasps, becomes cyanotic and hypotensive right after her membranes rupture. Don’t pick “reassure and reassess in 15 minutes” or “increase the oxytocin.” This is a collapse: call for help, oxygen, support circulation.</div>

<h4>Problems with the powers, passenger and passage</h4>
<table class="tbl"><tr><th></th><th>Hypertonic labor</th><th>Hypotonic labor</th></tr>
<tr><td>When</td><td>Latent phase</td><td>Active phase, after progress was normal</td></tr>
<tr><td>Contractions</td><td>Frequent, painful, but <b>ineffective</b>; uterus doesn’t fully relax</td><td>Weak, infrequent, easily indented</td></tr>
<tr><td>Risk</td><td>Exhaustion, fetal hypoxia</td><td>Infection, postpartum hemorrhage</td></tr>
<tr><td>Care</td><td><b>Therapeutic rest</b>: analgesia, hydration, comfort; oxytocin is usually not the answer</td><td>Walk, empty bladder, amniotomy, <b>oxytocin</b>, rule out disproportion</td></tr></table>
<div class="dz"><h4>Other passenger and passage problems</h4>
<dl><dt>Prolonged labor / arrest</dt><dd>No change despite good contractions → check for cephalopelvic disproportion, malposition; cesarean if it persists.</dd>
<dt>Occiput posterior</dt><dd>Severe back labor, slow descent: hands-and-knees, side-lying, pelvic rocking, sacral counter-pressure.</dd>
<dt>Breech</dt><dd>FHR heard <b>at or above the umbilicus</b>. Options: <b>external cephalic version</b> at about 37 weeks (NST before and after, tocolytic per order, Rh immune globulin if Rh-negative; watch for decels and bleeding) or planned cesarean. Meconium can be normal with breech (abdomen compressed). Cord prolapse risk after ROM.</dd>
<dt>Multiple gestation</dt><dd>Preterm labor, preeclampsia, malpresentation, postpartum hemorrhage (overstretched uterus).</dd>
<dt>Post-term (42+ weeks)</dt><dd>Aging placenta, low fluid, meconium, big baby → NST/BPP, induction.</dd>
<dt>Assisted (operative) vaginal birth</dt><dd>Vacuum or forceps. Newborn: check for scalp swelling, <b>cephalohematoma</b>, bruising, facial nerve injury; mother: lacerations, hematoma.</dd>
<dt>Meconium-stained fluid</dt><dd>Green fluid = fetal stress or post-term. Notify and have the neonatal resuscitation team present. Vigorous baby → routine care with the mother. Non-vigorous → warm, dry, open airway, and ventilate per resuscitation guidelines (routine suctioning below the cords is no longer recommended).</dd></dl></div>

<div class="dz"><h4>Precipitous labor and birth</h4>
<p>Labor of less than 3 hours from start to birth. Risks: lacerations, hematoma, hemorrhage, newborn bruising and aspiration. If birth is imminent and no provider is present:</p>
<div class="flow"><div><b>1. Stay</b>Call for help; never leave her; gloves; side-lying or semi-sitting.</div><div><b>2. Control the head</b>Gentle pressure to prevent a sudden expulsion (tears); ask her to pant.</div><div><b>3. Check for cord</b>Feel for a nuchal cord; slip it over the head if loose.</div><div><b>4. Shoulders</b>Gentle downward then upward guidance; support the body as it slides out.</div><div><b>5. Baby</b>Dry, warm, skin-to-skin, clear airway if needed; note the time.</div><div><b>6. Placenta</b>Do not pull the cord; let it separate; watch for bleeding and massage the fundus.</div></div></div>

<h4>Cesarean birth</h4>
<div class="dz"><h4>Before surgery</h4>
<p>Informed consent (provider obtains; nurse witnesses and checks understanding), NPO status, antacid (e.g., sodium citrate) to lower aspiration harm, IV access, labs, indwelling catheter, clipping (not shaving) hair if needed, antibiotics within 60 minutes before incision, <b>left uterine displacement</b> (wedge) on the table, fetal heart tones until the abdominal prep, SCDs.</p></div>
<div class="dz"><h4>After surgery</h4>
<dl><dt>Like any surgery</dt><dd>Airway, vitals, pain, dressing, I&amp;O, lung sounds, incentive spirometer, splint incision with a pillow to cough, <b>early ambulation</b> (clot prevention), bowel sounds and gas pain (walking, avoid carbonated drinks and straws).</dd>
<dt>Like any postpartum client</dt><dd>Fundus checks (support the incision with one hand), lochia (often less than vaginal birth but still present), bonding, breastfeeding (<b>football hold</b> or side-lying keeps the baby off the incision).</dd>
<dt>Neuraxial (spinal) morphine</dt><dd>Gives long pain relief but can cause <b>delayed respiratory depression</b> up to about 24 hours: RR, sedation level and SpO2 per protocol (often hourly at first); naloxone available; itching and nausea common.</dd>
<dt>Discharge</dt><dd>Nothing heavier than the baby, no driving while on opioids or until cleared (often about 2 weeks), incision care, report redness, drainage, fever, wound separation.</dd></dl></div>
<table class="tbl"><tr><th>Expected after cesarean</th><th>Report now</th></tr>
<tr><td>Incisional pain controlled with meds</td><td>Severe pain not controlled, rigid abdomen</td></tr>
<tr><td>Small amount of drainage on the dressing</td><td>Dressing saturating, wound edges separating, purulent drainage</td></tr>
<tr><td>Gas pains days 2–3</td><td>No bowel sounds with vomiting and distension</td></tr>
<tr><td>RR 14–20, easily arousable after spinal morphine</td><td>RR under 10–12, hard to arouse, SpO2 falling</td></tr>
<tr><td>Temp under 100.4°F the first day</td><td>Fever after 24 hours, calf pain, sudden dyspnea or chest pain</td></tr></table>

<h4>When the baby dies: perinatal loss</h4>
<div class="dz"><h4>Caring for the family</h4>
<dl><dt>Do</dt><dd>Use the baby’s name; offer (don’t force) seeing, holding, bathing and dressing the baby; offer keepsakes (photos, footprints, a lock of hair, ID band); offer spiritual care and respect cultural and religious rituals; give time and privacy; mark the door per unit practice so all staff know; explain what happens next in simple steps; offer lactation suppression teaching.</dd>
<dt>Avoid</dt><dd>“It was for the best,” “You’re young, you can have another,” “At least you have other children.” Silence and presence are better than clichés.</dd>
<dt>Normal grief</dt><dd>Shock, anger, guilt, blaming, numbness. Screen for depression later; partners grieve too, sometimes differently.</dd></dl></div>

<h4>Delegation and teaching</h4>
<div class="vs"><div><b>AP may</b>: get help and the emergency cart, take maternal vital signs on stable clients, position under direct instruction (for example, helping hold legs in McRoberts), assist a stable post-cesarean client to ambulate after the RN’s first assessment, measure I&amp;O.</div><div><b>RN only</b>: assessing an emergency, the hand in the vagina for cord prolapse, suprapubic pressure as directed, interpreting the FHR, evaluating post-op and spinal-morphine respiratory status, teaching, and supporting a family after loss (with the team).</div></div>
<table class="tbl"><tr><th>Teaching is effective</th><th>Needs more teaching</th></tr>
<tr><td>“If my water breaks and I feel something in my vagina, I’ll get on my knees with my chest down and call 911.”</td><td>“If I feel the cord I should try to push it back up.”</td></tr>
<tr><td>“I’ll hold a pillow over my incision when I cough.”</td><td>“I’ll stay in bed for a few days so my incision heals.”</td></tr>
<tr><td>“I’ll call if my incision is red, draining, or opening.”</td><td>“I can lift my toddler as long as I bend my knees.”</td></tr>
<tr><td>“With a scar on my uterus, I should come in right away if I feel sudden sharp pain in labor.”</td><td>“Planning a vaginal birth after a cesarean means nothing extra is needed in labor.”</td></tr></table>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Cord prolapse', '<p>Right after spontaneous rupture of membranes at 6 cm with the head at −3 station, the FHR drops to 70 bpm and the nurse feels a pulsating cord in the vagina. Put these in order: (a) place client in knee-chest position, (b) push the presenting part up off the cord, (c) call for help, (d) prepare for cesarean.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: c (call for help without leaving), b (lift the presenting part), a (position), d.</b> In practice the nurse calls out while the hand goes in at almost the same moment; the hand stays until the baby is delivered. Positioning helps but does not replace direct relief. Pushing the cord back or leaving the room are wrong.</span></button>'],
 ['Turtle sign', '<p>The head of a 9-lb baby delivers and then pulls back against the perineum. The provider calls for help. Which action by the nurse is correct?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Flatten the bed and sharply flex the client’s thighs to her abdomen (McRoberts), then apply suprapubic pressure as directed; note the time.</b> Fundal pressure worsens the impaction and can rupture the uterus. Asking her to push harder with fundal help is the same error. Placing her in Trendelenburg is for cord prolapse, not dystocia.</span></button>'],
 ['TOLAC pain', '<p>A client in a trial of labor after a previous cesarean suddenly screams that something tore. Contractions stop, the FHR drops to 80, and the presenting part is now at −2 instead of +1. What is happening and what is the priority?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Uterine rupture. Stop oxytocin if running, call for the emergency team, start large-bore IV and fluids, and prepare for immediate cesarean.</b> Contractions stopping is not good news here, and loss of station is a classic clue. Giving more pain medicine or waiting for an ultrasound delays surgery.</span></button>'],
 ['SATA spinal morphine', '<p>A client received spinal morphine for a cesarean 6 hours ago. Which findings require immediate action? Select all that apply. (1) RR 8. (2) Itching on the face. (3) Hard to arouse, SpO2 89%. (4) Fundus firm at the umbilicus. (5) Nausea. (6) Lochia rubra, moderate.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: 1 and 3.</b> These show opioid respiratory depression: stimulate, give oxygen, call for help, naloxone per order. Itching and nausea are common, treatable side effects. A firm fundus at the umbilicus and moderate rubra lochia are expected.</span></button>'],
 ['Sudden collapse', '<p>Minutes after birth, a client becomes restless, says “something is wrong,” then becomes cyanotic. BP 70/40, SpO2 80%, and blood starts oozing from her IV site. Which is the likely cause and the first action?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Amniotic fluid embolism with DIC. Call a code/rapid response and give high-flow oxygen; start CPR if she loses her pulse.</b> Fundal massage treats atony, not this. Positioning her flat to give a sedative ignores the airway and circulation. Oozing from the IV site points to DIC, so expect a massive transfusion protocol.</span></button>'],
 ['Grief words', '<p>A couple’s baby is stillborn at 37 weeks. The mother asks, “Did I do something wrong?” Which response is best? (A) “Everything happens for a reason.” (B) “You’re young; you can try again soon.” (C) “It sounds like you’re worried this was your fault. Tell me what you’re thinking.” (D) “Don’t think about that now; try to rest.”</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> It acknowledges her feeling and invites her to talk (therapeutic). A and B are clichés that minimize the loss. D shuts down the conversation. Later the provider can review findings; never promise or assign blame.</span></button>']
], 'Decide your answer before tapping. Say why each wrong option is wrong.')}

${FIG.qc([["Cord prolapse: hand action?","Lift the presenting part off the cord and keep it there."],["Cord prolapse positions?","Knee-chest or steep Trendelenburg."],["Cord outside the vagina?","Cover with sterile saline-moist gauze; don’t push it back."],["Turtle sign means?","Shoulder dystocia."],["Shoulder dystocia maneuvers?","McRoberts + suprapubic pressure."],["Never do in shoulder dystocia?","Fundal pressure."],["Newborn injuries after dystocia?","Clavicle fracture, Erb palsy."],["Earliest uterine rupture sign?","Often abnormal FHR/bradycardia; also loss of station, sudden pain."],["AFE classic triad?","Hypoxia, hypotension/collapse, DIC."],["CPR in late pregnancy?","Manual left uterine displacement."],["Hypertonic labor care?","Therapeutic rest, not oxytocin."],["Breech: where is FHR?","At or above the umbilicus."],["ECV: Rh-negative mother?","Give Rh immune globulin."],["Post-cesarean breastfeeding hold?","Football or side-lying."],["Spinal morphine watch for?","Delayed respiratory depression up to 24 hrs."],["Precipitous birth: don’t do?","Leave the client or pull on the cord."],["Stillbirth: helpful nurse action?","Offer seeing/holding and keepsakes; use the baby’s name."]])}` },

{ id: 'hpmd-postpartum', cat: 'hpm', full: true, title: 'Postpartum care: assessment, hemorrhage, infection, breastfeeding, mood', quiz: /postpartum|lochia|fundus|afterpains|breastfeeding|engorgement|mastitis|hematoma|postpartum VTE|postpartum mood|formula feeding|contraception after birth|Kegel/i, html: `
<p class="callout"><b>Postpartum questions are mostly about telling normal recovery from the early signs of hemorrhage, infection, clots, high blood pressure and mood disorders.</b> The fundus is the star: a <b>firm, midline</b> uterus is the body’s main protection against bleeding. Expect “first action” questions (boggy fundus, displaced fundus, heavy lochia), lab and vital-sign interpretation, breastfeeding teaching, and “which statement shows the teaching worked.” Many deaths after birth happen <b>after</b> discharge, so discharge teaching about warning signs is tested hard.</p>

<h4>What is happening in the body</h4>
<p>When the placenta separates it leaves a wound about the size of a dinner plate, full of open blood vessels. The uterine muscle fibers wrap around those vessels; when the uterus <b>contracts</b>, the fibers squeeze the vessels shut like living stitches. That is why a soft (“boggy”) uterus bleeds and why massage and oxytocin stop the bleeding. Over about 6 weeks the uterus shrinks back (<b>involution</b>), the lining sheds as lochia, extra fluid leaves through urine and sweat (diuresis), and clotting stays high (clot risk).</p>
${FIG.fundus()}

<h4>Assessment: BUBBLE-HE</h4>
<div class="dz"><h4>Head-to-toe after birth</h4>
<dl><dt>Breasts</dt><dd>Soft (colostrum) → filling (day 2–3) → full as milk comes in (day 3–5); check nipples for cracks and the latch.</dd>
<dt>Uterus</dt><dd>Have her <b>void first</b>, lie flat with knees bent. Support the lower uterus just above the pubic bone with one hand, find the fundus with the other. Normal: <b>firm, midline</b>, at the umbilicus right after birth (may rise slightly in the first 12 hours), then <b>down about 1 cm (one fingerbreadth) per day</b>; not palpable by about day 10–14. Record as “U/1” (1 cm below) or “1/U” (above).</dd>
<dt>Bladder</dt><dd>Void within 6–8 hrs; measure the first voids (should be at least 150 mL). A full bladder pushes the uterus <b>up and to the right</b> and prevents it from contracting → bleeding. Epidural and swelling make retention common.</dd>
<dt>Bowel</dt><dd>BM in 2–3 days; stool softener, fluids, fiber, walking; fear of pain with stitches or hemorrhoids delays it.</dd>
<dt>Lochia</dt><dd><b>Rubra</b> (red, days 1–3), <b>serosa</b> (pink-brown, days 4–10), <b>alba</b> (yellow-white, day 10 to about 6 weeks). Fleshy, musty odor is normal. A small gush when standing up (pooled blood) and more flow with breastfeeding are normal.</dd>
<dt>Episiotomy / perineum</dt><dd><b>REEDA</b>: Redness, Edema, Ecchymosis, Discharge, Approximation. Side-lying with good light. Ice packs the first 24 hrs, then sitz baths; peri-bottle after every void, front to back; topical anesthetic spray; hemorrhoid pads.</dd>
<dt>Homans / legs</dt><dd>Look for one-sided calf swelling, warmth, redness, pain. (Homans sign is unreliable and no longer recommended; assess and report the findings instead.)</dd>
<dt>Emotions</dt><dd>Bonding behaviors (eye contact, touching, talking to the baby), mood, sleep, support at home, screen for depression and intimate partner violence.</dd></dl></div>
<div class="memo"><b>Fundus check flow: Void → Brace → Find → Firm?</b> Empty the bladder, brace the lower uterus with one hand, find the fundus with the other, then decide if it is firm and midline.</div>
<table class="tbl"><tr><th>Expected</th><th>Report now</th></tr>
<tr><td>Fundus firm, midline, at or 1 cm below umbilicus on day 1</td><td>Boggy fundus that stays soft after massage; fundus high and deviated (bladder) after voiding</td></tr>
<tr><td>Moderate lochia rubra (less than 1 pad in 1 hr), small clots</td><td><b>Saturating a pad in 15 min to 1 hr</b>, clots larger than a golf ball (or per protocol), steady trickle with a firm fundus</td></tr>
<tr><td>Temp up to 100.4°F (38°C) in first 24 hrs</td><td>Temp 100.4°F or higher after 24 hrs or on two readings</td></tr>
<tr><td>HR 50–90 (slow pulse normal for days)</td><td>HR over 100 (bleeding, infection, PE): <b>tachycardia is an early hemorrhage sign</b></td></tr>
<tr><td>BP at her baseline</td><td>BP 160/110 or higher, headache, visual changes (postpartum preeclampsia); falling BP (late hemorrhage sign)</td></tr>
<tr><td>Afterpains, mild perineal soreness</td><td>Severe perineal/rectal pain or pressure (hematoma)</td></tr>
<tr><td>Heavy sweating at night, large urine volumes</td><td>Unable to void, or voiding small amounts often (retention)</td></tr>
<tr><td>Weepy, moody days 2–14</td><td>Low mood over 2 weeks, can’t sleep even when the baby sleeps, thoughts of harm, hallucinations</td></tr></table>
<div class="dz"><h4>Labs after birth</h4>
<dl><dt>Hgb / Hct</dt><dd>Checked about day 1. Rough guide: a drop of 1 g/dL Hgb (or 3% Hct) ≈ 500 mL blood loss. Low Hgb → iron, fatigue and dizziness teaching, fall precautions; very low or symptomatic → transfusion per order.</dd>
<dt>WBC</dt><dd>Up to about 20,000–30,000/mm³ in the first days can be normal: look at fever, uterine tenderness and lochia, not the count alone.</dd>
<dt>Rh status</dt><dd>Mother Rh-negative, baby Rh-positive, mother’s antibody screen (indirect Coombs) negative → <b>Rh(D) immune globulin IM within 72 hrs</b>.</dd>
<dt>Rubella immunity</dt><dd>Non-immune → MMR before discharge (live vaccine: avoid pregnancy for 4 weeks; safe with breastfeeding).</dd>
<dt>Clotting</dt><dd>In hemorrhage: platelets, fibrinogen (under 200 mg/dL predicts severe bleeding), PT/PTT.</dd></dl></div>

<h4>Postpartum hemorrhage (PPH)</h4>
<p><b>Definition</b>: cumulative blood loss of <b>1,000 mL or more</b>, or any loss with signs of hypovolemia, within 24 hours of birth (early). Late PPH occurs from 24 hours to 12 weeks (often retained tissue or subinvolution). Because pregnancy added so much blood volume, BP often stays normal until a large amount is lost. Watch <b>HR, restlessness, pallor, cool skin, low urine output</b>; measure loss by weighing pads and underpads (<b>1 g = 1 mL</b>), not by guessing.</p>
<table class="tbl"><tr><th>Cause (4 T’s)</th><th>Clue</th><th>Fix</th></tr>
<tr><td><b>Tone</b> (atony, about 70%)</td><td><b>Boggy</b> fundus, dark blood and clots. Risks: large baby, twins, polyhydramnios, long or very fast labor, oxytocin or magnesium use, many prior births, <b>full bladder</b></td><td>Massage, empty bladder, uterotonics</td></tr>
<tr><td><b>Trauma</b></td><td><b>Firm fundus but steady bright red bleeding</b> (laceration) or severe pain/pressure with a bulging bluish mass (hematoma)</td><td>Notify for repair; ice; hematoma may need drainage</td></tr>
<tr><td><b>Tissue</b></td><td>Placenta missing pieces, fundus won’t stay firm, late bleeding</td><td>Manual removal or D&amp;C</td></tr>
<tr><td><b>Thrombin</b></td><td>Oozing from IV sites, blood not clotting; history of preeclampsia/HELLP, abruption, AFE</td><td>Blood products, treat cause</td></tr></table>
<div class="flow"><div><b>1. Massage</b>Firmly massage the fundus while supporting the lower uterus (prevents inversion) until firm; express clots.</div><div><b>2. Get help</b>Call for help; stay with her; activate the hemorrhage protocol per facility.</div><div><b>3. Bladder</b>Have her void or catheterize.</div><div><b>4. Drugs and fluids</b>Increase oxytocin per order; IV access (two large-bore), fluids, labs, type and crossmatch, oxygen.</div><div><b>5. Measure and monitor</b>Weigh pads (quantitative blood loss), vitals every 5–15 min, urine output, LOC; keep her warm; prepare for transfusion or procedure.</div></div>
<table class="tbl"><tr><th>Uterotonic drug</th><th>Key nursing</th></tr>
<tr><td><b>Oxytocin</b></td><td>First line; diluted IV infusion or IM. Never give undiluted IV push (hypotension). Watch water retention with large doses.</td></tr>
<tr><td><b>Methylergonovine</b></td><td>IM. <b>Check BP first: do not give with hypertension or preeclampsia</b> (severe vasoconstriction). Cramping.</td></tr>
<tr><td><b>Carboprost</b></td><td>IM. <b>Avoid with asthma</b> (bronchospasm). Diarrhea, fever, vomiting common.</td></tr>
<tr><td><b>Misoprostol</b></td><td>Rectal, buccal or sublingual. Fever and shivering common.</td></tr>
<tr><td><b>Tranexamic acid</b></td><td>IV, given early (within 3 hours of birth) to slow clot breakdown; add-on to uterotonics.</td></tr></table>
<div class="memo"><b>Methyl-ergo = Max pressure</b> (it raises BP: not for hypertension). <b>Carbo-prost = Can’t breathe</b> (not for asthma).</div>
<div class="trap">Common trap: fundus is 2 cm above the umbilicus and to the right with heavy lochia. Massage alone won’t hold. The <b>first</b> action is to help her empty her bladder, then reassess the fundus.</div>
<div class="trap">Common trap: the fundus is firm but bright red blood keeps trickling. More massage is not the fix. Think <b>laceration</b>: notify the provider.</div>

<h4>Infection, clots and blood pressure after birth</h4>
<div class="dz"><h4>Postpartum infections</h4>
<dl><dt>Endometritis</dt><dd>Most common after cesarean or long labor with many exams. Fever after 24 hrs, <b>tender uterus</b>, foul lochia, chills, tachycardia → IV antibiotics; semi-Fowler’s helps drainage.</dd>
<dt>Wound infection</dt><dd>Incision or episiotomy: REEDA changes, purulent drainage, fever → culture, antibiotics, wound care; higher risk with obesity, diabetes.</dd>
<dt>UTI</dt><dd>Catheters and bladder trauma; burning, frequency, fever; teach fluids, frequent voiding.</dd>
<dt>Mastitis</dt><dd>Usually weeks 2–4: one breast red, hot, painful (often a wedge-shaped area), fever, flu-like aches. <b>Keep breastfeeding</b> or pumping (milk is safe for the baby; emptying the breast helps healing), antibiotics if ordered (finish the course), rest, fluids, ibuprofen, cold packs, supportive bra. A painful lump that doesn’t improve → report (abscess).</dd></dl></div>
<div class="dz"><h4>Clots and pressure</h4>
<dl><dt>Venous thromboembolism</dt><dd>Risk is highest in the first weeks after birth, highest after cesarean. Prevent: early walking, SCDs, hydration, anticoagulants per order (heparin and LMWH are safe with breastfeeding). DVT: one-sided calf or thigh swelling, warmth, pain. <b>PE: sudden dyspnea, chest pain, tachycardia, anxiety, low SpO2 → emergency.</b></dd>
<dt>Postpartum preeclampsia</dt><dd>Can appear up to 6 weeks after birth, even without preeclampsia in pregnancy. Severe headache, vision changes, BP 160/110 or higher, shortness of breath → seek care at once.</dd>
<dt>Cardiomyopathy</dt><dd>New shortness of breath lying flat, swelling, fatigue in late pregnancy or the months after: do not dismiss as “new mom tiredness.”</dd></dl></div>

<h4>Breastfeeding and infant feeding</h4>
<div class="dz"><h4>Getting it right</h4>
<dl><dt>Benefits</dt><dd>Antibodies, fewer infections, lower SIDS risk, bonding, faster uterine involution (oxytocin release, which also causes afterpains), lower maternal breast and ovarian cancer and diabetes risk.</dd>
<dt>Latch</dt><dd>Start within the first hour; baby’s tummy to mother’s tummy, nose to nipple; wait for a wide-open mouth; bring the baby to the breast (not breast to baby); <b>much of the areola in the mouth</b>, lips flanged out, chin touching breast; audible swallowing; break suction with a clean finger. Positions: cradle, cross-cradle, <b>football</b> (cesarean, twins), side-lying.</dd>
<dt>How often</dt><dd>8–12 times in 24 hrs (every 2–3 hrs), on cue (rooting, hands to mouth); a crying baby is a late hunger cue.</dd>
<dt>Enough?</dt><dd>Wet diapers rise by day (about 1 on day 1 up to <b>6 or more by day 5–6</b>), stools turn yellow and seedy by day 4–5, weight loss under about 7–10% and birth weight regained by 10–14 days.</dd>
<dt>Sore nipples</dt><dd>Usually a latch problem: fix the latch, vary positions, air-dry, apply expressed milk or lanolin. Cracked, bleeding nipples need lactation support.</dd>
<dt>Engorgement</dt><dd>Feed often and on demand; cold packs between feeds, ibuprofen; gentle hand expression to soften the areola before latching; avoid over-pumping. Cabbage leaves are a common home remedy.</dd>
<dt>Milk storage</dt><dd>Room temp about 4 hrs, refrigerator about 4 days, freezer 6–12 months; thaw in the fridge or warm water, <b>never microwave</b>; don’t refreeze.</dd>
<dt>Don’t breastfeed</dt><dd>HIV (US guidance; discuss individually), HTLV, active untreated TB (until treated; pumped milk may be OK), herpes lesions on the breast, illicit drug use, certain drugs (chemotherapy, radioactive agents), infant with classic galactosemia.</dd>
<dt>Formula feeding / not breastfeeding</dt><dd>Iron-fortified formula mixed exactly per label (over-dilution → low sodium, poor growth), hold the baby (no bottle propping), discard leftovers after a feeding, no microwave. To suppress milk: supportive bra, cold packs, ibuprofen, <b>avoid stimulation</b> (no pumping, no warm shower spray on breasts).</dd></dl></div>

<h4>Mood after birth</h4>
<table class="tbl"><tr><th></th><th>Baby blues</th><th>Postpartum depression</th><th>Postpartum psychosis</th></tr>
<tr><td>How common</td><td>Most mothers (50–80%)</td><td>About 1 in 8</td><td>Rare (1–2 per 1,000)</td></tr>
<tr><td>When</td><td>Days 2–3, gone by 2 weeks</td><td>Any time in the first year</td><td>Usually first 2–4 weeks, sudden</td></tr>
<tr><td>Signs</td><td>Tearful, moody, anxious, but still functioning and enjoying the baby</td><td>Sad or empty most days, guilt, worthlessness, can’t sleep or eat, poor bonding, thoughts of self-harm</td><td>Hallucinations, delusions (often about the baby), confusion, severe agitation, very little sleep</td></tr>
<tr><td>Action</td><td>Reassure, rest, support, watch</td><td>Screen (Edinburgh scale), <b>ask directly about suicide and harming the baby</b>, therapy, antidepressants (sertraline is often used with breastfeeding), zuranolone or brexanolone</td><td><b>Emergency</b>: safety first, do not leave her alone with the baby, psychiatric admission</td></tr></table>
<p>Risk factors for depression: prior depression or anxiety, poor support, IPV, traumatic birth, NICU baby, financial stress, unplanned pregnancy. Partners can get depression too. Postpartum anxiety and OCD (intrusive, unwanted thoughts of harm that the mother finds horrifying) also occur: treatable, and different from psychosis.</p>
<div class="trap">Common trap: a mother on day 3 cries easily but is feeding and caring for her baby. The answer is not “notify the provider for depression screening results.” This is baby blues: support, rest, and teaching about when to call (lasting over 2 weeks or thoughts of harm).</div>

<h4>Discharge teaching, contraception and safety</h4>
<div class="dz"><h4>Teach before she goes home</h4>
<dl><dt>Call 911</dt><dd>Chest pain, trouble breathing, seizure, thoughts of hurting herself or the baby.</dd>
<dt>Call the provider now</dt><dd>Soaking a pad an hour or large clots; temp 100.4°F or higher; foul lochia; incision red, draining or opening; one-sided leg pain or swelling; severe headache or vision changes; red, hot, painful breast area; burning with urination; feeling very sad, hopeless or unable to cope.</dd>
<dt>Self-care</dt><dd>Pelvic rest (nothing in the vagina, no sex or tampons) until cleared (often about 6 weeks or once lochia stops and she feels ready); Kegel exercises for pelvic floor; rest when the baby sleeps; iron-rich foods; fluids.</dd>
<dt>Contraception</dt><dd>Ovulation can return before the first period (as early as about 3–4 weeks if not breastfeeding). <b>Lactational amenorrhea method</b> works only if exclusively breastfeeding day and night, no periods, and baby under 6 months. Progestin-only pills, implant, injection, IUD and condoms are fine while breastfeeding. Combined estrogen methods are generally delayed for at least the first several weeks (clot risk; may lower milk supply).</dd>
<dt>Vaccines</dt><dd>MMR and varicella if non-immune; Tdap if not given in pregnancy; flu and COVID-19 as recommended.</dd></dl></div>
<div class="dz"><h4>Special populations</h4>
<dl><dt>After cesarean</dt><dd>Same assessments plus incision and surgical care; fundus checks gently with the incision supported.</dd>
<dt>Adolescent mother</dt><dd>Focus on infant care skills by demonstration and return demonstration; nutrition; contraception; school plans; support system.</dd>
<dt>Cultural practices</dt><dd>Some cultures prefer warm foods and drinks, limited bathing, or a rest period of about 40 days; ask and adapt (for example, offer warm water instead of ice water).</dd>
<dt>Substance use / safety</dt><dd>Nonjudgmental screening; refer to treatment; safe sleep is especially important if the parent uses sedating substances.</dd></dl></div>
<div class="vs"><div><b>AP may</b>: vital signs on stable clients, peri care and pad changes (and weighing pads), help to the bathroom after the first RN-assisted ambulation, measure I&amp;O, ice packs and sitz bath setup, report heavy bleeding or dizziness right away. <b>LPN may</b>: care for stable postpartum clients, fundal and lochia checks on stable clients per facility, oral/IM meds, reinforce teaching.</div><div><b>RN only</b>: first postpartum assessment and the first time out of bed, any unstable or bleeding client, IV uterotonics and blood, depression screening interpretation and safety assessment, initial teaching and evaluating learning, discharge.</div></div>
<table class="tbl"><tr><th>Teaching is effective</th><th>Needs more teaching</th></tr>
<tr><td>“I’ll keep feeding from the sore breast even though I have mastitis.”</td><td>“I’ll stop breastfeeding until the antibiotics are finished.”</td></tr>
<tr><td>“If my bleeding gets red and heavy again after it turned pink, I’ll call.”</td><td>“Soaking a pad every hour is normal the first week.”</td></tr>
<tr><td>“Breastfeeding alone isn’t reliable birth control once my baby starts solids or my period returns.”</td><td>“I can’t get pregnant as long as I’m breastfeeding.”</td></tr>
<tr><td>“I’ll call if I feel down for more than two weeks or have scary thoughts.”</td><td>“Feeling hopeless is just part of having a new baby; it’ll pass.”</td></tr>
<tr><td>“I’ll thaw frozen milk in the fridge or in warm water.”</td><td>“I’ll warm the bottle in the microwave for a few seconds.”</td></tr></table>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Boggy fundus', '<p>Two hours after a vaginal birth of a 9 lb 6 oz baby, the nurse finds a soft fundus 2 cm above the umbilicus, midline, with a large gush of dark blood and clots. HR 104. What is the first action?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Massage the fundus while supporting the lower uterus.</b> The fundus is midline (not bladder-displaced), so atony is the cause, and massage acts in seconds. Then call for help, increase oxytocin per order, have her void, weigh pads. Calling the provider before massaging delays the fastest fix. Checking BP first wastes time: tachycardia already tells you she is losing volume.</span></button>'],
 ['Who first?', '<p>Which postpartum client does the nurse see first? (A) Day 1, fundus firm at U/1, lochia rubra moderate. (B) Day 2, crying, says she feels overwhelmed, is feeding well. (C) 4 hours post-birth, reports severe rectal pressure and pain, fundus firm, HR 112. (D) Day 2, temp 100.2°F, breasts firm and warm on both sides.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> Severe rectal pressure with a firm fundus and tachycardia suggests a hematoma that can hide a large blood loss. A is normal. B fits baby blues: support, don’t ignore. D fits engorgement (bilateral, low-grade warmth) rather than infection.</span></button>'],
 ['Which drug?', '<p>A client with preeclampsia (BP 158/104) and a history of asthma has PPH from atony that continues despite oxytocin. Which uterotonic order should the nurse question?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Question both methylergonovine (raises BP: dangerous with preeclampsia) and carboprost (bronchospasm with asthma).</b> Misoprostol and tranexamic acid are reasonable additions for her. Remember: methylergonovine = hypertension contraindication; carboprost = asthma contraindication.</span></button>'],
 ['SATA mastitis', '<p>A client 3 weeks postpartum has a red, hot, tender wedge on her left breast and a temperature of 101.6°F. Which instructions are correct? Select all that apply. (1) Continue breastfeeding from both breasts. (2) Stop breastfeeding until the fever is gone. (3) Take the full course of antibiotics. (4) Rest and drink plenty of fluids. (5) Use cold packs and ibuprofen for pain. (6) Throw away milk from the affected side.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: 1, 3, 4, 5.</b> Emptying the breast helps healing and the milk is safe for a healthy term baby. Stopping (2) causes engorgement and worsens infection or leads to an abscess. Stopping antibiotics early risks recurrence. Discarding milk (6) is unnecessary.</span></button>'],
 ['Evaluate', '<p>Thirty minutes after interventions for a full bladder and boggy uterus, which finding best shows the treatment worked?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Fundus firm, midline, at the umbilicus, with lochia less than one pad per hour and HR back to her baseline.</b> “The client says she feels better” is subjective and not enough. A void of 500 mL shows the bladder emptied but not that bleeding stopped. A normal BP alone is a late, unreliable sign.</span></button>'],
 ['Mood', '<p>On a 2-week follow-up call, a mother says she hears a voice telling her the baby is evil and she hasn’t slept in 3 days. Her partner is at work. What is the priority?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Treat as postpartum psychosis: ensure the safety of the mother and baby now (keep her on the line, get emergency help/911 or another adult to come immediately) and arrange urgent psychiatric evaluation.</b> Advising rest and a follow-up visit, or telling her these feelings are baby blues, misses a psychiatric emergency with risk of harm to the infant and herself.</span></button>'],
 ['Teaching', '<p>Which statement by a breastfeeding client at discharge shows she needs more teaching? (A) “I should have at least 6 wet diapers a day by the end of this week.” (B) “I’ll take ibuprofen for afterpains before I feed.” (C) “I’ll use my combination birth control pills starting tonight.” (D) “If I feel a hard, sore lump that gets red, I’ll keep nursing and call.”</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> Estrogen-containing methods right after birth raise clot risk and can lower milk supply; progestin-only methods, IUD or implant are preferred early on. A, B and D are correct teaching.</span></button>']
], 'Decide your answer before tapping. Say why each wrong option is wrong.')}

${FIG.qc([["Normal fundus day 1?","Firm, midline, at or 1 cm below the umbilicus."],["Fundus descends how fast?","About 1 cm (fingerbreadth) per day."],["Boggy fundus: first action?","Fundal massage with the lower uterus supported."],["Fundus high and to the right?","Full bladder: have her void."],["Lochia order?","Rubra (1–3 days), serosa (4–10), alba (10 days–6 weeks)."],["PPH definition?","1,000 mL or more, or any loss with hypovolemia signs."],["Earliest hemorrhage vital sign?","Rising heart rate (BP falls late)."],["Firm fundus, steady bright red bleeding?","Laceration (Trauma): notify provider."],["Severe rectal pressure + firm fundus?","Hematoma."],["Methylergonovine contraindication?","Hypertension/preeclampsia."],["Carboprost contraindication?","Asthma."],["Measure blood loss how?","Weigh pads: 1 g = 1 mL."],["Mastitis: keep breastfeeding?","Yes, from both sides."],["Temp 100.4°F in first 24 hrs?","Often dehydration; after 24 hrs think infection."],["RhoGAM timing?","Within 72 hrs if mother Rh-negative, baby Rh-positive, antibody screen negative."],["Baby blues vs. depression?","Blues: under 2 weeks and functioning; PPD: over 2 weeks, impairs function."],["Postpartum psychosis action?","Emergency: don’t leave mother alone with baby."],["LAM works only if?","Exclusive breastfeeding, no period, baby under 6 months."],["Postpartum preeclampsia window?","Up to about 6 weeks after birth."]])}` },

{ id: 'hpmd-newborn', cat: 'hpm', full: true, title: 'Newborn care: Apgar, assessment, routine meds, jaundice, hypoglycemia, NAS', quiz: /newborn|Apgar|umbilical cord|circumcision|meconium|phototherapy|physiologic anemia|safe sleep|neonatal|jaundice/i, html: `
<p class="callout"><b>Newborn questions test whether you can tell normal transition from early trouble.</b> Newborns hide illness well: cold, low sugar, infection and breathing problems all start with the same vague signs (poor feeding, jitteriness, temperature changes, fast breathing). The NCLEX asks you to recognize normal findings you should leave alone (acrocyanosis, caput, milia, Mongolian spots), act fast on abnormal ones (central cyanosis, grunting, jaundice before 24 hours), give routine meds correctly, and teach safe sleep, feeding and car-seat safety.</p>

<h4>The first minutes: transition to life outside</h4>
<p>Before birth the placenta does the breathing, the lungs are full of fluid, and blood bypasses the lungs through two shortcuts (the foramen ovale and ductus arteriosus). At birth, squeezing through the birth canal, cold air, and touch trigger the first breaths. The lungs inflate, fluid is absorbed, oxygen rises and the shortcuts close. Meanwhile the baby has lost the mother’s warmth and steady glucose. That explains the three big newborn threats: <b>breathing, temperature, and blood sugar</b>, which are linked: a cold baby burns glucose and oxygen to make heat, so <b>cold stress → hypoglycemia → respiratory distress → acidosis</b>.</p>
<table class="tbl"><tr><th>Apgar (1 and 5 min)</th><th>0</th><th>1</th><th>2</th></tr>
<tr><td><b>A</b>ppearance (color)</td><td>Blue/pale all over</td><td>Pink body, blue hands and feet (acrocyanosis)</td><td>Completely pink</td></tr>
<tr><td><b>P</b>ulse</td><td>Absent</td><td>Under 100</td><td>100 or more</td></tr>
<tr><td><b>G</b>rimace (reflex)</td><td>None</td><td>Grimace</td><td>Cry, cough, sneeze</td></tr>
<tr><td><b>A</b>ctivity (tone)</td><td>Limp</td><td>Some flexion</td><td>Active motion</td></tr>
<tr><td><b>R</b>espirations</td><td>Absent</td><td>Slow, irregular, weak cry</td><td>Good cry</td></tr></table>
<p><b>7–10 normal</b>; 4–6 moderate difficulty; 0–3 severe. Repeat every 5 minutes if under 7. Apgar describes the baby; it does not decide when to start resuscitation.</p>
<div class="flow"><div><b>1. Warm, dry, stimulate</b>Dry with warm towels, remove wet linen, rub back; skin-to-skin if vigorous.</div><div><b>2. Airway</b>Position the head slightly extended (“sniffing”); suction only if secretions block the airway: <b>mouth before nose</b> (suctioning the nose first can trigger a gasp that pulls mouth secretions into the lungs).</div><div><b>3. Breathing</b>Apneic, gasping, or HR under 100 → positive-pressure ventilation (the most important step in newborn resuscitation).</div><div><b>4. Circulation</b>HR under 60 despite good ventilation for 30 seconds → chest compressions with ventilation, 3:1 ratio, per neonatal resuscitation guidelines.</div></div>

<h4>Keeping baby warm</h4>
<div class="dz"><h4>Four ways heat is lost</h4>
<dl><dt>Evaporation</dt><dd>Wet skin after birth or bath → dry immediately, cover the head with a hat, bathe only when temperature is stable (often delayed until 24 hrs).</dd>
<dt>Conduction</dt><dd>Touching cold surfaces → warm the scale, stethoscope, hands; skin-to-skin.</dd>
<dt>Convection</dt><dd>Drafts and cool air → keep away from vents, open doors, fans.</dd>
<dt>Radiation</dt><dd>Heat moving to cold nearby objects (walls, windows) without touching → keep the crib away from outside windows.</dd>
<dt>Why newborns lose heat</dt><dd>Big surface area, thin skin, little fat, can’t shiver; they burn <b>brown fat</b>, which uses oxygen and glucose.</dd></dl></div>

<h4>Normal values and expected vs. report-now</h4>
<table class="tbl"><tr><th>Measure</th><th>Normal</th></tr>
<tr><td>Heart rate</td><td>110–160 bpm (apical, full minute; up to about 180 crying, lower in deep sleep)</td></tr>
<tr><td>Respirations</td><td>30–60/min, irregular, abdominal; pauses under 20 seconds OK</td></tr>
<tr><td>Temperature</td><td>Axillary 97.7–99.5°F (36.5–37.5°C)</td></tr>
<tr><td>Weight</td><td>About 5 lb 8 oz–8 lb 13 oz (2,500–4,000 g); loses up to 7–10%, regains by 10–14 days</td></tr>
<tr><td>Length / head</td><td>18–22 inches; head 13–14 inches, about 2 cm larger than chest</td></tr>
<tr><td>Glucose</td><td>Varies by hours of age; many protocols act at under about 40–45 mg/dL</td></tr></table>
<table class="tbl"><tr><th>Expected (normal)</th><th>Report now</th></tr>
<tr><td><b>Acrocyanosis</b> (blue hands/feet) for 24–48 hrs</td><td><b>Central cyanosis</b> (blue lips, tongue, trunk)</td></tr>
<tr><td>Irregular breathing, short pauses</td><td>RR over 60 that persists, <b>grunting, nasal flaring, retractions</b>, apnea over 20 seconds</td></tr>
<tr><td><b>Caput succedaneum</b>: soft swelling that <b>crosses suture lines</b>, present at birth, gone in days</td><td><b>Cephalohematoma</b> grows or baby becomes pale/jaundiced (it does not cross sutures; blood breakdown raises bilirubin)</td></tr>
<tr><td>Molding of the head; soft, flat fontanels</td><td><b>Bulging</b> fontanel (pressure/infection) or <b>sunken</b> fontanel (dehydration)</td></tr>
<tr><td>Milia, erythema toxicum rash, stork bites, Mongolian spots (document location; not bruises)</td><td>Petechiae that spread, pustules, vesicles, very pale or plethoric (dark red) skin</td></tr>
<tr><td>Breast swelling, white or blood-tinged vaginal discharge (maternal hormones)</td><td>Ambiguous genitalia, urine from the underside of the penis (hypospadias: no circumcision)</td></tr>
<tr><td>Jitteriness that stops when the limb is held</td><td>Jitteriness that doesn’t stop, high-pitched cry, seizures (hypoglycemia, withdrawal, brain injury)</td></tr>
<tr><td>Jaundice appearing after 24 hrs</td><td><b>Jaundice in the first 24 hrs</b></td></tr>
<tr><td>Meconium within 24–48 hrs; first void within 24 hrs</td><td>No meconium by 48 hrs (obstruction, cystic fibrosis), no void by 24 hrs</td></tr>
<tr><td>Weight loss up to 7–10%</td><td>Loss over 10%, fewer wet diapers, poor feeding, lethargy</td></tr>
<tr><td>Temperature normal</td><td>Temperature instability, especially <b>low</b> temperature (often the sign of sepsis in newborns), or rectal 100.4°F or higher</td></tr></table>
<div class="dz"><h4>Reflexes and fontanels</h4>
<dl><dt>Moro (startle)</dt><dd>Arms fling out then in; fades about 4–6 months. <b>Asymmetric</b> → clavicle fracture or brachial plexus injury.</dd>
<dt>Rooting / sucking</dt><dd>Turns to a touched cheek; fades about 4 months (sucking becomes voluntary).</dd>
<dt>Palmar grasp</dt><dd>About 3–4 months. Plantar grasp about 8–10 months.</dd>
<dt>Babinski</dt><dd>Toes fan when the sole is stroked: normal until about 1 year.</dd>
<dt>Tonic neck, stepping</dt><dd>“Fencing” position; stepping when held upright; both fade in the first months.</dd>
<dt>Fontanels</dt><dd>Anterior (diamond) closes 12–18 months; posterior (triangle) 2–3 months.</dd></dl></div>

<h4>Routine newborn medications</h4>
<table class="tbl"><tr><th>Medication</th><th>Why</th><th>How / nursing</th></tr>
<tr><td><b>Vitamin K</b> (phytonadione)</td><td>Gut has no bacteria yet to make vitamin K → prevents <b>vitamin K deficiency bleeding</b> (brain or gut bleeding)</td><td>Single IM dose into the <b>vastus lateralis</b> within hours of birth (often in the first hour, after skin-to-skin). If parents decline, explain risks and document.</td></tr>
<tr><td><b>Erythromycin eye ointment</b></td><td>Prevents gonococcal eye infection (ophthalmia neonatorum)</td><td>Ribbon into the lower lid of both eyes, inner to outer canthus; don’t rinse. Can wait until after the first breastfeed/bonding hour.</td></tr>
<tr><td><b>Hepatitis B vaccine</b></td><td>First dose of the series</td><td>IM vastus lateralis within 24 hrs (stable baby). Mother HBsAg-positive → vaccine <b>plus HBIG within 12 hrs</b>, at different sites. Parental consent per policy.</td></tr></table>

<h4>Newborn hypoglycemia</h4>
<p>Babies at risk either have <b>too much insulin</b> (infant of a diabetic mother) or <b>too little stored fuel</b> (preterm, small for gestational age) or <b>burn fuel fast</b> (cold stress, sepsis, breathing trouble). Large-for-gestational-age babies are also screened.</p>
<div class="dz"><h4>Signs and actions</h4>
<dl><dt>Signs</dt><dd>Jitteriness, poor feeding or weak suck, hypothermia, lethargy, floppy tone, high-pitched or weak cry, sweating, apnea, cyanosis, seizures. Some babies show <b>no</b> signs, which is why at-risk babies are screened on a schedule.</dd>
<dt>Check</dt><dd>Heel stick on the outer side of the heel (avoid the center: bone and nerves); warm the heel first; confirm very low point-of-care values with a lab test per protocol.</dd>
<dt>Low but no symptoms</dt><dd><b>Feed</b> (breast or formula) and/or buccal <b>dextrose gel</b> per protocol, then <b>recheck</b> about 30–60 min after.</dd>
<dt>Symptoms or not improving</dt><dd>IV dextrose (NICU); keep warm; notify the provider.</dd>
<dt>It worked when</dt><dd>Glucose above the protocol target on recheck, jitteriness stopped, baby feeding well and warm.</dd></dl></div>

<h4>Jaundice (hyperbilirubinemia)</h4>
<p>Newborns have many red blood cells that live a short time. Breaking them down makes bilirubin, and the immature liver can’t clear it fast. Bilirubin leaves in stool, so <b>feeding and pooping lower it</b>. Very high unconjugated bilirubin can cross into the brain (<b>kernicterus</b>: lethargy, poor feeding, high-pitched cry, arching, seizures, permanent damage).</p>
<table class="tbl"><tr><th>Type</th><th>When</th><th>Cause / action</th></tr>
<tr><td>Physiologic</td><td><b>After 24 hrs</b>, peaks day 3–5</td><td>Normal liver immaturity; feed 8–12 times/day, monitor levels</td></tr>
<tr><td><b>Pathologic</b></td><td><b>Within 24 hrs</b>, or rising very fast</td><td>Hemolysis (Rh or ABO incompatibility: positive direct Coombs), infection, bruising → report, bilirubin level, treatment</td></tr>
<tr><td>Suboptimal intake (“breastfeeding”) jaundice</td><td>First week</td><td>Not enough milk → fewer stools; improve latch and frequency, lactation help</td></tr>
<tr><td>Breast milk jaundice</td><td>After the first week, can last weeks</td><td>Milk factors; baby thriving; usually continue breastfeeding</td></tr></table>
<div class="dz"><h4>Phototherapy care</h4>
<dl><dt>How it works</dt><dd>Blue light changes bilirubin in the skin into a form the body can excrete in urine and stool without the liver.</dd>
<dt>Care</dt><dd>Eye shields on (remove during feeds to check eyes and bond), diaper only, <b>as much skin exposed as possible</b>, no lotions or oils (burns), reposition per protocol, check temperature often (over- or under-heating), monitor I&amp;O and weight, continue frequent feeding. Turn the lights off when drawing a bilirubin level (light alters the result).</dd>
<dt>Expected side effects</dt><dd>Loose, greenish stools, more water loss, mild rash.</dd>
<dt>Levels</dt><dd>Transcutaneous or serum bilirubin plotted against the baby’s age in <b>hours</b> and risk factors; the provider decides on treatment using that chart.</dd></dl></div>
<div class="trap">Common trap: jaundice noticed at 18 hours old. It is <b>not</b> physiologic (that starts after 24 hours). Report it: think hemolysis.</div>

<h4>Screening, feeding and elimination</h4>
<div class="dz"><h4>Before discharge</h4>
<dl><dt>Newborn metabolic screen</dt><dd>Heel-stick blood spots (PKU, congenital hypothyroidism, sickle cell disease, cystic fibrosis, galactosemia and more), ideally at <b>24–48 hrs</b> after feedings are established; repeat if done earlier than 24 hrs.</dd>
<dt>Hearing screen</dt><dd>Before discharge (or by 1 month); a refer result needs follow-up, not panic.</dd>
<dt>Critical congenital heart disease</dt><dd>Pulse oximetry <b>after 24 hrs</b> on the <b>right hand</b> and <b>a foot</b>. Passes if 95% or higher in the right hand or foot and the difference is 3% or less; under 90% anywhere = fail, notify.</dd>
<dt>Bilirubin check</dt><dd>Per protocol before discharge.</dd>
<dt>Car-seat test</dt><dd>Preterm or small babies may need observation in the car seat for apnea or desaturation.</dd></dl></div>
<div class="dz"><h4>Stools, voids and feeding</h4>
<dl><dt>Stools</dt><dd><b>Meconium</b> (black, sticky) → transitional (green-brown) by day 3–4 → breastfed: <b>yellow, seedy, loose</b>; formula-fed: pale yellow, firmer, stronger odor.</dd>
<dt>Wet diapers</dt><dd>About one per day of life up to <b>6 or more by day 5–6</b>. Pink “brick dust” urate crystals early can be normal; they should disappear as milk comes in.</dd>
<dt>Feeding</dt><dd>Breastfed: 8–12 times/24 hrs on cue. Formula: about 1–2 oz per feed at first, every 3–4 hrs, iron-fortified, never prop the bottle. No water or juice for young infants.</dd>
<dt>Burping and spitting up</dt><dd>Small spit-ups are normal; forceful (projectile) vomiting or green vomit → report.</dd></dl></div>

<h4>Special newborn conditions</h4>
<div class="dz"><h4>Breathing problems, infection, withdrawal</h4>
<dl><dt>Transient tachypnea of the newborn</dt><dd>Lung fluid not cleared (cesarean without labor, fast birth): fast breathing for 24–72 hrs, usually mild.</dd>
<dt>Respiratory distress syndrome</dt><dd>Preterm babies without enough <b>surfactant</b>: grunting (keeps alveoli open), flaring, retractions, cyanosis, worsening over hours → oxygen, CPAP, surfactant.</dd>
<dt>Neonatal sepsis</dt><dd>Risks: maternal GBS without adequate antibiotics, chorioamnionitis, prolonged ROM, preterm. Early signs are subtle: temperature instability (often <b>low</b>), poor feeding, lethargy, apnea, fast breathing, low glucose → cultures, then IV antibiotics (often ampicillin + gentamicin) per order.</dd>
<dt>Neonatal opioid withdrawal (NOWS/NAS)</dt><dd>Usually within 1–5 days of birth: high-pitched cry, tremors, irritability, poor sleep, frantic sucking but poor feeding, sneezing, yawning, sweating, loose stools, skin breakdown. Care: <b>Eat, Sleep, Console</b> approach: rooming-in with the parent, skin-to-skin, swaddling, holding, quiet dim room, small frequent feeds, breastfeeding when appropriate (e.g., mother stable on methadone or buprenorphine); morphine, methadone or buprenorphine if non-drug care isn’t enough. Nonjudgmental support for parents.</dd>
<dt>Infant of a diabetic mother</dt><dd>Macrosomia (shoulder dystocia, clavicle fracture), hypoglycemia, RDS (high insulin delays surfactant), hypocalcemia, polycythemia, jaundice.</dd>
<dt>Preterm</dt><dd>Heat loss, RDS, poor feeding (gavage), infection, apnea, brain bleeds, retinopathy, necrotizing enterocolitis (feeding intolerance, distended belly, bloody stools); developmental care (clustered care, nesting, low light and noise).</dd>
<dt>Post-term</dt><dd>Dry, cracked, peeling skin, long nails, little vernix, meconium staining; hypoglycemia risk.</dd>
<dt>Physiologic anemia</dt><dd>Hgb naturally dips at about 2–3 months as fetal red cells are replaced: normal.</dd></dl></div>

<h4>Routine care, safety and teaching</h4>
<div class="dz"><h4>Care at home</h4>
<dl><dt>Cord</dt><dd>Keep clean and dry (dry cord care); fold the diaper below the stump; <b>sponge baths</b> until it falls off (10–14 days). Report redness spreading onto the skin, foul odor, pus, bleeding.</dd>
<dt>Circumcision</dt><dd>Not done with <b>hypospadias/epispadias</b> (foreskin may be needed for repair) or a bleeding disorder. Pain control (penile block, oral sucrose, comfort). Afterward: check bleeding every 15–30 min at first; petroleum gauze/jelly with each diaper change (clamp methods); the <b>yellow film</b> is healing (don’t wipe it off); first void expected within about 24 hrs. Plastic ring devices fall off in about 5–8 days.</dd>
<dt>Safe sleep</dt><dd><b>Alone, on the Back, in a Crib</b>: firm flat surface, no pillows, bumpers, blankets or toys; room-share without bed-sharing (ideally at least 6 months); no inclined sleepers or weighted sleep sacks; avoid overheating; pacifier at sleep once breastfeeding is going well; no smoke exposure; supervised tummy time while awake.</dd>
<dt>Car seat</dt><dd>Rear-facing in the back seat, as long as the seat’s limits allow; harness snug at or below the shoulders; chest clip at armpit level; no bulky coats under the straps.</dd>
<dt>When to call</dt><dd>Rectal temp <b>100.4°F (38°C) or higher</b> in a baby under 3 months (urgent), low temperature, poor feeding, fewer wet diapers, very sleepy/hard to wake, yellow skin spreading or yellow eyes, breathing trouble, blue color, vomiting green.</dd>
<dt>Hospital security</dt><dd>Matching ID bands on baby and parent(s) checked every time the baby is returned; staff wear photo ID; baby moves in the bassinet, never carried in the halls; never leave the baby unattended; teach parents to hand the baby only to staff with proper ID.</dd></dl></div>
<div class="memo"><b>Sleep ABC</b>: <b>A</b>lone, on the <b>B</b>ack, in a <b>C</b>rib (bare).</div>
<div class="vs"><div><b>AP may</b>: vital signs and weights on stable newborns (report abnormal), diaper changes and counting voids/stools, bathing a stable baby, helping with feeding setup, checking ID bands with parents. <b>LPN</b> (per state and facility): care for stable newborns, give routine IM vitamin K/hep B vaccine where allowed, reinforce teaching.</div><div><b>RN only</b>: initial newborn assessment and gestational age, Apgar and resuscitation decisions, assessing jaundice, hypoglycemia and respiratory distress, phototherapy plan, first teaching (safe sleep, feeding, cord care, circumcision care) and evaluating parents’ understanding.</div></div>
<table class="tbl"><tr><th>Teaching is effective</th><th>Needs more teaching</th></tr>
<tr><td>“I’ll put her to sleep on her back in her own crib with nothing else in it.”</td><td>“A soft bumper keeps her from hitting her head on the crib.”</td></tr>
<tr><td>“I’ll give sponge baths until the cord falls off.”</td><td>“I’ll put alcohol and a bandage on the cord stump.”</td></tr>
<tr><td>“The yellow crust on his circumcision is part of healing.”</td><td>“I’ll scrub off the yellow film so it doesn’t get infected.”</td></tr>
<tr><td>“If he has a temperature of 100.4 or more, I’ll call right away.”</td><td>“I’ll give a fever reducer and wait a day if he feels warm.”</td></tr>
<tr><td>“More feedings will help her get rid of the yellow color.”</td><td>“I’ll give her water between feeds to flush out the jaundice.”</td></tr></table>
<div class="trap">Common trap: a newborn has blue hands and feet at 2 hours old with pink lips and trunk. Don’t pick “give oxygen” or “notify the provider.” Acrocyanosis is normal; keep the baby warm.</div>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Who first?', '<p>The nursery nurse has four newborns. Which one is assessed first? (A) 3 hrs old, blue hands and feet, pink lips. (B) 30 hrs old, slight yellow tint to the face. (C) 6 hrs old, infant of a diabetic mother, jittery, poor suck, temp 97.2°F. (D) 12 hrs old, swelling over the scalp crossing the suture line.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> Jitteriness, poor feeding and a low temperature in an infant of a diabetic mother suggest hypoglycemia (and cold stress worsens it): check glucose, feed or give dextrose gel per protocol, warm the baby. A is acrocyanosis (normal). B is physiologic timing (after 24 hrs). D is caput succedaneum (normal).</span></button>'],
 ['Grunting', '<p>A 37-week newborn born by cesarean has RR 74, nasal flaring, and audible grunting at 1 hour of age. SpO2 is 91%. What is the best action?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Notify the provider/neonatal team and support breathing (oxygen per protocol, keep warm, check glucose).</b> Grunting and flaring are signs of respiratory distress (often transient tachypnea after cesarean, but sepsis and RDS must be ruled out). Feeding a baby breathing over 60–70 per minute risks aspiration. Waiting to reassess in an hour delays care.</span></button>'],
 ['SATA phototherapy', '<p>Which actions are correct for a newborn under phototherapy? Select all that apply. (1) Apply lotion to prevent dry skin. (2) Keep eye shields on under the lights. (3) Dress the baby in a onesie to keep warm. (4) Check temperature often. (5) Continue feeding every 2–3 hours. (6) Expect loose, greenish stools. (7) Give sterile water between feedings.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: 2, 4, 5, 6.</b> Lotions can cause burns. Clothing blocks the light (diaper only). Water does not remove bilirubin and can cause low sodium and poor intake; milk feeds help stool out bilirubin.</span></button>'],
 ['Hep B mom', '<p>A mother is HBsAg-positive. What does the newborn need, and when?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Hepatitis B vaccine and hepatitis B immune globulin (HBIG), both within 12 hours of birth, IM in different sites (e.g., each thigh).</b> Waiting until the 2-month visit or giving only the vaccine leaves the baby unprotected. Breastfeeding is still allowed once these are given.</span></button>'],
 ['Withdrawal', '<p>A 2-day-old whose mother used opioids has a high-pitched cry, tremors, frantic sucking and frequent sneezing. Which nursing action is best first?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Reduce stimulation and console: swaddle, dim lights, quiet room, skin-to-skin or holding by the parent, small frequent feeds.</b> Non-drug care is first-line (Eat, Sleep, Console). Placing the baby in a busy, bright nursery for observation increases symptoms. Medication is added if the baby cannot eat, sleep or be consoled despite these measures. Criticizing the mother damages the bond and is not therapeutic.</span></button>'],
 ['Evaluate', '<p>After teaching about newborn feeding, which finding on day 5 best shows the breastfed baby is getting enough milk?</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: 6 or more wet diapers a day and yellow, seedy stools, with weight loss within normal and starting to regain.</b> “The baby sleeps a lot” can be a sign of poor intake. “The mother says her breasts feel full” doesn’t prove transfer to the baby. A single feeding length doesn’t measure intake.</span></button>'],
 ['Teaching', '<p>Which statement by a parent needs more teaching? (A) “I’ll keep the diaper folded below the cord.” (B) “I’ll let my baby sleep in the swing if she falls asleep there.” (C) “The car seat goes rear-facing in the back seat.” (D) “I’ll only give my baby to staff with matching ID badges.”</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Sitting devices (swings, car seats, bouncers) are not for routine sleep: the head can flop forward and block the airway. Move the baby to a flat crib on the back. A, C and D are correct.</span></button>']
], 'Decide your answer before tapping. Say why each wrong option is wrong.')}

${FIG.qc([["Apgar scored when?","1 and 5 minutes (every 5 min if under 7)."],["Apgar 7–10 means?","Normal."],["Most important resuscitation step?","Effective ventilation."],["Bulb suction order?","Mouth first, then nose."],["Cold stress leads to?","Hypoglycemia, respiratory distress, acidosis."],["Normal newborn HR and RR?","HR 110–160; RR 30–60."],["Acrocyanosis?","Normal for 24–48 hrs; keep warm."],["Crosses suture lines?","Caput succedaneum (cephalohematoma doesn’t)."],["Vitamin K route/site?","IM vastus lateralis."],["Mother HBsAg-positive?","Hep B vaccine + HBIG within 12 hrs."],["Hypoglycemia signs?","Jittery, poor feeding, low temp, lethargy, weak cry."],["Hypoglycemia first action?","Feed or dextrose gel, then recheck."],["Jaundice before 24 hrs?","Pathologic: report (hemolysis)."],["Phototherapy: cover what?","Eyes (shields); diaper only, skin exposed."],["Metabolic screen timing?","24–48 hrs after feeding begins."],["CCHD screen?","Pulse ox right hand and a foot after 24 hrs."],["Common newborn sepsis sign?","Low or unstable temperature, poor feeding."],["NOWS first-line care?","Low stimulation, swaddle, hold, feed (Eat-Sleep-Console)."],["Circumcision contraindication?","Hypospadias/epispadias, bleeding disorder."],["Safe sleep?","Alone, on the back, in a bare crib."]])}` }

);
