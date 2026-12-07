/* NCLEX Prep — IN-DEPTH lessons: Reduction of Risk Potential. Original content. */
(function () {
const ans = (t) => `<button type="button" class="qc qc-wide"><span class="qc-q">🤔 Work it out, then tap for the answer</span><span class="qc-a">${t}</span></button>`;
window.NCLEX_NOTES.push(

{ id: 'rrpd-labs', cat: 'rrp', full: true, title: 'Laboratory values: normals, critical values & what to do', quiz: /\blab|critical labs|troponin|BNP|hemoglobin A1c|kidney labs|digoxin level|lithium level|INR|ammonia|lactate|magnesium|calcium|neutropenia|trough/i, html: `
<p class="callout">Lab questions are rarely “what is the normal value?” The NCLEX gives a number inside a story and asks <b>“so what?”</b>: Is this result expected for this client? Is it dangerous right now? Which medication should be held? What does the nurse do first? Learn every value as a set of four: <b>normal range → what pushes it out of range → what the client looks like → what the nurse does</b>. Exact ranges vary slightly between labs; the exam uses standard ranges and often supplies them when they matter. Your job is to recognize which abnormal value is <b>the one that can kill the client first</b>.</p>

<h4>How lab questions are built</h4>
<div class="dz"><h4>The four ways the exam uses a lab value</h4>
<dl><dt>1. Hold or give?</dt><dd>A medication question with a lab hidden in the stem: digoxin with K 3.1, warfarin with INR 4.6, metformin with creatinine 2.4 before contrast, furosemide with K 3.0, enoxaparin with platelets 60,000. The right answer is usually <b>hold the drug and notify the provider</b>.</dd>
<dt>2. Expected or report-now?</dt><dd>A creatinine of 5.8 in a client on dialysis is their baseline; a creatinine that rose from 0.9 to 1.8 in a post-op client is acute kidney injury. <b>Change from baseline matters more than the number alone.</b></dd>
<dt>3. Which client first?</dt><dd>Four clients, four labs. Rank by what threatens the heart, airway, brain or bleeding first: K, Na, glucose, Hgb/platelets, coag values on anticoagulants.</dd>
<dt>4. Did the treatment work? (Evaluate Outcomes)</dt><dd>“Which finding shows the intervention was effective?” → the lab moved toward normal <b>and</b> the symptoms improved (K 4.1 after replacement and U waves gone; INR 2.4 on warfarin; glucose 112 fifteen minutes after juice).</dd></dl></div>
<div class="trap">Common trap: treating the number instead of the client. A lab that does not fit the clinical picture (K 6.9 in a client with a normal ECG who just had a difficult draw) may be <b>hemolyzed</b>. Assess the client and ask for a redraw before giving a potassium binder. But if the client has ECG changes, act on it.</div>

<h4>Electrolytes: the heart-and-brain labs</h4>
<p>Electrolytes carry electrical charge. Nerves and muscle (including the heart) fire because sodium, potassium and calcium move across cell membranes. When the level outside the cell changes, cells either fire too easily (cramps, tetany, seizures, irritable heart) or not easily enough (weakness, flat reflexes, slow heart). Sodium mostly follows <b>water</b>, so sodium problems show up in the <b>brain</b> (brain cells swell or shrink). Potassium problems show up in the <b>heart and muscles</b>.</p>
<table class="tbl"><tr><th>Test</th><th>Normal (adult)</th><th>High means…</th><th>Low means…</th></tr>
<tr><td>Sodium</td><td>135–145 mEq/L</td><td>Dehydration, DI → thirst, agitation, seizures</td><td>SIADH, water excess, thiazides → confusion, headache, seizures</td></tr>
<tr><td>Potassium</td><td>3.5–5.0 mEq/L</td><td>Kidney failure, ACE inhibitors/ARBs, K-sparing diuretics, acidosis, crush injury → peaked T, wide QRS, arrest</td><td>Loop/thiazide diuretics, vomiting, NG suction → U waves, weakness, leg cramps, digoxin toxicity</td></tr>
<tr><td>Calcium (total)</td><td>9.0–10.5 mg/dL</td><td>Hyperparathyroid, cancer, immobility → weakness, kidney stones, constipation, shortened QT</td><td>Post-thyroidectomy, CKD, pancreatitis, low Mg → tetany, Chvostek/Trousseau, laryngospasm</td></tr>
<tr><td>Magnesium</td><td>1.8–2.6 mEq/L</td><td>Kidney failure, Mg therapy (preeclampsia) → low reflexes, low RR</td><td>Alcohol use, malnutrition, diuretics → seizures, torsades, hard-to-fix low K and Ca</td></tr>
<tr><td>Phosphate</td><td>3.0–4.5 mg/dL</td><td>CKD (moves opposite to calcium)</td><td>Refeeding syndrome → weakness, respiratory failure</td></tr>
<tr><td>Chloride</td><td>98–106 mEq/L</td><td>Dehydration, excess NS</td><td>Vomiting/NG suction</td></tr>
<tr><td>Glucose (fasting)</td><td>70–99 mg/dL (under 70 = hypoglycemia)</td><td>Diabetes, steroids, stress, TPN</td><td>Insulin excess, missed meals, alcohol, sulfonylureas</td></tr>
<tr><td>HbA1c</td><td>Under 5.7%; diabetes goal usually under 7%</td><td>Poor control over about 3 months</td><td></td></tr></table>
<div class="dz"><h4>Electrolyte actions the nurse must know</h4>
<dl><dt>Potassium IV</dt><dd><b>Never IV push or IM.</b> Always diluted, on a pump, usually no faster than 10 mEq/hr on a peripheral line (higher rates only with cardiac monitoring per protocol). Check urine output first (at least 30 mL/hr): the kidneys must be able to remove extra potassium.</dd>
<dt>High potassium</dt><dd>Place on a cardiac monitor. Typical orders: IV calcium gluconate (protects the heart, does not lower K), regular insulin IV with dextrose (moves K into cells), albuterol, sodium bicarbonate if acidotic, then removal: loop diuretic, potassium binder (sodium polystyrene sulfonate, patiromer, sodium zirconium cyclosilicate), or dialysis.</dd>
<dt>Low sodium</dt><dd>Seizure precautions, fluid restriction for SIADH, hypertonic saline only in ICU-level settings. Correct <b>slowly</b>: raising sodium too fast can damage the brainstem (osmotic demyelination).</dd>
<dt>Low calcium</dt><dd>Check Chvostek (tap the cheek → facial twitch) and Trousseau (BP cuff inflated → hand spasm). Keep IV calcium gluconate available after thyroid/parathyroid surgery. Watch the airway (laryngospasm).</dd>
<dt>Low magnesium</dt><dd>Fix magnesium first or the potassium will not stay up. IV magnesium: check deep tendon reflexes, RR and urine output; antidote for magnesium toxicity is calcium gluconate.</dd></dl></div>
<div class="memo">Memory aid — <b>“Sodium = Swelling brain, Potassium = Pumping heart, Calcium = Cramping muscles.”</b> Ask “which organ is in danger?” and you will know what to monitor.</div>

<h4>Kidney, liver and nutrition labs</h4>
<table class="tbl"><tr><th>Test</th><th>Normal</th><th>What it tells you / nursing action</th></tr>
<tr><td>BUN</td><td>10–20 mg/dL</td><td>High: dehydration, kidney failure, GI bleed (digested blood), high protein. Low: liver failure, overhydration. Not kidney-specific.</td></tr>
<tr><td>Creatinine</td><td>0.6–1.2 mg/dL</td><td><b>Best single indicator of kidney function.</b> Rising = hold or dose-adjust nephrotoxic drugs (NSAIDs, aminoglycosides, vancomycin, contrast, metformin before contrast).</td></tr>
<tr><td>BUN:creatinine ratio</td><td>About 10:1 to 20:1</td><td>Over 20:1 with normal creatinine suggests dehydration (give fluids as ordered) rather than kidney damage.</td></tr>
<tr><td>GFR</td><td>Over 90 mL/min</td><td>Under 60 for 3+ months = chronic kidney disease; under 15 = kidney failure. Doses adjusted.</td></tr>
<tr><td>Urine specific gravity</td><td>1.005–1.030</td><td>High: dehydration, SIADH. Low: overhydration, diabetes insipidus.</td></tr>
<tr><td>Albumin</td><td>3.5–5.0 g/dL</td><td>Low: long-term malnutrition, liver disease, nephrotic syndrome → edema, poor wound healing, more free (active) drug for protein-bound drugs.</td></tr>
<tr><td>Prealbumin</td><td>15–36 mg/dL</td><td>Short half-life: shows <b>recent</b> nutrition; best lab to see if tube feeding or TPN is working.</td></tr>
<tr><td>ALT / AST</td><td>About 4–36 / 0–35 U/L</td><td>Liver cell damage: hepatitis, alcohol, acetaminophen, statins, isoniazid.</td></tr>
<tr><td>Bilirubin (total)</td><td>0.3–1.0 mg/dL</td><td>Jaundice: liver disease, bile duct blockage, hemolysis.</td></tr>
<tr><td>Ammonia</td><td>About 10–80 mcg/dL (lab-specific)</td><td>High: hepatic encephalopathy (confusion, asterixis) → lactulose (goal 2–3 soft stools a day), rifaximin.</td></tr>
<tr><td>Lipase / amylase</td><td>0–160 U/L / 30–110 U/L</td><td>High: pancreatitis (lipase is more specific and stays up longer).</td></tr>
<tr><td>Lactate</td><td>Under 2 mmol/L</td><td>Tissue hypoperfusion: sepsis, shock. 4 or more = severe; sepsis bundle (cultures, antibiotics, 30 mL/kg crystalloid when hypotensive or lactate 4+, repeat lactate).</td></tr>
<tr><td>TSH</td><td>About 0.5–5 mU/L</td><td>High = primary hypothyroidism; low = hyperthyroidism (or too much levothyroxine).</td></tr></table>

<h4>Blood counts and clotting</h4>
<table class="tbl"><tr><th>Test</th><th>Normal (adult)</th><th>High means…</th><th>Low means…</th></tr>
<tr><td>WBC</td><td>5,000–10,000/mm³</td><td>Infection, inflammation, steroids, leukemia</td><td>Chemo, immunosuppression, clozapine → infection risk</td></tr>
<tr><td>ANC</td><td>Over 1,500 (under 1,000 neutropenic; under 500 severe)</td><td></td><td>Neutropenic precautions: private room, no fresh flowers or raw foods per policy, strict hand hygiene, report temp 100.4°F (38°C) or higher right away</td></tr>
<tr><td>Hemoglobin</td><td>M 14–18, F 12–16 g/dL</td><td>Dehydration, polycythemia, COPD</td><td>Anemia, bleeding (transfusion often considered under 7)</td></tr>
<tr><td>Hematocrit</td><td>M 42–52%, F 37–47%</td><td>Dehydration (concentrated blood)</td><td>Bleeding, overhydration (diluted blood)</td></tr>
<tr><td>Platelets</td><td>150,000–400,000/mm³</td><td>Clot risk</td><td>Bleeding precautions under 50,000; spontaneous bleeding under 20,000; watch for heparin-induced thrombocytopenia (drop of 50% after 5–10 days of heparin)</td></tr>
<tr><td>PT</td><td>11–12.5 sec</td><td>Warfarin, liver disease, vitamin K deficiency</td><td></td></tr>
<tr><td>INR</td><td>0.8–1.1; <b>warfarin goal 2–3</b> (2.5–3.5 some mechanical valves)</td><td>Above goal → bleeding risk; hold warfarin, notify; vitamin K per order</td><td>Below goal → clot risk</td></tr>
<tr><td>aPTT</td><td>30–40 sec; <b>heparin goal about 1.5–2.5× control</b> (about 46–70+ sec)</td><td>Above goal → bleeding; stop/adjust per protocol; protamine for heparin</td><td></td></tr>
<tr><td>Anti-Xa</td><td>Per protocol</td><td>Used to monitor heparin infusions in many hospitals, and enoxaparin in kidney failure, obesity, pregnancy</td><td></td></tr>
<tr><td>D-dimer</td><td>Under 0.5 mcg/mL</td><td>Clots breaking down (DVT/PE), DIC. A normal result helps rule out clot.</td><td></td></tr>
<tr><td>Fibrinogen</td><td>200–400 mg/dL</td><td></td><td>DIC (clotting factors used up)</td></tr></table>
<div class="vs"><div><b>Warfarin</b><br>Lab: PT/INR<br>Antidote: vitamin K (also prothrombin complex concentrate or plasma for serious bleeding)<br>Teaching: consistent vitamin K intake (do not suddenly change amounts of leafy greens), avoid aspirin/NSAIDs unless prescribed, soft toothbrush, report dark stools.</div><div><b>Heparin</b><br>Lab: aPTT or anti-Xa (and platelets for HIT)<br>Antidote: protamine sulfate<br>Enoxaparin: routine aPTT not needed; check platelets, kidney function; do not expel the air bubble in prefilled syringes; do not rub the site.</div></div>
<div class="memo">Memory aid — <b>“WarfarIN → INR; HePTTarin → aPTT.”</b> Warfarin is fixed by vitamin <b>K</b> (“War-K”), heparin by <b>P</b>rotamine (“Hep-P”).</div>

<h4>Cardiac and heart failure labs</h4>
<table class="tbl"><tr><th>Test</th><th>Normal</th><th>Meaning / action</th></tr>
<tr><td>Troponin (I or T)</td><td>Very low/undetectable (lab-specific; high-sensitivity assays common)</td><td>Most specific marker of heart muscle injury. Drawn on arrival and repeated (serial) per protocol: a rise confirms myocardial injury. Chest pain + rising troponin = act now (ECG, MI protocol).</td></tr>
<tr><td>CK-MB</td><td>Lab-specific</td><td>Older marker; rises and falls faster than troponin.</td></tr>
<tr><td>BNP</td><td>Under 100 pg/mL</td><td>Released when ventricles are stretched: heart failure. A falling BNP shows HF treatment is working.</td></tr>
<tr><td>Total cholesterol / LDL / HDL / triglycerides</td><td>Under 200 / under 100 / over 40 (M), over 50 (F) / under 150 mg/dL</td><td>CAD risk. Lipid panel: fasting may be ordered (especially for triglycerides). Statins: report muscle pain (rhabdomyolysis) and check liver enzymes.</td></tr>
<tr><td>CD4</td><td>500–1,500 cells/mm³</td><td>Under 200 = AIDS-defining; opportunistic infection prophylaxis.</td></tr></table>

<h4>Drug levels: peak, trough and toxicity</h4>
<table class="tbl"><tr><th>Drug level</th><th>Therapeutic range</th><th>Toxicity clue</th><th>Nursing action</th></tr>
<tr><td>Digoxin</td><td>0.5–2.0 ng/mL (lower target, about 0.5–1.0, often used in HF)</td><td>Nausea, vomiting, anorexia, visual halos/yellow-green vision, bradycardia, dysrhythmias</td><td>Apical pulse 1 full minute; hold if under 60 in adults (per order); check K (low K increases toxicity); antidote digoxin immune fab</td></tr>
<tr><td>Lithium</td><td>0.6–1.2 mEq/L (maintenance)</td><td>Vomiting, diarrhea, coarse tremor, confusion, ataxia</td><td>Hold and notify over 1.5; keep sodium and fluid intake steady (low sodium/dehydration raises lithium)</td></tr>
<tr><td>Phenytoin</td><td>10–20 mcg/mL</td><td>Nystagmus, ataxia, slurred speech</td><td>Gum care (gingival hyperplasia); IV only with normal saline</td></tr>
<tr><td>Theophylline</td><td>10–20 mcg/mL</td><td>Tachycardia, nausea/vomiting, seizures</td><td>Limit caffeine; smoking changes levels</td></tr>
<tr><td>Valproic acid</td><td>50–100 (to 125) mcg/mL</td><td>Sedation; liver toxicity, pancreatitis, low platelets</td><td>Liver enzymes, platelets</td></tr>
<tr><td>Carbamazepine</td><td>4–12 mcg/mL</td><td>Ataxia, blood dyscrasias, severe rash</td><td>CBC; report sore throat, fever, bruising, rash</td></tr>
<tr><td>Vancomycin trough</td><td>About 10–20 mcg/mL (AUC-guided dosing common now)</td><td>Kidney damage, ototoxicity; infusion reaction (flushing) if infused too fast</td><td>Creatinine, urine output, hearing; infuse over at least 60 min</td></tr>
<tr><td>Gentamicin</td><td>Peak 5–10; trough under 2 mcg/mL</td><td>Kidney damage, hearing loss, dizziness</td><td>Creatinine, hearing, balance</td></tr></table>
<div class="dz"><h4>Peak and trough timing</h4>
<dl><dt>Trough</dt><dd>Lowest level: drawn <b>just before (within about 30 min of) the next dose</b>. A high trough means the drug is not clearing → toxicity risk; hold the dose and notify.</dd>
<dt>Peak</dt><dd>Highest level: about 30–60 min after an IV infusion ends (varies by drug). A low peak means the dose may not be effective.</dd>
<dt>Coordinate</dt><dd>If the dose is due and the trough has not been drawn, call the lab or draw it before giving the dose; do not give the dose and then draw a “trough.”</dd></dl></div>
<div class="trap">Common trap: a client on vancomycin has a trough above the target range and the next dose is due. Giving the dose “because it’s ordered” is wrong. <b>Hold</b> the dose, check creatinine and urine output, and notify the provider or pharmacist.</div>

<h4>Collecting specimens and handling critical values</h4>
<div class="flow"><div><b>1. Receive</b>Lab calls a critical value: write it down and <b>read it back</b></div><div><b>2. Assess</b>Go to the client: vital signs, symptoms, ECG if K/Ca/Mg</div><div><b>3. Act within scope</b>Hold the related drug, start safety measures (seizure, bleeding, cardiac monitor)</div><div><b>4. Notify</b>Provider promptly (within policy time) using SBAR</div><div><b>5. Document</b>Value, time, who was notified, orders received, client response</div></div>
<div class="dz"><h4>Specimen collection rules</h4>
<dl><dt>Hemolysis</dt><dd>Small needles, prolonged tourniquet, vigorous shaking, or drawing above a running IV can damage cells → falsely high potassium, or diluted results. Draw from the opposite arm from an IV, or pause the infusion per policy.</dd>
<dt>Blood cultures</dt><dd>Before antibiotics, two sets from two different sites, skin prep per protocol; do not delay antibiotics more than necessary in sepsis.</dd>
<dt>Urine</dt><dd>Clean-catch midstream for culture; from an indwelling catheter, use the sampling port (never the drainage bag). 24-hour urine: <b>discard the first void</b>, collect all urine for 24 hours, end with a final void at the end time, keep on ice or with preservative as directed. If a void is missed or thrown away, restart.</dd>
<dt>Fasting</dt><dd>Fasting glucose and some lipid panels: usually 8–12 hrs with water allowed.</dd>
<dt>Timing</dt><dd>Drug levels and serial troponins are time-sensitive: note the exact draw time.</dd></dl></div>

<h4>Delegation, safety and teaching</h4>
<div class="dz"><h4>Who can do what</h4>
<dl><dt>AP (assistive personnel)</dt><dd>Fingerstick glucose (if trained, per policy), collecting routine urine or stool specimens, reporting the numbers. The AP <b>reports</b>; the RN <b>interprets and acts</b>.</dd>
<dt>LPN/LVN</dt><dd>Can collect specimens, give routine meds after checking ordered parameters, reinforce teaching. Interpreting a new critical value, deciding on an unstable client, and the first IV potassium or blood product decisions stay with the RN.</dd>
<dt>RN only</dt><dd>Receiving critical values from the lab, assessing the client’s response, initial teaching, titrating heparin per protocol.</dd></dl></div>
<table class="tbl"><tr><th>Teaching point</th><th>Teaching is effective (client says…)</th><th>Needs more teaching (client says…)</th></tr>
<tr><td>Warfarin</td><td>“I’ll keep eating about the same amount of salad each week and get my INR checked as scheduled.”</td><td>“I’ll stop eating all green vegetables.” / “I can take ibuprofen for my back.”</td></tr>
<tr><td>Lithium</td><td>“I’ll drink 2–3 liters of fluid a day and keep my salt the same.”</td><td>“I’ll cut out salt completely to help my blood pressure.”</td></tr>
<tr><td>Digoxin</td><td>“I’ll call if I see yellow halos or lose my appetite.”</td><td>“If I miss a dose, I’ll take two the next time.”</td></tr>
<tr><td>Neutropenia</td><td>“I’ll call right away for a temperature of 100.4°F.”</td><td>“I’ll take acetaminophen and wait a day to see if the fever goes away.”</td></tr>
<tr><td>24-hour urine</td><td>“I’ll throw away the first urine and then save every drop.”</td><td>“I’ll save the first morning urine to start the collection.”</td></tr></table>

<h4>Special populations</h4>
<div class="dz"><h4>Older adults, children, pregnancy</h4>
<dl><dt>Older adults</dt><dd>Creatinine can look “normal” despite reduced kidney function because they have less muscle mass: rely on GFR/creatinine clearance for dosing. More prone to hyponatremia (thiazides, SSRIs) and digoxin toxicity. Confusion may be the only sign of an electrolyte problem.</dd>
<dt>Children</dt><dd>Higher normal WBC and lower creatinine; newborn hemoglobin is high (about 14–24 g/dL). Newborn bilirubin rises in the first days (physiologic jaundice after 24 hours); jaundice in the <b>first 24 hours</b> is pathologic. Lead level 3.5 mcg/dL or higher (CDC reference value) needs follow-up.</dd>
<dt>Pregnancy</dt><dd>Blood volume expands → hemoglobin and hematocrit drop slightly (physiologic anemia; Hgb under 11 is anemia in pregnancy). WBC rises (up to about 15,000; higher in labor). Fibrinogen and clotting factors rise (clot risk). Magnesium sulfate therapy: target serum level about 4–7 mEq/L for seizure prevention; toxicity signs = lost reflexes, RR under 12, low urine output.</dd></dl></div>
<div class="trap">Common trap: calling a pregnant client’s WBC of 13,000 an infection. That is expected in pregnancy. Look for other signs (fever, foul discharge, tenderness) before choosing “infection.”</div>

<h4>Expected vs. report-now</h4>
<table class="tbl"><tr><th>Client</th><th>Expected (monitor)</th><th>Report now</th></tr>
<tr><td>Client on dialysis</td><td>Creatinine 6.0, BUN 50, Hgb 10</td><td>K 6.4 or peaked T waves</td></tr>
<tr><td>Client on warfarin for A-fib</td><td>INR 2.6</td><td>INR 5.2, or any INR with black stools or hematuria</td></tr>
<tr><td>Client on heparin infusion</td><td>aPTT 1.8× control</td><td>aPTT 3× control; platelets dropped from 240,000 to 98,000 (possible HIT)</td></tr>
<tr><td>Client receiving chemotherapy</td><td>WBC 3,800, mild fatigue</td><td>ANC 400 with temp 100.6°F</td></tr>
<tr><td>Client with cirrhosis</td><td>Albumin 2.9, mild ascites</td><td>Ammonia rising with new confusion and asterixis</td></tr>
<tr><td>Client taking furosemide</td><td>K 3.7</td><td>K 2.9 with muscle weakness or U waves</td></tr>
<tr><td>Post-op day 1</td><td>Hgb 11.8 (pre-op 12.6)</td><td>Hgb 8.4 with HR 118 (bleeding)</td></tr></table>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p><b>Who first?</b> A) Client with CKD, creatinine 4.8. B) Client on furosemide and digoxin, K 2.9, reports nausea. C) Client with pneumonia, WBC 14,000. D) Client with type 2 diabetes, HbA1c 8.2%.</p>' + ans('<b>Answer: B.</b> Low potassium makes digoxin toxicity much more likely, and nausea is an early toxicity sign: dysrhythmia risk. Hold digoxin, check apical pulse and ECG, notify. A is chronic and expected in CKD. C is expected with pneumonia. D shows poor long-term control: important teaching, but not dangerous today.')],
 ['Case 2', '<p>A client on a heparin infusion has an aPTT of 120 seconds (control 35). <b>What should the nurse do first?</b> A) Give protamine sulfate. B) Stop the heparin infusion per protocol. C) Recheck the aPTT in 6 hours. D) Document the result.</p>' + ans('<b>Answer: B.</b> 120 seconds is over 3× control: stop or hold the infusion per protocol, then assess for bleeding (gums, urine, stool, neuro changes) and notify. Protamine (A) requires an order and is used for significant bleeding or overdose; it is not the first step. C delays action. D comes last.')],
 ['Case 3', '<p>The lab calls with a potassium of 6.8 mEq/L on a client who has no history of kidney disease. The client is talking, HR 78 and regular. <b>Best next action?</b></p>' + ans('<b>Answer:</b> Read back the value, then assess the client and place on a cardiac monitor (look for peaked T waves), and notify the provider. Ask whether the sample could be hemolyzed (difficult draw, small needle) and anticipate a redraw. Do not ignore it because the client looks fine, and do not give a binder or insulin without an order. If ECG changes appear, treat it as real right away.')],
 ['Case 4', '<p><b>SATA:</b> A client is prescribed gentamicin IV. Which actions are correct? A) Draw the trough just before the next dose. B) Monitor creatinine. C) Ask about ringing in the ears and dizziness. D) Give the dose even if the trough is high, then notify. E) Monitor urine output.</p>' + ans('<b>Answer: A, B, C, E.</b> Aminoglycosides damage the kidneys and inner ear. The trough is drawn right before the next dose. D is wrong: a high trough means the drug is accumulating; hold and notify.')],
 ['Case 5', '<p>A client with neutropenia from chemotherapy has an ANC of 450. <b>Which statement by the client shows teaching was effective?</b> A) “I can keep my fresh flowers by the bed.” B) “I’ll check my temperature and call for 100.4°F or higher.” C) “My grandson can visit even though he has a cold, if he wears a mask.” D) “Rectal temperatures are the most accurate, so I’ll use those.”</p>' + ans('<b>Answer: B.</b> Fever may be the only sign of infection in neutropenia, so early reporting is vital. A: fresh flowers are usually avoided per policy. C: sick visitors should stay away. D: rectal temps are avoided (mucosal injury, infection).')],
 ['Case 6', '<p>A client with liver disease receives lactulose for an ammonia of 110. <b>Which finding shows the treatment is working?</b> A) Two soft stools per day and the client is oriented. B) No bowel movement for 2 days. C) Ammonia unchanged but the client is calmer. D) Six watery stools and dizziness when standing.</p>' + ans('<b>Answer: A.</b> Lactulose traps ammonia in the bowel; the goal is about 2–3 soft stools a day with improved mental status. B means the drug is not working. C: calm is not the goal if orientation and ammonia have not improved. D means too much (dehydration, low K): report.')],
 ['Case 7', '<p>A client is scheduled for a CT scan with IV contrast. Labs: creatinine 2.3 mg/dL. The client takes metformin. <b>What should the nurse do?</b></p>' + ans('<b>Answer:</b> Notify the provider/radiology before the scan. Reduced kidney function raises the risk of contrast-related kidney injury, and metformin is held around iodinated contrast per policy in clients with reduced kidney function (lactic acidosis risk). Expect IV hydration and a plan to restart metformin only after kidney function is rechecked. Do not simply send the client down.')]
], 'Decide first. Then say why each wrong option is wrong.')}

${FIG.qc([["Best lab for kidney function?","Creatinine."],["Warfarin INR goal?","2–3 (2.5–3.5 for some mechanical valves)."],["Heparin aPTT goal?","About 1.5–2.5 × control."],["Warfarin antidote?","Vitamin K."],["Heparin antidote?","Protamine sulfate."],["Trough drawn when?","Just before the next dose."],["Platelets for bleeding precautions?","Under 50,000."],["Platelets drop by half on day 7 of heparin?","Suspect HIT: stop heparin, notify."],["Lactate meaning?","Tissue hypoperfusion (shock/sepsis); over 2 concerning, 4+ severe."],["Possibly false high K?","Hemolyzed sample: assess, ask for a redraw."],["Fastest-changing nutrition lab?","Prealbumin."],["IV potassium push?","Never: dilute, pump, check urine output."],["Low K + digoxin?","Higher toxicity risk: hold, notify."],["Lithium level that means hold and call?","Over 1.5 mEq/L."],["Magnesium toxicity first signs?","Lost deep tendon reflexes, slow RR."],["First void in a 24-hour urine?","Discard it, then save all urine."],["WBC 13,000 in pregnancy?","Can be expected; look for other signs."],["Critical value called by the lab: first?","Read back, then assess the client."]])}` },

{ id: 'rrpd-abg', cat: 'rrp', full: true, title: 'ABG interpretation drills (with interactive practice)', quiz: /\bABGs?\b|arterial blood gas|compensation|acidosis|alkalosis/i, html: `
<p class="callout">An arterial blood gas (ABG) tells you two things: <b>is the blood too acid or too basic, and who caused it — the lungs or the kidneys?</b> It also shows how well the client is oxygenating. The NCLEX tests ABGs in three ways: (1) <b>name the imbalance</b> (including compensation), (2) <b>match it to the client</b> (vomiting, DKA, opioid overdose, COPD, anxiety), and (3) <b>choose the nursing action</b> or the finding that shows treatment worked. This lesson gives you one method that works every time, then many drills. Do the drills on paper before tapping the answer.</p>

<h4>The concept in plain English</h4>
<p>Your body keeps blood pH in a very narrow range (7.35–7.45) because enzymes, the heart and the brain only work well there. Two systems control it:</p>
<div class="vs"><div><b>Lungs → CO2 (the acid)</b><br>CO2 dissolved in blood acts as an acid. Breathe <b>slowly or shallowly</b> → CO2 builds up → blood becomes more <b>acid</b>. Breathe <b>fast or deep</b> → CO2 is blown off → blood becomes more <b>basic</b>. The lungs act in <b>minutes</b>.</div><div><b>Kidneys → HCO3 (the base)</b><br>Bicarbonate is a base. The kidneys keep or excrete HCO3 and excrete acid (H+). More HCO3 → more <b>basic</b>; less HCO3 → more <b>acid</b>. The kidneys are slow: they need <b>hours to days</b> to compensate.</div></div>
<p>When one system causes a problem, the <b>other system tries to push pH back toward normal</b>. That is compensation. Compensation never overshoots: it brings pH back toward 7.40 but not past it.</p>
<table class="tbl"><tr><th>Value</th><th>Normal</th><th>Acid side</th><th>Base side</th></tr>
<tr><td>pH</td><td>7.35–7.45</td><td>Under 7.35</td><td>Over 7.45</td></tr>
<tr><td>PaCO2 (lungs)</td><td>35–45 mm Hg</td><td><b>Over 45</b> (CO2 is acid)</td><td><b>Under 35</b></td></tr>
<tr><td>HCO3 (kidneys)</td><td>22–26 mEq/L</td><td><b>Under 22</b></td><td><b>Over 26</b> (bicarb is base)</td></tr>
<tr><td>PaO2</td><td>80–100 mm Hg</td><td colspan="2">Under 80 = hypoxemia; under 60 = severe (respiratory failure)</td></tr>
<tr><td>SaO2</td><td>95–100%</td><td colspan="2">Under 90% = significant hypoxemia (COPD targets often 88–92%)</td></tr>
<tr><td>Base excess</td><td>−2 to +2</td><td>Negative = metabolic acid</td><td>Positive = metabolic base</td></tr></table>

<h4>The 5-step method (tic-tac-toe)</h4>
<div class="flow"><div><b>1. pH</b>Acid (under 7.35), base (over 7.45), or normal?</div><div><b>2. PaCO2</b>Label it acid, normal or base</div><div><b>3. HCO3</b>Label it acid, normal or base</div><div><b>4. Match</b>Whichever one matches the pH is the cause: CO2 → respiratory, HCO3 → metabolic</div><div><b>5. Compensation</b>Is the other value moving the opposite way? pH normal = fully; pH abnormal = partially; other value normal = uncompensated</div></div>
<div class="dz"><h4>Step 5 in detail: compensation</h4>
<dl><dt>Uncompensated</dt><dd>pH abnormal, the cause value abnormal, the <b>other value normal</b>. The other system has not responded yet (often an acute problem).</dd>
<dt>Partially compensated</dt><dd>pH still abnormal, <b>both</b> CO2 and HCO3 abnormal, and they point in <b>opposite directions</b> (one acid, one base). The other system is trying but has not finished.</dd>
<dt>Fully compensated</dt><dd>pH is back in the normal range, <b>both</b> CO2 and HCO3 abnormal in opposite directions. To find the cause, split the normal range at 7.40: <b>7.35–7.39 leans acid</b>, <b>7.41–7.45 leans base</b>. The value that matches the lean is the original problem.</dd>
<dt>Mixed (combined) disorder</dt><dd>CO2 and HCO3 are <b>both on the same side</b> as the pH (both acid or both base). Two problems at once, no compensation; pH is usually far off. Example: cardiac arrest (no breathing + lactic acid) → pH 7.05, CO2 62, HCO3 16.</dd></dl></div>
<div class="memo">Memory aid — <b>ROME:</b> <b>R</b>espiratory <b>O</b>pposite (pH and CO2 arrows go opposite ways: pH ↓ CO2 ↑), <b>M</b>etabolic <b>E</b>qual (pH and HCO3 arrows go the same way: pH ↓ HCO3 ↓). And for compensation: <b>“the partner pulls the other way.”</b></div>
<div class="trap">Common trap: calling an ABG “fully compensated” just because the pH is normal. If CO2 and HCO3 are <b>both normal</b>, it is simply a normal ABG. If they are abnormal in <b>opposite</b> directions with a normal pH, it is fully compensated.</div>

<h4>The four imbalances: causes, signs, care</h4>
<table class="tbl"><tr><th>Imbalance</th><th>Why it happens</th><th>Common causes</th><th>What the client looks like</th><th>Nursing care</th></tr>
<tr><td><b>Respiratory acidosis</b><br>pH ↓ CO2 ↑</td><td>Not breathing out enough CO2 (hypoventilation)</td><td>Opioid/sedative overdose, COPD exacerbation, pneumonia, atelectasis, Guillain-Barré, myasthenia crisis, chest trauma, obesity hypoventilation, post-op pain with shallow breathing</td><td>Drowsy, confused, headache, flushed, slow or shallow breathing, tachycardia; later dysrhythmias, coma. Often hyperkalemia</td><td>Airway, HOB up, cough/deep breathe, incentive spirometer, naloxone for opioids, bronchodilators, controlled O2, BiPAP or intubation if failing</td></tr>
<tr><td><b>Respiratory alkalosis</b><br>pH ↑ CO2 ↓</td><td>Breathing off too much CO2 (hyperventilation)</td><td>Anxiety/panic, pain, fever, early sepsis, early PE, high altitude, early salicylate toxicity, ventilator rate too high, pregnancy (mild)</td><td>Lightheaded, tingling fingers and around the mouth, muscle cramps/carpopedal spasm (low ionized calcium), palpitations, anxiety</td><td>Treat cause; coach slow breathing; calm presence; anxiolytic or analgesic as ordered; ask provider to adjust vent settings. (Paper-bag rebreathing is not recommended.)</td></tr>
<tr><td><b>Metabolic acidosis</b><br>pH ↓ HCO3 ↓</td><td>Too much acid made or kept, or bicarbonate lost</td><td>DKA, lactic acidosis (shock, sepsis, arrest), kidney failure, severe diarrhea, aspirin overdose, starvation, ileostomy losses</td><td><b>Kussmaul respirations</b> (deep, fast: the lungs compensating), headache, confusion, nausea, warm flushed skin, low BP, <b>hyperkalemia</b> and dysrhythmias</td><td>Treat cause: insulin + fluids (DKA), fluids/antibiotics (sepsis), dialysis (kidney failure); cardiac monitor for K; bicarbonate only in select cases per order</td></tr>
<tr><td><b>Metabolic alkalosis</b><br>pH ↑ HCO3 ↑</td><td>Acid lost or too much base taken in</td><td><b>Vomiting, NG suction</b>, loop/thiazide diuretics, too many antacids or bicarbonate, excess licorice, hyperaldosteronism</td><td>Slow shallow breathing (lungs compensating), muscle weakness or twitching, confusion, <b>hypokalemia</b> and dysrhythmias, tingling</td><td>Treat cause: antiemetics, replace fluids and K and chloride, limit NG suction or irrigate with NS not water, review diuretics</td></tr></table>
<div class="dz"><h4>Why potassium moves with pH</h4>
<dl><dt>In acidosis</dt><dd>Extra H+ moves into cells and K+ moves out to balance the charge → serum <b>potassium rises</b>. As the acidosis is corrected (for example, insulin in DKA), K moves back into cells and can drop fast → check K before and during insulin therapy.</dd>
<dt>In alkalosis</dt><dd>H+ moves out of cells and K+ moves in → serum <b>potassium falls</b>. Alkalosis also binds calcium to albumin, so ionized calcium falls → tingling, tetany.</dd></dl></div>

<h4>Expected vs. report-now</h4>
<table class="tbl"><tr><th>Client</th><th>Expected / acceptable</th><th>Report now</th></tr>
<tr><td>Chronic COPD (CO2 retainer)</td><td>pH 7.36, PaCO2 52, HCO3 30, PaO2 60, SpO2 88–92%</td><td>pH 7.28 with PaCO2 70 and new drowsiness (acute-on-chronic failure)</td></tr>
<tr><td>Anxious client, panic attack</td><td>pH 7.47, PaCO2 32, tingling that improves with slow breathing</td><td>Tachypnea that does not settle, SpO2 dropping, chest pain (think PE, not anxiety)</td></tr>
<tr><td>Client in DKA on insulin infusion</td><td>pH rising (7.18 → 7.28), anion gap closing, slower breathing</td><td>K dropping below 3.5 on the insulin drip; new confusion</td></tr>
<tr><td>Post-op client on a PCA</td><td>RR 14, sedation “awake and alert,” EtCO2 38</td><td>RR 8, hard to arouse, EtCO2 rising above 45–50, pH 7.29</td></tr>
<tr><td>Client with NG to low intermittent suction</td><td>pH 7.44, HCO3 27</td><td>pH 7.54, HCO3 36, K 2.9, irregular pulse</td></tr></table>

<h4>Worked drills — set 1: the basics</h4>
${FIG.tabs([
 ['ABG 1', '<p>pH 7.30 · PaCO2 58 · HCO3 25 · PaO2 70. Client: found unresponsive after taking extra opioids.</p>' + ans('<b>Uncompensated respiratory acidosis with hypoxemia.</b> pH 7.30 = acid. CO2 58 = acid → matches pH → respiratory cause. HCO3 25 = normal → kidneys have not responded (too soon) → uncompensated. PaO2 70 = mild hypoxemia. <b>Action:</b> open airway, ventilate with bag-mask if RR is very low, naloxone per order, continuous monitoring (naloxone can wear off before the opioid).')],
 ['ABG 2', '<p>pH 7.50 · PaCO2 28 · HCO3 23. Client: having a panic attack, tingling fingers.</p>' + ans('<b>Uncompensated respiratory alkalosis.</b> pH 7.50 = base. CO2 28 = base → matches → respiratory. HCO3 23 = normal → no compensation. <b>Action:</b> stay with the client, coach slow breathing (breathe with them), reduce stimulation, anxiolytic if ordered. Rule out hypoxia: check SpO2.')],
 ['ABG 3', '<p>pH 7.25 · PaCO2 30 · HCO3 14. Client: type 1 diabetes, fruity breath, glucose 480.</p>' + ans('<b>Partially compensated metabolic acidosis (DKA).</b> pH 7.25 = acid. HCO3 14 = acid → matches → metabolic. CO2 30 = base → moving the opposite way = lungs compensating (Kussmaul breathing). pH still abnormal → partial. <b>Action:</b> IV fluids, insulin infusion per protocol, check K before insulin, cardiac monitor.')],
 ['ABG 4', '<p>pH 7.52 · PaCO2 48 · HCO3 36. Client: 3 days of vomiting.</p>' + ans('<b>Partially compensated metabolic alkalosis.</b> pH 7.52 = base. HCO3 36 = base → matches → metabolic. CO2 48 = acid → lungs holding on to CO2 (slow, shallow breaths) to compensate. pH still high → partial. <b>Action:</b> antiemetic, IV fluids with potassium and chloride as ordered, monitor for dysrhythmias.')],
 ['ABG 5', '<p>pH 7.37 · PaCO2 55 · HCO3 32. Client: long-term COPD, at baseline.</p>' + ans('<b>Fully compensated respiratory acidosis.</b> pH 7.37 = normal but on the acid side of 7.40. CO2 55 = acid → matches the lean → respiratory cause. HCO3 32 = base → kidneys have retained bicarbonate over days. pH normal → full compensation. <b>Expected for this client</b>; keep SpO2 about 88–92%.')],
 ['ABG 6', '<p>pH 7.32 · PaCO2 40 · HCO3 18. Client: 2 days of severe diarrhea.</p>' + ans('<b>Uncompensated metabolic acidosis.</b> pH acid, HCO3 acid (matches), CO2 normal (no compensation yet). Diarrhea loses bicarbonate-rich intestinal fluid. <b>Action:</b> fluids and electrolyte replacement, stool count, check K.')],
 ['ABG 7', '<p>pH 7.44 · PaCO2 30 · HCO3 20. Client: on a ventilator for 3 days.</p>' + ans('<b>Fully compensated respiratory alkalosis.</b> pH 7.44 = normal, leaning base. CO2 30 = base → matches lean → respiratory. HCO3 20 = acid → kidneys dumping bicarbonate to compensate. <b>Action:</b> report so the provider can review ventilator rate/tidal volume.')],
 ['ABG 8', '<p>pH 7.48 · PaCO2 44 · HCO3 31. Client: started on high-dose furosemide last week.</p>' + ans('<b>Uncompensated metabolic alkalosis.</b> pH base, HCO3 base (matches), CO2 normal. Loop diuretics cause loss of H+, chloride and K (“contraction alkalosis”). <b>Action:</b> check K and Mg, report, review diuretic dose.')]
], 'Label each value acid / normal / base before tapping.')}

<h4>Worked drills — set 2: harder ones</h4>
${FIG.tabs([
 ['ABG 9', '<p>pH 7.34 · PaCO2 32 · HCO3 17. Client: kidney failure, missed dialysis.</p>' + ans('<b>Partially compensated metabolic acidosis.</b> pH 7.34 = acid (just below 7.35). HCO3 17 = acid → matches → metabolic. CO2 32 = base → lungs compensating. pH not yet normal → partial. Failing kidneys cannot excrete acid. Watch K closely (likely high). <b>Action:</b> cardiac monitor, notify for dialysis.')],
 ['ABG 10', '<p>pH 7.40 · PaCO2 40 · HCO3 24. Client: post-op, on room air, PaO2 92.</p>' + ans('<b>Normal ABG.</b> Every value is in range and none are abnormal. Do not call this “fully compensated”: compensation requires abnormal CO2 and HCO3 moving in opposite directions.')],
 ['ABG 11', '<p>pH 7.36 · PaCO2 30 · HCO3 17. Client: chronic kidney disease, stable.</p>' + ans('<b>Fully compensated metabolic acidosis.</b> pH 7.36 = normal, leaning acid. Which value is acid? HCO3 17 → metabolic cause. CO2 30 = base → respiratory compensation. pH normal → full. Note the trap: both CO2 and HCO3 are “low,” but low CO2 is <b>base</b> and low HCO3 is <b>acid</b>.')],
 ['ABG 12', '<p>pH 7.43 · PaCO2 49 · HCO3 33. Client: on long-term NG suction.</p>' + ans('<b>Fully compensated metabolic alkalosis.</b> pH 7.43 = normal, leaning base. HCO3 33 = base → matches lean → metabolic. CO2 49 = acid → lungs compensating by hypoventilating. pH normal → full. Gastric suction removes HCl (acid).')],
 ['ABG 13', '<p>pH 7.08 · PaCO2 64 · HCO3 15. Client: just resuscitated after cardiac arrest.</p>' + ans('<b>Mixed (combined) respiratory and metabolic acidosis.</b> pH very acid. CO2 64 = acid AND HCO3 15 = acid → both on the acid side → two problems: no breathing (CO2 retained) and lactic acid from no perfusion. No compensation is possible because both systems are failing. <b>Action:</b> effective ventilation, restore perfusion.')],
 ['ABG 14', '<p>pH 7.28 · PaCO2 60 · HCO3 28 · PaO2 55. Client: 2 days post-op abdominal surgery, refusing to use the incentive spirometer because of pain, now drowsy.</p>' + ans('<b>Partially compensated respiratory acidosis with hypoxemia.</b> pH acid, CO2 acid (matches → respiratory), HCO3 28 = base → kidneys beginning to compensate, pH still abnormal → partial. Shallow breathing from pain → atelectasis → CO2 retention. <b>Action:</b> raise HOB, O2, stimulate deep breathing and coughing, notify (rapid response if worsening), treat pain so the client can breathe deeply (balance with sedation).')],
 ['ABG 15', '<p>pH 7.55 · PaCO2 25 · HCO3 22 · PaO2 62. Client: sudden dyspnea and chest pain 2 days after hip replacement.</p>' + ans('<b>Uncompensated respiratory alkalosis with hypoxemia.</b> pH base, CO2 base (matches → respiratory), HCO3 normal → uncompensated. Hyperventilation from a likely <b>pulmonary embolism</b>; the low PaO2 is the key clue that this is not anxiety. <b>Action:</b> stay, HOB up, O2, rapid response/notify, prepare for CT angiography and anticoagulation.')],
 ['ABG 16', '<p>pH 7.31 · PaCO2 48 · HCO3 24. Client: myasthenia gravis, weak voice, cannot count to 20 in one breath.</p>' + ans('<b>Uncompensated respiratory acidosis.</b> pH acid, CO2 acid (matches), HCO3 normal. Respiratory muscle weakness → hypoventilation. Signs of impending respiratory failure (falling vital capacity, weak cough). <b>Action:</b> notify immediately, prepare for ventilatory support; this is an airway/breathing priority.')]
], 'Watch for the traps: normal ABGs, mixed disorders, and “low CO2 = base.”')}

<h4>Worked NCLEX-style questions</h4>
${FIG.tabs([
 ['Q1 Who first?', '<p>A) COPD client: pH 7.36, PaCO2 54, HCO3 31. B) Post-op client on PCA: RR 8, pH 7.29, PaCO2 56. C) Client with anxiety: pH 7.46, PaCO2 34. D) Client with CKD: pH 7.36, HCO3 19, PaCO2 33.</p>' + ans('<b>Answer: B.</b> Acute, uncompensated respiratory acidosis from opioid-induced hypoventilation: stop the PCA, stimulate, airway, naloxone per order. A and D are fully compensated chronic states. C is mild and stable.')],
 ['Q2 SATA', '<p>A client has pH 7.22, PaCO2 28, HCO3 12, glucose 520. Which actions are indicated? A) Begin IV 0.9% saline per order. B) Check potassium before starting insulin. C) Encourage the client to slow their breathing. D) Place on a cardiac monitor. E) Give insulin glargine subcut now.</p>' + ans('<b>Answer: A, B, D.</b> DKA with partially compensated metabolic acidosis. Fluids first, K before insulin (insulin drives K into cells), monitor for dysrhythmias. C is wrong: the fast deep breathing (Kussmaul) is compensation; slowing it would worsen the acidosis. E is wrong: DKA is treated with an IV regular insulin infusion, not long-acting insulin alone.')],
 ['Q3 Best next action', '<p>A client with NG tube to low intermittent suction has pH 7.51, HCO3 34, K 3.0, and reports muscle weakness. Which order should the nurse question?</p><p>A) Potassium chloride IV via pump. B) Irrigate the NG tube with tap water every 4 hours. C) Ondansetron IV. D) Daily basic metabolic panel.</p>' + ans('<b>Answer: B.</b> Irrigating with plain water pulls more electrolytes out (worsens alkalosis and low K). Irrigate with normal saline per order. A, C, D are appropriate.')],
 ['Q4 Evaluate outcomes', '<p>A client in DKA had pH 7.18, PaCO2 24, HCO3 9. After 8 hours of treatment, which finding shows the acidosis is resolving?</p><p>A) Respirations 32 and deep. B) pH 7.32, HCO3 17, RR 22. C) Potassium 5.8. D) Glucose 400.</p>' + ans('<b>Answer: B.</b> pH and HCO3 are moving toward normal and breathing is slowing because less compensation is needed. A means the lungs are still working hard (acidosis persists). C is still high. D: glucose alone does not show the acid is cleared (the anion gap and pH do).')],
 ['Q5 Needs more teaching', '<p>The nurse teaches about preventing an ABG complication after a radial puncture. Which statement by a new nurse needs more teaching?</p><p>A) “I’ll do an Allen test before the puncture.” B) “I’ll hold firm pressure for 5 minutes, longer because the client is on heparin.” C) “I’ll expel air bubbles and label the sample with the oxygen setting.” D) “I’ll apply a loose bandage right away so the client can move the wrist.”</p>' + ans('<b>Answer: D.</b> Direct firm pressure is needed first (at least 5 min, 10+ if anticoagulated) to prevent a hematoma; then check the site and distal circulation. A, B and C are correct.')],
 ['Q6 Matching cause', '<p>Which client is most likely to develop metabolic alkalosis? A) Client taking large amounts of aspirin. B) Client with prolonged vomiting. C) Client with diarrhea. D) Client with sepsis.</p>' + ans('<b>Answer: B.</b> Vomiting loses stomach acid. A: salicylate toxicity first causes respiratory alkalosis, then metabolic acidosis. C: diarrhea loses bicarbonate → metabolic acidosis. D: sepsis → lactic (metabolic) acidosis, often with early respiratory alkalosis.')]
], 'Explain why each wrong option is wrong.')}

<h4>Drawing and handling ABGs</h4>
<div class="dz"><h4>Before, during, after</h4>
<dl><dt>Allen test</dt><dd>Before a radial puncture: compress radial and ulnar arteries, client clenches the hand, release the ulnar artery → color returns within about 5–15 seconds = adequate collateral flow. If not, do not use that radial artery.</dd>
<dt>Steady state</dt><dd>Wait about 15–30 minutes after an oxygen or ventilator change (per policy) before drawing, so the result reflects the new setting. No suctioning right before.</dd>
<dt>After</dt><dd>Firm pressure <b>at least 5 minutes</b> (10+ minutes if on anticoagulants or with a bleeding disorder), then check the site and distal pulse. Remove air bubbles, cap, label with O2 setting and temperature, send promptly (on ice if delayed, per lab).</dd>
<dt>Who draws</dt><dd>Usually respiratory therapists or specially trained RNs per facility policy. Not delegated to AP. Interpreting the ABG and acting on it is RN work.</dd></dl></div>
<div class="dz"><h4>Bedside tools that track the same problems</h4>
<dl><dt>Pulse oximetry</dt><dd>SpO2 normal about 95–100%. Inaccurate with poor perfusion, cold fingers, some nail polish, motion, severe anemia, carbon monoxide poisoning (falsely high), and darker skin pigmentation (may overestimate). Use earlobe/forehead sensors if fingers are poorly perfused. SpO2 does not show CO2: a client on oxygen can have a normal SpO2 while CO2 climbs.</dd>
<dt>Capnography (EtCO2)</dt><dd>Normal 35–45 mm Hg. Rising = hypoventilation (opioids, PCA, sedation). Used to confirm endotracheal tube placement and to judge CPR quality; a sudden rise during CPR suggests return of circulation.</dd></dl></div>
<div class="trap">Common trap: “SpO2 is 97%, so the post-op client on a PCA is fine.” Supplemental oxygen can keep SpO2 normal while the client retains CO2. Check <b>RR, sedation level and EtCO2</b>.</div>
<div class="trap">Common trap: giving high-flow oxygen “to fix” a COPD client’s SpO2 of 89%. That is usually the target range. Too much oxygen can worsen CO2 retention in some chronic retainers. Titrate to the ordered range; never withhold oxygen from a hypoxic client in distress.</div>

<h4>Special populations</h4>
<div class="dz"><h4>Children, pregnancy, older adults</h4>
<dl><dt>Children</dt><dd>Faster metabolism and smaller reserves: dehydration from diarrhea causes metabolic acidosis quickly. Respiratory failure is the most common cause of pediatric arrest; rising CO2 + tiring child = emergency. Pyloric stenosis (projectile vomiting) → metabolic alkalosis with low K and chloride.</dd>
<dt>Pregnancy</dt><dd>Progesterone drives deeper breathing → mild respiratory alkalosis is normal (PaCO2 about 28–32) with compensated lower HCO3. Hyperemesis gravidarum → metabolic alkalosis and dehydration.</dd>
<dt>Older adults</dt><dd>Normal PaO2 decreases with age. Weaker kidneys compensate more slowly. Confusion may be the first sign of CO2 retention or hypoxemia.</dd></dl></div>
<table class="tbl"><tr><th>Teaching topic</th><th>Teaching effective</th><th>Needs more teaching</th></tr>
<tr><td>COPD and oxygen</td><td>“I keep my oxygen at the flow rate prescribed, even when I feel short of breath, and call if I’m getting sleepy or confused.”</td><td>“If I’m short of breath, I’ll turn my oxygen up as high as it goes.”</td></tr>
<tr><td>Antacid use</td><td>“I’ll use baking soda only as directed and not every day.”</td><td>“I take baking soda in water several times a day for heartburn.” (metabolic alkalosis risk)</td></tr>
<tr><td>Diabetes sick-day</td><td>“I’ll keep taking my insulin, check my sugar and ketones often, and call if I keep vomiting.”</td><td>“If I can’t eat, I’ll skip my insulin.”</td></tr></table>
<div class="memo">Final check for every ABG — say it in one sentence: “<b>[Fully/Partially/Un]compensated [respiratory/metabolic] [acidosis/alkalosis]</b> (with/without hypoxemia) because ___, so I will ___.” If you can fill both blanks, you have answered the NCLEX question.</div>

${FIG.qc([["Normal pH?","7.35–7.45."],["Normal PaCO2?","35–45 mm Hg (over 45 = acid)."],["Normal HCO3?","22–26 mEq/L (under 22 = acid)."],["Respiratory: pH and CO2 move…?","Opposite directions (ROME)."],["Metabolic: pH and HCO3 move…?","Same direction."],["pH 7.36, CO2 52, HCO3 30?","Fully compensated respiratory acidosis."],["pH 7.25, CO2 30, HCO3 14?","Partially compensated metabolic acidosis."],["pH 7.50, CO2 28, HCO3 24?","Uncompensated respiratory alkalosis."],["pH 7.43, CO2 48, HCO3 32?","Fully compensated metabolic alkalosis."],["CO2 and HCO3 both acid with low pH?","Mixed respiratory + metabolic acidosis."],["Vomiting or NG suction causes?","Metabolic alkalosis."],["Diarrhea causes?","Metabolic acidosis (bicarbonate loss)."],["Opioid overdose causes?","Respiratory acidosis."],["Kussmaul breathing is…?","Lungs compensating for metabolic acidosis."],["K in acidosis?","Tends to rise (K shifts out of cells)."],["Which system compensates faster?","Lungs (minutes); kidneys take hours to days."],["Pressure time after ABG puncture?","At least 5 minutes (10+ if anticoagulated)."],["Allen test checks?","Ulnar collateral circulation before radial puncture."],["Normal SpO2 can hide what?","Rising CO2 (check RR, sedation, EtCO2)."]])}` },

{ id: 'rrpd-diagnostics', cat: 'rrp', full: true, title: 'Diagnostic tests & procedures: before, during, after', quiz: /colonoscopy|bronchoscopy|biopsy|endoscopy|lumbar puncture|thoracentesis|paracentesis|MRI|contrast|EEG|stress test|echocardiogram|cystoscopy|upper GI|cardiac catheterization|24-hour urine|liver biopsy/i, html: `
<p class="callout">Every diagnostic test has a <b>before</b> (prep, consent, safety screening), a <b>during</b> (position, what the client feels) and an <b>after</b> (complication watch). The NCLEX rarely asks how a test is done; it asks <b>which prep step is missing, which finding after the test is dangerous, and what the client must be taught</b>. If you remember one rule per test, make it the <b>main risk</b>: contrast → kidneys and allergy; MRI → metal; scopes → gag reflex and perforation; biopsies and punctures → bleeding (and the organ next door); arterial access → hemorrhage and lost pulses.</p>

<h4>The universal pattern</h4>
<div class="flow"><div><b>1. Verify</b>Order, identity, consent if invasive, allergies, pregnancy status</div><div><b>2. Screen</b>Kidney function, bleeding labs, metal, meds to hold</div><div><b>3. Prepare</b>NPO/bowel prep, void, IV access, baseline vitals and pulses</div><div><b>4. Support during</b>Positioning, coaching, sedation monitoring</div><div><b>5. After</b>Vitals, site, organ-specific complication, return of gag/sensation, teaching</div></div>
<div class="dz"><h4>Consent: what the nurse does and does not do</h4>
<dl><dt>Provider</dt><dd>Explains the procedure, risks, benefits, alternatives, and obtains informed consent.</dd>
<dt>Nurse</dt><dd><b>Witnesses</b> the signature, confirms the client understands and is signing voluntarily, and that the client is competent and not sedated. If the client says “I don’t really know what they’re doing,” the nurse <b>stops and notifies the provider</b> before the procedure.</dd>
<dt>Not needed</dt><dd>Routine noninvasive tests (chest X-ray, ECG, most blood draws) usually rely on general consent.</dd></dl></div>

<h4>Tests with contrast and imaging</h4>
<p><b>Why contrast matters:</b> iodinated contrast (CT, angiography, cardiac cath) is filtered by the kidneys and can injure them, especially when the client is dehydrated or already has kidney disease. Metformin is cleared by the kidneys; if the kidneys are hurt, metformin builds up and can cause lactic acidosis. That is why kidney labs and metformin are checked before contrast.</p>
<table class="tbl"><tr><th>Test</th><th>Before</th><th>After / key point</th></tr>
<tr><td><b>Iodinated contrast</b> (CT, angiography)</td><td>Ask about prior contrast reactions (premedication with steroids and antihistamine may be ordered), <b>creatinine/GFR</b>, hydration, <b>hold metformin</b> per policy (commonly the day of and 48 hrs after when kidney function is reduced), pregnancy check</td><td>Encourage fluids to flush contrast; watch for delayed allergic reaction (hives, wheezing), decreased urine output, rising creatinine. A warm, flushed feeling or metallic taste during injection is expected.</td></tr>
<tr><td><b>MRI</b></td><td>Screen for <b>metal</b>: pacemaker/ICD (unless MRI-conditional), implants, aneurysm clips, cochlear implants, shrapnel, insulin pumps, medication patches with foil; remove jewelry, hairpins, credit cards; claustrophobia (anxiolytic, open MRI); oxygen tanks and IV poles must stay out</td><td>Loud knocking (earplugs), must lie still; gadolinium contrast: caution with severe kidney disease</td></tr>
<tr><td>CT without contrast</td><td>Remove metal from scan area; lie still</td><td>No special care</td></tr>
<tr><td>PET / nuclear scans</td><td>Fasting, glucose control (PET), pregnancy and breastfeeding check</td><td>Fluids to flush tracer; trace radioactivity: brief precautions per policy</td></tr>
<tr><td>Ultrasound (abdominal/pelvic)</td><td>Abdominal: NPO several hours (gallbladder); pelvic: full bladder (drink water, don’t void)</td><td>Noninvasive</td></tr>
<tr><td>Mammogram</td><td>No deodorant, powder or lotion that day (they show as spots)</td><td>Brief discomfort</td></tr>
<tr><td>DEXA (bone density)</td><td>Stop calcium supplements 24 hrs before; no recent barium</td><td>Noninvasive</td></tr></table>
<div class="trap">Common trap: a client reports a <b>shellfish allergy</b> and the answer choice says “cancel the CT.” Shellfish allergy alone does not predict contrast reaction. A <b>previous reaction to contrast</b> is the real red flag. Still report any allergy history so the provider/radiology can decide.</div>

<h4>Endoscopy and GI studies</h4>
<table class="tbl"><tr><th>Test</th><th>Before</th><th>After / key point</th></tr>
<tr><td><b>Colonoscopy</b></td><td><b>Bowel prep</b> (PEG solution) the day before, <b>clear liquids</b> (no red/purple dye), NPO per order, anticoagulants/diabetes meds adjusted per provider</td><td>Moderate sedation: monitor vitals and LOC; cramping and gas expected; report severe pain, rigid abdomen, fever, heavy rectal bleeding (perforation or bleeding after polyp removal)</td></tr>
<tr><td><b>Upper endoscopy (EGD)</b></td><td>NPO 6–8 hrs, consent, remove dentures</td><td><b>Check gag reflex before food/fluids</b>; side-lying until awake; sore throat expected; report sharp chest/abdominal pain, fever, bloody vomit (perforation)</td></tr>
<tr><td>ERCP</td><td>NPO, consent, coag studies</td><td>Gag reflex; watch for <b>pancreatitis</b> (severe abdominal pain, rising lipase), perforation</td></tr>
<tr><td>Upper GI series / barium swallow / barium enema</td><td>NPO; bowel prep for enema</td><td>Barium → <b>chalky white stools</b> for 1–3 days; fluids and laxative to prevent impaction</td></tr>
<tr><td>Capsule endoscopy</td><td>Clear liquids, NPO after midnight</td><td>Avoid MRI until the capsule has passed; report abdominal pain or vomiting</td></tr>
<tr><td>Fecal occult blood / FIT</td><td>Guaiac test: avoid red meat, NSAIDs, vitamin C per instructions; FIT needs no diet change</td><td>Positive = needs colonoscopy</td></tr></table>
<div class="dz"><h4>Bowel prep safety</h4>
<dl><dt>Watch for</dt><dd>Dehydration, dizziness, low potassium, especially in older adults and clients on diuretics. Hold oral medications too close to the prep (they may not absorb) per provider.</dd>
<dt>Effective prep</dt><dd>Stool is clear or pale yellow liquid without solid pieces.</dd>
<dt>Diabetes</dt><dd>Clear liquids with some sugar (apple juice, regular gelatin not red) to prevent hypoglycemia; check glucose more often; insulin doses adjusted per provider.</dd></dl></div>

<h4>Lungs: bronchoscopy, thoracentesis, PFTs</h4>
<table class="tbl"><tr><th>Test</th><th>Before</th><th>After / key point</th></tr>
<tr><td><b>Bronchoscopy</b></td><td>NPO, consent, remove dentures</td><td>NPO until <b>gag reflex returns</b>; watch for laryngospasm/stridor, hemoptysis beyond blood-tinged sputum, pneumothorax; blood-streaked sputum briefly is expected after biopsy</td></tr>
<tr><td><b>Thoracentesis</b></td><td>Consent, coag labs, sit up <b>leaning forward over an overbed table</b> (or side-lying on unaffected side), don’t cough or move during the needle insertion</td><td>Post-procedure chest X-ray (pneumothorax), breath sounds, SpO2, site; usually no more than about 1–1.5 L removed at once (re-expansion pulmonary edema, hypotension)</td></tr>
<tr><td>Pulmonary function tests</td><td>Hold bronchodilators per order; no smoking or heavy meal before</td><td>May feel tired</td></tr>
<tr><td>Sputum culture</td><td>Early morning, before antibiotics, rinse mouth with water (no mouthwash)</td><td>Deep cough, not saliva</td></tr></table>

<h4>Biopsies and punctures</h4>
<table class="tbl"><tr><th>Test</th><th>Before</th><th>After / key point</th></tr>
<tr><td><b>Paracentesis</b></td><td>Consent, <b>void first</b> (avoid bladder puncture), weigh, measure abdominal girth, vitals; sitting upright</td><td>Watch for <b>hypotension/hypovolemia</b> (fluid shifts out of vessels into the abdomen again), site leakage; albumin IV may be given after large volumes; reweigh and remeasure girth</td></tr>
<tr><td><b>Liver biopsy</b></td><td>Check <b>PT/INR, platelets</b> (liver disease → bleeding risk), NPO; during: client exhales and <b>holds breath</b> while the needle is inserted (keeps the diaphragm and liver still)</td><td><b>Right side-lying</b> with a pillow under the costal margin for a few hours (presses the site); vitals frequently; watch for bleeding/shock, pneumothorax (dyspnea), right shoulder pain may signal bleeding</td></tr>
<tr><td>Kidney biopsy</td><td>Coagulation studies, BP control</td><td>Bed rest, pressure on site; check urine for hematuria (gross bleeding = report), vitals for bleeding, flank pain</td></tr>
<tr><td>Bone marrow biopsy</td><td>Posterior iliac crest usually; consent; analgesia/sedation</td><td>Pressure to site, watch for bleeding (often low platelets), mild ache expected</td></tr>
<tr><td><b>Lumbar puncture</b></td><td>Empty bladder; <b>side-lying fetal position</b> (knees to chest, chin down) or sitting bent forward; report signs of <b>increased ICP</b> before the LP (risk of brain herniation)</td><td>Lie flat as ordered; fluids (help prevent post-LP headache); check site for CSF leak or bleeding; neuro checks; headache worse when upright = post-dural puncture headache (fluids, caffeine, possible blood patch)</td></tr></table>
<div class="memo">Memory aid — <b>“Liver lies on its Right side; Lungs Lean forward; Lumbar Like a shrimp.”</b> And for paracentesis: <b>“Pee, weigh, measure”</b> before the needle.</div>

<h4>Heart and vessels</h4>
<table class="tbl"><tr><th>Test</th><th>Before</th><th>After / key point</th></tr>
<tr><td><b>Cardiac catheterization / angiography</b></td><td>Contrast and kidney checks, metformin plan, NPO, allergies, baseline <b>distal pulses</b> (mark them), anticoagulant plan</td><td>Femoral: keep the leg straight and HOB low (about 30° or less) for the ordered time; radial: compression band, wrist straight. Check site, distal pulses, color, temperature, sensation every 15 min at first. Bleeding → <b>firm pressure just above the puncture site</b>, call for help. Back or flank pain + falling BP = <b>retroperitoneal bleed</b>.</td></tr>
<tr><td><b>Exercise / pharmacologic stress test</b></td><td>No caffeine 12–24 hrs (it blocks adenosine/regadenoson), hold beta-blockers if ordered, comfortable shoes, light meal or NPO per order</td><td>Stop the test for chest pain, severe dyspnea, dysrhythmia, drop in BP, dizziness</td></tr>
<tr><td>Echocardiogram (TTE)</td><td>No special prep</td><td>Noninvasive</td></tr>
<tr><td>TEE (transesophageal echo)</td><td>NPO, sedation, remove dentures</td><td>Gag reflex before eating; sore throat</td></tr>
<tr><td>Holter / event monitor</td><td>Keep a diary of symptoms and activities; no bathing/showering with most Holters</td><td>Return device on time</td></tr></table>

<h4>Kidney, neuro and other tests</h4>
<table class="tbl"><tr><th>Test</th><th>Before</th><th>After / key point</th></tr>
<tr><td><b>EEG</b></td><td>Wash hair, no gels/oils; <b>avoid caffeine</b>; sleep deprivation if ordered; antiseizure meds per order (often not held)</td><td>Wash paste out of hair; seizure precautions if sleep-deprived</td></tr>
<tr><td>Cystoscopy</td><td>Consent, fluids</td><td>Pink-tinged urine and burning expected; bright red urine, clots, inability to void or fever → report; encourage fluids</td></tr>
<tr><td>24-hour urine</td><td>Discard first void, start timing</td><td>Save all urine, keep on ice/preservative; restart if any urine is lost</td></tr>
<tr><td>Glucose tolerance test</td><td>Normal carbs for several days before; fasting</td><td>Timed draws; no eating or smoking during</td></tr>
<tr><td>Pap test</td><td>Avoid douching, intercourse, tampons, vaginal meds 24–48 hrs before; schedule when not menstruating</td><td>Slight spotting possible</td></tr>
<tr><td>Skin tests (TB)</td><td>Intradermal injection</td><td>Read in 48–72 hrs; induration (not redness) measured</td></tr></table>

<h4>Moderate (procedural) sedation</h4>
<div class="dz"><h4>Monitoring and recovery</h4>
<dl><dt>Before</dt><dd>NPO status confirmed, allergies, airway assessment, baseline vitals and LOC, IV access, consent signed <b>before</b> sedation is given.</dd>
<dt>During</dt><dd>Continuous SpO2, ECG, BP, RR, capnography; sedation level; reversal agents at bedside (<b>naloxone</b> for opioids, <b>flumazenil</b> for benzodiazepines); suction, oxygen, bag-valve mask.</dd>
<dt>Warning signs</dt><dd>Falling RR, rising EtCO2, snoring (partial obstruction), SpO2 drop, difficult to arouse → stimulate, jaw thrust, oxygen, reversal per order, call for help.</dd>
<dt>Discharge</dt><dd>Back to baseline LOC and vital signs, gag reflex present, able to drink and void as required, responsible adult to drive home; no driving, alcohol, or important decisions/legal documents for 24 hrs.</dd></dl></div>

<h4>Expected vs. report-now after procedures</h4>
<table class="tbl"><tr><th>Procedure</th><th>Expected</th><th>Report now</th></tr>
<tr><td>Colonoscopy</td><td>Gas, mild cramping, small streak of blood after polypectomy</td><td>Rigid, distended abdomen, severe pain, fever, large bloody stools</td></tr>
<tr><td>EGD / bronchoscopy</td><td>Sore throat, hoarseness, absent gag for a short time</td><td>Stridor, sharp chest pain, fever, bloody vomit, subcutaneous emphysema</td></tr>
<tr><td>Cardiac cath (femoral)</td><td>Small soft bruise, warm foot with palpable pulse</td><td>Expanding hematoma, “my leg feels wet,” cool pale foot, absent pulse, back pain with hypotension</td></tr>
<tr><td>Liver biopsy</td><td>Mild site soreness</td><td>HR rising, BP falling, right shoulder pain, dyspnea</td></tr>
<tr><td>Thoracentesis</td><td>Slight site soreness, small cough</td><td>Sudden dyspnea, absent breath sounds on that side, tracheal shift, persistent coughing with frothy sputum</td></tr>
<tr><td>Lumbar puncture</td><td>Mild headache, site soreness</td><td>Clear fluid leaking from site, severe headache with stiff neck/fever, new leg numbness or weakness</td></tr>
<tr><td>Contrast CT</td><td>Warm flush during injection</td><td>Hives, wheezing, throat tightness; urine output falling over the next 1–3 days</td></tr></table>

<h4>Delegation, teaching and special populations</h4>
<div class="dz"><h4>Who does what</h4>
<dl><dt>AP</dt><dd>Help the client with bowel prep fluids, collect routine urine/stool specimens, take vital signs on a <b>stable</b> client after a procedure, report findings (for example “the foot is cool”).</dd>
<dt>LPN/LVN</dt><dd>Reinforce prep teaching, monitor a stable post-procedure client, perform site checks per policy.</dd>
<dt>RN</dt><dd>Initial teaching, witness consent, assess the client before and right after procedures and sedation, decide whether findings are expected, give IV sedation/reversal as allowed by policy.</dd></dl></div>
<table class="tbl"><tr><th>Topic</th><th>Teaching effective</th><th>Needs more teaching</th></tr>
<tr><td>Colonoscopy prep</td><td>“I can have apple juice and clear broth, but no red gelatin.”</td><td>“I can have a milkshake the day before as long as it’s smooth.”</td></tr>
<tr><td>MRI</td><td>“I need to tell them about the clip they put in my brain years ago.”</td><td>“I can wear my nicotine patch during the scan.” (foil-backed patches can burn)</td></tr>
<tr><td>After EGD</td><td>“I won’t eat or drink until my throat feels normal and the nurse checks that I can swallow.”</td><td>“I’ll drink some water right away to soothe my throat.”</td></tr>
<tr><td>After cardiac cath</td><td>“I’ll keep my leg straight and press on the site if I sneeze or cough.”</td><td>“I can sit up straight in bed to eat lunch right after I get back.”</td></tr>
<tr><td>After barium</td><td>“My stool may be white for a couple of days; I’ll drink extra fluids.”</td><td>“White stool means something is wrong with my liver.”</td></tr></table>
<div class="dz"><h4>Special populations</h4>
<dl><dt>Older adults</dt><dd>Bowel prep → dehydration, falls (night-time trips to the bathroom), hypokalemia. Contrast → higher kidney risk. Sedation lasts longer.</dd>
<dt>Children</dt><dd>Explain in simple, honest terms right before the test; let a caregiver stay when possible; use distraction; sedation for MRI in young children; weight-based dosing.</dd>
<dt>Pregnancy</dt><dd>Ask about pregnancy before X-ray, CT and nuclear scans; ultrasound and MRI without gadolinium are preferred when imaging is needed. Lead shielding practices vary by facility.</dd></dl></div>
<div class="trap">Common trap: after a femoral cardiac cath, the client says “my leg feels wet.” Don’t just check vital signs or call first: <b>look at the site</b> (under the blanket) and apply firm pressure above the puncture if bleeding, then call for help.</div>
<div class="trap">Common trap: giving oral fluids after a bronchoscopy because the client is “awake and asking.” Awake does not mean the gag reflex is back. Check it first.</div>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p>Four clients are scheduled for tests. <b>Which needs follow-up before the test?</b> A) Client for EEG who washed her hair this morning. B) Client for MRI with an insulin pump. C) Client for colonoscopy who drank clear broth yesterday. D) Client for a pelvic ultrasound drinking water.</p>' + ans('<b>Answer: B.</b> Insulin pumps must be removed (and a glucose plan made) before an MRI: the magnet can damage the pump or the client. A, C and D are correct prep.')],
 ['Case 2', '<p>A client returns from a liver biopsy. Two hours later: HR 112 (was 84), BP 96/58 (was 128/76), client restless. <b>Priority action?</b></p>' + ans('<b>Answer:</b> Suspect internal bleeding. Keep the client on the right side, check the site, apply oxygen, notify the provider/rapid response immediately, prepare for IV fluids and labs (Hgb, type and crossmatch). Documenting or rechecking vitals in an hour delays care. Rising HR + falling BP after a biopsy = hemorrhage until proven otherwise.')],
 ['Case 3', '<p><b>SATA:</b> Before a CT with iodinated contrast, which findings should the nurse report? A) Creatinine 2.1 mg/dL. B) Takes metformin. C) Hives after a contrast CT 2 years ago. D) Mild seasonal allergies. E) Possible pregnancy. F) Ate breakfast 6 hours ago.</p>' + ans('<b>Answer: A, B, C, E.</b> Kidney impairment and metformin (lactic acidosis risk), prior contrast reaction (premedication may be needed), and pregnancy (radiation). D is not a contraindication. F: NPO time varies; 6 hours often meets prep needs.')],
 ['Case 4', '<p>After a thoracentesis, the client becomes suddenly short of breath; SpO2 drops from 95% to 86%, with absent breath sounds on the procedure side. <b>First action?</b></p>' + ans('<b>Answer:</b> Stay with the client, raise the HOB, give oxygen, and call the provider/rapid response: likely <b>pneumothorax</b>. Expect a chest X-ray and possible chest tube. Do not leave to get supplies first or wait for the routine post-procedure X-ray.')],
 ['Case 5', '<p>A client is 3 hours after a femoral cardiac cath. <b>Which finding is the priority?</b> A) Pedal pulse 2+, foot warm. B) Client reports back pain and BP dropped from 132/80 to 98/60. C) Client asks to use the bathroom. D) Small bruise at the site, soft.</p>' + ans('<b>Answer: B.</b> Back/flank pain with falling BP suggests a <b>retroperitoneal bleed</b>, which may not show at the site. A and D are expected. C needs a bedpan or urinal (leg stays straight) but is not urgent.')],
 ['Case 6', '<p>A client after paracentesis (4 L removed). <b>Which finding shows the procedure achieved its goal without complication?</b> A) Abdominal girth decreased, breathing easier, BP 118/72. B) BP 84/50, HR 120. C) Clear fluid soaking the dressing. D) Weight unchanged.</p>' + ans('<b>Answer: A.</b> Less ascites (girth, easier breathing) with stable BP. B = hypovolemia from fluid shift: report. C = persistent leak: report. D suggests little fluid was removed or it reaccumulated.')],
 ['Case 7', '<p>The nurse is preparing a client for a lumbar puncture. The client has a severe headache, vomiting, and BP 178/52 with HR 52. <b>What should the nurse do?</b></p>' + ans('<b>Answer:</b> Notify the provider before the procedure. Widening pulse pressure, bradycardia and vomiting suggest <b>increased intracranial pressure</b> (Cushing’s triad); removing CSF could cause brain herniation. Imaging is usually done first. Positioning the client for the LP would be wrong.')]
], 'Name the main risk of each test, then decide.')}

${FIG.qc([["Before contrast: which drug to hold?","Metformin (lactic acidosis risk if kidneys are injured)."],["Strongest predictor of a contrast reaction?","A previous contrast reaction (not shellfish alone)."],["MRI: biggest screening concern?","Metal/implanted devices (pacemaker, pump, clips, foil patches)."],["After bronchoscopy/EGD, before drinking?","Check gag reflex."],["After ERCP, watch for?","Pancreatitis (pain, rising lipase) and perforation."],["Before paracentesis?","Void, weigh, measure girth."],["After paracentesis, watch for?","Hypotension (fluid shift)."],["Position after liver biopsy?","Right side-lying."],["Breathing during liver biopsy?","Exhale and hold."],["Position for thoracentesis?","Sitting, leaning forward over a table."],["After thoracentesis, sudden dyspnea?","Suspect pneumothorax: O2, HOB up, call."],["Position for lumbar puncture?","Side-lying fetal position (or sitting bent forward)."],["LP contraindication signs?","Increased ICP."],["Femoral cath: back pain + low BP?","Retroperitoneal bleed."],["Stress test: avoid what?","Caffeine 12–24 hrs."],["EEG prep?","Clean hair, no caffeine."],["After barium?","White stools; fluids and laxative."],["Who witnesses consent?","The nurse; the provider explains and obtains it."]])}` },

{ id: 'rrpd-periop', cat: 'rrp', full: true, title: 'Perioperative care: pre-op, PACU & post-op complications', quiz: /pre-op|preoperative|post-op|postoperative|PACU|NPO|malignant hyperthermia|dehiscence|evisceration|incentive spirometer|spinal anesthesia|laparoscopic|perioperative|paralytic ileus|post-op fever|post-op voiding|wrong-site/i, html: `
<p class="callout">Surgery is a planned injury. Anesthesia depresses breathing and circulation, the incision opens a door for infection and bleeding, and lying still invites clots, atelectasis and ileus. Perioperative nursing is about <b>preventing and catching those complications early</b>. The NCLEX tests: what must be done or reported <b>before</b> surgery (consent, meds, labs, NPO), <b>airway first</b> in the PACU, recognizing post-op complications <b>by their timing</b>, and teaching that prevents them. If a post-op question feels confusing, ask: “<b>What day is it, and what complication fits that day?</b>”</p>

<h4>Pre-operative assessment</h4>
<div class="dz"><h4>History and risk screening</h4>
<dl><dt>History</dt><dd>Bleeding disorders, previous anesthesia problems, personal or <b>family history of malignant hyperthermia</b> (a relative who “had a reaction to anesthesia” or high fever during surgery), sleep apnea (airway risk with opioids), heart and lung disease, diabetes, kidney/liver disease.</dd>
<dt>Allergies</dt><dd>Medications, <b>latex</b> (allergy to bananas, avocado, kiwi, chestnuts can suggest latex sensitivity), tape, antiseptics, iodine. Egg/soy allergy and propofol: follow anesthesia/facility policy.</dd>
<dt>Medications</dt><dd><b>Anticoagulants and antiplatelets</b> (warfarin, DOACs, clopidogrel, aspirin), insulin and oral diabetes drugs, steroids (may need stress dose), MAOIs, <b>herbal supplements</b> that increase bleeding: garlic, ginkgo, ginseng, ginger, vitamin E, fish oil; St. John’s wort (drug interactions); kava and valerian (prolong sedation).</dd>
<dt>Substances</dt><dd>Smoking (lung complications, poor healing), alcohol use (withdrawal 6–96 hrs after the last drink: ask how much and when), opioid use (tolerance).</dd>
<dt>Baseline</dt><dd>Vital signs, weight, SpO2, LOC, skin, mobility; labs: CBC, BMP, coags (PT/INR, aPTT), type and screen, glucose, pregnancy test for those who could be pregnant; ECG and chest X-ray per age/history.</dd></dl></div>
<table class="tbl"><tr><th>Pre-op finding</th><th>Why report</th></tr>
<tr><td>K 3.1 or 5.9 mEq/L</td><td>Dysrhythmias under anesthesia</td></tr>
<tr><td>INR 2.8 (warfarin not stopped)</td><td>Bleeding risk; surgery may be delayed</td></tr>
<tr><td>Platelets 70,000</td><td>Bleeding risk</td></tr>
<tr><td>Temp 101°F, new cough</td><td>Active infection</td></tr>
<tr><td>Glucose 340</td><td>Poor healing and infection risk; needs management</td></tr>
<tr><td>Positive pregnancy test</td><td>Anesthesia and radiation risk</td></tr>
<tr><td>Client ate breakfast</td><td>Aspiration risk; surgery likely delayed</td></tr>
<tr><td>Client says “I don’t really understand what they’re doing”</td><td>Consent is not informed: notify the surgeon before the procedure</td></tr></table>

<h4>Preparing the client</h4>
<div class="dz"><h4>NPO, meds, consent, checklist</h4>
<dl><dt>NPO</dt><dd>Typical guidance: clear liquids up to 2 hrs before, light meal 6 hrs, fatty/fried meal 8 hrs (anesthesia decides). Ordered morning meds (for example beta-blockers) are taken with a sip of water.</dd>
<dt>Meds usually held or adjusted</dt><dd>Anticoagulants (days before, per provider), metformin (day of surgery per policy), some ACE inhibitors/ARBs (per anesthesia), diuretics the morning of surgery. Diabetes: long-acting insulin often reduced (for example, about half to 80% dose) with glucose checks. <b>Beta-blockers are usually continued.</b></dd>
<dt>Consent</dt><dd>The surgeon obtains informed consent; the nurse witnesses and confirms understanding. Signed <b>before</b> any sedating pre-op medication. A minor’s parent/guardian, or a legal health care proxy, signs if the client cannot.</dd>
<dt>Checklist</dt><dd>ID and allergy bands, site marked by the surgeon, H&amp;P and labs on chart, remove jewelry, dentures, hearing aids and glasses (per policy; some go with the client to the holding area), contacts, hairpins, makeup and nail polish/artificial nails (for SpO2 reading and color checks); void before pre-op meds; side rails up and call light in reach after sedation.</dd>
<dt>Skin prep</dt><dd>Antiseptic shower/wipes as ordered; hair removed only if needed, with <b>clippers</b> (not razors) close to the time of surgery.</dd></dl></div>
<div class="dz"><h4>Pre-op teaching (best done before surgery, when anxiety is mild)</h4>
<dl><dt>Incentive spirometer</dt><dd>Sit upright, exhale normally, seal lips around the mouthpiece, <b>inhale slowly and deeply</b>, hold 3–5 seconds, exhale; about <b>10 times per hour while awake</b>.</dd>
<dt>Coughing</dt><dd>Deep breaths, then cough while <b>splinting</b> the incision with a pillow (not usually after eye, brain or some spine surgeries where coughing raises pressure).</dd>
<dt>Legs</dt><dd>Ankle pumps, leg exercises, SCDs, early ambulation.</dd>
<dt>Pain</dt><dd>Pain scale, PCA use (only the client presses the button), ask for medication before pain becomes severe.</dd></dl></div>

<h4>Intra-operative safety</h4>
<div class="dz"><h4>Universal protocol and anesthesia risks</h4>
<dl><dt>Universal protocol</dt><dd>Pre-procedure verification → site marking → <b>time-out</b> right before incision, in which the whole team confirms client, procedure, site, position and equipment. Any team member can stop the procedure if something doesn’t match.</dd>
<dt>Malignant hyperthermia</dt><dd>Inherited muscle reaction to <b>volatile inhaled anesthetics and succinylcholine</b>: muscles become hypermetabolic. Earliest signs = <b>rising end-tidal CO2</b>, unexplained tachycardia, masseter (jaw) rigidity; later = very high temperature, generalized rigidity, hyperkalemia, dysrhythmias, dark urine (rhabdomyolysis). Action: stop the trigger, call for help, <b>dantrolene IV</b>, 100% O2, active cooling, treat K and dysrhythmias, monitor urine output.</dd>
<dt>Positioning</dt><dd>Pad pressure points, avoid nerve stretch (arms not over 90°), keep the client covered (hypothermia). Sterile field and count of sponges, sharps and instruments.</dd>
<dt>Types of anesthesia</dt><dd>General (unconscious, airway managed), regional (spinal/epidural, nerve block), local, and moderate sedation.</dd></dl></div>

<h4>PACU: airway first</h4>
<div class="flow"><div><b>1. Airway</b>Patent? Snoring/stridor? Oral airway until gag returns</div><div><b>2. Breathing</b>RR, depth, SpO2, breath sounds; O2</div><div><b>3. Circulation</b>HR, BP, skin, dressing, drains, bleeding</div><div><b>4. Neuro</b>LOC, movement, sensation (regional block)</div><div><b>5. Comfort</b>Pain, nausea, temperature, urine</div></div>
<div class="dz"><h4>PACU details</h4>
<dl><dt>Positioning</dt><dd>Side-lying or head turned to the side if not fully awake (prevents aspiration). <b>Snoring or stridor = partial obstruction</b>: jaw thrust/chin lift, suction, call for help if not resolved.</dd>
<dt>Monitoring</dt><dd>Vital signs about every 15 minutes, LOC, pain, surgical site/drains, I&amp;O, temperature (hypothermia: warm blankets; shivering raises O2 demand).</dd>
<dt>Spinal/epidural</dt><dd>Watch for <b>hypotension</b> (sympathetic block dilates vessels) and bradycardia; urinary retention; sensation and movement of the legs must return (per the facility’s discharge criteria) before leaving the PACU; headache when upright after spinal (fluids, caffeine, possible blood patch); epidural: report numbness that rises toward the chest or breathing difficulty.</dd>
<dt>Discharge from PACU</dt><dd>Airway protected, stable vitals, awake/oriented or at baseline, pain and nausea controlled, adequate O2 (Aldrete score about 9–10). Ambulatory surgery: responsible adult to drive and stay with the client.</dd></dl></div>
<div class="trap">Common trap: in the PACU the client is hypotensive and the answer choices include “check the dressing” and “ensure a patent airway.” A client with a compromised airway loses every other battle: <b>airway first</b>. But if the airway is clearly fine (talking, SpO2 normal), look for <b>bleeding</b>, including under the client.</div>

<h4>Post-op complications by timing</h4>
<table class="tbl"><tr><th>Complication</th><th>Typical timing</th><th>Signs</th><th>Prevention / action</th></tr>
<tr><td><b>Airway obstruction / hypoventilation</b></td><td>PACU, first hours</td><td>Snoring, stridor, falling SpO2, RR under 10, hard to arouse</td><td>Position, jaw thrust, O2, stop opioid/PCA, naloxone per order</td></tr>
<tr><td><b>Hemorrhage / shock</b></td><td>First 24–48 hrs</td><td>Rising HR, then falling BP, restlessness, pallor, cool clammy skin, urine under 30 mL/hr, saturated dressing (check under the client)</td><td>Direct pressure, notify, IV fluids/blood, labs, keep flat with legs elevated per protocol</td></tr>
<tr><td><b>Atelectasis</b></td><td>24–48 hrs</td><td>Diminished breath sounds at bases, low-grade fever, low SpO2</td><td><b>Incentive spirometer 10×/hr while awake</b>, cough and deep breathe, ambulate</td></tr>
<tr><td>Pneumonia</td><td>Day 3–5</td><td>Fever, productive cough, crackles</td><td>Pulmonary hygiene, mobility, oral care</td></tr>
<tr><td>Urinary retention</td><td>8–12 hrs</td><td>No void in 6–8 hrs, suprapubic distension, discomfort</td><td>Help to void (stand/sit, privacy, running water), bladder scan, straight catheter per order</td></tr>
<tr><td>UTI</td><td>Day 3–5</td><td>Burning, frequency, fever, cloudy urine, new confusion (older adults)</td><td>Remove indwelling catheter early</td></tr>
<tr><td><b>Paralytic ileus</b></td><td>Days 1–4</td><td>Absent bowel sounds, distension, no flatus, nausea/vomiting</td><td>Ambulate, NPO, NG to suction, limit opioids</td></tr>
<tr><td><b>Wound infection</b></td><td>Day 3–7</td><td>Redness, warmth, swelling, purulent drainage, fever, rising WBC</td><td>Asepsis, glucose control, nutrition (protein, vitamin C, zinc), culture</td></tr>
<tr><td><b>DVT / PE</b></td><td>Day 5–10+ (any time)</td><td>Unilateral calf swelling, warmth, pain; PE: sudden dyspnea, chest pain, tachycardia, anxiety</td><td>Early ambulation, SCDs, anticoagulants, hydration, leg exercises; PE → HOB up, O2, rapid response</td></tr>
<tr><td><b>Dehiscence / evisceration</b></td><td>Day 5–8</td><td>“Something gave way,” separation of edges, sudden increase in serosanguineous drainage; evisceration = organs visible</td><td>Evisceration: stay, call for help, cover with <b>sterile saline-moistened dressing</b>, low Fowler’s with knees bent, NPO, vitals, prepare for surgery. Never push organs back.</td></tr></table>
<div class="memo">Post-op fever “5 W’s” by day: <b>Wind</b> (lungs, day 1–2), <b>Water</b> (urine, day 3–5), <b>Wound</b> (day 5–7), <b>Walking</b> (DVT, day 5+), <b>Wonder drugs</b> (drug fever, any time).</div>
<div class="trap">Day 1 post-op: temp 100.2°F and diminished bases. Think <b>atelectasis</b>: increase incentive spirometer use and ambulation. It is too early for a wound infection. A fever <b>over 101°F in the first hours</b>, however, could be malignant hyperthermia or a serious infection: report.</div>

<h4>Expected vs. report-now (post-op)</h4>
<table class="tbl"><tr><th>Area</th><th>Expected</th><th>Report now</th></tr>
<tr><td>Vital signs</td><td>HR slightly up with pain, temp under 100.4°F day 1</td><td>HR climbing steadily, SBP under 90, RR under 10 or over 28, SpO2 under 90%</td></tr>
<tr><td>Incision</td><td>Edges approximated, mild redness along edges, small serosanguineous drainage</td><td>Gaping, purulent drainage, spreading redness, bright red blood soaking dressing</td></tr>
<tr><td>Drains (JP)</td><td>Serosanguineous, decreasing amounts</td><td>Sudden large increase, bright red, or sudden stop with swelling</td></tr>
<tr><td>Urine</td><td>At least 30 mL/hr (0.5 mL/kg/hr)</td><td>Under 30 mL/hr for 2 hrs, no void in 8 hrs</td></tr>
<tr><td>Bowel</td><td>Hypoactive sounds day 1, flatus returning by day 2–3</td><td>Distension with vomiting, no flatus day 4</td></tr>
<tr><td>Pain</td><td>Controlled with ordered meds</td><td>Pain out of proportion, new chest or calf pain, pain on passive stretch under a cast</td></tr>
<tr><td>Mental status</td><td>Drowsy but easy to wake</td><td>New confusion, agitation (hypoxia, bleeding, sepsis, alcohol withdrawal, delirium)</td></tr></table>

<h4>Post-op routine care and medications</h4>
<div class="dz"><h4>Daily care</h4>
<dl><dt>Diet</dt><dd>Advance when bowel sounds/flatus are present and no nausea: clear → full → regular (per surgeon; many protocols advance early).</dd>
<dt>Pain</dt><dd>Multimodal (acetaminophen, NSAIDs if allowed, opioids, nerve blocks); premedicate about 30 minutes before ambulation or painful care; splint when coughing. Assess sedation before each opioid dose: sedation comes <b>before</b> respiratory depression.</dd>
<dt>Ambulation</dt><dd>Dangle first (orthostatic hypotension), assist the first time, gradually increase distance.</dd>
<dt>Laparoscopic surgery</dt><dd>Shoulder pain from CO2 gas irritating the diaphragm (walking, heat, position changes), small incisions, faster recovery.</dd>
<dt>Glucose</dt><dd>Stress raises glucose; keep it controlled to help healing (per protocol targets).</dd></dl></div>
<table class="tbl"><tr><th>Drug</th><th>Use</th><th>Key nursing points</th></tr>
<tr><td>Opioids / PCA</td><td>Pain</td><td>Sedation scale and RR before each dose; continuous SpO2/EtCO2 for high-risk clients (sleep apnea, older adults); only the client pushes the PCA button; naloxone available</td></tr>
<tr><td>Enoxaparin / heparin subcut</td><td>DVT prevention</td><td>Abdomen at least 2 inches from umbilicus, don’t rub, check platelets, watch for bleeding; epidural catheter timing per protocol (spinal hematoma risk)</td></tr>
<tr><td>Ondansetron</td><td>Nausea</td><td>QT prolongation, headache, constipation</td></tr>
<tr><td>Stool softeners/laxatives</td><td>Opioid constipation</td><td>Fluids, fiber, activity</td></tr>
<tr><td>Antibiotics</td><td>Prophylaxis</td><td>Usually within 60 min before incision and stopped within 24 hrs after (per protocol)</td></tr>
<tr><td>Dantrolene</td><td>Malignant hyperthermia</td><td>IV; monitor muscle weakness, liver function</td></tr></table>

<h4>Delegation and teaching</h4>
<div class="dz"><h4>Who can do what</h4>
<dl><dt>AP</dt><dd>Vital signs on stable post-op clients, ambulation of stable clients, I&amp;O measurement, reminding to use the incentive spirometer, applying SCDs, helping to void. Report changes.</dd>
<dt>LPN/LVN</dt><dd>Stable post-op care, routine meds including subcut anticoagulant, dressing changes on uncomplicated wounds, reinforce teaching.</dd>
<dt>RN</dt><dd>PACU and fresh post-op assessment, first assessment after transfer from PACU, unstable clients, initial teaching, PCA setup and titration, evisceration response, discharge teaching.</dd></dl></div>
<table class="tbl"><tr><th>Topic</th><th>Teaching effective</th><th>Needs more teaching</th></tr>
<tr><td>Incentive spirometer</td><td>“I breathe in slowly and deeply and hold it, about 10 times every hour while I’m awake.”</td><td>“I blow out into it as hard as I can.”</td></tr>
<tr><td>Preventing clots</td><td>“I’ll pump my ankles and walk in the hall several times a day.”</td><td>“I’ll keep a pillow under my knees all day so I’m comfortable.”</td></tr>
<tr><td>PCA</td><td>“Only I should press the button.”</td><td>“My husband can push the button for me when I’m asleep.”</td></tr>
<tr><td>Incision at home</td><td>“I’ll call for redness that spreads, pus, or a fever over 100.4°F.”</td><td>“I’ll put a little lotion on the incision so it heals faster.”</td></tr>
<tr><td>Laparoscopy</td><td>“Shoulder pain from the gas should get better if I walk around.”</td><td>“Shoulder pain means I’m having a heart attack, so I won’t walk.” (needs clarity: gas pain is expected; but new chest pain or dyspnea is reported)</td></tr></table>

<h4>Special populations</h4>
<div class="dz"><h4>Older adults, children, pregnancy, obesity</h4>
<dl><dt>Older adults</dt><dd>Higher risk of delirium (reorient, glasses/hearing aids back on, sleep, avoid anticholinergics and benzodiazepines), slower drug clearance, hypothermia, pressure injuries, dehydration, falls. Fever may be blunted; confusion may be the first sign of infection.</dd>
<dt>Children</dt><dd>Allow comfort items and a caregiver until anesthesia; NPO is weight/age-specific; dehydration and hypothermia develop faster; pain scales by age (FLACC, FACES).</dd>
<dt>Pregnancy</dt><dd>Left lateral tilt to avoid aortocaval compression; fetal monitoring per obstetrics; aspiration risk higher.</dd>
<dt>Obesity / sleep apnea</dt><dd>Higher risk of airway obstruction, atelectasis, wound dehiscence, DVT; bring their CPAP; HOB up; cautious opioids with continuous monitoring.</dd></dl></div>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p>Pre-op checklist for a client having a hip replacement this morning. <b>Which finding should the nurse report to the surgeon before the client goes to the OR?</b> A) Client took metoprolol with a sip of water. B) Client takes ginkgo daily and took it this morning. C) Client voided 30 minutes ago. D) Client removed dentures.</p>' + ans('<b>Answer: B.</b> Ginkgo increases bleeding risk; the surgeon and anesthesia need to know. A: beta-blockers are usually continued. C and D are correct prep.')],
 ['Case 2', '<p>In the PACU, a client who had general anesthesia is snoring loudly, SpO2 dropping from 96% to 89%. <b>First action?</b></p>' + ans('<b>Answer:</b> Open the airway: <b>jaw thrust/head tilt-chin lift</b>, then oxygen and suction if needed. Snoring means the tongue or soft tissue is partially blocking the airway. Calling anesthesia comes after you open the airway if it does not resolve. Documenting or giving naloxone first is wrong.')],
 ['Case 3', '<p>Post-op day 6 after abdominal surgery, the client says, “I felt something pop when I coughed.” The nurse sees loops of bowel through the incision. <b>SATA:</b> A) Cover with sterile saline-moistened dressing. B) Place in low Fowler’s with knees bent. C) Gently push the bowel back in. D) Stay with the client and call for help. E) Keep NPO. F) Give a glass of water to calm the client.</p>' + ans('<b>Answer: A, B, D, E.</b> Evisceration is a surgical emergency. Moist sterile covering keeps the organs alive, knees bent reduces tension on the abdomen, NPO prepares for surgery. C causes injury and infection. F is wrong: the client needs to be NPO.')],
 ['Case 4', '<p><b>Who first?</b> A) Post-op day 1: temp 100.0°F, diminished breath sounds at bases. B) Post-op day 2: no void for 9 hours, bladder distended. C) Post-op day 3: sudden dyspnea, HR 122, anxious. D) Post-op day 1: hypoactive bowel sounds.</p>' + ans('<b>Answer: C.</b> Sudden dyspnea with tachycardia and anxiety = possible pulmonary embolism. B is next (needs bladder scan and catheter per order). A is atelectasis: increase IS and ambulation. D is expected.')],
 ['Case 5', '<p>During surgery, the client’s end-tidal CO2 rises sharply, HR is 140, and the jaw is rigid. <b>Which medication should the nurse prepare?</b></p>' + ans('<b>Answer: Dantrolene IV.</b> These are early signs of malignant hyperthermia. Stop the triggering agent, 100% O2, cooling, treat hyperkalemia and dysrhythmias. Acetaminophen does not treat MH (the heat is from muscle metabolism, not the brain’s set point).')],
 ['Case 6', '<p>A client returned from surgery 4 hours ago. HR 88 → 104 → 118 over 2 hours; BP 126/78 → 108/70; dressing dry. <b>Best next action?</b></p>' + ans('<b>Answer:</b> Check <b>under the client</b> and around drains for hidden bleeding, check skin, LOC and urine output, then notify the surgeon with the trend (SBAR). Rising HR is often the first sign of hemorrhage; BP drops later. A dry dressing on top does not rule out bleeding.')],
 ['Case 7', '<p>A client after spinal anesthesia has BP 84/50 in the PACU. <b>Most appropriate action?</b></p>' + ans('<b>Answer:</b> Recognize expected-but-dangerous vasodilation from sympathetic block. Notify anesthesia, increase IV fluids as ordered, keep the client flat/legs elevated per protocol, monitor HR (bradycardia), prepare a vasopressor per order. Sitting the client up would worsen the hypotension.')],
 ['Case 8', '<p>Which statement shows a client understands discharge teaching after an appendectomy? A) “I’ll lift my 30-lb toddler as long as I bend my knees.” B) “I’ll walk several times a day and call if I have a fever over 100.4°F.” C) “I’ll stop the stool softener because I’m on pain pills.” D) “I can soak in a hot tub tomorrow.”</p>' + ans('<b>Answer: B.</b> Walking prevents clots and pneumonia; fever reporting catches infection. A: lifting limits apply (often under 10 lb for a period per surgeon). C: opioids cause constipation, so the softener is important. D: no soaking until the surgeon allows.')]
], 'Ask “what post-op day is it?” before deciding.')}

${FIG.qc([["Herbals to stop before surgery?","Garlic, ginkgo, ginseng, ginger, vitamin E, fish oil (bleeding)."],["Who obtains informed consent?","The surgeon; the nurse witnesses and confirms understanding."],["Consent signed before or after pre-op sedation?","Before."],["Usually continued on surgery morning?","Beta-blockers (sip of water)."],["Hair removal method?","Clippers, close to surgery time."],["Earliest sign of malignant hyperthermia?","Rising end-tidal CO2 (plus tachycardia, jaw rigidity)."],["Malignant hyperthermia drug?","Dantrolene."],["PACU snoring?","Partial airway obstruction: jaw thrust."],["Spinal anesthesia: watch for?","Hypotension, bradycardia, urinary retention."],["First sign of post-op bleeding?","Rising heart rate (BP falls later)."],["Day 1–2 low fever, diminished bases?","Atelectasis: IS, ambulate."],["Incentive spirometer frequency?","About 10 times per hour while awake."],["Day 5–8 “something gave way”?","Dehiscence/evisceration."],["Evisceration: cover with?","Sterile saline-moistened dressing; low Fowler’s, knees bent."],["No void in 8 hours?","Bladder scan, catheter per order."],["Laparoscopy shoulder pain?","CO2 gas: walk, heat."],["Minimum urine output?","30 mL/hr (0.5 mL/kg/hr)."],["Post-op fever 5 W’s?","Wind, Water, Wound, Walking, Wonder drugs."]])}` },

{ id: 'rrpd-vitals', cat: 'rrp', full: true, title: 'Vital signs, physical assessment, neuro checks & monitoring', quiz: /vital signs|orthostatic|pulse pressure|MAP|temperature route|capillary refill|neuro checks|early warning|pulse oximetry|telemetry|intake and output|early hypovolemia|hypothermia|blood glucose monitoring/i, html: `
<p class="callout">Vital signs and focused assessment are how a nurse <b>notices</b> that a client is getting worse, usually hours before a crisis. The NCLEX tests this in three ways: (1) <b>technique</b> (right cuff, right route, right site), (2) <b>interpretation</b> (is this number expected for this client, age and condition?), and (3) <b>trends and action</b> (what changed, what does it mean, what do I do first?). A single number rarely decides a question; the <b>trend and the context</b> do. A heart rate of 110 is expected in a toddler, concerning in a post-op adult, and an early sign of bleeding if it was 80 two hours ago.</p>

<h4>Why vital signs change</h4>
<p>The body defends blood flow to the brain and heart. When something goes wrong (bleeding, infection, low oxygen), the body first <b>compensates</b>: the heart beats faster, breathing speeds up, vessels in the skin and gut squeeze (cool, pale skin, less urine). Blood pressure stays normal while compensation works. <b>BP drops late</b>, when compensation is failing. That is why rising RR, rising HR, restlessness and falling urine output are the early warnings.</p>
<div class="flow"><div><b>1. Early</b>RR ↑, HR ↑, restless/anxious, urine ↓, cool skin</div><div><b>2. Compensating</b>Narrow pulse pressure, cap refill slow, thirst</div><div><b>3. Late</b>BP ↓, confusion, mottled skin, urine under 30 mL/hr</div><div><b>4. Failing</b>Bradycardia, unresponsive, arrest</div></div>
<div class="memo">Memory aid — <b>“Breathing and beats go up first; blood pressure falls last.”</b> Respiratory rate is often the <b>first vital sign to change</b> and the one most often counted wrong.</div>

<h4>Normal values by age</h4>
<table class="tbl"><tr><th>Age</th><th>Heart rate</th><th>Respirations</th><th>BP (systolic, approx.)</th></tr>
<tr><td>Newborn</td><td>110–160 (apical)</td><td>30–60</td><td>60–80</td></tr>
<tr><td>Infant (1–12 mo)</td><td>100–160</td><td>30–53</td><td>70–100</td></tr>
<tr><td>Toddler (1–3 yr)</td><td>90–150</td><td>22–37</td><td>80–110</td></tr>
<tr><td>Preschool (3–5)</td><td>80–140</td><td>20–28</td><td>85–115</td></tr>
<tr><td>School-age (6–12)</td><td>70–120</td><td>18–25</td><td>95–120</td></tr>
<tr><td>Adolescent/adult</td><td>60–100</td><td>12–20</td><td>Under 120/80</td></tr></table>
<div class="dz"><h4>Adult BP categories and other key numbers</h4>
<dl><dt>BP categories (ACC/AHA)</dt><dd>Normal under 120/80; elevated 120–129/under 80; stage 1 130–139 or 80–89; stage 2 140+/90+; severe (crisis) over 180/120 → check for organ damage (headache, vision changes, chest pain, confusion).</dd>
<dt>MAP</dt><dd>Mean arterial pressure = (SBP + 2 × DBP) ÷ 3. Normal about 70–100; <b>65 or higher</b> is the usual minimum to perfuse organs (sepsis target). Example: 90/60 → (90 + 120) ÷ 3 = 70.</dd>
<dt>Pulse pressure</dt><dd>SBP − DBP, normal about 30–50 (about 40). <b>Widening</b> (180/50) = increased ICP (Cushing’s triad with bradycardia and irregular breathing), aortic regurgitation. <b>Narrowing</b> (90/78) = shock, cardiac tamponade, heart failure.</dd>
<dt>SpO2</dt><dd>95–100% normal; COPD target often 88–92%; under 90% = act.</dd>
<dt>Urine output</dt><dd>At least 30 mL/hr or 0.5 mL/kg/hr in adults; about 1 mL/kg/hr in children.</dd></dl></div>

<h4>Taking vital signs correctly</h4>
<div class="dz"><h4>Technique by vital sign</h4>
<dl><dt>Temperature</dt><dd>Normal about 97.8–99.1°F (36.5–37.3°C) orally. Rectal ≈ 1°F higher; axillary ≈ 1°F lower; temporal artery and tympanic are quick screens. <b>No rectal temps</b>: neutropenia, low platelets, rectal surgery, diarrhea, newborns (perforation risk; axillary used). <b>No oral</b>: unconscious, seizures, mouth surgery, young children, mouth breathers on high-flow O2; wait 15–30 min after hot/cold drinks or smoking. Fever = 100.4°F (38°C) or higher.</dd>
<dt>Pulse</dt><dd>Radial for routine checks for 30 sec × 2 if regular; <b>apical for a full minute</b>: before digoxin, irregular rhythms, infants and children under 2. <b>Pulse deficit</b> = apical − radial (two nurses at the same time; common in atrial fibrillation: some beats are too weak to reach the wrist).</dd>
<dt>Respirations</dt><dd>Count without telling the client (people change their breathing when watched), a full minute if irregular; note depth, effort, accessory muscles, ability to speak in sentences.</dd>
<dt>Blood pressure</dt><dd>Client seated, feet flat, back supported, arm at heart level, rested 5 min. Cuff bladder covers about 80% of the arm circumference. Cuff <b>too small = falsely high</b>; too large = falsely low. Arm below heart level = falsely high. Do not use an arm with an AV fistula/graft, on the side of a mastectomy with lymph node removal, with an IV or PICC, or injury.</dd>
<dt>Orthostatic BP</dt><dd>Lying 5 min → stand 1–3 min: positive if SBP drops 20+ or DBP drops 10+ or HR rises 20+, or symptoms (dizzy). Causes: dehydration, bleeding, antihypertensives, prolonged bed rest. Safety: have the client sit at the edge first, stay with them, stop if dizzy.</dd>
<dt>Pain</dt><dd>Assessed with each set of vitals using an appropriate scale (numeric, FACES, FLACC for young children, PAINAD for advanced dementia). Reassess after interventions (often 30–60 min after oral, 15–30 min after IV).</dd>
<dt>Pulse oximetry</dt><dd>Warm, well-perfused site; remove dark polish or use earlobe/forehead; check the waveform; falsely high in carbon monoxide poisoning; may overestimate in darker skin; motion and cold give poor readings.</dd></dl></div>
<div class="trap">Common trap: a BP of 168/96 taken with a small cuff on a large arm. <b>Recheck with the correct cuff</b> before calling the provider or giving an as-needed antihypertensive.</div>

<h4>Focused physical assessment</h4>
<div class="dz"><h4>Head-to-toe essentials</h4>
<dl><dt>Order for abdomen</dt><dd><b>Inspect → auscultate → percuss → palpate</b> (palpation can change bowel sounds). Listen up to 5 min in a quadrant before calling sounds absent. Don’t palpate a pulsating mass (aneurysm) or a suspected Wilms tumor in a child.</dd>
<dt>Lungs</dt><dd>Normal vesicular sounds. <b>Crackles</b> = fluid (popping, inspiration; HF, pneumonia, atelectasis). <b>Wheezes</b> = narrowed airways (musical, often expiration; asthma, COPD). <b>Rhonchi</b> = secretions in large airways (low, snoring; clear with cough). <b>Stridor</b> = upper airway obstruction (high-pitched inspiratory) → emergency. Pleural friction rub = grating, painful breathing. Absent sounds on one side = pneumothorax, large effusion, mainstem intubation.</dd>
<dt>Heart</dt><dd>S1 (“lub”) mitral/tricuspid closing; S2 (“dub”) aortic/pulmonic closing. S3 = fluid overload/HF (normal in children and pregnancy); S4 = stiff ventricle (hypertension). Apical pulse: 5th intercostal space, midclavicular line. Murmur = turbulent flow; new murmur with fever → endocarditis.</dd>
<dt>Pulses</dt><dd>0 absent, 1+ weak, 2+ normal, 3+ full, 4+ bounding. Doppler if not palpable; mark the spot. Compare both sides.</dd>
<dt>Edema</dt><dd>Pitting 1+ (2 mm) to 4+ (8 mm). Weight is more sensitive than edema for fluid: 1 kg (2.2 lb) ≈ 1 L of fluid.</dd>
<dt>Capillary refill</dt><dd>Under 2–3 seconds.</dd>
<dt>Skin turgor</dt><dd>Sternum or forearm; unreliable on hands of older adults (lost elasticity).</dd>
<dt>Pupils</dt><dd>PERRLA; size, equality, reaction. <b>Pinpoint</b> = opioids, pontine damage. <b>Fixed and dilated</b> = herniation, anoxia. One pupil newly dilated and sluggish = increased ICP on that side (oculomotor nerve compression).</dd></dl></div>

<h4>Neuro checks and LOC</h4>
<div class="dz"><h4>What a neuro check includes</h4>
<dl><dt>Components</dt><dd><b>LOC/orientation (most sensitive early indicator)</b>, Glasgow Coma Scale, pupils, motor strength (hand grips, foot pushes, drift), sensation, speech, vital signs.</dd>
<dt>GCS</dt><dd>Eye opening (1–4) + verbal (1–5) + motor (1–6) = 3 to 15. <b>8 or less = severe</b> (“less than 8, intubate”); a drop of 2 or more points = report immediately.</dd>
<dt>Late signs of rising ICP</dt><dd>Cushing’s triad: rising SBP with widening pulse pressure, bradycardia, irregular respirations; fixed dilated pupil; posturing (decorticate = flexion toward the core; decerebrate = extension, worse).</dd>
<dt>Frequency</dt><dd>Per order/protocol (for example, every 15 min during and after thrombolytics; every 1–4 hrs otherwise). Report any decline from the last check.</dd></dl></div>

<h4>Monitoring: telemetry, I&amp;O, glucose, early warning</h4>
<div class="dz"><h4>Telemetry and alarms</h4>
<dl><dt>Leads</dt><dd>White on the right, “smoke over fire” (black above red) on the left, green below on the right. Clean, dry skin; change electrodes per policy.</dd>
<dt>Alarms</dt><dd><b>Assess the client, not the monitor</b>: an asystole alarm on a talking client = lead off. Never silence or turn off alarms permanently; set limits to the client; alarm fatigue is a safety hazard.</dd></dl></div>
<div class="dz"><h4>Intake and output</h4>
<dl><dt>Intake</dt><dd>Oral fluids, ice chips (count as about half their volume), IV fluids, tube feedings and flushes, blood products, irrigations not returned.</dd>
<dt>Output</dt><dd>Urine, emesis, liquid stool, drains, NG output, wound drainage. Measure at the same times; compare 8–24 hr totals.</dd>
<dt>Daily weight</dt><dd>Same time (morning before breakfast, after voiding), same scale, same clothing. Gain over 2–3 lb (1 kg) in a day or 5 lb in a week in HF = report.</dd></dl></div>
<div class="dz"><h4>Blood glucose monitoring</h4>
<dl><dt>Technique</dt><dd>Wash hands with warm water (warms fingers; alcohol residue or sugar on skin alters the result), use the side of the fingertip, wipe away the first drop if the device instructions require, check meter quality control, typically before meals and at bedtime.</dd>
<dt>Hypoglycemia (under 70)</dt><dd>Rule of 15: give 15 g fast carbohydrate if the client can swallow (4 oz juice, glucose tablets), recheck in 15 min, repeat if still under 70, then a snack/meal. Unconscious: IV dextrose or glucagon per order; nothing by mouth.</dd></dl></div>
<div class="dz"><h4>Early warning scores and rapid response</h4>
<dl><dt>Early warning scores</dt><dd>Combine RR, SpO2, HR, BP, temperature and LOC (sometimes urine output). A rising score triggers escalation per protocol.</dd>
<dt>Typical rapid response triggers</dt><dd>HR under 40 or over 130, SBP under 90, RR under 8 or over 28, SpO2 under 90% despite O2, acute change in LOC, urine output under 50 mL in 4 hrs, seizure, new chest pain, and <b>staff worried about the client</b>.</dd></dl></div>

<h4>Expected vs. report-now</h4>
<table class="tbl"><tr><th>Finding</th><th>Expected / acceptable</th><th>Report now</th></tr>
<tr><td>Heart rate</td><td>Newborn 140; trained athlete 52 at rest</td><td>Post-op adult climbing 84 → 104 → 118; adult under 50 with dizziness</td></tr>
<tr><td>Respirations</td><td>Toddler 30 at rest</td><td>Adult RR 28+ or under 10; sedated client with RR 8</td></tr>
<tr><td>Blood pressure</td><td>Older adult 136/78 at baseline</td><td>SBP under 90 or MAP under 65; over 180/120 with headache or vision change; widening pulse pressure with slowing HR</td></tr>
<tr><td>Temperature</td><td>Older adult 97.2°F</td><td>Neutropenic client 100.4°F; older adult new confusion with 99.8°F (blunted fever response)</td></tr>
<tr><td>SpO2</td><td>COPD client 89–91%</td><td>Any client under 90% with distress; post-op client 91% falling</td></tr>
<tr><td>Neuro</td><td>GCS 15 stable; pupils 3 mm reactive</td><td>GCS 14 → 11; new unilateral dilated pupil; new slurred speech</td></tr>
<tr><td>Urine</td><td>40 mL/hr</td><td>Under 30 mL/hr for 2 hrs</td></tr></table>

<h4>Delegation, safety and teaching</h4>
<div class="dz"><h4>Who can do what</h4>
<dl><dt>AP</dt><dd>Vital signs, weights, I&amp;O, fingerstick glucose (if trained), pulse oximetry on <b>stable</b> clients; report values outside parameters the RN gives (“tell me if SBP is under 100 or HR over 110”).</dd>
<dt>LPN/LVN</dt><dd>Data collection and focused reassessment on stable clients, neuro checks on stable clients per facility policy.</dd>
<dt>RN</dt><dd>Interpreting data, initial and admission assessments, assessments of unstable clients or after a change, deciding to escalate, orthostatic checks on a client at high fall risk (per policy), teaching.</dd></dl></div>
<div class="trap">Common trap: the AP reports “BP 88/50.” The answer is not “ask the AP to recheck in an hour.” The <b>RN goes to assess</b> the client (LOC, HR, skin, bleeding, urine) and escalates.</div>
<table class="tbl"><tr><th>Topic</th><th>Teaching effective</th><th>Needs more teaching</th></tr>
<tr><td>Home BP</td><td>“I sit quietly for 5 minutes with my arm on the table at heart level before I check.”</td><td>“I take it right after my morning coffee and walk, so I don’t forget.”</td></tr>
<tr><td>Daily weight (HF)</td><td>“I weigh myself every morning after I urinate, before breakfast.”</td><td>“I weigh myself whenever I feel puffy.”</td></tr>
<tr><td>Orthostatic safety</td><td>“I’ll sit on the side of the bed for a minute before standing.”</td><td>“I’ll jump up quickly so I don’t get dizzy.”</td></tr>
<tr><td>Digoxin pulse</td><td>“I count my pulse for a full minute and call if it’s under 60.”</td><td>“I count for 10 seconds and multiply by 6.”</td></tr>
<tr><td>Glucose testing</td><td>“I wash my hands with warm water before I check my sugar.”</td><td>“I test right after eating an orange without washing.”</td></tr></table>

<h4>Special populations</h4>
<div class="dz"><h4>Children, older adults, pregnancy</h4>
<dl><dt>Children</dt><dd>Count respirations and apical pulse first, while the child is calm; then the more upsetting checks (temperature, BP). Children keep BP normal until late: <b>hypotension in a child is a very late, ominous sign</b>; tachycardia and slow cap refill come first. Bradycardia in an infant usually means hypoxia.</dd>
<dt>Older adults</dt><dd>Lower baseline temperature and blunted fever; atypical signs (confusion, falls, loss of appetite instead of fever or pain); orthostatic hypotension more common; beta-blockers can hide tachycardia.</dd>
<dt>Pregnancy</dt><dd>HR rises 10–15 bpm; BP drops slightly in the 2nd trimester; RR slightly up; supine hypotension (turn to left side). BP 140/90 or higher after 20 weeks = evaluate for preeclampsia.</dd></dl></div>
<div class="trap">Common trap: “BP is normal, so the client is not in shock.” In young adults and children, BP holds until late. A rising HR and RR, restlessness and falling urine output are the early cues.</div>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p>Post-op client vital signs: 0800 HR 82, BP 128/76, RR 16. 1000 HR 98, BP 124/80, RR 20. 1200 HR 114, BP 118/84, RR 24, restless. <b>What is happening and what should the nurse do?</b></p>' + ans('<b>Answer:</b> Early compensated shock (likely bleeding): HR and RR climbing, pulse pressure narrowing (52 → 34), restlessness, BP still “normal.” Assess the client (dressing, under the client, drains, skin, urine output, SpO2), then notify the surgeon/rapid response with the trend. Waiting until BP falls is too late.')],
 ['Case 2', '<p>A client with a head injury: BP 120/80 → 172/48, HR 88 → 54, irregular breathing. <b>Priority interpretation?</b></p>' + ans('<b>Answer:</b> Cushing’s triad (widening pulse pressure 40 → 124, bradycardia, irregular respirations) = rising ICP with possible herniation. Emergency: notify immediately/rapid response, HOB 30° with head midline, prepare for interventions (osmotic therapy, imaging). Do not give an antihypertensive as the main fix.')],
 ['Case 3', '<p><b>Which client should the nurse see first?</b> A) 2-year-old, HR 120, RR 28, playing. B) Adult with COPD, SpO2 90%, at baseline. C) Adult post-op with PCA, RR 9, difficult to arouse. D) Older adult, temp 97.4°F, BP 142/86.</p>' + ans('<b>Answer: C.</b> Opioid-induced respiratory depression: stop the PCA, stimulate, airway, oxygen, naloxone per order. A is normal for a toddler. B is expected for COPD. D is acceptable.')],
 ['Case 4', '<p><b>SATA:</b> Which actions give an accurate BP reading? A) Arm supported at heart level. B) Cuff bladder covering about 80% of the arm. C) Client talks to distract from discomfort. D) Legs crossed for comfort. E) Rest 5 minutes before the reading. F) Use the arm without the AV fistula.</p>' + ans('<b>Answer: A, B, E, F.</b> Talking (C) and crossed legs (D) raise BP readings. The fistula arm must not be used (it can damage the access).')],
 ['Case 5', '<p>The telemetry monitor shows a flat line; the client is sitting up talking. <b>First action?</b></p>' + ans('<b>Answer:</b> Assess the client and check the leads: a talking client is not in asystole. Reattach the lead and confirm the rhythm. Starting CPR or calling a code on a responsive client is wrong. Always look at the client first.')],
 ['Case 6', '<p>An AP reports orthostatic vital signs: lying BP 128/80 HR 78; standing BP 102/70 HR 104, client dizzy. <b>Best response?</b></p>' + ans('<b>Answer:</b> Positive orthostatic hypotension (SBP drop 26, HR rise 26, symptoms). Help the client back to bed, keep fall precautions, assess for causes (dehydration, bleeding, new antihypertensive), and notify. The RN, not the AP, interprets and decides.')],
 ['Case 7', '<p>A neuro check at 1400 showed GCS 14. At 1500 the client opens eyes only to pain, speaks inappropriate words, and withdraws from pain. <b>GCS and action?</b></p>' + ans('<b>Answer:</b> Eye 2 + verbal 3 + motor 4 = <b>9</b>, a drop of 5 points. Notify the provider immediately/rapid response, protect the airway, check pupils and glucose, prepare for imaging. A drop of 2 or more points is significant.')]
], 'Decide first, then compare with the answer and the trend.')}

${FIG.qc([["First vital sign to change in deterioration?","Respiratory rate."],["BP in early shock?","Often normal: BP falls late."],["MAP formula?","(SBP + 2 × DBP) ÷ 3; goal 65+."],["Widening pulse pressure + bradycardia?","Increased ICP (Cushing’s triad)."],["Narrowing pulse pressure?","Shock, tamponade."],["Cuff too small?","Falsely high BP."],["Positive orthostatic?","SBP drop 20+, DBP 10+, or HR up 20+, or symptoms."],["When to take an apical pulse for 1 minute?","Before digoxin, irregular rhythm, children under 2."],["Pulse deficit?","Apical minus radial (two nurses, same time)."],["No rectal temperature when?","Neutropenia, low platelets, rectal surgery, newborns."],["Abdominal assessment order?","Inspect, auscultate, percuss, palpate."],["Stridor means?","Upper airway obstruction: emergency."],["Most sensitive neuro indicator?","Level of consciousness."],["GCS 8 or less?","Severe: protect the airway."],["Flat line on a talking client?","Check leads: assess the client first."],["1 kg weight gain ≈ ?","1 L of retained fluid."],["Minimum adult urine output?","30 mL/hr (0.5 mL/kg/hr)."],["Hypotension in a child is…?","A late, ominous sign."]])}` },

{ id: 'rrpd-lines', cat: 'rrp', full: true, title: 'IV therapy, central lines, tubes, drains & tracheostomy', quiz: /\bIV\b|infiltration|phlebitis|central line|air embolism|restarting|\bNG\b|chest tube|tracheostomy|wound drain|blood transfusion|dialysis access|suction/i, html: `
<p class="callout">Every tube or line is a <b>door into the body</b>. Each one can let in infection or air, can leak, block, kink or come out, and can injure the tissue around it. NCLEX questions on lines and tubes ask you to <b>tell a normal finding from a complication</b> (infiltration vs. phlebitis, tidaling vs. continuous bubbling), to pick the <b>first action</b> when something goes wrong (air embolism, dislodged chest tube, decannulated trach), and to choose the <b>correct technique</b> (flush syringe size, NG placement check, suction time). For each device, learn three things: <b>how to tell it is working, the most dangerous complication, and the first action for that complication.</b></p>

<h4>Peripheral IV therapy</h4>
<div class="dz"><h4>Starting and maintaining peripheral IVs</h4>
<dl><dt>Site</dt><dd>Start <b>distal</b> and move proximal (a later IV can go above an old site, not below it); non-dominant arm; avoid joints, the arm on the side of a mastectomy with lymph node removal, an arm with an AV fistula/graft, injured, infected or edematous areas; avoid legs in adults (DVT risk).</dd>
<dt>Gauge</dt><dd>18–20 G for blood and rapid fluids (16–18 G for trauma/rapid volume); 22–24 G for small fragile veins, children and older adults.</dd>
<dt>Infection prevention</dt><dd>Hand hygiene, chlorhexidine prep allowed to dry fully, sterile transparent dressing, label, scrub the hub before every access (about 15 sec), assess the site at least every shift (more often for infusions of irritants and in children). Replace the catheter when clinically indicated, per policy.</dd>
<dt>Pumps</dt><dd>Use a pump for high-alert meds (heparin, insulin, potassium, opioid infusions); independent double-check per policy.</dd></dl></div>
<table class="tbl"><tr><th>Peripheral IV complication</th><th>Signs</th><th>Action</th></tr>
<tr><td><b>Infiltration</b> (non-vesicant fluid leaks into tissue)</td><td><b>Cool</b>, pale, swollen, taut skin, slow/stopped flow, discomfort</td><td>Stop infusion, remove catheter, <b>elevate</b>, warm or cold compress per policy/fluid, restart in the <b>other arm</b> or above the site, document size</td></tr>
<tr><td><b>Extravasation</b> (vesicant leaks: some chemotherapy, vasopressors, calcium, potassium in high concentration)</td><td>Pain, burning, redness, blistering, tissue damage</td><td>Stop, <b>leave the catheter in</b> to aspirate per protocol, notify, antidote per protocol, mark and photograph per policy, remove</td></tr>
<tr><td><b>Phlebitis</b></td><td><b>Warm</b>, red, tender along the vein, red streak, cord-like vein</td><td>Remove catheter, <b>warm compress</b>, elevate, restart in the other arm</td></tr>
<tr><td>Local infection</td><td>Redness, swelling, purulent drainage, fever</td><td>Remove, culture site/tip per order, notify</td></tr>
<tr><td>Fluid overload</td><td>Crackles, dyspnea, JVD, rising BP, edema, weight gain</td><td>Slow the IV to keep-open rate, HOB up, O2, notify, diuretic per order</td></tr>
<tr><td><b>Air embolism</b> (usually central lines)</td><td>Sudden dyspnea, chest pain, hypotension, confusion, “mill-wheel” murmur</td><td><b>Clamp</b> the line, <b>left side-lying with head down</b> (traps air in the right atrium), O2, notify, stay</td></tr></table>
<div class="memo">Infiltration = <b>cool and pale</b> (fluid in tissue). Phlebitis = <b>hot and red</b> (inflamed vein). Air embolism = <b>“Left, Low, Lock”</b>: left side, head low, clamp the line.</div>

<h4>Central venous access devices</h4>
<div class="dz"><h4>Types, placement and care</h4>
<dl><dt>Types</dt><dd>PICC (inserted in the arm, tip near the heart), non-tunneled (subclavian/internal jugular: short-term, ICU), tunneled (e.g., Hickman: long-term, cuff under skin), implanted port (under the skin, accessed with a <b>non-coring Huber needle</b>).</dd>
<dt>Placement check</dt><dd><b>Chest X-ray</b> (or ECG tip confirmation per policy) confirms tip placement before first use. After IJ/subclavian insertion, watch for <b>pneumothorax</b> (sudden dyspnea, diminished breath sounds).</dd>
<dt>Insertion, tubing changes, removal</dt><dd>Trendelenburg for IJ/subclavian insertion (fills the veins, lowers air risk). Client performs <b>Valsalva</b> (bears down) or holds breath at end of exhalation per policy during removal and when the system is open. After removal: pressure, <b>air-occlusive dressing</b>, client flat for about 30 minutes per policy, check the catheter tip is intact.</dd>
<dt>Dressing</dt><dd>Sterile technique with mask; transparent dressing about every 7 days, gauze every 2 days, or sooner if damp, loose or soiled.</dd>
<dt>Flushing</dt><dd>Use a <b>10 mL or larger syringe</b> (smaller syringes create high pressure that can rupture the catheter). Pulsatile (push-pause) flush; saline before and after meds; heparin lock per policy. Resistance → stop, do not force; check clamps and position.</dd>
<dt>CLABSI bundle</dt><dd>Hand hygiene, maximal barrier precautions at insertion, chlorhexidine skin prep, avoid femoral site in adults, daily review of need (remove when not needed), scrub the hub.</dd>
<dt>PICC</dt><dd>No BP or blood draws (other than from the line per policy) in that arm; measure arm circumference if swelling (DVT); report arm swelling, pain or a longer external catheter length (migration).</dd></dl></div>
<div class="trap">Common trap: a client with a central line suddenly becomes short of breath with chest pain during a tubing change. The first action is to <b>clamp the catheter and turn the client to the left side, head down</b>, not to call the provider first or get a chest X-ray.</div>

<h4>Blood transfusion</h4>
<div class="dz"><h4>Safe transfusion steps</h4>
<dl><dt>Before</dt><dd>Consent, type and crossmatch, 18–20 G IV, <b>normal saline only</b> (dextrose solutions hemolyze red cells; never add meds to blood), blood tubing with filter, two qualified staff verify client and unit at the bedside, baseline vital signs.</dd>
<dt>During</dt><dd>Start slowly and <b>stay with the client for the first 15 minutes</b> (most severe reactions happen early), vitals per policy, finish within <b>4 hours</b> of spiking.</dd>
<dt>Reaction</dt><dd>Chills, fever, back/flank pain, hypotension, dyspnea, hives, dark urine → <b>stop the transfusion</b>, keep the vein open with NS through <b>new tubing</b>, stay, notify provider and blood bank, return the bag and tubing, send blood/urine samples per protocol.</dd>
<dt>Overload (TACO)</dt><dd>Older adults and HF: dyspnea, crackles, rising BP → slow/stop, HOB up, diuretic per order.</dd></dl></div>

<h4>Chest tubes</h4>
${FIG.chestTube()}
<div class="dz"><h4>Normal function and problems</h4>
<dl><dt>Normal</dt><dd>Tidaling (water rises with inspiration, falls with expiration in a spontaneously breathing client) in the water-seal chamber; gentle continuous bubbling in the <b>suction-control</b> chamber (wet suction); drainage decreasing over time. Intermittent bubbling in the water seal can be expected with a pneumothorax as air leaves the chest.</dd>
<dt>Continuous bubbling in water seal</dt><dd>Air leak: check connections and tubing from the client toward the unit; report if the leak is in the client (or new).</dd>
<dt>No tidaling</dt><dd>Either the lung has re-expanded (expected, with good breath sounds) or the tube is kinked/blocked (check for loops and kinks).</dd>
<dt>Drainage</dt><dd>Over about 100 mL/hr, or bright red/sudden increase → report.</dd>
<dt>Disconnected from unit</dt><dd>Place the tube end in a bottle of <b>sterile water</b> (about 2 cm) until a new system is connected.</dd>
<dt>Pulled out of chest</dt><dd>Cover with sterile dressing <b>taped on three sides</b> (lets air out, not in), notify, assess for tension pneumothorax.</dd>
<dt>Routine</dt><dd>Keep the unit upright and below chest level; no dependent loops; do not strip or milk tubing unless ordered; do not clamp routinely (clamping can cause tension pneumothorax); petroleum gauze, sterile water, clamps at the bedside per policy.</dd></dl></div>

<h4>NG and feeding tubes</h4>
<div class="dz"><h4>Gastric tubes</h4>
<dl><dt>Measure</dt><dd>Tip of nose → earlobe → xiphoid process (NEX). Client sits high Fowler’s, chin to chest during insertion, sips water if allowed.</dd>
<dt>Verify placement</dt><dd><b>X-ray confirmation first</b> (gold standard) before first use; then check aspirate pH (gastric usually 5 or less) and the external length marking before every use. Air bolus (“whoosh”) is not reliable.</dd>
<dt>Suction</dt><dd>Low intermittent for Salem sump; irrigate with <b>normal saline</b> as ordered; keep the blue pigtail (vent) <b>above stomach level</b>, never clamp it or use it for irrigation. Oral and nasal care; check nares for pressure injury. Monitor electrolytes (metabolic alkalosis, low K, low chloride).</dd>
<dt>Tube feeding</dt><dd>HOB at least 30° (during and 30–60 min after), check placement and residuals per policy, flush with 30 mL water before/after meds and every 4 hrs with continuous feeds, give meds separately, change bag/tubing per policy. Aspiration signs (coughing, dyspnea, low SpO2) → stop the feeding.</dd>
<dt>Removal</dt><dd>Flush with air or saline, clamp, client takes a deep breath and holds it, withdraw steadily, provide oral care.</dd></dl></div>

<h4>Surgical drains and urinary catheters</h4>
<div class="dz"><h4>Drains</h4>
<dl><dt>JP / Hemovac</dt><dd>Closed suction: empty when about half full (or per order), measure and record, compress and close to restore suction; secure to clothing to prevent pulling.</dd>
<dt>Penrose</dt><dd>Open drain held with a sterile safety pin; absorbent dressing changed as needed.</dd>
<dt>T-tube (after common bile duct surgery)</dt><dd>Keep the bag below the incision; drainage up to about 500 mL in the first 24 hours then decreasing; report sudden increase, no drainage with pain, or signs of peritonitis.</dd></dl></div>
<div class="dz"><h4>Indwelling urinary catheter</h4>
<dl><dt>Care</dt><dd>Sterile insertion, bag below bladder and off the floor, no dependent loops, perineal care, secure to the thigh, empty regularly. Remove as soon as possible (CAUTI prevention). Specimens from the sampling port only.</dd>
<dt>After removal</dt><dd>Client should void within about 6–8 hrs; bladder scan if not.</dd></dl></div>

<h4>Tracheostomy care and suctioning</h4>
<div class="dz"><h4>Trach essentials</h4>
<dl><dt>Bedside supplies</dt><dd>Spare trach (same size + one smaller), obturator, suction set-up, O2, bag-valve mask.</dd>
<dt>Care</dt><dd>Sterile in hospital; clean the inner cannula (or replace disposable); clean the stoma from the stoma outward with saline; change ties with a second person holding the trach (or new ties secured before old ones are removed); <b>one finger</b> fits under ties; humidified O2.</dd>
<dt>Cuff</dt><dd>Cuff pressure about 20–30 cm H2O (roughly 15–22 mm Hg) per policy; too high damages the trachea, too low allows aspiration. Deflate only per order.</dd>
<dt>Accidental decannulation</dt><dd>Mature stoma (over about 7 days): insert the obturator into a new trach, reinsert, remove obturator, insert inner cannula, check breath sounds. New stoma (under about 7 days): call for help, ventilate with bag-mask over the mouth/nose (cover the stoma) or per policy; do not force a tube into a fresh tract.</dd></dl></div>
<div class="flow"><div><b>1. Prepare</b>Explain, hand hygiene, HOB semi-Fowler’s, check SpO2</div><div><b>2. Preoxygenate</b>100% O2 for about 30–60 sec</div><div><b>3. Insert</b>Sterile catheter, <b>no suction</b> while inserting</div><div><b>4. Suction</b>While withdrawing with rotation, <b>10–15 sec max</b></div><div><b>5. Recover</b>Reoxygenate, wait about 1 min between passes, max 2–3 passes</div><div><b>6. Evaluate</b>Clearer breath sounds, SpO2 back up, RR easier</div></div>
<div class="trap">Common trap: suctioning on a schedule (“every 2 hours”). Suction <b>when needed</b>: coarse crackles/rhonchi, visible secretions, falling SpO2, high ventilator pressure, client can’t clear them. Routine saline instillation before suctioning is not recommended.</div>

<h4>Dialysis access</h4>
<div class="dz"><h4>AV fistula / graft and catheters</h4>
<dl><dt>Check function</dt><dd>Palpate a <b>thrill</b> (buzz) and auscultate a <b>bruit</b> (whoosh) every shift. Absent thrill/bruit = possible clot → report immediately.</dd>
<dt>Protect the arm</dt><dd>No BP, IVs, blood draws or tight sleeves/jewelry in that arm; don’t sleep on it; don’t carry heavy items with it.</dd>
<dt>Peritoneal dialysis</dt><dd>Cloudy outflow = peritonitis (report); outflow less than inflow → reposition, check kinks, constipation.</dd></dl></div>

<h4>Expected vs. report-now</h4>
<table class="tbl"><tr><th>Device</th><th>Expected</th><th>Report now / act</th></tr>
<tr><td>Peripheral IV</td><td>Site clean, no swelling, infusing on time</td><td>Cool swollen site; warm red cord; blistering with vesicant</td></tr>
<tr><td>Central line</td><td>Dressing dry, intact, line flushes easily</td><td>Sudden dyspnea/chest pain (air embolism or pneumothorax), fever with redness at site, arm swelling</td></tr>
<tr><td>Chest tube</td><td>Tidaling, decreasing serosanguineous drainage</td><td>Continuous water-seal bubbling, over 100 mL/hr or bright red, tracheal shift, tube out</td></tr>
<tr><td>NG to suction</td><td>Green-yellow gastric drainage</td><td>No drainage with nausea and distension (blocked), coffee-ground or bright red drainage</td></tr>
<tr><td>Trach</td><td>Clear to white secretions, ties snug</td><td>Stridor, SpO2 drop, tube out, unable to pass a suction catheter</td></tr>
<tr><td>AV fistula</td><td>Thrill and bruit present</td><td>No thrill/bruit, cool hand, numbness</td></tr></table>

<h4>Delegation, teaching and special populations</h4>
<div class="dz"><h4>Who can do what</h4>
<dl><dt>AP</dt><dd>Empty drainage bags and measure output, report IV fluid that has stopped or a site complaint, perineal/catheter care, oral care for clients with NG tubes, oral suctioning (Yankauer) in stable clients per policy. AP do <b>not</b> adjust IV rates or assess sites.</dd>
<dt>LPN/LVN</dt><dd>Peripheral IV monitoring and many IV tasks per state/facility scope, trach suctioning and care in <b>stable</b> chronic trachs, tube feedings, NG irrigation, drain emptying.</dd>
<dt>RN</dt><dd>Central line care and dressing changes, blood transfusion monitoring, IV push meds per policy, new or unstable trachs, initial assessment of any device complication, teaching.</dd></dl></div>
<table class="tbl"><tr><th>Topic</th><th>Teaching effective</th><th>Needs more teaching</th></tr>
<tr><td>Home PICC</td><td>“I’ll cover it with plastic to shower and never let it get wet.”</td><td>“I can go swimming once the dressing is on.”</td></tr>
<tr><td>Implanted port</td><td>“It needs a special needle and regular flushes when I’m not using it.”</td><td>“Any nurse can use a regular needle on it.”</td></tr>
<tr><td>AV fistula</td><td>“I feel for the buzz every day and won’t let anyone take my blood pressure in that arm.”</td><td>“I’ll wear my watch on that arm; it’s my favorite.”</td></tr>
<tr><td>Home tube feeding</td><td>“I’ll keep my head up while the feeding runs and for an hour after.”</td><td>“I’ll lie flat for a nap during my feeding.”</td></tr>
<tr><td>Home trach</td><td>“I keep an extra trach and obturator with me when I leave the house.”</td><td>“I only need the spare trach at night.”</td></tr></table>
<div class="dz"><h4>Special populations</h4>
<dl><dt>Children</dt><dd>Check IV sites hourly (small veins infiltrate fast, children can’t always report); use volume-control chambers/pumps to prevent overload; suction for shorter times (about 5–10 sec) with lower pressure; NG measurement for infants: nose → earlobe → midway between xiphoid and umbilicus.</dd>
<dt>Older adults</dt><dd>Fragile veins and skin (avoid tight tourniquets and strong adhesive), higher overload risk with IV fluids and blood, confusion may lead to pulling lines (use the least restrictive measures first).</dd></dl></div>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p>A client’s peripheral IV of 0.9% saline is not infusing. The site is swollen, pale and cool, and the client says it feels tight. <b>First action?</b></p>' + ans('<b>Answer:</b> Stop the infusion. This is <b>infiltration</b>. Then remove the catheter, elevate the arm, apply a compress per policy, and restart in the other arm. Flushing harder or raising the bag pushes more fluid into the tissue. A warm red cord would be phlebitis instead.')],
 ['Case 2', '<p>During removal of a subclavian central line, the client gasps, becomes short of breath and confused, BP 82/50. <b>SATA:</b> A) Clamp or cover the site. B) Turn to the left side with the head down. C) Give oxygen. D) Sit the client upright in high Fowler’s. E) Notify the provider/rapid response.</p>' + ans('<b>Answer: A, B, C, E.</b> Air embolism: stop air entry, position left side and head down to trap air in the right atrium, oxygen, call for help. D is wrong: upright positioning lets air travel to the pulmonary artery and brain.')],
 ['Case 3', '<p>A client’s chest tube becomes disconnected from the drainage unit. <b>First action?</b></p>' + ans('<b>Answer:</b> Place the open end of the chest tube <b>in sterile water</b> (about 2 cm) to recreate a water seal, then reconnect to a new sterile system and assess breathing. Clamping is not recommended for long (risk of tension pneumothorax). If the tube is pulled out of the chest instead, cover the site with a dressing taped on three sides.')],
 ['Case 4', '<p><b>Who first?</b> A) Client with chest tube tidaling in water seal. B) Client with tracheostomy, SpO2 84%, noisy breathing, unable to cough out secretions. C) Client with NG tube draining green fluid. D) Client with JP drain half full of serosanguineous fluid.</p>' + ans('<b>Answer: B.</b> Airway obstruction by secretions: suction now (preoxygenate). A and C are expected; D needs emptying (can be delegated).')],
 ['Case 5', '<p>The nurse checks a new NG tube before giving medications. <b>Which finding shows correct placement for first use?</b> A) A gurgle heard over the stomach when air is pushed in. B) X-ray confirmation documented, aspirate pH 4. C) The client can speak. D) Aspirate is clear.</p>' + ans('<b>Answer: B.</b> X-ray is the standard before first use; acidic pH supports gastric placement. A (auscultation) is unreliable. C does not rule out a tube coiled in the esophagus or in the lung of a weak client. D: clear fluid can be respiratory or pleural.')],
 ['Case 6', '<p>The nurse watches an LPN suction a stable client’s chronic tracheostomy. <b>Which action needs correction?</b> A) Preoxygenates first. B) Applies suction while inserting the catheter. C) Limits each pass to 10 seconds. D) Allows rest between passes.</p>' + ans('<b>Answer: B.</b> Suction is applied <b>only while withdrawing</b> to reduce mucosal injury and hypoxia. A, C and D are correct.')],
 ['Case 7', '<p>A client on hemodialysis has a left-arm AV fistula. <b>Which finding needs immediate report?</b> A) Thrill felt on palpation. B) Bruit absent on auscultation. C) Bruise from yesterday’s cannulation. D) Client asks about a sleeve for the arm.</p>' + ans('<b>Answer: B.</b> No bruit means no flow, possibly a clot; early treatment may save the access. A is normal. C is common and expected. D is a teaching opportunity.')]
], 'For each device: is it working, what’s the danger, what’s the first action?')}

${FIG.qc([["Cool, pale, swollen IV site?","Infiltration: stop, remove, elevate."],["Warm, red, cord-like vein?","Phlebitis: remove, warm compress."],["Vesicant leaking?","Extravasation: stop, leave catheter to aspirate, antidote per protocol."],["Air embolism position?","Left side, head down; clamp; O2."],["Central line removal: client does what?","Valsalva or holds breath; occlusive dressing after."],["Smallest syringe for central line flush?","10 mL."],["Before first use of a central line?","Chest X-ray confirms tip."],["Implanted port needle?","Non-coring Huber needle."],["Only IV fluid with blood?","0.9% normal saline."],["Stay with transfusion client how long?","First 15 minutes."],["Continuous bubbling in water seal?","Air leak."],["Chest tube disconnected?","Tube end in sterile water."],["Chest tube pulled out?","Dressing taped on 3 sides."],["NG tube measurement?","Nose → earlobe → xiphoid."],["Gold standard NG placement?","X-ray."],["Suction max time per pass (adult)?","10–15 seconds, only while withdrawing."],["Spare items at trach bedside?","Obturator, spare trach (same + smaller), suction, O2, BVM."],["AV fistula check?","Thrill and bruit every shift."]])}` }

);
})();
