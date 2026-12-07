/* NCLEX Prep — IN-DEPTH lessons: Pharmacology part 1. Original content. */
(function () {
const ans = (t) => `<button type="button" class="qc qc-wide"><span class="qc-q">🧮 Calculate, then tap for the answer</span><span class="qc-a">${t}</span></button>`;
const dec = (t) => `<button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a">${t}</span></button>`;
window.NCLEX_NOTES.push(

{ id: 'phd-principles', cat: 'pharm', full: true, title: 'Medication safety, routes, high-alert drugs & dosage calculation', quiz: /calculation|drip rate|IV rate|weight-based|tablet|pediatric dos|do not crush|injection sites|Z-track|eye drops|transdermal|hold parameters|older adults|abbreviations|barcode|medication reconciliation/i, html: `

<p class="callout">Safe medication practice is not a list of drugs. It is a routine: <b>check the right things, assess before you give, know when to hold, give it the right way, then evaluate the response</b>. The NCLEX tests this in every category: choosing the assessment to make before a drug (apical pulse before digoxin), spotting an order that must be clarified, picking the correct technique (Z-track, vastus lateralis in infants), recognizing a high-alert drug, teaching that is or is not understood, and calculating a dose correctly. When a question asks “what should the nurse do <b>first</b>” before a medication, the answer is almost always an <b>assessment</b> that tells you whether the drug is still safe to give.</p>

<h4>Rights and the three checks</h4>
<div class="dz"><h4>Rights of medication administration</h4>
<dl><dt>Core</dt><dd>Right <b>client</b> (2 identifiers, e.g., name and date of birth; never the room number), <b>drug</b>, <b>dose</b>, <b>route</b>, <b>time</b>, <b>documentation</b> + right reason, response, to refuse, education.</dd>
<dt>Three checks</dt><dd>When pulling the med, when preparing, and at the bedside (scan barcode on client and med). The barcode scan supports, but never replaces, your own check of the order.</dd>
<dt>Before giving</dt><dd>Allergies, relevant assessment (apical pulse for digoxin, BP for antihypertensives, glucose for insulin, RR/sedation for opioids, labs: K, INR, aPTT, levels), know purpose and side effects.</dd>
<dt>Never</dt><dd>Give meds prepared by someone else, leave meds at the bedside (except approved), document before giving, crush without checking.</dd>
<dt>Client questions a med</dt><dd>“This pill looks different” or “I don’t take a pink one” → <b>stop and recheck</b> the order and the med before giving. The client is part of the safety system.</dd>
<dt>Right time</dt><dd>Most scheduled meds may be given within a window (often 30–60 min) per facility policy. <b>Time-critical</b> meds (insulin with meals, first-dose antibiotics in sepsis, Parkinson’s and myasthenia gravis drugs, anticoagulants, anti-seizure drugs) must be on time.</dd>
<dt>Right to refuse</dt><dd>A competent adult may refuse. Explore the reason, teach the consequences, notify the provider, and document. Never hide medication in food without an order and a documented plan.</dd></dl></div>
<div class="flow"><div><b>1. Read the order</b>Complete? Clear? Safe dose?</div><div><b>2. Assess</b>Vitals, labs, allergies, ability to swallow</div><div><b>3. Prepare</b>Three checks; calculate; second nurse if high-alert</div><div><b>4. Give</b>2 identifiers, scan, teach</div><div><b>5. Document</b>After giving, never before</div><div><b>6. Evaluate</b>Did it work? Any adverse effect?</div></div>

<h4>A complete order and dangerous abbreviations</h4>
<p>A complete order has the client name, date/time, drug name, dose, route, frequency, and the prescriber’s signature (PRN orders also need the reason). If any part is missing, unclear, or unsafe, the nurse <b>clarifies with the prescriber before giving</b>. Giving a drug you believe is wrong makes you responsible, even if it was ordered.</p>
<table class="tbl"><tr><th>Do not use</th><th>Why it is dangerous</th><th>Write instead</th></tr>
<tr><td>U, IU</td><td>“U” read as 0 or 4 → 10-fold overdose</td><td>“units,” “international units”</td></tr>
<tr><td>Trailing zero (5.0 mg)</td><td>Decimal missed → 50 mg</td><td>5 mg</td></tr>
<tr><td>Missing leading zero (.5 mg)</td><td>Read as 5 mg</td><td>0.5 mg</td></tr>
<tr><td>QD, QOD</td><td>Confused with each other or QID</td><td>“daily,” “every other day”</td></tr>
<tr><td>MS, MSO4, MgSO4</td><td>Morphine vs magnesium sulfate</td><td>Full drug name</td></tr>
<tr><td>cc</td><td>Read as “u” (units)</td><td>mL</td></tr>
<tr><td>µg</td><td>Read as mg (1,000-fold error)</td><td>mcg</td></tr></table>
<div class="trap">Order reads “Give 10 U insulin.” A “U” can be misread as “0” (100 units). Clarify, and always write “units” in full. The same rule applies to a trailing zero: “Warfarin 1.0 mg” must be clarified, not guessed.</div>

<h4>Assess before you give: hold parameters</h4>
<p>Most NCLEX medication questions are really assessment questions. The drug’s main action tells you what could go too far. A drug that slows the heart → check the heart rate. A drug that lowers potassium → check potassium. A drug that sedates → check breathing and level of consciousness.</p>
<table class="tbl"><tr><th>Drug</th><th>Check first</th><th>Usually hold and notify when…</th></tr>
<tr><td>Digoxin</td><td>Apical pulse 1 full minute; K; level</td><td>Adult HR under 60 (child under 70, infant under 90); nausea, vision changes; K low</td></tr>
<tr><td>Beta-blockers (metoprolol)</td><td>HR, BP</td><td>HR under 60 or SBP under 90–100 (per order)</td></tr>
<tr><td>Antihypertensives</td><td>BP (lying/standing if dizzy)</td><td>SBP below ordered parameter, symptomatic hypotension</td></tr>
<tr><td>Opioids</td><td>RR, sedation level, SpO2, pain score</td><td>RR under 10–12 or increasing sedation (hard to arouse)</td></tr>
<tr><td>Insulin</td><td>Glucose, meal available</td><td>Glucose low, client NPO without an adjusted order, meal tray not there (rapid-acting)</td></tr>
<tr><td>Loop/thiazide diuretics</td><td>K, BP, urine output, weight</td><td>K under 3.5, hypotension, dehydration</td></tr>
<tr><td>Warfarin</td><td>INR, bleeding</td><td>INR above goal (often over 3) or any bleeding</td></tr>
<tr><td>Heparin infusion</td><td>aPTT or anti-Xa, platelets</td><td>Above range per protocol; platelets drop by 50% (HIT)</td></tr>
<tr><td>Potassium supplements</td><td>K, urine output</td><td>Urine output under 30 mL/hr, K high</td></tr>
<tr><td>Levothyroxine</td><td>HR</td><td>Tachycardia, chest pain</td></tr>
<tr><td>Magnesium sulfate</td><td>DTRs, RR, urine output, level</td><td>Absent reflexes, RR under 12, urine under 30 mL/hr</td></tr>
<tr><td>Lithium</td><td>Level, hydration, sodium</td><td>Level over 1.5 mEq/L, vomiting, diarrhea, tremor worsening</td></tr></table>

<h4>Therapeutic levels and antidotes</h4>
<table class="tbl"><tr><th>Drug</th><th>Usual therapeutic range</th><th>Toxicity clues</th></tr>
<tr><td>Digoxin</td><td>0.5–2.0 ng/mL (heart failure targets are often lower, 0.5–0.9)</td><td>Nausea, anorexia, yellow-green halos, bradycardia, dysrhythmias</td></tr>
<tr><td>Lithium</td><td>0.6–1.2 mEq/L</td><td>Coarse tremor, vomiting, diarrhea, confusion, ataxia</td></tr>
<tr><td>Phenytoin</td><td>10–20 mcg/mL</td><td>Nystagmus, ataxia, slurred speech, confusion</td></tr>
<tr><td>Theophylline</td><td>10–20 mcg/mL (some labs 5–15)</td><td>Tachycardia, vomiting, restlessness, seizures</td></tr>
<tr><td>Vancomycin, aminoglycosides</td><td>Peaks/troughs or AUC per pharmacy protocol</td><td>Kidney injury (rising creatinine), hearing loss, tinnitus</td></tr>
<tr><td>Magnesium (preeclampsia)</td><td>About 4–7 mg/dL</td><td>Loss of DTRs, then respiratory depression</td></tr></table>
<p><b>Peak and trough timing:</b> a <b>trough</b> is drawn just before the next dose (usually within 30 min before); a <b>peak</b> is drawn after the dose has distributed (often 30–60 min after an IV infusion ends, per lab protocol). A high trough means the drug is building up → hold and notify.</p>
<table class="tbl"><tr><th>Overdose / effect of</th><th>Antidote or reversal</th></tr>
<tr><td>Opioids</td><td><b>Naloxone</b> (may wear off before the opioid: keep watching)</td></tr>
<tr><td>Benzodiazepines</td><td>Flumazenil (seizure risk in long-term users)</td></tr>
<tr><td>Heparin</td><td>Protamine sulfate</td></tr>
<tr><td>Warfarin</td><td>Vitamin K (phytonadione); PCC or plasma for major bleeding</td></tr>
<tr><td>Dabigatran / factor Xa inhibitors</td><td>Idarucizumab / andexanet alfa</td></tr>
<tr><td>Digoxin</td><td>Digoxin immune fab</td></tr>
<tr><td>Acetaminophen</td><td>Acetylcysteine</td></tr>
<tr><td>Magnesium sulfate</td><td>Calcium gluconate</td></tr>
<tr><td>Insulin / sulfonylureas (hypoglycemia)</td><td>Glucose (oral, IV dextrose), glucagon</td></tr></table>
<div class="memo">Antidote pairs as a story: <b>“Hep loves Pro, War needs K, Dig gets Fab, Opi calls Nal, Benzo calls Flu, Tylenol gets Acetyl, Mag gets Cal.”</b></div>

<h4>Routes and techniques</h4>
<div class="dz"><h4>Routes and techniques</h4>
<dl><dt>Do not crush</dt><dd>Enteric-coated (EC), extended/sustained-release (ER, XR, SR, CR, LA, XL), sublingual, buccal, capsules with beads (some can be opened per pharmacy). If a client can’t swallow, ask the pharmacist or prescriber for a liquid or another form.</dd>
<dt>Crushing allowed</dt><dd>Crush each drug separately, mix with a small amount of applesauce or pudding (not a whole meal), and give separately. Through a feeding tube: stop the feeding, check placement, flush with 15–30 mL water before, between each drug, and after.</dd>
<dt>Sublingual</dt><dd>Under tongue, don’t swallow, no food/drink until dissolved.</dd>
<dt>Subcutaneous</dt><dd>25–27 G, 3/8–5/8 inch, 45–90° (pinch); abdomen 2 inches from umbilicus, arms, thighs; heparin/enoxaparin: <b>don’t aspirate, don’t rub</b>; enoxaparin: leave air bubble in prefilled syringe, abdomen “love handles.” Rotate sites.</dd>
<dt>Intramuscular</dt><dd>90°, 21–25 G, 1–1.5 inch adult; <b>ventrogluteal</b> preferred for adults/children (no major nerves/vessels); deltoid for small volumes (up to 1 mL) like vaccines; <b>vastus lateralis for infants</b>; dorsogluteal avoided (sciatic nerve). Max volume: about 3 mL large adult muscle, 1 mL infant. Aspiration is no longer routine for most IM injections (follow facility policy).</dd>
<dt>Z-track</dt><dd>For irritating meds (iron dextran, some antipsychotic decanoates): pull skin laterally, inject, wait 10 sec, release; <b>don’t massage</b>. This seals the track so the drug can’t leak into tissue and stain it.</dd>
<dt>Intradermal</dt><dd>TB test: 10–15°, bevel up, forms a bleb, don’t massage, circle the site. Read in 48–72 hours.</dd>
<dt>IV push</dt><dd>Check compatibility and patency, follow the drug’s push rate (time it with a watch), flush before and after. Too fast can cause toxicity (furosemide → ototoxicity; phenytoin → hypotension, dysrhythmias).</dd>
<dt>Eye drops</dt><dd>Into lower conjunctival sac, press inner canthus 1–2 min, wait 5 min between drops; ointment after drops.</dd>
<dt>Ear drops</dt><dd>Room temperature; adult pinna up and back; child under 3 down and back.</dd>
<dt>Transdermal patches</dt><dd>Remove old patch, clean, rotate sites, hairless dry skin, gloves, no heat (heating pads, hot tubs raise absorption, dangerous with fentanyl), date/time/initials, fold sticky sides to discard.</dd>
<dt>Inhalers</dt><dd>MDI: shake, exhale, mouth on mouthpiece (or spacer), press while slowly inhaling, hold breath 10 sec, wait 1 min between puffs. Dry powder: <b>don’t shake</b>, inhale <b>fast and deep</b>. Bronchodilator before steroid; rinse mouth after steroid.</dd>
<dt>Rectal suppository</dt><dd>Left Sims’, beyond internal sphincter (about 3–4 inches adult), stay on side 5–10 min.</dd>
<dt>Liquid meds</dt><dd>Measure at eye level at the bottom of the meniscus; oral syringe for small doses/children. Never use a household spoon.</dd></dl></div>
<div class="vs"><div><b>Subcutaneous (heparin, enoxaparin, insulin)</b><br>Short needle, 45–90°, small volume (about 1 mL), no aspiration, no rubbing for anticoagulants.</div><div><b>Intramuscular (vaccines, antibiotics, iron)</b><br>Longer needle, 90°, larger volume, deeper muscle; Z-track for irritants; site depends on age.</div></div>

<h4>High-alert medications</h4>
<div class="dz"><h4>High-alert medications (double-check)</h4>
<dl><dt>Classic list</dt><dd><b>Insulin, heparin/anticoagulants, opioids, IV potassium, concentrated electrolytes (3% NaCl, Mg), chemotherapy, neuromuscular blockers, sedatives (IV), TPN</b>, oxytocin, epidural meds.</dd>
<dt>Practices</dt><dd>Independent double-checks, smart pumps, standard concentrations, no abbreviations (write “units”).</dd>
<dt>IV potassium</dt><dd><b>Never IV push</b>. Always diluted, on a pump, usually no faster than 10 mEq/hr on a peripheral line (higher only on a central line with cardiac monitoring, per protocol). Check urine output first. Burning at the site → slow it and assess.</dd>
<dt>Errors</dt><dd>If an error occurs: <b>assess the client first</b>, notify the provider, follow orders, complete an incident (safety) report. The incident report is not mentioned in the chart and is not a punishment tool.</dd>
<dt>Medication reconciliation</dt><dd>Compare home meds with new orders at every transition (admission, transfer, discharge). Ask about over-the-counter drugs, vitamins, and herbs (St. John’s wort, ginkgo, garlic affect many drugs).</dd></dl></div>

<h4>Side effect, adverse effect, or allergy?</h4>
<table class="tbl"><tr><th>Expected / minor (teach, continue)</th><th>Report now (hold and act)</th></tr>
<tr><td>Mild nausea with a new oral drug</td><td>Hives, wheezing, throat tightness, facial swelling (anaphylaxis: stop drug, call for help, epinephrine IM)</td></tr>
<tr><td>Dry mouth with an anticholinergic</td><td>Urinary retention, confusion in an older adult</td></tr>
<tr><td>Orange urine with rifampin</td><td>Yellow skin or eyes (liver injury)</td></tr>
<tr><td>Mild headache with nitrates</td><td>Severe hypotension, chest pain unrelieved</td></tr>
<tr><td>Constipation with opioids</td><td>RR 8 and hard to arouse</td></tr>
<tr><td>Brief flushing</td><td>Sore throat + fever on a drug that lowers WBCs (agranulocytosis)</td></tr></table>

<h4>Special populations</h4>
<div class="dz"><h4>Older adults (Beers criteria)</h4>
<dl><dt>Why risky</dt><dd>Less kidney/liver clearance, more fat (fat-soluble drugs last longer), less water, polypharmacy, cognitive changes.</dd>
<dt>Avoid if possible</dt><dd>Anticholinergics (diphenhydramine, hydroxyzine, oxybutynin, TCAs), benzodiazepines, zolpidem, meperidine, long-acting sulfonylureas (glyburide), muscle relaxants, NSAIDs long-term. <b>“Start low, go slow.”</b></dd>
<dt>Nursing focus</dt><dd>Falls, confusion, orthostatic hypotension, creatinine clearance, large-print labels, pill organizers, involve caregivers.</dd></dl></div>
<div class="dz"><h4>Children and pregnancy</h4>
<dl><dt>Pediatric</dt><dd>Doses are weight-based (kg). Always check the safe dose range before giving. Use an oral syringe, give liquids into the side of the cheek, never call medicine “candy.” Vastus lateralis for infants.</dd>
<dt>Pregnancy and lactation</dt><dd>Ask about pregnancy before teratogenic drugs (warfarin, ACE inhibitors, ARBs, statins, isotretinoin, valproate, methotrexate, some tetracyclines). Confirm with the provider and pharmacist when unsure.</dd></dl></div>

<h4>Delegation and teaching</h4>
<div class="dz"><h4>Who can do what</h4>
<dl><dt>RN only</dt><dd>IV push meds, blood products, first doses of a new drug when assessment is needed, initial teaching, assessing response, titrating drips.</dd>
<dt>LPN/LVN</dt><dd>Oral, SC, IM, topical meds and many routine tube-feeding meds to stable clients (scope varies by state and facility). Reinforces teaching.</dd>
<dt>AP</dt><dd>Does <b>not</b> give meds in most acute-care settings. May report vital signs and observations, apply barrier creams in some facilities.</dd></dl></div>
<table class="tbl"><tr><th>Teaching is effective</th><th>Needs more teaching</th></tr>
<tr><td>“I’ll bring a list of all my pills, vitamins, and herbs to every visit.”</td><td>“I can double my dose tomorrow if I forget today.”</td></tr>
<tr><td>“I’ll measure my liquid medicine with the oral syringe from the pharmacy.”</td><td>“A kitchen teaspoon works just as well.”</td></tr>
<tr><td>“I’ll take off the old patch before putting on the new one.”</td><td>“I’ll use my heating pad over the patch for my back pain.”</td></tr>
<tr><td>“I’ll swallow the extended-release tablet whole.”</td><td>“I can crush it into my yogurt to make it easier.”</td></tr></table>
<div class="trap">A client asks for a missed dose to be “made up” by doubling. The safe answer for most drugs: take it when remembered unless it is almost time for the next dose; never double. Specific drugs have specific rules, so tell the client to check with the pharmacist.</div>

<h4>Dosage calculation formulas</h4>
<table class="tbl"><tr><th>Type</th><th>Formula</th></tr>
<tr><td>Basic</td><td><b>Desired ÷ Have × Volume</b> (D/H × Q)</td></tr>
<tr><td>IV rate (pump)</td><td><b>mL/hr = total volume ÷ hours</b></td></tr>
<tr><td>Drip rate (gravity)</td><td><b>gtt/min = (volume in mL × drop factor) ÷ time in minutes</b></td></tr>
<tr><td>Weight-based</td><td>Dose = mg/kg × kg (1 kg = 2.2 lb)</td></tr>
<tr><td>Infusion of a med (mL/hr)</td><td>(Ordered dose per hr ÷ concentration per mL)</td></tr>
<tr><td>Dose running from a rate</td><td>mL/hr × concentration per mL = dose per hr</td></tr>
<tr><td>Infusion time</td><td>Volume ÷ mL/hr = hours</td></tr>
<tr><td>Conversions</td><td>1 g = 1,000 mg; 1 mg = 1,000 mcg; 1 L = 1,000 mL; 1 tsp = 5 mL; 1 tbsp = 15 mL; 1 oz = 30 mL; 1 kg = 2.2 lb; 1 inch = 2.54 cm</td></tr>
<tr><td>Rounding</td><td>Rounding rules: mL/hr to whole number on most pumps (or tenths), gtt/min to whole number; tablets to half if scored; follow the question’s instructions</td></tr></table>
<div class="flow"><div><b>1. Convert first</b>Same units (mg with mg, kg not lb)</div><div><b>2. Set up</b>D/H × Q or dimensional analysis</div><div><b>3. Calculate</b>On-screen calculator</div><div><b>4. Sense check</b>Is 12 tablets or 80 mL IM reasonable? No → recheck</div><div><b>5. Round last</b>Only at the end, as the question says</div></div>
<div class="trap">Rounding in the middle of a problem creates wrong answers. Keep full numbers until the final step. Also, when a question gives weight in pounds and a dose in mg/kg, convert to kg first.</div>

<h4>Practice: tap each problem</h4>
${FIG.tabs([
 ['Calc 1', '<p>Order: amoxicillin 500 mg PO. Available: 250 mg/5 mL suspension. How many mL?</p>' + ans('500 ÷ 250 × 5 = <b>10 mL</b>.')],
 ['Calc 2', '<p>Order: 1,000 mL NS over 8 hours by pump. Rate?</p>' + ans('1,000 ÷ 8 = <b>125 mL/hr</b>.')],
 ['Calc 3', '<p>Order: 1,000 mL LR over 6 hours. Tubing drop factor 15 gtt/mL. gtt/min?</p>' + ans('(1,000 × 15) ÷ 360 min = 41.67 → <b>42 gtt/min</b>.')],
 ['Calc 4', '<p>Order: heparin 1,000 units/hr. Bag: 25,000 units in 500 mL. mL/hr?</p>' + ans('Concentration = 50 units/mL. 1,000 ÷ 50 = <b>20 mL/hr</b>.')],
 ['Calc 5', '<p>Child weighs 44 lb. Order: 15 mg/kg/day divided every 8 hrs. mg per dose?</p>' + ans('44 ÷ 2.2 = 20 kg. 15 × 20 = 300 mg/day ÷ 3 = <b>100 mg per dose</b>.')],
 ['Calc 6', '<p>Order: dopamine 5 mcg/kg/min, client 80 kg. Bag: 400 mg in 250 mL. mL/hr?</p>' + ans('Dose: 5 × 80 = 400 mcg/min × 60 = 24,000 mcg/hr = 24 mg/hr. Concentration: 400 mg/250 mL = 1.6 mg/mL. 24 ÷ 1.6 = <b>15 mL/hr</b>.')],
 ['Calc 7', '<p>Order: levothyroxine 0.15 mg. Available: 75 mcg tablets. How many tablets?</p>' + ans('0.15 mg = 150 mcg. 150 ÷ 75 = <b>2 tablets</b>.')],
 ['Calc 8', '<p>Safe range for a drug: 25–50 mg/kg/day. Child 18 kg is ordered 300 mg every 6 hrs. Safe?</p>' + ans('Safe range = 450–900 mg/day. Ordered = 300 × 4 = 1,200 mg/day → <b>exceeds safe dose: hold and clarify</b>.')],
 ['Calc 9', '<p>Heparin 25,000 units in 250 mL is running at 12 mL/hr. How many units/hr is the client receiving?</p>' + ans('Concentration = 100 units/mL. 12 × 100 = <b>1,200 units/hr</b>.')],
 ['Calc 10', '<p>Order: furosemide 40 mg IV push. Vial: 10 mg/mL. Recommended rate: no faster than 20 mg/min. How many mL, and over how long?</p>' + ans('40 ÷ 10 = <b>4 mL</b>. 40 mg ÷ 20 mg/min = <b>at least 2 minutes</b> (about 1 mL every 30 sec).')],
 ['Calc 11', '<p>Order: regular insulin infusion 0.1 units/kg/hr. Client 70 kg. Bag: 100 units in 100 mL NS. mL/hr?</p>' + ans('0.1 × 70 = 7 units/hr. Concentration = 1 unit/mL → <b>7 mL/hr</b>.')],
 ['Calc 12', '<p>750 mL remain in a bag running at 125 mL/hr. It is 1400. When will it finish?</p>' + ans('750 ÷ 125 = 6 hr → <b>2000</b>.')],
 ['Calc 13', '<p>Order: cefazolin 1 g IV. Vial says: add 2.5 mL sterile water to yield 330 mg/mL. How many mL do you draw up?</p>' + ans('1 g = 1,000 mg. 1,000 ÷ 330 × 1 = 3.03 → <b>3 mL</b>.')],
 ['Calc 14', '<p>Order: acetaminophen 15 mg/kg PO for a 9 kg infant. Available: 160 mg/5 mL. How many mL?</p>' + ans('15 × 9 = 135 mg. 135 ÷ 160 × 5 = 4.2 → <b>4.2 mL</b> (oral syringe).')]
], 'Work it on paper first; NCLEX gives an on-screen calculator.')}

<h4>Worked cases: clinical judgment</h4>
${FIG.tabs([
 ['Case 1', '<p>The nurse is about to give digoxin 0.125 mg PO. Apical pulse is 54. The client reports nausea and “yellowish” vision. What is the best action?</p>' + dec('<b>Answer: Hold the dose and notify the provider; check the K and digoxin level.</b> HR under 60 plus GI and vision changes suggests toxicity. Giving it “because it is ordered” is wrong. Rechecking the pulse in an hour and then giving it ignores the symptoms. Calling pharmacy first delays the provider who must decide.')],
 ['Case 2', '<p>Four meds are due at 0900. Which should the nurse question before giving? A) Metoprolol for HR 88, BP 132/80. B) Morphine 4 mg IV for pain 8/10, RR 9, drowsy. C) Furosemide for K 4.1. D) Regular insulin per sliding scale for glucose 220 with breakfast present.</p>' + dec('<b>Answer: B.</b> RR 9 with sedation = respiratory depression risk; hold the opioid, stimulate the client, and be ready with naloxone. A, C and D have safe assessment findings.')],
 ['Case 3', '<p>A nurse gave a client another client’s antihypertensive. What does the nurse do first?</p>' + dec('<b>Answer: Assess the client</b> (BP, HR, LOC). Then notify the provider, follow orders, and complete an incident report. Filling out the report first, or charting “incident report filed” in the record, is wrong.')],
 ['Case 4', '<p>SATA: which actions are correct for an IM iron injection by Z-track? A) Use a new needle after drawing up. B) Pull the skin to the side before inserting. C) Massage the site after. D) Wait 10 seconds before withdrawing. E) Use the ventrogluteal site.</p>' + dec('<b>Answer: A, B, D, E.</b> A new needle keeps iron off the skin track. Massaging (C) pushes the drug into tissue and stains it.')],
 ['Case 5', '<p>A client with dysphagia has metoprolol XL, docusate capsule, and acetaminophen tablets ordered. What should the nurse do about the metoprolol XL?</p>' + dec('<b>Answer: Do not crush it; contact the provider or pharmacist</b> for an alternative (immediate-release or another form). Crushing an extended-release tablet releases the whole dose at once (overdose, bradycardia, hypotension). The acetaminophen can be crushed or given as a liquid.')],
 ['Case 6', '<p>An 82-year-old is prescribed diphenhydramine at bedtime for sleep. What is the nurse’s concern?</p>' + dec('<b>Answer: It is on the Beers list.</b> Anticholinergic effects cause confusion, urinary retention, constipation and falls in older adults. Discuss a safer option with the provider; teach sleep hygiene. Simply giving it with the bed alarm on misses the problem.')],
 ['Case 7', '<p>After teaching about a fentanyl patch, which statement needs more teaching? A) “I’ll write the date on each new patch.” B) “I’ll fold the old patch sticky sides together.” C) “I can use my electric blanket on my back over the patch.” D) “I’ll put each new patch on a different spot.”</p>' + dec('<b>Answer: C.</b> Heat increases fentanyl absorption and can cause fatal respiratory depression. A, B and D are correct.')],
 ['Case 8', '<p>The nurse checks a vancomycin trough that is higher than the target range. The next dose is due now. What is the best action?</p>' + dec('<b>Answer: Hold the dose and notify the provider/pharmacist.</b> A high trough means the drug is not clearing (kidney injury risk). Also review creatinine and urine output. Giving it and drawing another level later causes harm.')]
], 'Decide, then tap. Say why each wrong option is wrong.')}

${FIG.qc([["Best IM site for an infant?","Vastus lateralis."],["Preferred adult IM site?","Ventrogluteal."],["Heparin SC: rub or aspirate?","Neither."],["Drip rate formula?","(mL × drop factor) ÷ minutes."],["1 kg = ? lb","2.2 lb."],["Dry powder inhaler technique?","Don’t shake; inhale fast and deep."],["Client says pill looks different?","Stop and recheck before giving."],["Assess first before digoxin?","Apical pulse for 1 full minute."],["Can IV potassium be pushed?","Never. Diluted, on a pump."],["Trough drawn when?","Just before the next dose."],["Naloxone, protamine, vitamin K reverse?","Opioids, heparin, warfarin."],["Antidote for magnesium toxicity?","Calcium gluconate."],["Medication error: first step?","Assess the client."],["Write 0.5 or .5?","0.5 (leading zero); never a trailing zero."],["Can an LPN give IV push meds?","Generally no: RN task (state rules vary)."],["Sublingual nitro: swallow?","No: let it dissolve under the tongue."],["Feeding-tube meds flush?","15–30 mL water before, between, after."],["Beers drug classes to avoid?","Anticholinergics, benzodiazepines, long-acting sulfonylureas."]])}` },

{ id: 'phd-cardio', cat: 'pharm', full: true, title: 'Cardiovascular & blood drugs: antihypertensives, anticoagulants, antiplatelets, antiarrhythmics, lipids', quiz: /\bACE\b|beta-block|calcium channel|diuretic|furosemide|spironolactone|digoxin|amiodarone|nitroglycerin|statin|heparin|enoxaparin|warfarin|apixaban|clopidogrel|alteplase|anticoagulant|antidote|hydralazine|atropine/i, html: `

<p class="callout">Cardiovascular drugs change four things: <b>heart rate, blood pressure, fluid volume, and clotting</b>. Almost every NCLEX question about them comes back to one idea: <b>the drug can overshoot</b>. A drug that lowers BP can drop it too far; a diuretic that removes fluid also removes potassium; an anticoagulant that prevents clots can cause bleeding. Expect questions on what to check before giving (HR, BP, K, INR, aPTT), when to hold, the antidote, the side effect that is an emergency (angioedema, bleeding, digoxin toxicity), and teaching about diet and interactions.</p>

<h4>How these drugs work (plain English)</h4>
<div class="dz"><h4>The big picture</h4>
<dl><dt>Blood pressure</dt><dd>BP = how much the heart pumps × how tight the vessels are. Drugs lower BP by slowing/weakening the heart (beta-blockers, some calcium channel blockers), relaxing vessels (ACE inhibitors, ARBs, dihydropyridine CCBs, hydralazine, nitrates), or removing fluid (diuretics).</dd>
<dt>The RAAS</dt><dd>When the kidneys sense low flow, they release renin → angiotensin II (squeezes vessels) → aldosterone (holds sodium and water, dumps potassium). <b>ACE inhibitors and ARBs block this chain</b>, so vessels relax and the body keeps potassium → that is why <b>hyperkalemia</b> is their lab problem. Spironolactone blocks aldosterone → also high K.</dd>
<dt>Preload and afterload</dt><dd>Preload = how much blood fills the heart (lowered by diuretics, nitrates). Afterload = how hard the heart pushes against the vessels (lowered by ACE inhibitors, ARBs, hydralazine). Heart failure drugs lower both.</dd>
<dt>Clotting</dt><dd>Platelets stick first (antiplatelets like aspirin and clopidogrel stop this, mainly for arterial clots: MI, stroke, stents). Then clotting factors build fibrin (anticoagulants like heparin, warfarin and DOACs stop this, mainly for venous clots and atrial fibrillation). Thrombolytics dissolve a clot already formed.</dd></dl></div>

<h4>Antihypertensives and heart failure drugs</h4>
<table class="tbl"><tr><th>Class (suffix)</th><th>Examples</th><th>Key side effects</th><th>Nursing / teaching</th></tr>
<tr><td><b>ACE inhibitors (-pril)</b></td><td>Lisinopril, enalapril, captopril</td><td><b>Dry cough</b>, <b>hyperkalemia</b>, first-dose hypotension, <b>angioedema</b> (emergency), kidney effects</td><td>Rise slowly, avoid K supplements/salt substitutes, report facial/tongue swelling, <b>not in pregnancy</b></td></tr>
<tr><td><b>ARBs (-sartan)</b></td><td>Losartan, valsartan</td><td>Like ACE without cough; hyperkalemia, angioedema (rare)</td><td>Not in pregnancy</td></tr>
<tr><td>ARNI</td><td>Sacubitril/valsartan</td><td>Hypotension, high K, angioedema</td><td>Heart failure; never with an ACE inhibitor (36-hour washout)</td></tr>
<tr><td><b>Beta-blockers (-olol)</b></td><td>Metoprolol, atenolol, carvedilol, propranolol</td><td><b>Bradycardia</b>, hypotension, fatigue, <b>masks hypoglycemia</b>, bronchospasm (nonselective), depression, erectile dysfunction</td><td><b>Hold if HR under 60 or SBP under 90-100</b> (per order); don’t stop suddenly (rebound tachycardia/angina); caution asthma/COPD (propranolol)</td></tr>
<tr><td><b>Calcium channel blockers</b></td><td>Amlodipine, nifedipine (-dipine); diltiazem, verapamil</td><td>Hypotension, <b>peripheral edema</b>, headache, flushing; diltiazem/verapamil: bradycardia, <b>constipation</b></td><td><b>No grapefruit juice</b>; check BP/HR</td></tr>
<tr><td><b>Loop diuretics</b></td><td>Furosemide, bumetanide</td><td><b>Hypokalemia</b>, dehydration, hypotension, <b>ototoxicity</b> (fast IV push), hyperglycemia, high uric acid</td><td>Give in the <b>morning</b>; daily weight; K-rich foods/supplement; IV push slowly (about 20 mg/min)</td></tr>
<tr><td>Thiazide diuretics</td><td>Hydrochlorothiazide, chlorthalidone</td><td>Hypokalemia, hyponatremia, <b>hypercalcemia</b>, hyperglycemia, high uric acid</td><td>Morning dosing; sulfa allergy caution</td></tr>
<tr><td><b>Potassium-sparing</b></td><td>Spironolactone, eplerenone, triamterene</td><td><b>Hyperkalemia</b>, gynecomastia (spironolactone)</td><td><b>Avoid K-rich salt substitutes and supplements</b>; monitor K</td></tr>
<tr><td>Alpha-blockers</td><td>Prazosin, doxazosin, terazosin</td><td><b>First-dose orthostatic hypotension</b></td><td>First dose at bedtime</td></tr>
<tr><td>Central alpha-2 agonist</td><td>Clonidine</td><td>Dry mouth, sedation, <b>rebound hypertension</b> if stopped abruptly</td><td>Taper; patch weekly</td></tr>
<tr><td>Vasodilators</td><td>Hydralazine, nitroprusside</td><td>Reflex tachycardia, headache; hydralazine: lupus-like syndrome; nitroprusside: cyanide toxicity, protect from light</td><td>Frequent BP; nitroprusside on a pump with continuous BP (often arterial line)</td></tr>
<tr><td><b>Nitrates</b></td><td>Nitroglycerin, isosorbide</td><td>Headache, hypotension, dizziness</td><td>No PDE-5 inhibitors; see angina section</td></tr></table>
<div class="memo">Diuretic potassium rule: <b>“Loops and thiazides LOSE it; spironolactone SAVES it.”</b> ACE/ARB + spironolactone + salt substitute = triple hit on K.</div>

<h4>Antiarrhythmics, digoxin, and emergency heart drugs</h4>
<table class="tbl"><tr><th>Drug</th><th>Use</th><th>Watch for</th><th>Nursing</th></tr>
<tr><td><b>Digoxin</b></td><td>HF symptoms, rate control in atrial fibrillation</td><td>Toxicity: N/V, anorexia, visual halos (yellow-green), bradycardia, dysrhythmias; worse with <b>low K</b>, low Mg, high Ca, kidney disease</td><td>Apical pulse 1 min; hold under 60 (adult); level 0.5–2.0 ng/mL; watch K; antidote digoxin immune fab</td></tr>
<tr><td><b>Amiodarone</b></td><td>Atrial fibrillation, VT/VF</td><td><b>Pulmonary toxicity</b>, thyroid problems, liver toxicity, photosensitivity, blue-gray skin, bradycardia, QT prolongation, corneal deposits</td><td>Baseline chest X-ray, LFTs, TFTs; sunscreen; many interactions (raises digoxin, warfarin); new cough/dyspnea → report</td></tr>
<tr><td>Adenosine</td><td>Stable SVT</td><td>Brief asystole, flushing, chest pressure</td><td>Rapid IV push + flush, close to the heart; warn the client; continuous ECG</td></tr>
<tr><td>Diltiazem IV</td><td>Rate control (A-fib)</td><td>Hypotension, bradycardia</td><td>Continuous monitoring</td></tr>
<tr><td>Atropine</td><td>Symptomatic bradycardia</td><td>Tachycardia, dry mouth, urinary retention, blurred vision</td><td>Usually 1 mg IV every 3–5 min (max 3 mg); prepare pacing if ineffective</td></tr>
<tr><td>Epinephrine</td><td>Cardiac arrest, anaphylaxis</td><td>Tachycardia, hypertension, dysrhythmias</td><td>Arrest: 1 mg IV/IO every 3–5 min; anaphylaxis: IM in the thigh</td></tr>
<tr><td>Lidocaine</td><td>Ventricular dysrhythmias</td><td>Confusion, tinnitus, seizures (toxicity)</td><td>Neuro checks</td></tr></table>
${FIG.ecgGallery(['brady','afib','svt'])}

<h4>Angina drugs and lipids</h4>
<div class="dz"><h4>Nitroglycerin rules</h4>
<dl><dt>Sublingual</dt><dd>Stop activity, sit down, 1 tablet under the tongue. If pain is not better or is worse <b>5 minutes after the first dose, call 911</b>. May repeat every 5 min, up to 3 doses (per provider instructions).</dd>
<dt>Storage</dt><dd>Original dark glass bottle, away from heat and moisture; fresh tablets cause a slight tingle; replace per expiration.</dd>
<dt>Patch/ointment</dt><dd>Rotate sites, remove old patch, a <b>nitrate-free period</b> (often 10–12 hr overnight) prevents tolerance. Wear gloves when applying.</dd>
<dt>Never with</dt><dd>Sildenafil, tadalafil, vardenafil (severe hypotension). Usually avoid within 24–48 hr.</dd>
<dt>IV</dt><dd>Titrate to chest pain and BP; hold for SBP under 90 (per protocol).</dd></dl></div>
<table class="tbl"><tr><th>Lipid drug</th><th>Examples</th><th>Watch for</th><th>Teaching</th></tr>
<tr><td><b>Statins (-statin)</b></td><td>Atorvastatin, simvastatin, rosuvastatin</td><td><b>Muscle pain (rhabdomyolysis)</b>, liver toxicity</td><td>Report unexplained muscle pain/weakness, dark urine; LFTs, CK if symptoms; simvastatin/lovastatin at <b>bedtime</b>; avoid grapefruit (some); not in pregnancy</td></tr>
<tr><td>Cholesterol absorption inhibitor</td><td>Ezetimibe</td><td>Diarrhea, mild</td><td>Often with a statin</td></tr>
<tr><td>Niacin</td><td>Nicotinic acid</td><td>Flushing, liver injury, high glucose, gout</td><td>Aspirin 30 min before reduces flushing (per provider)</td></tr>
<tr><td>Fibrates</td><td>Fenofibrate, gemfibrozil</td><td>Gallstones, myopathy (higher with statins)</td><td>Lower triglycerides</td></tr>
<tr><td>Bile acid sequestrants</td><td>Cholestyramine</td><td>Constipation, binds other drugs</td><td>Take other drugs 1 hr before or 4–6 hr after</td></tr>
<tr><td>PCSK9 inhibitors</td><td>Evolocumab, alirocumab</td><td>Injection-site reactions</td><td>SC every 2–4 weeks</td></tr></table>

<h4>Anticoagulants, antiplatelets, thrombolytics</h4>
<table class="tbl"><tr><th>Anticoagulant / antiplatelet</th><th>Monitor</th><th>Antidote</th><th>Key points</th></tr>
<tr><td><b>Heparin</b> (IV/SC)</td><td><b>aPTT</b> (1.5–2.5× control) or anti-Xa; platelets (HIT)</td><td><b>Protamine sulfate</b></td><td>Pump, high-alert; SC: abdomen, don’t aspirate/rub; works immediately</td></tr>
<tr><td><b>Enoxaparin</b> (LMWH)</td><td>Platelets, anti-Xa sometimes; kidney function</td><td>Protamine (partial)</td><td>Prefilled syringe, <b>don’t expel the air bubble</b>, abdomen, don’t rub; spinal/epidural hematoma risk</td></tr>
<tr><td><b>Warfarin</b> (PO)</td><td><b>PT/INR</b> (goal 2–3; often 2.5–3.5 for mechanical mitral valves)</td><td><b>Vitamin K</b> (FFP/PCC for bleeding)</td><td>Takes 3–5 days to work (overlap with heparin); <b>consistent vitamin K intake</b>; many interactions (antibiotics, amiodarone, NSAIDs, aspirin, garlic, ginkgo, alcohol); not in pregnancy; same time daily; medical ID</td></tr>
<tr><td><b>DOACs</b>: apixaban, rivaroxaban, dabigatran</td><td>No routine INR; kidney function</td><td>Andexanet alfa (Xa inhibitors), <b>idarucizumab</b> (dabigatran)</td><td>Don’t skip doses (short half-life → clot risk); rivaroxaban with food; dabigatran: don’t open capsules</td></tr>
<tr><td><b>Aspirin</b></td><td>Bleeding</td><td></td><td>GI bleed, tinnitus (toxicity); no aspirin in children (Reye); stop about 7 days before surgery (per provider)</td></tr>
<tr><td><b>Clopidogrel</b>, ticagrelor, prasugrel</td><td>Bleeding</td><td></td><td>Don’t stop early after a stent (stent thrombosis); PPIs (omeprazole) may reduce clopidogrel effect</td></tr>
<tr><td><b>Thrombolytics</b>: alteplase, tenecteplase</td><td>Bleeding, neuro checks</td><td>(Aminocaproic acid)</td><td>Strict contraindications (recent surgery, active bleeding, prior hemorrhagic stroke, uncontrolled BP); for stroke, BP must be under 185/110 before; no IM injections; minimize punctures; sudden headache or LOC change = possible brain bleed → stop infusion</td></tr></table>
<div class="dz"><h4>Heparin-induced thrombocytopenia (HIT)</h4>
<dl><dt>What</dt><dd>An immune reaction, usually 5–10 days after starting heparin: platelets fall by 50% or more, and paradoxically new <b>clots</b> form.</dd>
<dt>Action</dt><dd>Stop <b>all</b> heparin (including flushes and enoxaparin), notify the provider, expect a non-heparin anticoagulant (argatroban, bivalirudin), add “heparin allergy” to the record.</dd></dl></div>

<h4>Labs to know</h4>
<table class="tbl"><tr><th>Lab</th><th>Normal (approx.)</th><th>Nursing meaning</th></tr>
<tr><td>Potassium</td><td>3.5–5.0 mEq/L</td><td>Low: risk with loops/thiazides, raises digoxin toxicity. High: ACE/ARB/spironolactone → hold and report over 5.0–5.5 per order</td></tr>
<tr><td>PT / INR</td><td>11–13.5 sec / about 0.8–1.1</td><td>Warfarin goal INR 2–3; over 3 → hold and report; over 4–5 or bleeding → vitamin K per order</td></tr>
<tr><td>aPTT</td><td>About 30–40 sec</td><td>Heparin goal 1.5–2.5× control (protocol); above → adjust/stop per protocol</td></tr>
<tr><td>Platelets</td><td>150,000–400,000/mm³</td><td>Drop by half on heparin = HIT; under 50,000 = bleeding precautions</td></tr>
<tr><td>Digoxin</td><td>0.5–2.0 ng/mL</td><td>Over 2.0 = toxic</td></tr>
<tr><td>Creatinine</td><td>About 0.6–1.2 mg/dL</td><td>Rising: ACE/ARB kidney effect, DOAC/enoxaparin dosing, digoxin build-up</td></tr>
<tr><td>LDL / CK / ALT</td><td>LDL under 100 (goals vary); CK normal</td><td>High CK + muscle pain on a statin = rhabdomyolysis; ALT rise = liver</td></tr>
<tr><td>BNP</td><td>Under 100 pg/mL</td><td>Falling BNP = HF treatment working</td></tr></table>

<h4>Expected vs. report now</h4>
<table class="tbl"><tr><th>Expected / minor</th><th>Report now</th></tr>
<tr><td>Dry cough on lisinopril (report, not emergency; may switch to ARB)</td><td><b>Swollen lips, tongue, throat</b> on an ACE inhibitor (airway emergency: stop drug, airway, epinephrine per protocol)</td></tr>
<tr><td>Headache after nitroglycerin</td><td>Chest pain not relieved 5 min after first dose</td></tr>
<tr><td>Ankle swelling on amlodipine</td><td>Sudden weight gain over 2–3 lb/day with crackles</td></tr>
<tr><td>Small bruise at enoxaparin site</td><td>Black tarry stools, blood in urine, severe headache, back pain after epidural on enoxaparin</td></tr>
<tr><td>Increased urination after furosemide</td><td>Muscle weakness, leg cramps, irregular pulse (low K)</td></tr>
<tr><td>Mild fatigue starting a beta-blocker</td><td>HR 48 with dizziness, wheezing</td></tr>
<tr><td>Muscle soreness after exercise</td><td>Unexplained muscle pain with dark urine on a statin</td></tr></table>

<h4>Priority actions, safety, delegation</h4>
<div class="flow"><div><b>1. Assess</b>HR, BP, K, INR/aPTT, bleeding</div><div><b>2. Decide</b>Within parameters? Give. Outside? Hold</div><div><b>3. Report</b>SBAR to provider</div><div><b>4. Act</b>Antidote/emergency steps per order</div><div><b>5. Evaluate</b>BP, HR, weight, edema, labs</div></div>
<div class="dz"><h4>Delegation</h4>
<dl><dt>AP</dt><dd>Measure and report vital signs and daily weights, report bleeding seen during care, assist with ambulation (orthostatic hypotension). Does not decide whether to hold a drug.</dd>
<dt>LPN/LVN</dt><dd>Oral cardiac drugs and SC enoxaparin/heparin to stable clients after checking parameters; reinforce teaching.</dd>
<dt>RN</dt><dd>IV antiarrhythmics, heparin drips and titration, thrombolytics, first-dose teaching, evaluating response, assessing unstable clients.</dd></dl></div>
<div class="dz"><h4>Bleeding precautions teaching (all anticoagulants)</h4>
<dl><dt>Teach</dt><dd>Soft toothbrush, electric razor, no contact sports, avoid NSAIDs/aspirin unless prescribed, report black stools, blood in urine, gum bleeding, nosebleeds that won’t stop, unusual bruising, severe headache (brain bleed); inform dentists/surgeons; medical alert ID.</dd>
<dt>Warfarin diet</dt><dd>Do not avoid green vegetables; keep the amount <b>consistent</b> week to week so the dose stays matched. Tell the provider before big diet changes or new supplements.</dd></dl></div>
<table class="tbl"><tr><th>Teaching is effective</th><th>Needs more teaching</th></tr>
<tr><td>“I’ll get up slowly and sit on the edge of the bed first.”</td><td>“I’ll use a salt substitute with my lisinopril and spironolactone.”</td></tr>
<tr><td>“I’ll eat about the same amount of leafy greens each week.”</td><td>“I’ll stop eating all green vegetables on warfarin.”</td></tr>
<tr><td>“I’ll take my furosemide in the morning and weigh myself daily.”</td><td>“I’ll take my water pill at bedtime.”</td></tr>
<tr><td>“If I miss my apixaban, I’ll call the pharmacist about what to do.”</td><td>“I can skip apixaban on days I feel fine.”</td></tr>
<tr><td>“I won’t stop my metoprolol suddenly.”</td><td>“I’ll stop clopidogrel before my dental cleaning without asking.”</td></tr></table>

<h4>Special populations</h4>
<div class="dz"><h4>Older adults, pregnancy, children</h4>
<dl><dt>Older adults</dt><dd>Orthostatic hypotension and falls with antihypertensives and diuretics; digoxin builds up with lower kidney function (toxicity at lower levels); more bleeding on anticoagulants; dehydration from diuretics causes confusion.</dd>
<dt>Pregnancy</dt><dd>ACE inhibitors, ARBs, statins and warfarin are avoided. Labetalol, nifedipine and methyldopa are used for hypertension in pregnancy; heparin/enoxaparin are the anticoagulants of choice (do not cross the placenta).</dd>
<dt>Children</dt><dd>Digoxin: hold for infant HR under 90–110 or child under 70 (per order); use the oral syringe; two-nurse check. No aspirin for viral illness (Reye syndrome).</dd></dl></div>
<div class="trap">A client on warfarin starts a new antibiotic (e.g., sulfamethoxazole-trimethoprim or ciprofloxacin). Expect the <b>INR to rise</b>. Monitor the INR closely and watch for bleeding.</div>
<div class="trap">On furosemide plus digoxin, the client’s K is 3.1. The danger is not just “low K” but <b>digoxin toxicity</b>, because low potassium makes the heart more sensitive to digoxin. Hold digoxin and report.</div>
<div class="trap">Angioedema on an ACE inhibitor can happen after months or years of use, not only with the first dose. “I’ve taken it for 3 years, so it can’t be the pill” is wrong.</div>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p>A client taking lisinopril for 2 years arrives with a swollen tongue and lips and a hoarse voice. What is the priority?</p>' + dec('<b>Answer: Airway.</b> Stay with the client, call the rapid response team, prepare for airway support; stop the drug. Giving an antihistamine and observing, or teaching about the cough, misses a life threat. Hoarseness means the larynx is involved.')],
 ['Case 2', '<p>Which client should the nurse see first? A) Furosemide, K 3.6, voiding well. B) Metoprolol due, HR 64, BP 118/70. C) Heparin drip, new black stool and BP drop from 128/80 to 98/60. D) Atorvastatin, asking to take it in the morning.</p>' + dec('<b>Answer: C.</b> Active GI bleeding with falling BP on heparin. Stop the drip per protocol, assess, notify, expect aPTT/CBC and possibly protamine. A and B are within range; D is teaching.')],
 ['Case 3', '<p>SATA: A client is discharged on warfarin. Which statements show teaching was effective? A) “I’ll use an electric razor.” B) “I’ll take ibuprofen for headaches.” C) “I’ll keep my lab appointments for INR.” D) “I’ll tell my dentist I take warfarin.” E) “I’ll start ginkgo for my memory.”</p>' + dec('<b>Answer: A, C, D.</b> B: NSAIDs raise bleeding risk (acetaminophen is usually preferred). E: ginkgo raises bleeding risk.')],
 ['Case 4', '<p>A client on heparin for 7 days has platelets of 62,000 (was 210,000) and a new cool, pale leg. What should the nurse do first?</p>' + dec('<b>Answer: Stop the heparin and notify the provider</b> (suspected HIT with an arterial clot). Giving protamine is wrong (HIT is not heparin overdose). Switching to enoxaparin is wrong (cross-reacts). Elevating the leg worsens arterial flow.')],
 ['Case 5', '<p>A client with HF on digoxin, furosemide and lisinopril has nausea, says lights look “fuzzy and yellow,” and HR is 52. K is 3.0. Best actions?</p>' + dec('<b>Answer: Hold digoxin, notify the provider, expect a digoxin level and K replacement; continuous ECG.</b> Low K made toxicity more likely. Antiemetics alone would hide a toxic drug effect.')],
 ['Case 6', '<p>A client gets alteplase for an acute stroke. Thirty minutes in, the client reports a sudden severe headache and becomes drowsy. First action?</p>' + dec('<b>Answer: Stop the alteplase infusion</b>, then do a neuro check, notify the provider/stroke team, and prepare for emergency CT. Possible intracranial bleed. Giving acetaminophen and continuing is dangerous.')],
 ['Case 7', '<p>Which finding shows that IV furosemide for HF is working? A) K 3.2. B) Weight down 1.5 kg, fewer crackles, SpO2 up to 95%. C) Urine output 20 mL/hr. D) BP 82/50.</p>' + dec('<b>Answer: B.</b> Less fluid in the lungs and weight loss = desired effect. A and D are adverse effects; C means the drug is not working (or the client is dry).')],
 ['Case 8', '<p>A client taking sildenafil has chest pain in the ED. The provider orders nitroglycerin SL. What should the nurse do?</p>' + dec('<b>Answer: Ask when the last sildenafil dose was taken and hold the nitroglycerin while clarifying with the provider.</b> The combination can cause severe hypotension. Giving it with a fluid bolus “just in case” is not safe practice.')]
], 'Decide, then tap. Explain why each wrong option is wrong.')}

${FIG.qc([["ACE inhibitor: 2 must-know side effects?","Dry cough and angioedema (also high K)."],["Hold metoprolol when?","HR under 60 or low SBP (per order)."],["Loop diuretic main lab concern?","Hypokalemia."],["Heparin antidote / lab?","Protamine / aPTT."],["Warfarin antidote / lab?","Vitamin K / INR."],["Statin side effect to report?","Muscle pain (rhabdomyolysis)."],["Amiodarone serious toxicity?","Pulmonary toxicity (also thyroid, liver)."],["Usual warfarin INR goal?","2–3."],["Low K + digoxin = ?","Higher risk of digoxin toxicity."],["Spironolactone lab concern?","Hyperkalemia."],["Nitro SL: when to call 911?","Pain not better 5 min after the first dose."],["Adenosine technique?","Rapid IV push followed by a fast flush."],["HIT: what to stop?","All heparin, including flushes and LMWH."],["Enoxaparin air bubble?","Leave it in."],["Beta-blocker in a diabetic: concern?","Masks hypoglycemia signs (tachycardia, tremor)."],["Drugs avoided in pregnancy here?","ACE inhibitors, ARBs, statins, warfarin."],["Grapefruit juice: avoid with?","CCBs and some statins."],["Atropine is used for?","Symptomatic bradycardia."]])}` },

{ id: 'phd-resp', cat: 'pharm', full: true, title: 'Respiratory drugs: bronchodilators, steroids, leukotriene modifiers & cold/cough drugs', quiz: /albuterol|LABA|inhaled steroid|inhaler|montelukast|theophylline|ipratropium|tiotropium|cough|antihistamine/i, html: `

<p class="callout">Respiratory drugs fall into two jobs: <b>open the airway now (rescue)</b> and <b>calm the inflammation over time (control)</b>. The NCLEX tests whether you can tell them apart (albuterol for an attack, not salmeterol or montelukast), whether you know the order of inhalers (bronchodilator first, steroid second, rinse the mouth), what side effects are expected (tremor and fast heart rate with albuterol, thrush with inhaled steroids), and whether the client’s teach-back shows real understanding. Cold and allergy drugs show up as safety questions: sedation, BP rise, and older adults.</p>

<h4>How airway drugs work</h4>
<div class="dz"><h4>Why the airway narrows, and how each drug fights it</h4>
<dl><dt>Bronchospasm</dt><dd>The smooth muscle around the airways squeezes. <b>Beta-2 agonists</b> (albuterol, salmeterol) stimulate receptors that relax that muscle. Because beta receptors are also in the heart and skeletal muscle, the side effects are <b>tachycardia, palpitations and tremor</b>. They also push potassium into cells (low K with frequent doses).</dd>
<dt>Acetylcholine</dt><dd>The parasympathetic nerve tightens airways and makes mucus. <b>Anticholinergics</b> (ipratropium, tiotropium) block it → airways open, secretions dry. Side effects are “dry”: dry mouth, urinary retention, blurred vision.</dd>
<dt>Inflammation</dt><dd>Swollen, mucus-filled airway walls are the root of asthma. <b>Corticosteroids</b> calm inflammation; they work over days to weeks and do nothing for an attack in the next minute.</dd>
<dt>Leukotrienes</dt><dd>Chemicals from mast cells that cause swelling and tightening. <b>Montelukast</b> blocks them (prevention only).</dd>
<dt>Biologics</dt><dd>Antibodies against IgE or specific inflammatory signals for severe allergic or eosinophilic asthma.</dd></dl></div>
<div class="vs"><div><b>Rescue (reliever)</b><br>Albuterol, levalbuterol (SABA); ipratropium in emergencies. Works in minutes. Carry it always. Needing it more than 2 days a week = asthma not controlled.</div><div><b>Controller (maintenance)</b><br>Inhaled steroids, LABA with ICS, LAMA, montelukast, biologics. Taken every day even when well. Do not stop because the client feels fine.</div></div>
<div class="memo"><b>“SABA saves, ICS soothes, LABA lasts.”</b> If it doesn’t start with S for short, it isn’t for an attack. (Exception per newer asthma guidelines: some plans use an inhaled steroid–formoterol combination as the reliever, because formoterol starts quickly. Follow the client’s written action plan.)</div>

<h4>Drug table</h4>
<table class="tbl"><tr><th>Drug</th><th>Use</th><th>Side effects</th><th>Teaching</th></tr>
<tr><td><b>SABA</b>: albuterol, levalbuterol</td><td><b>Rescue</b> for acute bronchospasm; before exercise</td><td><b>Tachycardia</b>, tremor, nervousness, hypokalemia</td><td>Carry always; using more than 2 days/week = poor control → see provider</td></tr>
<tr><td><b>LABA</b>: salmeterol, formoterol</td><td>Long-term control (twice daily)</td><td>Tachycardia</td><td><b>Never for acute attacks</b> (salmeterol); in asthma use only <b>with an inhaled steroid</b></td></tr>
<tr><td><b>Inhaled corticosteroids</b>: fluticasone, budesonide, beclomethasone</td><td>Controller (inflammation)</td><td><b>Oral thrush</b>, hoarseness; in children slight growth slowing</td><td><b>Rinse mouth and spit</b> after use; daily even when well; takes weeks</td></tr>
<tr><td><b>Anticholinergics</b>: ipratropium (short), tiotropium, umeclidinium (long, LAMA)</td><td>COPD maintenance (and asthma add-on); ipratropium in acute attacks with albuterol</td><td>Dry mouth, urinary retention, blurred vision</td><td>Avoid spraying in eyes (glaucoma); caution BPH; tiotropium capsules go in the device, <b>never swallowed</b></td></tr>
<tr><td><b>Leukotriene modifiers</b>: montelukast</td><td>Asthma prevention, allergic rhinitis, exercise-induced</td><td><b>Neuropsychiatric effects</b> (mood changes, suicidal thoughts, nightmares)</td><td>Take in the evening; not for acute attacks; report mood or behavior changes (boxed warning)</td></tr>
<tr><td><b>Theophylline</b></td><td>Rarely used now</td><td>Narrow range 10–20 mcg/mL: toxicity → tachycardia, N/V, restlessness, seizures, dysrhythmias</td><td>Limit caffeine; smoking lowers levels (quitting raises them); many drug interactions (cimetidine, ciprofloxacin raise levels)</td></tr>
<tr><td><b>Systemic steroids</b>: prednisone, methylprednisolone</td><td>Exacerbations</td><td>Hyperglycemia, infection risk, mood, insomnia, fluid retention</td><td>With food in morning; taper if long course (more than about 2 weeks)</td></tr>
<tr><td>PDE-4 inhibitor: roflumilast</td><td>Severe COPD with chronic bronchitis</td><td>Diarrhea, weight loss, depression</td><td>Daily; weigh regularly; report mood changes</td></tr>
<tr><td>Biologics: omalizumab, mepolizumab, dupilumab</td><td>Severe allergic/eosinophilic asthma</td><td>Anaphylaxis risk (omalizumab), injection reactions</td><td>Observe after injection (per protocol); not rescue drugs</td></tr>
<tr><td>Antihistamines: diphenhydramine (1st gen), loratadine, cetirizine, fexofenadine</td><td>Allergies</td><td>1st gen: <b>sedation</b>, anticholinergic (avoid in older adults, BPH, glaucoma)</td><td>No driving with 1st gen; no alcohol</td></tr>
<tr><td>Intranasal steroids: fluticasone nasal</td><td>Allergic rhinitis</td><td>Nosebleeds, irritation</td><td>Daily for full effect; aim away from the septum</td></tr>
<tr><td>Decongestants: pseudoephedrine, phenylephrine, oxymetazoline (nasal)</td><td>Congestion</td><td><b>Raise BP and HR</b>, insomnia</td><td>Avoid with HTN, heart disease, MAOIs; nasal sprays max 3–5 days (rebound)</td></tr>
<tr><td>Cough: dextromethorphan, benzonatate, guaifenesin (expectorant), codeine</td><td>Dry cough / thick mucus</td><td>Benzonatate: swallow whole (numbs mouth/throat → choking); codeine: sedation, constipation, RR depression</td><td>Guaifenesin: drink lots of fluids; dextromethorphan + MAOIs/SSRIs → serotonin syndrome risk; codeine not for children under 12</td></tr>
<tr><td>Acetylcysteine (mucolytic)</td><td>Thick secretions; acetaminophen overdose antidote</td><td>Rotten-egg smell, bronchospasm</td><td>Have suction ready; often given with a bronchodilator</td></tr>
<tr><td>Smoking cessation: nicotine replacement, varenicline, bupropion</td><td>Quitting tobacco</td><td>Varenicline: nausea, vivid dreams, mood changes; bupropion: seizure risk</td><td>Don’t smoke while on the patch; report mood changes</td></tr></table>

<h4>Inhaler technique and devices</h4>
<div class="dz"><h4>Inhaler sequence & technique</h4>
<dl><dt>Order</dt><dd><b>Bronchodilator first</b> (opens airways), wait about 5 min, then <b>steroid</b>; rinse mouth after steroid.</dd>
<dt>MDI</dt><dd>Shake, exhale fully, seal lips (or spacer), press as you start a slow deep breath, hold 10 sec, wait 1 min between puffs. <b>Spacer</b> improves delivery and reduces thrush; recommended for children and steroids.</dd>
<dt>DPI</dt><dd>Don’t shake, don’t exhale into it, quick forceful inhalation.</dd>
<dt>Soft mist inhaler</dt><dd>Slow, deep breath while pressing; hold breath up to 10 sec.</dd>
<dt>Nebulizer</dt><dd>Sit upright, breathe normally through the mouthpiece or mask until the mist stops (about 10–15 min). Good for young children and severe attacks. Check HR before and after albuterol.</dd>
<dt>Counting doses</dt><dd>Use the dose counter; don’t float canisters in water.</dd>
<dt>Cleaning</dt><dd>Rinse the MDI plastic holder and spacer per manufacturer; air dry. Keep DPIs dry.</dd></dl></div>
<div class="flow"><div><b>1. Shake</b>(MDI only)</div><div><b>2. Exhale</b>Away from the device</div><div><b>3. Seal</b>Lips around mouthpiece or spacer</div><div><b>4. Press + inhale</b>Slow and deep (MDI) / fast and deep (DPI)</div><div><b>5. Hold</b>10 seconds</div><div><b>6. Wait / rinse</b>1 min between puffs; rinse after steroid</div></div>

<h4>Diagnostics and monitoring</h4>
<table class="tbl"><tr><th>Measure</th><th>Normal / goal</th><th>What it means for the nurse</th></tr>
<tr><td>Peak expiratory flow</td><td><b>Green</b> 80–100% of personal best</td><td>Continue controllers</td></tr>
<tr><td></td><td><b>Yellow</b> 50–79%</td><td>Use rescue inhaler per action plan; call provider if not back to green</td></tr>
<tr><td></td><td><b>Red</b> under 50%</td><td>Rescue inhaler and emergency care now</td></tr>
<tr><td>SpO2</td><td>95–100% (88–92% acceptable in many COPD clients)</td><td>Falling SpO2 with an attack = escalate</td></tr>
<tr><td>ABG PaCO2</td><td>35–45 mm Hg</td><td>In an asthma attack PaCO2 starts low (fast breathing). A <b>normal or rising PaCO2</b> in a struggling client = tiring out → respiratory failure</td></tr>
<tr><td>Potassium</td><td>3.5–5.0 mEq/L</td><td>Frequent albuterol and steroids can lower it</td></tr>
<tr><td>Glucose</td><td>70–99 fasting</td><td>Systemic steroids raise it; check in diabetics</td></tr>
<tr><td>Theophylline level</td><td>10–20 mcg/mL</td><td>Over 20: hold and report (seizure, dysrhythmia risk)</td></tr>
<tr><td>Spirometry (FEV1)</td><td>Improves 12% or more after bronchodilator in asthma</td><td>Shows reversible airway narrowing</td></tr></table>
<p><b>Peak flow technique:</b> stand, move the marker to zero, deep breath, seal lips, blow out as hard and fast as possible, do it 3 times and record the <b>highest</b>. Personal best is measured during 2–3 weeks of good control.</p>

<h4>Expected vs. report now</h4>
<table class="tbl"><tr><th>Expected (teach, continue)</th><th>Report now</th></tr>
<tr><td>Fine tremor and HR 105 after albuterol</td><td>HR over 120–130, chest pain, palpitations with irregular rhythm</td></tr>
<tr><td>Dry mouth on tiotropium</td><td>Unable to urinate, eye pain/blurred vision (angle-closure)</td></tr>
<tr><td>Mild hoarseness on an inhaled steroid</td><td>White patches that don’t wipe off, painful swallowing (thrush needing treatment)</td></tr>
<tr><td>Nightmares once on montelukast</td><td>Depression, agitation, suicidal thoughts</td></tr>
<tr><td>Sleepiness on diphenhydramine</td><td>Confusion or urinary retention in an older adult</td></tr>
<tr><td>Wheezing that improves after treatment</td><td><b>Silent chest</b> (wheeze disappears but client is still struggling), can’t speak, drowsy, cyanosis</td></tr></table>
<div class="trap">Wheezing that stops is not always good. In a severe attack, a <b>“quiet chest”</b> means so little air is moving that wheezes can’t be heard. Look at the client: if effort is still high, speech is short, and SpO2 is falling, this is an emergency.</div>

<h4>Acute attack: priority interventions</h4>
<div class="flow"><div><b>1. Position</b>High Fowler’s, stay with the client</div><div><b>2. Oxygen</b>Target SpO2 per order</div><div><b>3. SABA</b>Albuterol neb/MDI (often with ipratropium)</div><div><b>4. Systemic steroid</b>Oral or IV early</div><div><b>5. Severe</b>IV magnesium, escalate airway support</div><div><b>6. Evaluate</b>RR, SpO2, speech, peak flow, breath sounds</div></div>
<p>A calm, reassuring nurse lowers the client’s anxiety and work of breathing. Do not leave a client in respiratory distress to get supplies or teach; delegate gathering supplies instead.</p>

<h4>Safety, delegation, and teaching</h4>
<div class="dz"><h4>Who does what</h4>
<dl><dt>RN</dt><dd>Assesses breathing before and after a treatment, decides if the client is getting better or worse, initial inhaler teaching, IV steroids/magnesium.</dd>
<dt>LPN/LVN</dt><dd>Scheduled inhaled or oral meds to stable clients, reinforces inhaler teaching, reports changes.</dd>
<dt>AP</dt><dd>Measure SpO2 and vital signs on stable clients, help the client sit up, report breathing changes. Not: assess lung sounds or give inhalers.</dd>
<dt>Respiratory therapist</dt><dd>Often gives nebulizer treatments; the nurse still evaluates the response.</dd></dl></div>
<table class="tbl"><tr><th>Teaching is effective</th><th>Needs more teaching</th></tr>
<tr><td>“I use my albuterol first, wait, and then use my fluticasone.”</td><td>“I take my steroid inhaler first so it can open my lungs.”</td></tr>
<tr><td>“I rinse my mouth and spit after my steroid inhaler.”</td><td>“I only use my steroid inhaler when I’m wheezing.”</td></tr>
<tr><td>“I keep my albuterol with me, even at the gym.”</td><td>“I’ll use my salmeterol if I have an attack.”</td></tr>
<tr><td>“I won’t shake my dry powder inhaler.”</td><td>“I breathe out into my dry powder inhaler before I use it.”</td></tr>
<tr><td>“Needing albuterol on 4 days this week means I should call my provider.”</td><td>“Needing albuterol every day is normal for asthma.”</td></tr>
<tr><td>“I’ll tell my provider if I feel depressed on montelukast.”</td><td>“Montelukast will stop an asthma attack.”</td></tr></table>

<h4>Special populations</h4>
<div class="dz"><h4>Children, older adults, pregnancy</h4>
<dl><dt>Children</dt><dd>MDI with spacer and face mask (under about 4–5 years), or nebulizer. Inhaled steroids may slow growth slightly; use the lowest effective dose and track height. Avoid OTC cough/cold products under age 4 (per FDA/labeling); codeine and tramadol not under 12. No aspirin (Reye).</dd>
<dt>Older adults</dt><dd>Arthritis and weak grip make MDIs hard → spacers or breath-actuated devices. First-generation antihistamines and decongestants are risky (confusion, falls, urinary retention, BP rise). Anticholinergic inhalers worsen BPH and glaucoma.</dd>
<dt>Pregnancy</dt><dd>Uncontrolled asthma is a bigger risk to the fetus than most asthma drugs. Albuterol and inhaled budesonide are commonly used; continue controllers unless told otherwise.</dd></dl></div>
<div class="trap">A client uses salmeterol for a sudden asthma attack. Wrong drug. Teach that <b>albuterol</b> is the rescue inhaler; salmeterol is a long-acting controller.</div>
<div class="trap">HR 110 and a fine tremor after albuterol is an <b>expected</b> effect, not a reason to hold the next rescue dose for a client who is still wheezing. Report HR over the ordered limit, chest pain, or dysrhythmias.</div>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p>A client with asthma has albuterol and fluticasone MDIs due now. What does the nurse do?</p>' + dec('<b>Answer: Give albuterol first, wait about 5 minutes, then fluticasone, then have the client rinse and spit.</b> Opening the airway first lets the steroid reach deeper. Giving the steroid first, or both at once, reduces benefit; skipping the rinse invites thrush.')],
 ['Case 2', '<p>A child in an asthma attack was wheezing loudly. Now the wheeze is barely heard, the child is drowsy, SpO2 88%. Which is the best interpretation?</p>' + dec('<b>Answer: Worsening; possible impending respiratory failure.</b> Call the rapid response team, high-flow O2, continuous SABA per order, prepare for airway support. “Improving because wheezing stopped” is the trap.')],
 ['Case 3', '<p>SATA: A client is started on tiotropium. Which teaching points are correct? A) Use it for sudden shortness of breath. B) Do not swallow the capsule. C) Report eye pain or difficulty urinating. D) Expect dry mouth; sip water or use sugar-free candy. E) Take it once daily.</p>' + dec('<b>Answer: B, C, D, E.</b> A is wrong: tiotropium is a long-acting maintenance drug, not a rescue inhaler.')],
 ['Case 4', '<p>A teen on montelukast tells the school nurse she has been having nightmares and has felt “really down and hopeless” for 2 weeks. Best action?</p>' + dec('<b>Answer: Assess for suicide risk now and notify the provider/parents.</b> Montelukast carries a boxed warning for neuropsychiatric effects. Reassuring her it is “just stress” or telling her to stop the drug herself is not enough.')],
 ['Case 5', '<p>An older adult with BPH and hypertension asks which cold product to buy for congestion. Which product is the best one to discuss avoiding?</p>' + dec('<b>Answer: A combination with pseudoephedrine and diphenhydramine.</b> Pseudoephedrine raises BP; diphenhydramine causes urinary retention and confusion. Saline spray and fluids are safer first steps; suggest talking with the pharmacist.')],
 ['Case 6', '<p>Which finding best shows an albuterol nebulizer treatment worked? A) HR rose from 92 to 108. B) Client now speaks in full sentences, RR 20, peak flow up from 45% to 82% of personal best. C) Client feels jittery. D) K decreased to 3.6.</p>' + dec('<b>Answer: B.</b> Improved airflow and work of breathing is the desired outcome. A, C and D are side effects, not evidence of benefit.')],
 ['Case 7', '<p>A client on theophylline started ciprofloxacin 3 days ago. Now: nausea, restlessness, HR 128. What is the priority?</p>' + dec('<b>Answer: Suspect theophylline toxicity: hold the dose, obtain a level, notify the provider, monitor for seizures and dysrhythmias.</b> Ciprofloxacin raises theophylline levels. Giving an antiemetic alone hides the cause.')]
], 'Decide, then tap. Name why each wrong answer is wrong.')}

${FIG.qc([["Rescue inhaler?","Albuterol (SABA)."],["Inhaled steroid side effect and prevention?","Thrush → rinse mouth and spit."],["Montelukast warning?","Mood changes/suicidal thoughts."],["Which inhaler first?","Bronchodilator, then steroid."],["Decongestants avoided in?","Hypertension, heart disease."],["Albuterol side effects?","Tachycardia, tremor, nervousness."],["Salmeterol for an attack?","No: long-acting controller only."],["Peak flow yellow zone?","50–79% of personal best."],["Peak flow red zone?","Under 50%: rescue inhaler + emergency care."],["Tiotropium side effects?","Dry mouth, urinary retention, blurred vision."],["Dry powder inhaler: shake?","No; inhale fast and deep."],["MDI: hold breath how long?","About 10 seconds."],["Theophylline therapeutic range?","10–20 mcg/mL."],["Silent chest in an attack means?","Very little air movement: emergency."],["Benzonatate teaching?","Swallow whole; don’t chew."],["Guaifenesin teaching?","Drink plenty of fluids."],["Nasal decongestant spray limit?","3–5 days (rebound congestion)."],["Rising PaCO2 in an asthma attack?","Client is tiring: respiratory failure risk."]])}` },

{ id: 'phd-endo', cat: 'pharm', full: true, title: 'Endocrine drugs: insulin, oral diabetes drugs, thyroid, steroids, bone', quiz: /insulin|metformin|sulfonylurea|GLP-1|glucagon|levothyroxine|antithyroid|steroid|desmopressin|alendronate|bisphosphonate/i, html: `

<p class="callout">Endocrine drugs <b>replace a hormone that is missing</b> (insulin, levothyroxine, hydrocortisone, desmopressin) or <b>block a hormone that is too high</b> (methimazole, PTU). The danger is almost always <b>too much or too little</b>: too much insulin → hypoglycemia; too much thyroid hormone → a racing heart; stopping steroids suddenly → adrenal crisis; too much desmopressin → water intoxication. The NCLEX tests timing (insulin peaks, levothyroxine on an empty stomach, bisphosphonates upright), what to hold (metformin before contrast), which symptoms to report (sore throat on methimazole), and teaching that is or is not understood.</p>

<h4>How these drugs work</h4>
<div class="dz"><h4>Hormones in plain English</h4>
<dl><dt>Insulin</dt><dd>The “key” that lets glucose into cells and pushes potassium into cells. Without it, glucose builds up in the blood and the body burns fat → ketones (DKA in type 1). Too much → blood glucose falls and the brain is starved (shaky, sweaty, confused).</dd>
<dt>Oral diabetes drugs</dt><dd>They help the body’s own insulin: make the liver release less glucose (metformin), squeeze more insulin out of the pancreas (sulfonylureas: can cause lows), make cells more sensitive (pioglitazone), boost gut hormones (GLP-1, DPP-4), or dump glucose into the urine (SGLT2).</dd>
<dt>Thyroid hormone</dt><dd>Sets the body’s speed (metabolism). Levothyroxine replaces it; methimazole and PTU stop the gland from making it.</dd>
<dt>Cortisol</dt><dd>The stress hormone: keeps BP and glucose up, calms inflammation. Long-term steroid pills make the adrenal glands “go to sleep,” so stopping suddenly leaves the body with no cortisol → adrenal crisis.</dd>
<dt>ADH</dt><dd>Tells the kidneys to keep water. Desmopressin replaces it in diabetes insipidus; too much dilutes the blood (low sodium).</dd></dl></div>

<h4>Insulin</h4>
${FIG.insulin()}
<table class="tbl"><tr><th>Insulin</th><th>Onset</th><th>Peak</th><th>Duration</th><th>Remember</th></tr>
<tr><td>Lispro, aspart, glulisine (rapid)</td><td>~15 min</td><td>~1 hr</td><td>3–5 hrs</td><td>Meal must be ready (give within 15 min of eating)</td></tr>
<tr><td>Regular (short)</td><td>30–60 min</td><td>2–3 hrs</td><td>5–8 hrs</td><td>Only IV insulin; give 30 min before meals SC</td></tr>
<tr><td>NPH (intermediate)</td><td>1–2 hrs</td><td>4–12 hrs</td><td>12–18 hrs</td><td>Cloudy; roll gently; snack around peak</td></tr>
<tr><td>Glargine, detemir, degludec (long)</td><td>1–2 hrs</td><td>None</td><td>~24 hrs</td><td>Don’t mix; basal; give even if NPO (dose may be adjusted per order)</td></tr></table>
<div class="dz"><h4>Insulin essentials</h4>
<dl><dt>Mixing</dt><dd>Air into NPH (cloudy), air into regular (clear), draw up <b>clear first, then cloudy</b>. Never mix glargine or detemir with anything.</dd>
<dt>Sites</dt><dd>Abdomen absorbs fastest. Rotate within one area to prevent lipohypertrophy (lumpy fat slows absorption). No massage.</dd>
<dt>Storage</dt><dd>Unopened in the refrigerator; in-use vial or pen at room temperature for about 28 days (check the product). Never freeze or leave in heat.</dd>
<dt>IV insulin</dt><dd>Regular insulin only, on a pump, hourly glucose, watch <b>potassium</b> (insulin drives K into cells → hypokalemia). High-alert: independent double-check.</dd>
<dt>Sick days</dt><dd>Keep taking insulin (illness raises glucose), check glucose every 2–4 hr, check ketones if over 240 (per provider), drink fluids, call the provider for vomiting or ketones. See the Diabetes lesson for DKA/HHS details.</dd></dl></div>
<div class="flow"><div><b>1. Recognize</b>Glucose under 70: shaky, sweaty, fast HR, confused</div><div><b>2. Treat 15</b>15 g fast carbs (4 oz juice, glucose tabs)</div><div><b>3. Recheck 15</b>Glucose in 15 min; repeat if still under 70</div><div><b>4. Then eat</b>Snack or meal with protein once over 70</div><div><b>5. Can’t swallow?</b>Glucagon IM/SC/nasal or IV dextrose; turn on side</div></div>

<h4>Non-insulin diabetes drugs</h4>
<table class="tbl"><tr><th>Class</th><th>Examples</th><th>Action</th><th>Key adverse effects</th><th>Hold / monitor / teach</th></tr>
<tr><td><b>Biguanide</b></td><td>Metformin</td><td>Liver makes less glucose</td><td>GI upset, <b>lactic acidosis</b> (rare), B12 deficiency long term; no hypoglycemia alone</td><td>First line; with meals; <b>hold for iodinated contrast</b> and 48 hr after (restart when kidney function OK, per protocol); avoid if eGFR under 30; limit alcohol</td></tr>
<tr><td><b>Sulfonylureas</b></td><td>Glipizide, glyburide, glimepiride</td><td>Pancreas releases more insulin</td><td><b>Hypoglycemia</b>, weight gain</td><td>With breakfast; don’t skip meals; alcohol → disulfiram-like reaction (some); avoid glyburide in older adults</td></tr>
<tr><td>Meglitinides</td><td>Repaglinide, nateglinide</td><td>Quick, short insulin release</td><td>Hypoglycemia</td><td>Take with meals; skip the dose if skipping the meal</td></tr>
<tr><td>Thiazolidinediones</td><td>Pioglitazone</td><td>Cells more insulin-sensitive</td><td>Fluid retention, weight gain, liver injury, fractures</td><td><b>Avoid in heart failure</b>; daily weights; liver monitoring</td></tr>
<tr><td>DPP-4 inhibitors</td><td>Sitagliptin, linagliptin</td><td>Boost gut hormones</td><td>Low hypoglycemia risk; pancreatitis rare; joint pain</td><td>Report severe abdominal pain</td></tr>
<tr><td>SGLT2 inhibitors</td><td>Empagliflozin, dapagliflozin (-gliflozin)</td><td>Kidneys spill glucose into urine</td><td>UTIs, genital yeast infections, dehydration, <b>euglycemic DKA</b></td><td>Heart/kidney benefits; hygiene and fluids; usually held about 3 days before surgery (per protocol)</td></tr>
<tr><td>GLP-1 agonists (and dual GIP/GLP-1)</td><td>Semaglutide, liraglutide, dulaglutide, tirzepatide</td><td>More insulin with meals, slower stomach emptying, less appetite</td><td>Nausea, vomiting, weight loss; <b>pancreatitis</b>; gallbladder disease; thyroid C-cell tumor warning</td><td>Weekly or daily injection (oral semaglutide: empty stomach); not with personal/family history of medullary thyroid cancer or MEN2; tell anesthesia (aspiration risk)</td></tr>
<tr><td>Glucagon</td><td>Injection, nasal powder</td><td>Liver releases stored glucose</td><td>Nausea, vomiting</td><td>Severe hypoglycemia when can’t swallow; turn on side; give food once awake; less effective if liver glycogen is depleted (alcohol, starvation)</td></tr></table>
<div class="memo"><b>“Sulfonylureas and insulin Sink sugar; metformin and the -gliptins rarely do.”</b> When a question asks which drug causes hypoglycemia, pick insulin or a sulfonylurea (or meglitinide).</div>

<h4>Thyroid drugs</h4>
<table class="tbl"><tr><th>Drug</th><th>Action</th><th>Adverse effects</th><th>Nursing / teaching</th></tr>
<tr><td><b>Levothyroxine</b></td><td>Replaces T4</td><td>Too much = hyperthyroid signs (tachycardia, chest pain, palpitations, insomnia, heat intolerance, weight loss)</td><td>Morning, empty stomach, 30–60 min before breakfast; separate from calcium/iron/antacids by 4 hrs; lifelong; narrow index; same brand; TSH checked about 6–8 weeks after a dose change; <b>start low in older adults and heart disease</b>; dose often rises in pregnancy</td></tr>
<tr><td>Methimazole / PTU</td><td>Block thyroid hormone production</td><td><b>Agranulocytosis</b> (sore throat, fever → report); liver toxicity (PTU more); rash</td><td>CBC; PTU in 1st trimester, methimazole after; takes weeks to work</td></tr>
<tr><td>Potassium iodide (SSKI, Lugol’s)</td><td>Shrinks gland and blocks release</td><td>Metallic taste, teeth staining, iodism</td><td>Before thyroidectomy (reduces vascularity), thyroid storm; dilute in juice, straw (stains teeth)</td></tr>
<tr><td>Propranolol</td><td>Blocks symptoms</td><td>Bradycardia, bronchospasm</td><td>Controls tachycardia/tremor while antithyroid drugs start working</td></tr>
<tr><td>Radioactive iodine</td><td>Destroys thyroid tissue</td><td>Later hypothyroidism</td><td>Not in pregnancy; limit close contact and flush twice for a few days per instructions; lifelong levothyroxine likely</td></tr></table>

<h4>Steroids, adrenal and pituitary drugs</h4>
<table class="tbl"><tr><th>Drug</th><th>Key point</th></tr>
<tr><td><b>Corticosteroids</b> (prednisone, hydrocortisone, dexamethasone, methylprednisolone)</td><td>Hyperglycemia, infection (signs masked), osteoporosis, ulcers, fluid retention, high BP, low K, mood changes/psychosis, poor healing, cataracts, Cushingoid features; <b>taper, never stop abruptly</b>; with food in the morning; stress doses for illness/surgery; avoid live vaccines on high doses</td></tr>
<tr><td>Hydrocortisone IV</td><td>Adrenal crisis: give with IV fluids (NS, often with dextrose); watch BP, glucose, K, Na</td></tr>
<tr><td>Fludrocortisone</td><td>Mineralocorticoid for Addison’s: watch for fluid retention, high BP, low K; daily weight</td></tr>
<tr><td><b>Desmopressin (DDAVP)</b></td><td>Diabetes insipidus, bedwetting: watch for <b>water intoxication/hyponatremia</b> (headache, confusion, weight gain, seizures); limit fluids at night (enuresis); daily weight, Na; nasal spray absorption drops with congestion</td></tr>
<tr><td>Vasopressin</td><td>DI, varices bleeding, shock: may cause chest pain (coronary vasoconstriction); watch for tissue ischemia at IV site</td></tr>
<tr><td>Octreotide</td><td>Acromegaly, varices, carcinoid: gallstones, glucose changes</td></tr>
<tr><td>Growth hormone (somatropin)</td><td>Children with deficiency: SC injection, hyperglycemia, hip/knee pain (slipped epiphysis), track growth</td></tr></table>

<h4>Bone drugs</h4>
<table class="tbl"><tr><th>Bone drugs</th><th>Key point</th></tr>
<tr><td><b>Bisphosphonates</b> (alendronate, risedronate, ibandronate, zoledronic acid IV)</td><td>Morning, empty stomach, <b>full glass (6–8 oz) of plain water</b>, <b>upright 30 min</b> (60 min ibandronate), no food/other meds for 30 min; esophagitis (report heartburn, painful swallowing); jaw osteonecrosis (dental check first); atypical femur fractures (report thigh/groin pain); check Ca and vitamin D</td></tr>
<tr><td>Raloxifene</td><td>Clot risk (DVT/PE), hot flashes; stop 72 hrs before prolonged immobility</td></tr>
<tr><td>Calcium + vitamin D</td><td>Calcium carbonate with food; calcium citrate any time; constipation; separate from levothyroxine, iron, tetracyclines, bisphosphonates</td></tr>
<tr><td>Calcitonin (nasal)</td><td>Alternate nostrils; rhinitis</td></tr>
<tr><td>Denosumab, teriparatide</td><td>Injections; hypocalcemia (denosumab); teriparatide: orthostatic dizziness, limited duration</td></tr></table>

<h4>Labs and monitoring</h4>
<table class="tbl"><tr><th>Lab</th><th>Normal (approx.)</th><th>Nursing meaning</th></tr>
<tr><td>Glucose (fasting)</td><td>70–99 mg/dL (hospital goals often 140–180)</td><td>Under 70: treat now. Rising on steroids: may need insulin coverage</td></tr>
<tr><td>Hemoglobin A1C</td><td>Under 5.7% normal; under 7% common diabetes goal</td><td>Shows 2–3 months of control; the best evidence that long-term treatment works</td></tr>
<tr><td>Potassium</td><td>3.5–5.0 mEq/L</td><td>Falls with IV insulin and steroids; check before and during insulin drips</td></tr>
<tr><td>Creatinine / eGFR</td><td>eGFR over 60</td><td>Metformin contraindicated if eGFR under 30; review before contrast</td></tr>
<tr><td>TSH</td><td>About 0.4–4.0 mIU/L</td><td>On levothyroxine: high TSH = dose too low; low TSH = dose too high</td></tr>
<tr><td>Free T4</td><td>About 0.8–1.8 ng/dL</td><td>Rising on levothyroxine = replacement working</td></tr>
<tr><td>WBC / ANC</td><td>WBC 5,000–10,000</td><td>Falling on methimazole/PTU = agranulocytosis: hold and report</td></tr>
<tr><td>Sodium</td><td>135–145 mEq/L</td><td>Falling on desmopressin = water intoxication; rising in untreated DI</td></tr>
<tr><td>Calcium</td><td>9–10.5 mg/dL</td><td>Correct low calcium before bisphosphonates/denosumab</td></tr></table>

<h4>Expected vs. report now</h4>
<table class="tbl"><tr><th>Expected / minor</th><th>Report now</th></tr>
<tr><td>Nausea in the first weeks of a GLP-1 agonist</td><td>Severe abdominal pain radiating to the back (pancreatitis), persistent vomiting</td></tr>
<tr><td>Loose stools starting metformin</td><td>Muscle pain, rapid breathing, unusual drowsiness (lactic acidosis)</td></tr>
<tr><td>Mild increase in appetite on prednisone</td><td>Black stools, fever, severe mood changes or psychosis, glucose over 300</td></tr>
<tr><td>Feeling better 2–3 weeks into levothyroxine</td><td>Chest pain, palpitations, HR over 100 (dose too high)</td></tr>
<tr><td>Mild rash on methimazole (report at next contact)</td><td>Sore throat and fever (agranulocytosis)</td></tr>
<tr><td>Less thirst and urination on desmopressin</td><td>Headache, confusion, weight gain (hyponatremia)</td></tr>
<tr><td>Brief stomach upset on alendronate</td><td>Painful swallowing, chest pain behind the breastbone (esophagitis)</td></tr></table>

<h4>Priority actions, delegation, teaching</h4>
<div class="flow"><div><b>1. Check glucose</b>Before insulin and when symptoms appear</div><div><b>2. Treat lows first</b>Rule of 15 beats every other task</div><div><b>3. Check meal + K</b>Tray here? K normal before IV insulin?</div><div><b>4. Give or hold</b>Per order and findings</div><div><b>5. Evaluate</b>Glucose trends, A1C, TSH, Na, weight</div></div>
<div class="dz"><h4>Delegation</h4>
<dl><dt>AP</dt><dd>Point-of-care glucose checks on stable clients (where facility allows) and report results; give a conscious client juice when the nurse directs; daily weights. Not: give insulin, decide on a sliding-scale dose, or assess symptoms.</dd>
<dt>LPN/LVN</dt><dd>SC insulin and oral drugs to stable clients (with high-alert double-check per policy); reinforce teaching.</dd>
<dt>RN</dt><dd>IV insulin, insulin drips, initial diabetes teaching, assessing an unstable client (DKA, adrenal crisis, thyroid storm), evaluating outcomes.</dd></dl></div>
<table class="tbl"><tr><th>Teaching is effective</th><th>Needs more teaching</th></tr>
<tr><td>“I take my levothyroxine with water when I wake up, then breakfast an hour later.”</td><td>“I take my thyroid pill with my calcium and coffee at breakfast.”</td></tr>
<tr><td>“If I get sick, I’ll still take my insulin and check my sugar more often.”</td><td>“If I can’t eat because I’m sick, I’ll skip my insulin.”</td></tr>
<tr><td>“I’ll stay sitting up for 30 minutes after my alendronate.”</td><td>“I’ll take alendronate at bedtime so I can sleep through the stomach upset.”</td></tr>
<tr><td>“I’ll call if I get a sore throat or fever on methimazole.”</td><td>“A sore throat is just a cold; I’ll keep taking methimazole.”</td></tr>
<tr><td>“I’ll never stop prednisone suddenly; I’ll follow the taper.”</td><td>“I feel better, so I’ll stop my prednisone today.”</td></tr>
<tr><td>“I draw up the clear insulin before the cloudy.”</td><td>“I mix my glargine with my lispro to save a shot.”</td></tr></table>

<h4>Special populations</h4>
<div class="dz"><h4>Older adults, pregnancy, children</h4>
<dl><dt>Older adults</dt><dd>Hypoglycemia may look like confusion or a fall, not sweating; beta-blockers mask signs. Avoid glyburide (long-acting lows). Start levothyroxine low (angina, dysrhythmias). Steroids worsen bone loss, glucose, and confusion.</dd>
<dt>Pregnancy</dt><dd>Insulin is preferred for diabetes in pregnancy (metformin sometimes used). Levothyroxine dose often must increase; keep taking it. PTU in the 1st trimester, then methimazole. Radioactive iodine is contraindicated.</dd>
<dt>Children</dt><dd>Type 1 diabetes: insulin doses change with growth and activity; teach school staff about hypoglycemia and glucagon. Desmopressin for bedwetting: limit fluids in the evening. Long-term steroids can slow growth.</dd></dl></div>
<div class="trap">A client on long-term prednisone says she stopped it last week because she “felt better” and now feels weak and dizzy, with low BP. Suspect <b>adrenal insufficiency</b>. Steroids must be tapered.</div>
<div class="trap">Glargine is given at its usual time even when a client is NPO (often at a reduced dose per order), because it is basal insulin, not meal insulin. Holding <b>all</b> insulin for NPO in a type 1 client can lead to DKA. Rapid-acting meal insulin is the one usually held.</div>
<div class="trap">Choosing “give orange juice” for a client who is unconscious or can’t swallow is wrong (aspiration). Use glucagon or IV dextrose, and turn the client on the side.</div>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p>At 1130 a client who received NPH at 0700 is sweaty, shaky and says “I feel weird.” Fingerstick: 58 mg/dL. Client is alert and can swallow. First action?</p>' + dec('<b>Answer: Give 15 g of fast carbohydrate (4 oz juice or glucose tablets), recheck in 15 minutes.</b> NPH peaks about 4–12 hr after the dose. Calling the provider first delays treatment; giving glucagon is for clients who can’t swallow; a sandwich alone is too slow.')],
 ['Case 2', '<p>A client on metformin is scheduled for a CT with IV contrast this afternoon. Best action?</p>' + dec('<b>Answer: Verify the order to hold metformin</b> (before or at the time of contrast and for 48 hours after, restarted when kidney function is confirmed, per protocol). Giving it as usual risks lactic acidosis if kidney injury occurs. Canceling the CT is outside the nurse’s role.')],
 ['Case 3', '<p>Which client should the nurse see first? A) Type 2 diabetes, glucose 190 before lunch. B) Client on methimazole with fever 101.8°F and a sore throat. C) Client on levothyroxine asking about taking it with coffee. D) Client on pioglitazone with 1+ ankle edema, stable weight.</p>' + dec('<b>Answer: B.</b> Possible agranulocytosis: infection can become life-threatening. Hold the drug, check a CBC, notify. A is mildly high; C is teaching; D needs follow-up but is stable.')],
 ['Case 4', '<p>SATA: A client is starting alendronate. Which instructions are correct? A) Take with a full glass of plain water. B) Take with orange juice to improve absorption. C) Stay upright for at least 30 minutes. D) Take first thing in the morning before food. E) Report pain when swallowing. F) Have a dental exam before starting long-term therapy.</p>' + dec('<b>Answer: A, C, D, E, F.</b> B is wrong: anything other than plain water (juice, coffee, mineral water) blocks absorption.')],
 ['Case 5', '<p>A child receiving desmopressin for diabetes insipidus has a headache, is irritable, and gained 1.5 kg in 2 days. Sodium 128. What should the nurse do?</p>' + dec('<b>Answer: Hold the next dose, restrict fluids per order, notify the provider, and start seizure precautions.</b> These are signs of water intoxication. Encouraging fluids for the headache makes it worse.')],
 ['Case 6', '<p>A client with Addison’s disease on hydrocortisone has influenza with vomiting. Which statement by the client shows correct understanding?</p>' + dec('<b>Answer: “I need to call my provider, because I may need a higher dose or an injection while I am sick.”</b> Illness increases cortisol needs (stress dosing); vomiting means pills may not be absorbed. Skipping doses while sick can cause adrenal crisis.')],
 ['Case 7', '<p>Three months after starting levothyroxine, which finding best shows the drug is working? A) TSH 12 (was 18). B) TSH 2.1, energy improved, weight stable, HR 74. C) HR 118 and insomnia. D) Weight loss of 10 lb in 2 weeks.</p>' + dec('<b>Answer: B.</b> TSH back in range with symptoms resolved. A is improving but still too high. C and D suggest the dose is too high.')],
 ['Case 8', '<p>A client on semaglutide weekly calls with severe upper abdominal pain spreading to the back and vomiting for 6 hours. Best response?</p>' + dec('<b>Answer: Tell the client to hold the drug and seek emergency evaluation now</b> (possible pancreatitis). “Nausea is common; eat smaller meals” applies to mild early nausea only, not severe pain with vomiting.')]
], 'Decide, then tap. Explain why the wrong options are wrong.')}

${FIG.qc([["Hypoglycemia risk highest when?","At the insulin’s peak."],["Glyburide/glipizide main risk?","Hypoglycemia."],["Pioglitazone: avoid in?","Heart failure."],["Levothyroxine timing?","Morning, empty stomach, 30–60 min before food."],["Bisphosphonate: stay upright how long?","30 minutes (60 for ibandronate)."],["Desmopressin overdose sign?","Hyponatremia/water intoxication (headache, confusion)."],["Only insulin given IV?","Regular insulin."],["Mixing order?","Clear (regular) before cloudy (NPH)."],["Rule of 15?","15 g fast carbs, recheck in 15 min."],["Unconscious and hypoglycemic?","Glucagon or IV dextrose; turn on side."],["Metformin and IV contrast?","Hold per protocol; restart after kidney check."],["Methimazole: report what?","Sore throat and fever (agranulocytosis)."],["Antithyroid drug in 1st trimester?","PTU."],["Stopping steroids suddenly causes?","Adrenal crisis."],["SGLT2 inhibitor infections?","UTIs and genital yeast infections."],["GLP-1 contraindication?","Personal/family history of medullary thyroid cancer or MEN2."],["Best lab for long-term diabetes control?","Hemoglobin A1C."],["IV insulin: which electrolyte to watch?","Potassium (falls)."]])}` }


);
})();
