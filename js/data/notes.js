/* NCLEX Prep — high-yield review notes (original summaries). */
window.NCLEX_NOTES = [
{ id: 'labs', title: 'Lab values you must know', html: `
<p class="callout">Know these cold. On the NCLEX, the question is usually <b>“is this value dangerous for this client, right now?”</b> Ask which organ is threatened (heart, airway, brain, bleeding) and act on the value that can kill first: assess the client, hold the related drug, notify.</p>
<h4>Must-know normals</h4>
<table class="tbl">
<tr><th>Test</th><th>Normal</th><th>Why it matters</th></tr>
<tr><td>Sodium</td><td>135–145 mEq/L</td><td>Brain: confusion, seizures when low</td></tr>
<tr><td>Potassium</td><td>3.5–5.0 mEq/L</td><td>Heart: dysrhythmias, the most dangerous electrolyte</td></tr>
<tr><td>Calcium</td><td>9.0–10.5 mg/dL</td><td>Tetany, laryngospasm when low</td></tr>
<tr><td>Magnesium</td><td>1.8–2.6 mEq/L</td><td>Dysrhythmias; low Mg keeps K and Ca low</td></tr>
<tr><td>Phosphorus</td><td>3.0–4.5 mg/dL</td><td>Moves opposite to calcium (high in CKD)</td></tr>
<tr><td>Chloride</td><td>98–106 mEq/L</td><td>Lost with vomiting / NG suction</td></tr>
<tr><td>Glucose (fasting)</td><td>70–99 mg/dL</td><td>Treat under 70</td></tr>
<tr><td>HbA1c</td><td>&lt;5.7% normal; goal &lt;7% in diabetes</td><td>Average glucose over about 3 months</td></tr>
<tr><td>BUN / Creatinine</td><td>10–20 / 0.6–1.2 mg/dL</td><td>Kidney function; creatinine is more specific</td></tr>
<tr><td>Hgb</td><td>M 14–18, F 12–16 g/dL</td><td>Transfusion is often considered under 7</td></tr>
<tr><td>Hct</td><td>M 42–52%, F 37–47%</td><td>High = dehydration; low = bleeding or dilution</td></tr>
<tr><td>WBC</td><td>5,000–10,000/mm³</td><td>Infection; neutropenia (ANC under 1,000)</td></tr>
<tr><td>Platelets</td><td>150,000–400,000/mm³</td><td>Bleeding precautions under 50,000</td></tr>
<tr><td>INR</td><td>0.8–1.1 (warfarin goal 2–3)</td><td>Warfarin monitoring; antidote vitamin K</td></tr>
<tr><td>aPTT</td><td>30–40 sec (heparin 1.5–2.5× control)</td><td>Heparin monitoring; antidote protamine</td></tr>
<tr><td>Albumin</td><td>3.5–5.0 g/dL</td><td>Nutrition, wound healing, edema when low</td></tr>
<tr><td>Lactate</td><td>&lt;2 mmol/L</td><td>Sepsis / hypoperfusion (4 or more = severe)</td></tr>
<tr><td>BNP</td><td>&lt;100 pg/mL</td><td>Heart failure; falling BNP = treatment working</td></tr>
<tr><td>Troponin</td><td>Very low / undetectable</td><td>Most specific for heart muscle injury; serial draws</td></tr>
<tr><td>Ammonia</td><td>About 10–80 mcg/dL (lab-specific)</td><td>High = hepatic encephalopathy → lactulose</td></tr>
<tr><td>Urine specific gravity</td><td>1.005–1.030</td><td>High = dehydration, SIADH; low = DI, overhydration</td></tr>
</table>
<h4>Danger zone → first action</h4>
<p class="muted small">Exact critical (“panic”) limits vary by lab; these are typical teaching values.</p>
<table class="tbl">
<tr><th>Result</th><th>Danger</th><th>First action</th></tr>
<tr><td>K over 6.0 (or any K over 5.0 with ECG changes)</td><td>Peaked T → wide QRS → arrest</td><td>Cardiac monitor, notify; calcium gluconate, insulin + dextrose per order</td></tr>
<tr><td>K under 3.0</td><td>U waves, ventricular dysrhythmias, digoxin toxicity</td><td>Monitor, hold digoxin/loop diuretic, replace per order (check urine output first)</td></tr>
<tr><td>Na under 120 or over 160</td><td>Seizures, coma</td><td>Seizure precautions, neuro checks; correct slowly</td></tr>
<tr><td>Glucose under 70 (awake) / unresponsive</td><td>Brain injury</td><td>15 g fast carbs, recheck in 15 min / IV dextrose or glucagon</td></tr>
<tr><td>Calcium low + tingling or stridor</td><td>Laryngospasm</td><td>Airway; IV calcium gluconate per order</td></tr>
<tr><td>Platelets under 20,000</td><td>Spontaneous bleeding (brain, GI)</td><td>Bleeding precautions, neuro checks, notify; no IM, no rectal</td></tr>
<tr><td>Hgb under 7</td><td>Poor O2 delivery</td><td>Assess for bleeding, VS; prepare for transfusion</td></tr>
<tr><td>ANC under 500 or temp 100.4°F (38°C)+ in neutropenia</td><td>Sepsis</td><td>Report now; cultures, then antibiotics within the hour</td></tr>
<tr><td>INR over 4 (warfarin) / aPTT above goal</td><td>Bleeding</td><td>Hold the drug, assess for bleeding, notify; vitamin K / protamine per order</td></tr>
<tr><td>Rising troponin + chest pain</td><td>MI</td><td>12-lead ECG, MI protocol</td></tr>
<tr><td>Lactate 4 or more</td><td>Severe hypoperfusion (sepsis/shock)</td><td>Sepsis bundle: cultures, antibiotics, 30 mL/kg crystalloid</td></tr>
<tr><td>Digoxin over 2.0 / lithium 1.5 or more</td><td>Toxicity</td><td>Hold the dose, notify, assess (HR, GI, tremor)</td></tr>
<tr><td>Creatinine rising (e.g., 0.9 → 1.8)</td><td>Acute kidney injury</td><td>Hold nephrotoxic drugs/metformin before contrast; I&amp;O; notify</td></tr>
</table>
<h4>Drug levels</h4>
<table class="tbl">
<tr><th>Drug</th><th>Therapeutic</th><th>Toxicity clue</th></tr>
<tr><td>Digoxin</td><td>0.5–2.0 ng/mL</td><td>Anorexia, N/V, halos / yellow-green vision, bradycardia</td></tr>
<tr><td>Lithium</td><td>0.6–1.2 mEq/L (toxic ≥1.5)</td><td>Vomiting, diarrhea, coarse tremor, confusion</td></tr>
<tr><td>Phenytoin</td><td>10–20 mcg/mL</td><td>Nystagmus, ataxia, slurred speech</td></tr>
<tr><td>Magnesium sulfate</td><td>About 4–7 mEq/L</td><td>Loss of reflexes, RR under 12, low urine output</td></tr>
<tr><td>Vancomycin / gentamicin</td><td>Trough per protocol (drawn just before the next dose)</td><td>Rising creatinine, hearing loss, tinnitus</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Lab calls a critical value</td><td>RN must receive it</td><td>Write it down, read it back, assess the client, notify the provider (SBAR)</td></tr>
<tr><td>K 6.9, normal ECG, hard draw</td><td>Possible hemolyzed sample</td><td>Assess, monitor, request a redraw (act at once if ECG changes)</td></tr>
<tr><td>Digoxin due, K 3.1</td><td>Low K raises dig toxicity</td><td>Hold digoxin, notify</td></tr>
<tr><td>Enoxaparin/heparin, platelets dropped by half on day 7</td><td>HIT</td><td>Stop heparin products, notify</td></tr>
<tr><td>Metformin + CT with contrast, creatinine 2.4</td><td>Lactic acidosis risk</td><td>Hold metformin, notify</td></tr>
<tr><td>Creatinine 5.8 in a dialysis client</td><td>Expected baseline</td><td>Not the priority; look for the acute problem</td></tr>
<tr><td>BUN 40, creatinine 1.0</td><td>Dehydration (ratio over 20:1) or GI bleed</td><td>Assess fluid status, stool; fluids as ordered</td></tr>
<tr><td>Vancomycin trough high, dose due</td><td>Drug not clearing</td><td>Hold the dose, check creatinine, notify</td></tr>
<tr><td>Hct 55% with poor intake</td><td>Hemoconcentration</td><td>Fluids as ordered; recheck</td></tr>
</table>
<div class="trap"><b>Trap:</b> a lab slightly off and <i>expected</i> for the disease (creatinine 1.8 in CKD, PaCO2 50 in a COPD client at baseline) is usually NOT the priority. A <b>new</b> or <b>dangerous</b> value for this situation is (K 6.2, platelets 18,000).</div>
<div class="trap"><b>Trap:</b> change from baseline beats the number. Creatinine 0.9 → 1.8 after surgery is AKI even though 1.8 “looks small.”</div>
<div class="trap"><b>Trap:</b> calcium gluconate protects the heart in hyperkalemia but does <b>not</b> lower K. Insulin + dextrose, albuterol, binders, diuretics or dialysis lower it.</div>
<div class="trap"><b>Trap:</b> never give IV potassium by push or IM. Diluted, on a pump, usually no faster than 10 mEq/hr peripherally; confirm urine output (30 mL/hr or more) first.</div>
<div class="memo"><b>“Sodium = Swelling brain, Potassium = Pumping heart, Calcium = Cramping muscles.”</b> WarfarIN → INR → vitamin K; HePTTarin → aPTT → Protamine.</div>
<p class="muted small">Go deeper: <a href="#notes/rrpd-labs">Laboratory values: normals, critical values &amp; what to do</a> · <a href="#notes/pad-fluids">Fluids, electrolytes &amp; acid-base</a> · <a href="#notes/pad-heme">Anemias, bleeding disorders &amp; DIC</a></p>
${FIG.qc([["Normal potassium?","3.5–5.0 mEq/L."],["Normal sodium?","135–145 mEq/L."],["Platelet count that calls for bleeding precautions?","Under 50,000 (spontaneous bleeding risk under 20,000)."],["Warfarin goal INR and antidote?","Usually 2–3; vitamin K."],["Heparin lab, goal and antidote?","aPTT about 1.5–2.5× control; protamine sulfate."],["Lab most specific for kidney function?","Creatinine (0.6–1.2 mg/dL)."],["Lab most specific for MI?","Troponin, drawn serially."],["Digoxin due, apical HR 72, K 3.0: give it?","No. Hold and notify: low K increases digoxin toxicity."],["Toxic lithium level?","1.5 mEq/L or higher (therapeutic about 0.6–1.2)."],["When is a trough drawn?","Just before the next dose (within about 30 min)."],["Client on chemo has temp 100.6°F and ANC 400: priority?","Report immediately: neutropenic fever is an emergency (cultures, then antibiotics fast)."],["Lab calls a critical K: first two steps?","Read back the value, then assess the client (monitor, symptoms) and notify."]])}` },

{ id: 'abg', title: 'ABG interpretation in 4 steps', html: `
<p class="callout">The NCLEX gives you numbers plus a story: name the imbalance, link it to the cause, and choose the fix. <b>Treat the cause</b> (breathe for the CO2 problem, fix the disease for the HCO3 problem), and always look at the client, not just the gas.</p>
<h4>Normals</h4>
<table class="tbl">
<tr><th>Value</th><th>Normal</th><th>Controlled by</th></tr>
<tr><td>pH</td><td>7.35–7.45 (7.40 = midpoint)</td><td>Balance of the two below</td></tr>
<tr><td>PaCO2</td><td>35–45 mm Hg</td><td>Lungs (acid): fast, minutes</td></tr>
<tr><td>HCO3</td><td>22–26 mEq/L</td><td>Kidneys (base): slow, hours to days</td></tr>
<tr><td>PaO2</td><td>80–100 mm Hg</td><td>Oxygenation, not acid-base</td></tr>
</table>
<h4>The 4-step method</h4>
<div class="flow"><div><b>1. pH</b>Under 7.35 = acidosis · over 7.45 = alkalosis · 7.35–7.45 = normal (possibly fully compensated).</div><div><b>2. PaCO2</b>Is it abnormal and moving <i>opposite</i> to pH (high CO2 + low pH, or low CO2 + high pH)? → <b>respiratory</b> cause.</div><div><b>3. HCO3</b>Is it abnormal and moving in the <i>same</i> direction as pH (low + low, or high + high)? → <b>metabolic</b> cause. (ROME: Respiratory Opposite, Metabolic Equal.)</div><div><b>4. Compensation</b>Other value normal = <b>uncompensated</b> · other value abnormal in the compensating direction, pH still abnormal = <b>partially compensated</b> · pH back in 7.35–7.45 = <b>fully compensated</b> (pH under 7.40 → acidosis was primary; over 7.40 → alkalosis).</div></div>
<div class="memo"><b>Tic-tac-toe shortcut:</b> label each value A (acid), N (normal) or B (base). pH low = A; CO2 high = A; HCO3 low = A. The value that lines up with pH is the cause; the other one is the compensation (or N if uncompensated).</div>
<h4>The four imbalances</h4>
<table class="tbl">
<tr><th>Imbalance</th><th>Common causes</th><th>Signs</th><th>Nursing fix</th></tr>
<tr><td>Respiratory acidosis (pH ↓, CO2 ↑)</td><td>Hypoventilation: COPD, opioid/sedative overdose, neuromuscular weakness (MG, GBS), atelectasis, pneumonia</td><td>Drowsy, headache, confusion, shallow slow breaths</td><td>Improve ventilation: HOB up, cough/deep breathe, naloxone if opioid, BiPAP/intubation if severe</td></tr>
<tr><td>Respiratory alkalosis (pH ↑, CO2 ↓)</td><td>Hyperventilation: anxiety, pain, early PE, fever, high altitude, overventilation on the ventilator</td><td>Lightheaded, tingling fingers/lips, palpitations</td><td>Treat the cause: calm, coach slow breathing, pain relief; check for PE/hypoxia</td></tr>
<tr><td>Metabolic acidosis (pH ↓, HCO3 ↓)</td><td>DKA, lactic acidosis (sepsis, shock), kidney failure, diarrhea, aspirin overdose</td><td>Kussmaul breathing, headache, confusion, hyperkalemia, dysrhythmias</td><td>Fix the disease: fluids + insulin (DKA), perfusion (sepsis), dialysis; bicarbonate only per order</td></tr>
<tr><td>Metabolic alkalosis (pH ↑, HCO3 ↑)</td><td>Vomiting, NG suction, diuretics (low K), antacid / bicarbonate overuse</td><td>Shallow slow breaths, muscle twitching, low K, dysrhythmias</td><td>Replace fluids, K and Cl per order; stop the loss</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Post-op, on PCA morphine, RR 8, sleepy</td><td>Respiratory acidosis</td><td>Stimulate, stop opioid, support breathing, naloxone per order</td></tr>
<tr><td>Anxious, tingling fingers, RR 32</td><td>Respiratory alkalosis</td><td>Stay, coach slow breathing; rule out hypoxia/PE</td></tr>
<tr><td>Deep rapid breathing, fruity breath, glucose 480</td><td>Metabolic acidosis (DKA), Kussmaul = compensation</td><td>IV fluids, then insulin; monitor K</td></tr>
<tr><td>3 days of vomiting or NG suction</td><td>Metabolic alkalosis + low K</td><td>Replace fluids/K; cardiac monitor</td></tr>
<tr><td>Severe diarrhea</td><td>Metabolic acidosis (bicarb lost in stool)</td><td>Fluids and electrolytes</td></tr>
<tr><td>COPD client, PaCO2 50, HCO3 32, pH 7.36</td><td>Compensated chronic respiratory acidosis (baseline)</td><td>Not the priority; avoid high-flow O2 (SpO2 goal 88–92%)</td></tr>
<tr><td>Sudden dyspnea after surgery, pH 7.49, CO2 30</td><td>Respiratory alkalosis from early PE</td><td>HOB up, O2, rapid response</td></tr>
<tr><td>Before drawing an ABG from the radial artery</td><td>Collateral circulation</td><td>Allen test; after: pressure 5 min (longer on anticoagulants), sample on ice per policy</td></tr>
</table>
<div class="trap"><b>Trap:</b> Kussmaul breathing is the lungs <b>compensating</b> for metabolic acidosis. Do not treat it as a respiratory problem or give a paper bag.</div>
<div class="trap"><b>Trap:</b> in a fully compensated gas the pH is normal: decide the primary problem by which side of 7.40 the pH sits on.</div>
<div class="trap"><b>Trap:</b> acidosis drives potassium out of cells (hyperkalemia). As acidosis is corrected (e.g., insulin in DKA), K falls fast: monitor and replace.</div>
<div class="trap"><b>Trap:</b> PaO2 tells you about oxygen, not acid-base. Low PaO2 (under 80) with any gas = hypoxemia; treat it.</div>
<p class="muted small">Go deeper: <a href="#notes/rrpd-abg">ABG interpretation drills</a> · <a href="#notes/pad-fluids">Fluids, electrolytes &amp; acid-base</a> · <a href="#notes/pad-diabetes">Diabetes, DKA &amp; HHS</a></p>
${FIG.qc([["pH 7.30, PaCO2 55, HCO3 24?","Uncompensated respiratory acidosis."],["pH 7.50, PaCO2 30, HCO3 23?","Uncompensated respiratory alkalosis."],["pH 7.28, PaCO2 40, HCO3 16?","Uncompensated metabolic acidosis."],["pH 7.52, PaCO2 44, HCO3 34?","Uncompensated metabolic alkalosis."],["pH 7.32, PaCO2 30, HCO3 15?","Partially compensated metabolic acidosis (lungs blowing off CO2)."],["pH 7.37, PaCO2 60, HCO3 33?","Fully compensated respiratory acidosis (pH on the acid side of 7.40), typical of COPD."],["What does ROME stand for?","Respiratory Opposite (pH and CO2), Metabolic Equal (pH and HCO3)."],["Which organ compensates fastest?","Lungs (minutes); kidneys take hours to days."],["Kussmaul respirations signal what?","Compensation for metabolic acidosis (e.g., DKA)."],["Prolonged NG suction leads to which imbalance?","Metabolic alkalosis (loss of acid), often with low K."],["Opioid overdose with RR 6 leads to which imbalance?","Respiratory acidosis (CO2 retention)."],["Test before a radial ABG?","Allen test for ulnar collateral flow."]])}` },

{ id: 'electrolytes', title: 'Electrolyte imbalances', html: `
<p class="callout">The NCLEX asks you to match the imbalance to its cause, spot the dangerous sign (ECG change, seizure, airway), and pick the safe treatment. <b>Potassium kills through the heart; sodium through the brain; calcium through the airway and muscles.</b> Any K or Ca problem → cardiac monitor first.</p>
<h4>Potassium (3.5–5.0 mEq/L)</h4>
<table class="tbl">
<tr><th></th><th>Hypokalemia (&lt;3.5)</th><th>Hyperkalemia (&gt;5.0)</th></tr>
<tr><td>Causes</td><td>Loop/thiazide diuretics, vomiting, NG suction, diarrhea, insulin, alkalosis, low Mg</td><td>Kidney failure, ACE inhibitors/ARBs, spironolactone, acidosis (DKA), crush injury/burns, hemolyzed sample</td></tr>
<tr><td>Signs</td><td>Weakness, leg cramps, constipation/ileus, shallow breathing, increased digoxin toxicity</td><td>Muscle weakness (ascending), paresthesias, diarrhea/cramps, bradycardia</td></tr>
<tr><td>ECG</td><td>Flat or inverted T, <b>U waves</b>, ST depression, PVCs</td><td><b>Peaked T</b>, flat P, long PR, <b>wide QRS</b> → VF/asystole</td></tr>
<tr><td>Treatment</td><td>K replacement PO (with food) or IV: diluted, on a pump, usually ≤10 mEq/hr peripheral; never IV push; check urine output; fix Mg</td><td>Monitor; <b>calcium gluconate</b> (protects heart) → insulin + dextrose, albuterol (shift K) → binders, loop diuretic, dialysis (remove); low-K diet</td></tr>
</table>
<h4>Sodium (135–145 mEq/L)</h4>
<table class="tbl">
<tr><th></th><th>Hyponatremia (&lt;135)</th><th>Hypernatremia (&gt;145)</th></tr>
<tr><td>Causes</td><td>SIADH, water excess, thiazides, heart failure, vomiting/diarrhea replaced with water only, adrenal insufficiency</td><td>Dehydration, diabetes insipidus, poor water intake (older adults, tube feeding), hypertonic fluids</td></tr>
<tr><td>Signs</td><td>Headache, confusion, nausea, lethargy, <b>seizures</b>, coma (brain swells)</td><td>Thirst, dry sticky mucosa, restlessness, agitation, fever, seizures (brain shrinks)</td></tr>
<tr><td>ECG</td><td>No specific change</td><td>No specific change</td></tr>
<tr><td>Treatment</td><td>Seizure precautions; fluid restriction (SIADH); NS or hypertonic saline (severe, ICU); <b>correct slowly</b> (risk of osmotic demyelination)</td><td>Hypotonic fluids / free water slowly (risk of cerebral edema); desmopressin for DI; daily weights</td></tr>
</table>
<h4>Calcium (9.0–10.5 mg/dL) and magnesium (1.8–2.6 mEq/L)</h4>
<table class="tbl">
<tr><th></th><th>Causes</th><th>Signs</th><th>ECG</th><th>Treatment</th></tr>
<tr><td>Hypocalcemia</td><td>After thyroidectomy/parathyroidectomy, CKD, pancreatitis, low Mg, many blood transfusions</td><td>Tingling around mouth/fingers, cramps, <b>Chvostek and Trousseau</b>, tetany, laryngospasm, seizures</td><td>Prolonged QT</td><td>IV calcium gluconate (slow, cardiac monitor), oral Ca + vitamin D; seizure precautions; airway</td></tr>
<tr><td>Hypercalcemia</td><td>Cancer, hyperparathyroidism, prolonged immobility, thiazides</td><td>“Bones, stones, groans, moans”: weakness, kidney stones, constipation, confusion, low reflexes</td><td>Shortened QT</td><td>IV NS + fluids, loop diuretic, calcitonin/bisphosphonates; mobilize; strain urine</td></tr>
<tr><td>Hypomagnesemia</td><td>Alcohol use disorder, malnutrition, diuretics, diarrhea, refeeding</td><td>Tremors, <b>hyperreflexia</b>, tetany, seizures; K and Ca stay low</td><td>Prolonged QT, <b>torsades</b></td><td>IV magnesium (check reflexes, RR, urine output); seizure precautions</td></tr>
<tr><td>Hypermagnesemia</td><td>Kidney failure, Mg antacids/laxatives, magnesium sulfate infusion</td><td><b>Hyporeflexia</b>, flushing, low BP, respiratory depression</td><td>Bradycardia, long PR, wide QRS, heart block</td><td>Stop Mg; <b>calcium gluconate</b>; fluids/diuretic; dialysis in kidney failure</td></tr>
</table>
<p class="muted small">Phosphorus (3.0–4.5 mg/dL) moves opposite to calcium: high in CKD (give phosphate binders with meals); low in refeeding syndrome (weakness, respiratory failure).</p>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Tingling lips after thyroidectomy</td><td>Hypocalcemia (parathyroids injured)</td><td>Check Chvostek/Trousseau, airway; calcium gluconate at bedside</td></tr>
<tr><td>Hoarse voice / stridor after neck surgery</td><td>Laryngospasm or swelling</td><td>Airway emergency: call rapid response</td></tr>
<tr><td>K 6.8 with peaked T waves</td><td>Hyperkalemia with cardiac effects</td><td>Monitor, notify; calcium gluconate, insulin + dextrose per order</td></tr>
<tr><td>On furosemide + digoxin, nausea and U waves</td><td>Hypokalemia → digoxin toxicity</td><td>Hold digoxin, check K and dig level, notify</td></tr>
<tr><td>K replacement ordered, urine output 15 mL/hr</td><td>Kidneys can’t clear K</td><td>Hold the K, notify</td></tr>
<tr><td>Na 118, confused</td><td>Hyponatremia (brain swelling)</td><td>Seizure precautions, neuro checks, notify</td></tr>
<tr><td>Magnesium sulfate, absent knee reflexes, RR 10</td><td>Magnesium toxicity</td><td>Stop infusion, calcium gluconate per order</td></tr>
<tr><td>Alcohol use disorder, K won’t stay up</td><td>Low magnesium</td><td>Check and replace Mg first</td></tr>
<tr><td>Bedbound client with cancer, constipated and confused</td><td>Hypercalcemia</td><td>Fluids, mobilize, check Ca</td></tr>
</table>
<div class="trap"><b>Trap:</b> IV potassium is <b>never</b> given IV push or IM, and never added to a hanging bag. Pre-mixed, pump, check urine output.</div>
<div class="trap"><b>Trap:</b> correcting sodium fast is dangerous both ways: too fast up → osmotic demyelination; too fast down → cerebral edema.</div>
<div class="trap"><b>Trap:</b> calcium gluconate in hyperkalemia stabilizes the heart; it does not lower K. Plan the next step (shift, then remove).</div>
<div class="trap"><b>Trap:</b> low Mg makes low K and low Ca refractory: replace magnesium first.</div>
<div class="memo"><b>Ca and Mg act like sedatives:</b> <b>low</b> = excitable (twitching, hyperreflexia, seizures, long QT); <b>high</b> = sluggish (weak, low reflexes, slow heart). Potassium is the exception: <b>both</b> high and low cause weakness and dysrhythmias.</div>
<p class="muted small">Go deeper: <a href="#notes/pad-fluids">Fluids, electrolytes &amp; acid-base (complete)</a> · <a href="#notes/rrpd-labs">Laboratory values</a> · <a href="#notes/phd-fluids-blood">IV fluids, electrolytes, blood products, TPN</a></p>
${FIG.qc([["Classic ECG sign of hypokalemia?","U waves (plus flat T waves)."],["Classic ECG signs of hyperkalemia?","Peaked T waves, then wide QRS, flat P."],["First drug for K 7.0 with ECG changes, and why?","IV calcium gluconate: protects the heart (does not lower K)."],["Which drugs shift K into cells?","Regular insulin with dextrose; albuterol."],["Before giving IV potassium, check?","Urine output (at least 30 mL/hr); use a pump, never IV push."],["Chvostek sign?","Tap the cheek → facial twitch: hypocalcemia."],["Trousseau sign?","BP cuff inflated → carpal (hand) spasm: hypocalcemia."],["ECG change in hypocalcemia vs hypercalcemia?","Low Ca: prolonged QT. High Ca: shortened QT."],["Antidote for magnesium sulfate toxicity?","Calcium gluconate."],["Main danger of hyponatremia?","Seizures (brain swelling); correct slowly."],["Signs of hypermagnesemia?","Low reflexes, respiratory depression, bradycardia, low BP."],["K keeps dropping despite replacement in alcohol use disorder: why?","Low magnesium: replace Mg first."]])}` },

{ id: 'meds', title: 'Pharmacology essentials', html: `
<p class="callout">NCLEX pharmacology is about safety: <b>what to check before giving, when to hold, the dangerous adverse effect, and the antidote.</b> If an assessment finding or lab in the stem makes the drug unsafe, the answer is usually “hold and notify the provider.”</p>
<h4>High-alert medications</h4>
<p>Insulin, heparin and other anticoagulants, opioids, IV potassium, chemotherapy, and magnesium sulfate. These need independent double checks (per policy), smart pumps and close monitoring.</p>
<h4>Before giving, check…</h4>
<table class="tbl">
<tr><th>Drug</th><th>Check first</th><th>Hold / report if</th></tr>
<tr><td>Digoxin</td><td>Apical pulse 1 full min, K, dig level</td><td>HR &lt;60, N/V, visual halos, K low</td></tr>
<tr><td>Beta-blockers (-olol)</td><td>HR, BP</td><td>HR &lt;60, SBP &lt;90 (or per protocol); wheezing</td></tr>
<tr><td>Calcium channel blockers</td><td>HR, BP</td><td>Hypotension, bradycardia; no grapefruit juice</td></tr>
<tr><td>ACE inhibitors (-pril) / ARBs (-sartan)</td><td>BP, K, creatinine</td><td>Hypotension, K &gt;5.0, swelling of face/tongue</td></tr>
<tr><td>Loop diuretics (furosemide)</td><td>K, BP, I&amp;O, weight</td><td>K &lt;3.5, hypotension</td></tr>
<tr><td>Spironolactone</td><td>K</td><td>K &gt;5.0</td></tr>
<tr><td>Warfarin</td><td>INR</td><td>INR above goal, bleeding</td></tr>
<tr><td>Heparin / enoxaparin</td><td>aPTT (heparin), platelets</td><td>Bleeding, platelets falling (HIT)</td></tr>
<tr><td>Insulin</td><td>Glucose; is a meal coming?</td><td>Hypoglycemia, NPO without dose change</td></tr>
<tr><td>Opioids</td><td>RR, sedation level, SpO2</td><td>RR &lt;12, increasing sedation</td></tr>
<tr><td>Metformin</td><td>Kidney function</td><td>Contrast dye, kidney injury</td></tr>
<tr><td>Levothyroxine</td><td>HR, TSH</td><td>Tachycardia, chest pain (too much)</td></tr>
<tr><td>Aminoglycosides, vancomycin</td><td>Trough, creatinine, hearing</td><td>Rising creatinine, tinnitus</td></tr>
<tr><td>Lithium</td><td>Level, sodium, fluids</td><td>Level ≥1.5, vomiting, coarse tremor</td></tr>
<tr><td>Magnesium sulfate</td><td>DTRs, RR, urine output</td><td>Absent reflexes, RR &lt;12, urine &lt;30 mL/hr</td></tr>
</table>
<h4>Antidotes</h4>
<table class="tbl">
<tr><th>Drug</th><th>Antidote</th></tr>
<tr><td>Opioids</td><td>Naloxone (watch for return of sedation: it wears off sooner)</td></tr>
<tr><td>Benzodiazepines</td><td>Flumazenil</td></tr>
<tr><td>Heparin / warfarin</td><td>Protamine sulfate / vitamin K</td></tr>
<tr><td>Digoxin</td><td>Digoxin immune fab</td></tr>
<tr><td>Acetaminophen</td><td>Acetylcysteine</td></tr>
<tr><td>Magnesium sulfate</td><td>Calcium gluconate</td></tr>
<tr><td>Insulin (hypoglycemia)</td><td>Glucose / dextrose, glucagon</td></tr>
</table>
<h4>Classic adverse effects</h4>
<table class="tbl">
<tr><th>Drug</th><th>Watch for</th></tr>
<tr><td>ACE inhibitors</td><td>Dry cough, <b>angioedema</b> (airway emergency), high K, first-dose hypotension</td></tr>
<tr><td>Antipsychotics</td><td>EPS, tardive dyskinesia, <b>neuroleptic malignant syndrome</b> (high fever, rigidity, unstable VS)</td></tr>
<tr><td>Clozapine</td><td>Agranulocytosis (monitor ANC; report sore throat, fever)</td></tr>
<tr><td>SSRIs + other serotonergic drugs</td><td><b>Serotonin syndrome</b> (agitation, hyperthermia, clonus); early suicide risk</td></tr>
<tr><td>MAOIs</td><td>Hypertensive crisis with <b>tyramine</b> (aged cheese, cured meats, red wine)</td></tr>
<tr><td>Corticosteroids</td><td>Hyperglycemia, infection risk; never stop abruptly</td></tr>
<tr><td>Fluoroquinolones</td><td>Tendon rupture</td></tr>
<tr><td>Vancomycin (fast infusion)</td><td>Flushing/rash of face and neck: infuse over at least 60 min</td></tr>
<tr><td>Isoniazid / rifampin</td><td>Hepatotoxicity, peripheral neuropathy (give B6) / orange body fluids</td></tr>
<tr><td>Phenytoin</td><td>Gingival hyperplasia; IV with normal saline only</td></tr>
<tr><td>Statins</td><td>Muscle pain (rhabdomyolysis), liver enzymes</td></tr>
</table>
<h4>Administration safety</h4>
<table class="tbl">
<tr><th>Rule</th><th>Key point</th></tr>
<tr><td>Identify</td><td>Two identifiers (name + date of birth), never the room number</td></tr>
<tr><td>Insulin</td><td>Only regular insulin goes IV; mixing: clear (regular) drawn up before cloudy (NPH); don’t mix glargine</td></tr>
<tr><td>Sublingual nitroglycerin</td><td>1 tab every 5 min, up to 3; call 911 if pain not better 5 min after the first</td></tr>
<tr><td>Inhalers</td><td>Bronchodilator (albuterol) before steroid; rinse mouth after steroid inhaler</td></tr>
<tr><td>Bisphosphonates (alendronate)</td><td>Empty stomach, full glass of water, upright 30 min</td></tr>
<tr><td>Levothyroxine</td><td>Morning, empty stomach, same time daily; lifelong</td></tr>
<tr><td>Older adults</td><td>Start low, go slow; Beers list drugs (e.g., diphenhydramine, long-acting benzos) raise fall and confusion risk</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Lip and tongue swelling on lisinopril</td><td>Angioedema</td><td>Airway; stop the drug, rapid response</td></tr>
<tr><td>Fever 104°F and rigid muscles on haloperidol</td><td>NMS</td><td>Stop the drug, cool, notify</td></tr>
<tr><td>Sore throat + fever on clozapine</td><td>Agranulocytosis</td><td>Hold, check ANC, notify</td></tr>
<tr><td>Severe headache on phenelzine after aged cheese</td><td>Hypertensive crisis</td><td>Check BP, notify</td></tr>
<tr><td>Opioid client hard to arouse, RR 8</td><td>Respiratory depression</td><td>Stimulate, stop opioid, naloxone per order</td></tr>
<tr><td>Insulin given, meal tray delayed</td><td>Hypoglycemia risk</td><td>Check glucose; give carbs if needed</td></tr>
<tr><td>Wrong drug given</td><td>Medication error</td><td>Assess the client first, notify provider, incident report (not charted)</td></tr>
<tr><td>Agitation, clonus, fever after adding tramadol to sertraline</td><td>Serotonin syndrome</td><td>Hold serotonergic drugs, notify</td></tr>
</table>
<div class="trap"><b>Trap:</b> “give the drug and then report” is wrong when a finding makes it unsafe. Hold first, then notify.</div>
<div class="trap"><b>Trap:</b> tardive dyskinesia can be permanent; NMS is the emergency. Don’t mix them up.</div>
<div class="trap"><b>Trap:</b> don’t crush extended-release (ER, XL, SR) or enteric-coated tablets.</div>
<div class="trap"><b>Trap:</b> naloxone wears off before many opioids: keep monitoring RR and sedation after it works.</div>
<div class="memo">Suffixes: <b>-olol</b> beta-blocker · <b>-pril</b> ACE inhibitor · <b>-sartan</b> ARB · <b>-statin</b> lipid · <b>-azole</b> antifungal / PPI (-prazole) · <b>-parin</b> heparin family · <b>-floxacin</b> fluoroquinolone · <b>-pam / -lam</b> benzodiazepine.</div>
<p class="muted small">Go deeper: <a href="#notes/phd-principles">Medication safety &amp; high-alert drugs</a> · <a href="#notes/phd-cardio">Cardiovascular &amp; blood drugs</a> · <a href="#notes/phd-neuro">Neuro &amp; psych drugs</a> · <a href="#notes/phd-antiinf">Anti-infectives</a> · <a href="#notes/phd-endo">Endocrine drugs</a></p>
${FIG.qc([["Digoxin: check what first, hold if?","Apical pulse 1 full minute; hold if under 60 (and check K, dig level)."],["Antidote for heparin?","Protamine sulfate."],["Antidote for warfarin?","Vitamin K."],["Antidote for opioids?","Naloxone."],["Antidote for acetaminophen?","Acetylcysteine."],["ACE inhibitor emergency?","Angioedema: airway first."],["Clozapine: key lab?","ANC (agranulocytosis)."],["MAOI food to avoid?","Tyramine: aged cheese, cured meats, tap beer, red wine."],["Opioid: hold if?","RR under 12 or increasing sedation."],["Spironolactone: watch which lab?","Potassium (risk of hyperkalemia)."],["Metformin before contrast with high creatinine?","Hold it and notify (lactic acidosis risk)."],["Fever, rigidity, unstable BP on an antipsychotic?","Neuroleptic malignant syndrome: stop the drug, cool, notify."]])}` },

{ id: 'infection', title: 'Infection control & isolation', html: `
<p class="callout">The NCLEX tests whether you pick the right precaution, the right PPE order and the right room assignment. <b>Hand hygiene is the #1 way to prevent infection</b>, and standard precautions apply to every client, every time.</p>
<h4>Transmission-based precautions</h4>
<table class="tbl">
<tr><th>Precaution</th><th>Examples</th><th>Requirements</th></tr>
<tr><td><b>Airborne</b></td><td>Measles, TB, varicella (chickenpox), disseminated zoster (or any zoster in an immunocompromised client: airborne + contact)</td><td>Negative-pressure room, N95 or PAPR, door closed, client wears surgical mask during transport</td></tr>
<tr><td><b>Droplet</b></td><td>Influenza, pertussis, mumps, rubella, meningococcal meningitis, mycoplasma pneumonia, diphtheria (pharyngeal)</td><td>Private room (or cohort), surgical mask within 3–6 ft, client masks for transport</td></tr>
<tr><td><b>Contact</b></td><td>MRSA, VRE, C. diff, scabies, lice, RSV, impetigo, draining wounds</td><td>Gown + gloves, dedicated equipment (stethoscope, BP cuff); C. diff: soap and water (alcohol gel does not kill spores), bleach cleaning</td></tr>
<tr><td><b>Protective (neutropenic)</b></td><td>ANC &lt;1,000, transplant, chemo</td><td>Private room, no fresh flowers or raw fruit per policy, no sick visitors, strict hand hygiene; report temp 100.4°F (38°C) or more</td></tr>
</table>
<div class="memo"><b>Airborne: “My Chicken Hez TB”</b> (Measles, Chickenpox, Herpes zoster disseminated, TB). <b>Droplet: think “sneeze and spray”</b> (flu, pertussis, mumps, rubella, meningitis). <b>Contact: “touch and ooze”</b> (MRSA, C. diff, scabies, wounds).</div>
<h4>PPE, sterile technique and rooms</h4>
<table class="tbl">
<tr><th>Topic</th><th>Rule</th></tr>
<tr><td>Don PPE</td><td>Hand hygiene → gown → mask/respirator → goggles/face shield → gloves</td></tr>
<tr><td>Remove PPE</td><td>Gloves → goggles/face shield → gown → mask (outside the room for N95) → hand hygiene</td></tr>
<tr><td>Hand hygiene</td><td>Alcohol rub for most care; soap and water when hands are visibly soiled and for C. diff/spores</td></tr>
<tr><td>Sterile field</td><td>Below the waist or out of sight = contaminated; 1-inch border not sterile; never reach across; wet field = contaminated</td></tr>
<tr><td>Sterile gloves</td><td>Gloved hand touches only sterile; keep hands above the waist</td></tr>
<tr><td>Room assignment</td><td>Same organism can share (cohort); never place an immunocompromised client with an infectious one</td></tr>
<tr><td>TB</td><td>6+ months of multi-drug therapy; not contagious after about 2–3 weeks of therapy, clinical improvement and 3 negative sputum smears</td></tr>
<tr><td>Sharps / exposure</td><td>Never recap; after a needlestick: wash with soap and water, report at once, follow-up testing/prophylaxis per policy</td></tr>
</table>
<h4>Expected vs report now</h4>
<table class="tbl">
<tr><th>Expected</th><th>Report now</th></tr>
<tr><td>Low-grade temp in first 24 hrs after surgery</td><td>Temp 100.4°F+ in a neutropenic client</td></tr>
<tr><td>Mild redness at a new incision edge</td><td>Purulent drainage, spreading redness, wound separation</td></tr>
<tr><td>Positive TB skin test in a BCG-vaccinated person (needs chest x-ray/IGRA)</td><td>Night sweats, weight loss, hemoptysis</td></tr>
<tr><td>Older adult with mild fatigue</td><td>Older adult with new confusion (may be the only sign of infection/sepsis)</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Cough, night sweats, hemoptysis on admission</td><td>Possible TB</td><td>Airborne isolation, N95, then sputum testing</td></tr>
<tr><td>Diarrhea after antibiotics</td><td>C. diff</td><td>Contact precautions, soap and water, stool sample</td></tr>
<tr><td>Child with rash and fever, unvaccinated (measles/chickenpox)</td><td>Airborne</td><td>Negative-pressure room</td></tr>
<tr><td>Fever, stiff neck, purple rash</td><td>Meningococcal meningitis</td><td>Droplet precautions, notify; antibiotics fast</td></tr>
<tr><td>Only one private room left</td><td>Who is most infectious / most vulnerable?</td><td>Airborne client or neutropenic client gets it</td></tr>
<tr><td>Nurse sees a sterile glove touch the outside of the package</td><td>Contaminated</td><td>Change gloves</td></tr>
<tr><td>Visitor with a cold wants to see a neutropenic client</td><td>Infection risk</td><td>Ask the visitor to stay away until well</td></tr>
<tr><td>Fever, high HR, low BP, lactate 4</td><td>Sepsis</td><td>Cultures, antibiotics, fluids (sepsis bundle)</td></tr>
</table>
<div class="trap"><b>Trap:</b> alcohol hand rub does not kill C. diff spores: soap and water.</div>
<div class="trap"><b>Trap:</b> a surgical mask is not enough for TB, measles or chickenpox: N95/PAPR.</div>
<div class="trap"><b>Trap:</b> gloves come off <b>first</b> (most contaminated); mask/respirator comes off <b>last</b>.</div>
<div class="trap"><b>Trap:</b> pregnant staff should not care for clients with rubella, CMV or varicella (if not immune).</div>
<p class="muted small">Go deeper: <a href="#notes/sicd-precautions">Infection control: chain of infection, precautions</a> · <a href="#notes/sicd-hai">Healthcare-associated infections &amp; MDROs</a> · <a href="#notes/pad-infect-resp">Pneumonia, TB, influenza</a></p>
${FIG.qc([["Precautions for TB?","Airborne: negative-pressure room, N95, door closed."],["Precautions for influenza?","Droplet: surgical mask within 3–6 ft."],["Precautions for C. diff, and hand hygiene?","Contact; soap and water (spores resist alcohol)."],["Order to don PPE?","Gown → mask → goggles → gloves."],["Order to remove PPE?","Gloves → goggles → gown → mask."],["Client with TB leaves the room for x-ray: what does the client wear?","A surgical mask."],["Neutropenic client: allowed items?","No fresh flowers, no raw fruit/vegetables per policy, no sick visitors."],["Is the 1-inch border of a sterile field sterile?","No."],["When is TB no longer contagious?","After about 2–3 weeks of therapy, improvement and 3 negative sputum smears."],["Can two MRSA clients share a room?","Yes, cohorting the same organism is acceptable."],["First step after a needlestick?","Wash with soap and water, then report right away."]])}` },

{ id: 'cardiac', title: 'Cardiac & circulation', html: `
<p class="callout">The NCLEX tests whether you recognize the unstable cardiac client (chest pain, new dysrhythmia, shock) and act first, and whether you can tell expected findings from ones that need a call. <b>Chest pain = assess, 12-lead ECG within 10 minutes, MI protocol.</b></p>
<h4>Heart failure</h4>
<table class="tbl">
<tr><th>Left = Lungs</th><th>Right = Rest of body</th></tr>
<tr><td>Crackles, dyspnea, orthopnea, pink frothy sputum, cough, S3</td><td>JVD, peripheral edema, weight gain, hepatomegaly, ascites</td></tr>
</table>
<ul><li>Daily weights (same time, same scale): report gain of more than 1 kg (2–3 lb)/day or about 2.3 kg (5 lb)/week. 2-g sodium diet; fluid restriction as prescribed.</li>
<li>Acute pulmonary edema: sit upright, legs down, O2, IV furosemide, notify.</li></ul>
<h4>MI, shock and vascular</h4>
<table class="tbl">
<tr><th>Condition</th><th>Key signs</th><th>Nursing point</th></tr>
<tr><td>MI</td><td>Chest pain unrelieved by rest or nitroglycerin; <b>women, older adults, and people with diabetes</b> may have fatigue, nausea, jaw or back pain</td><td>Troponin is most specific. 12-lead within 10 min. Aspirin (chewed), O2 if SpO2 under 90%, nitroglycerin, morphine per order</td></tr>
<tr><td>Nitroglycerin</td><td>Headache, hypotension</td><td>Hold if SBP &lt;90 or with PDE-5 inhibitor use (sildenafil)</td></tr>
<tr><td>Shock</td><td>Early: <b>tachycardia</b>, restlessness, cool clammy skin (except early septic shock: warm and flushed). Late: hypotension, oliguria (&lt;30 mL/hr), metabolic acidosis</td><td>Lay flat with legs raised (if no head injury/resp distress), O2, 2 large-bore IVs, fluids</td></tr>
<tr><td>DVT</td><td>Unilateral calf swelling, warmth, tenderness</td><td><b>Never massage.</b> Anticoagulation; elevate</td></tr>
<tr><td>PE</td><td>Sudden dyspnea, pleuritic chest pain, tachycardia, hypoxia, anxiety</td><td>HOB up, O2, call rapid response, anticoagulation</td></tr>
<tr><td>Abdominal aortic aneurysm</td><td>Pulsating abdominal mass, bruit</td><td>Don’t palpate deeply; sudden severe back pain + low BP = rupture</td></tr>
<tr><td>Hypertensive crisis</td><td>BP over 180/120 + headache, vision change, chest pain</td><td>Lower gradually (no more than about 25% in the first hour)</td></tr>
</table>
<h4>Peripheral vascular disease</h4>
<table class="tbl">
<tr><th></th><th>Arterial</th><th>Venous</th></tr>
<tr><td>Signs</td><td>Pain with walking (claudication), pale, shiny, hairless, cool, weak pulses; ulcers on toes, deep, painful</td><td>Edema, brown discoloration, warm; ulcers near the ankle, shallow, draining</td></tr>
<tr><td>Position</td><td>Dangle the legs (gravity brings blood)</td><td>Elevate the legs; compression stockings</td></tr>
</table>
<h4>Dysrhythmias at a glance</h4>
<table class="tbl">
<tr><th>Rhythm</th><th>First action</th></tr>
<tr><td>Ventricular fibrillation / pulseless VT</td><td>CPR, defibrillate</td></tr>
<tr><td>Asystole</td><td>CPR, epinephrine (do not shock)</td></tr>
<tr><td>VT with a pulse, stable</td><td>Assess; antidysrhythmic per order; unstable → synchronized cardioversion</td></tr>
<tr><td>Atrial fibrillation</td><td>Rate control + anticoagulation (stroke risk)</td></tr>
<tr><td>Symptomatic bradycardia</td><td>Atropine; pacing</td></tr>
<tr><td>Stable SVT</td><td>Vagal maneuvers, then adenosine rapid IV push + flush (brief pause in rhythm is expected)</td></tr>
<tr><td>Cardiac tamponade (Beck triad: low BP, JVD, muffled heart sounds)</td><td>Notify now; pericardiocentesis</td></tr>
</table>
<h4>Cardiac drugs at a glance</h4>
<table class="tbl">
<tr><th>Drug</th><th>Key nursing point</th></tr>
<tr><td>Aspirin / clopidogrel</td><td>Bleeding; hold before surgery per order</td></tr>
<tr><td>Statins</td><td>Report muscle pain; evening dosing for some</td></tr>
<tr><td>Amiodarone</td><td>Pulmonary toxicity, thyroid and liver effects, bradycardia</td></tr>
<tr><td>Alteplase (MI)</td><td>Bleeding; reperfusion dysrhythmias are expected when the clot opens</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Chest pain, diaphoresis</td><td>MI until proven otherwise</td><td>Assess, 12-lead ECG, aspirin/nitro per protocol</td></tr>
<tr><td>Client on monitor shows VF</td><td>Check client first</td><td>Unresponsive + pulseless → CPR, defibrillate</td></tr>
<tr><td>HF client gained 1.5 kg overnight</td><td>Fluid retention</td><td>Assess lungs, edema; notify</td></tr>
<tr><td>Pink frothy sputum, sitting up gasping</td><td>Acute pulmonary edema</td><td>High Fowler’s, O2, furosemide per order</td></tr>
<tr><td>Restless, HR 118, BP still normal after trauma</td><td>Early shock</td><td>Report now; fluids, O2</td></tr>
<tr><td>Took sildenafil yesterday, now chest pain</td><td>Nitrate interaction</td><td>Don’t give nitroglycerin; notify</td></tr>
<tr><td>Sudden severe back pain, pulsating mass, BP falling</td><td>Ruptured aneurysm</td><td>Emergency: rapid response, prepare for surgery</td></tr>
<tr><td>Cool, pale foot, absent pulse after cardiac cath</td><td>Arterial occlusion</td><td>Notify provider immediately</td></tr>
</table>
<div class="trap"><b>Trap:</b> hypotension is a <b>late</b> sign of shock. Tachycardia and restlessness come first.</div>
<div class="trap"><b>Trap:</b> arterial = dangle, venous = elevate. Never elevate legs with arterial disease.</div>
<div class="trap"><b>Trap:</b> don’t treat the monitor: check the client before defibrillating (loose lead vs real VF).</div>
<div class="trap"><b>Trap:</b> post-cardiac cath via femoral site: keep the leg straight, check distal pulses; bleeding → firm pressure above the site.</div>
<p class="muted small">Go deeper: <a href="#notes/pad-cad">CAD, angina &amp; MI</a> · <a href="#notes/pad-hf">Heart failure</a> · <a href="#notes/pad-dysrhythmia">ECG &amp; dysrhythmias</a> · <a href="#notes/pad-vascular">Hypertension, vascular disease, DVT</a> · <a href="#notes/pad-shock">Shock &amp; sepsis</a></p>
${FIG.qc([["Left-sided HF signs?","Lungs: crackles, dyspnea, orthopnea, frothy sputum."],["Right-sided HF signs?","Body: JVD, edema, weight gain, hepatomegaly."],["Weight gain to report in HF?","More than 1 kg (2–3 lb) in a day or about 2.3 kg (5 lb) in a week."],["Most specific lab for MI?","Troponin."],["Hold nitroglycerin when?","SBP under 90 or PDE-5 inhibitor use."],["Earliest sign of shock?","Tachycardia and restlessness."],["Arterial vs venous position?","Arterial: dangle. Venous: elevate."],["Pulseless VF: first action?","CPR and defibrillate."],["Asystole: shock it?","No. CPR and epinephrine."],["DVT: what never to do?","Massage the leg."],["Sudden dyspnea and pleuritic pain after surgery?","Suspect PE: HOB up, O2, rapid response."]])}` },

{ id: 'respiratory', title: 'Respiratory', html: `
<p class="callout">Airway and breathing come first in almost every priority question. The NCLEX tests early signs of hypoxia (restlessness, anxiety, tachycardia), when O2 is the answer, and safe care of chest tubes, suctioning and inhalers.</p>
<h4>Conditions</h4>
<table class="tbl">
<tr><th>Condition</th><th>Key signs</th><th>Nursing point</th></tr>
<tr><td>COPD</td><td>Barrel chest, chronic cough, dyspnea on exertion, baseline PaCO2 may be high</td><td>SpO2 goal often 88–92%; low-flow O2. Pursed-lip breathing, tripod position. High-calorie, high-protein small meals.</td></tr>
<tr><td>Asthma attack</td><td>Wheeze, chest tightness, prolonged expiration</td><td>Short-acting beta-agonist (albuterol) first. A “silent chest” (no wheezing) is an emergency.</td></tr>
<tr><td>Pneumonia</td><td>Fever, productive cough, crackles, pleuritic pain</td><td>Cultures before antibiotics; older adults may only show confusion. Fluids, cough and deep breathe.</td></tr>
<tr><td>Pulmonary embolism</td><td>Sudden dyspnea, chest pain, tachycardia, anxiety</td><td>HOB up, O2, rapid response, anticoagulation</td></tr>
<tr><td>Tension pneumothorax</td><td>Trachea deviates <i>away</i> from the affected side; absent breath sounds; hypotension, JVD</td><td>Needle decompression (emergency)</td></tr>
<tr><td>TB</td><td>Night sweats, weight loss, hemoptysis</td><td>Airborne isolation; multi-drug therapy 6+ months</td></tr>
<tr><td>ARDS</td><td>Hypoxemia not improving with O2</td><td>Mechanical ventilation, prone positioning per protocol</td></tr>
</table>
<h4>Procedures and equipment</h4>
<table class="tbl">
<tr><th>Topic</th><th>Rule</th></tr>
<tr><td>Chest tubes</td><td>Keep the drainage system below the chest; gentle tidaling = normal; continuous bubbling in water seal = air leak; don’t strip or clamp routinely; disconnected → submerge the end in sterile water; pulled out → cover with sterile dressing taped on 3 sides; drainage over 100 mL/hr → notify</td></tr>
<tr><td>Suctioning</td><td>Pre-oxygenate, sterile technique (trach/ET), no more than 10–15 sec per pass, apply suction only while withdrawing</td></tr>
<tr><td>Incentive spirometer</td><td>Inhale slowly and deeply, hold 3–5 sec, 10 times per hour while awake</td></tr>
<tr><td>Oxygen devices</td><td>Nasal cannula 1–6 L/min (about 24–44%); simple mask at least 5 L/min; nonrebreather 10–15 L/min, bag stays inflated; Venturi = most precise (good for COPD)</td></tr>
<tr><td>Tracheostomy</td><td>Spare trach + obturator at bedside; dislodged new trach → ventilate/keep airway, call for help</td></tr>
<tr><td>Ventilator alarms</td><td>High pressure = obstruction (secretions, biting, kinks); low pressure = disconnection or leak. Can’t fix fast → bag manually</td></tr>
<tr><td>Thoracentesis</td><td>Sit up, lean over a table; after: watch for pneumothorax (sudden dyspnea)</td></tr>
<tr><td>TB skin test</td><td>Read in 48–72 hrs; measure induration (not redness): 10 mm+ positive for most clients, 5 mm+ if HIV/immunocompromised; positive → chest x-ray</td></tr>
<tr><td>Pulse oximetry</td><td>Low reading in a comfortable client → check probe, cold fingers, nail polish; then assess</td></tr>
<tr><td>Inhalers</td><td>Bronchodilator before steroid; rinse mouth after steroid (thrush); spacer helps</td></tr>
</table>
<h4>Early vs late hypoxia</h4>
<table class="tbl">
<tr><th>Early</th><th>Late</th></tr>
<tr><td>Restlessness, anxiety, tachycardia, tachypnea, confusion</td><td>Cyanosis, bradycardia, decreased LOC, retractions</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>New restlessness, SpO2 89% after surgery</td><td>Early hypoxia</td><td>Raise HOB, apply O2, assess</td></tr>
<tr><td>Asthma, wheezing stops, client exhausted</td><td>Silent chest: impending respiratory failure</td><td>Rapid response, prepare to intubate</td></tr>
<tr><td>Chest tube: continuous bubbling in water seal</td><td>Air leak</td><td>Check connections from client to system</td></tr>
<tr><td>Chest tube disconnected</td><td>Open system</td><td>Submerge end in sterile water</td></tr>
<tr><td>Trachea shifted, absent breath sounds, low BP</td><td>Tension pneumothorax</td><td>Call for needle decompression</td></tr>
<tr><td>COPD client SpO2 90% on 2 L</td><td>Within goal</td><td>Continue; don’t increase O2</td></tr>
<tr><td>Vent high-pressure alarm</td><td>Obstruction</td><td>Assess, suction if needed; bag if unresolved</td></tr>
<tr><td>Pneumonia, older adult new confusion</td><td>Hypoxia or sepsis</td><td>Check SpO2, VS; notify</td></tr>
</table>
<div class="trap"><b>Trap:</b> don’t withhold oxygen from a hypoxic COPD client “because of CO2 drive.” Give O2 to reach the 88–92% target and monitor.</div>
<div class="trap"><b>Trap:</b> tidaling that stops may mean the lung re-expanded (good) or a kink/clot (check tubing).</div>
<div class="trap"><b>Trap:</b> clamping a chest tube routinely can cause tension pneumothorax; clamp only briefly per order (e.g., to change the drainage system or find a leak).</div>
<div class="trap"><b>Trap:</b> in a respiratory priority question, a client with a <b>new</b> change (restless, SpO2 dropping, stridor) beats a client with a chronic stable finding (COPD barrel chest, baseline crackles).</div>
<p class="muted small">Go deeper: <a href="#notes/pad-obstructive">COPD, asthma &amp; sleep apnea</a> · <a href="#notes/pad-acute-resp">PE, pneumothorax, chest tubes, ARDS</a> · <a href="#notes/pad-infect-resp">Pneumonia, TB, influenza</a> · <a href="#notes/phd-resp">Respiratory drugs</a></p>
${FIG.qc([["SpO2 goal in COPD?","Usually 88–92%."],["First drug in an asthma attack?","Short-acting beta-agonist (albuterol)."],["Silent chest in asthma means?","Little air moving: emergency."],["Continuous bubbling in water seal?","Air leak: check connections."],["Chest tube disconnects?","Submerge the end in sterile water."],["Chest tube pulled out?","Sterile occlusive dressing taped on 3 sides; notify."],["Max time per suction pass?","10–15 seconds, suction only while withdrawing."],["Trachea deviates away + absent breath sounds?","Tension pneumothorax: needle decompression."],["Earliest sign of hypoxia?","Restlessness/anxiety (with tachycardia)."],["Most precise O2 device for COPD?","Venturi mask."],["Vent low-pressure alarm?","Disconnection or leak."]])}` },

{ id: 'neuro', title: 'Neurologic', html: `
<p class="callout">Neuro questions test early detection of deterioration and airway protection. <b>A change in level of consciousness is the earliest and most important sign</b> of a worsening brain; compare with the last check.</p>
<h4>Increased ICP</h4>
<table class="tbl">
<tr><th>Early</th><th>Late</th></tr>
<tr><td>LOC change (restless, confused, drowsy), headache, vomiting</td><td><b>Cushing triad</b>: rising SBP with wide pulse pressure, bradycardia, irregular respirations; fixed dilated pupil, posturing</td></tr>
</table>
<ul><li>HOB 30°, head midline, avoid neck and hip flexion, Valsalva, coughing, and prolonged suctioning (10 sec max). Quiet room; cluster care with rest.</li>
<li>Clear drainage from nose/ears after head injury: test for CSF (halo sign); don’t suction nasally.</li></ul>
<h4>Key conditions</h4>
<table class="tbl">
<tr><th>Condition</th><th>Key signs</th><th>Nursing point</th></tr>
<tr><td>Stroke</td><td>BEFAST: Balance, Eyes, Face, Arm, Speech, Time</td><td>Know “last known well.” Noncontrast CT first. Alteplase within 3–4.5 hrs if no bleed (BP under 185/110 before). NPO until swallow screen.</td></tr>
<tr><td>Seizures</td><td>Tonic-clonic, aura, postictal confusion</td><td>Protect the head, turn to the side, time it, nothing in the mouth, don’t restrain. Status epilepticus: IV lorazepam.</td></tr>
<tr><td>Spinal cord injury (T6 or above)</td><td>Autonomic dysreflexia: severe HTN, pounding headache, flushing above the injury, bradycardia</td><td>Sit up, then find the cause (bladder, bowel, skin). C-spine injury: watch breathing (C3–C5).</td></tr>
<tr><td>Myasthenia gravis</td><td>Weakness worsens with activity; ptosis, swallowing trouble</td><td>Crisis = respiratory failure. Plan activities and meals when medication peaks.</td></tr>
<tr><td>Guillain-Barré</td><td>Ascending paralysis after a viral illness</td><td>Monitor respiratory function (vital capacity).</td></tr>
<tr><td>Parkinson disease</td><td>Tremor at rest, rigidity, bradykinesia, shuffling gait</td><td>Fall and aspiration risk; levodopa: no high-protein meals at the same time.</td></tr>
<tr><td>Multiple sclerosis</td><td>Vision changes, fatigue, numbness, relapses</td><td>Avoid heat (worsens symptoms); energy conservation.</td></tr>
<tr><td>Meningitis</td><td>Fever, stiff neck, photophobia, Kernig/Brudzinski</td><td>Droplet precautions (bacterial), antibiotics fast, dim room.</td></tr>
</table>
<h4>Neuro checks</h4>
<table class="tbl">
<tr><th>Tool</th><th>Key numbers</th><th>Action</th></tr>
<tr><td>Glasgow Coma Scale</td><td>Eyes 4 + verbal 5 + motor 6 = 15 (normal); lowest 3</td><td>8 or less = severe: protect the airway (“8, intubate”); a drop of 2+ points → report now</td></tr>
<tr><td>Pupils</td><td>PERRLA; size, shape, reaction</td><td>New fixed, dilated or unequal pupil → emergency</td></tr>
<tr><td>Posturing</td><td>Decorticate (flexion, toward the core) vs decerebrate (extension, worse)</td><td>Both = serious brain injury; report</td></tr>
<tr><td>Cranial nerves after stroke/surgery</td><td>Gag, swallow, facial symmetry</td><td>Keep NPO if gag absent</td></tr>
</table>
<h4>Left vs right brain stroke</h4>
<table class="tbl">
<tr><th>Left hemisphere</th><th>Right hemisphere</th></tr>
<tr><td>Right-sided weakness, aphasia, slow cautious, aware of deficits (depression)</td><td>Left-sided weakness, neglect of left side, impulsive, poor judgment (safety risk)</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Head injury, newly drowsy</td><td>Rising ICP</td><td>Neuro check, notify now</td></tr>
<tr><td>BP 190/60, HR 48, irregular breathing</td><td>Cushing triad (late ICP)</td><td>Emergency: notify, prepare for intervention</td></tr>
<tr><td>Sudden facial droop and slurred speech</td><td>Stroke</td><td>Time of last known well, stroke alert, CT</td></tr>
<tr><td>Severe headache during alteplase</td><td>Intracranial bleed</td><td>Stop the infusion, notify</td></tr>
<tr><td>Quadriplegic client, BP 210/110, pounding headache</td><td>Autonomic dysreflexia</td><td>Sit up, check bladder (kink, distention)</td></tr>
<tr><td>Seizure lasting over 5 min</td><td>Status epilepticus</td><td>Airway, O2, IV lorazepam per order</td></tr>
<tr><td>GBS, vital capacity falling</td><td>Respiratory failure coming</td><td>Notify; prepare for ventilation</td></tr>
<tr><td>Myasthenia client can’t swallow or lift head</td><td>Crisis</td><td>Airway, suction, notify</td></tr>
</table>
<div class="trap"><b>Trap:</b> hypotension is not part of Cushing triad: BP <b>rises</b> and HR <b>falls</b>.</div>
<div class="trap"><b>Trap:</b> never put anything in the mouth or restrain during a seizure.</div>
<div class="trap"><b>Trap:</b> a client with a new neuro change gets seen before a client with a stable chronic deficit (old hemiplegia, baseline tremor). Compare with the last neuro check, not with “normal.”</div>
<div class="trap"><b>Trap:</b> no food or oral meds after a stroke until the swallow screen is passed (even if the client asks).</div>
<div class="trap"><b>Trap:</b> autonomic dysreflexia: sit up FIRST, then look for the trigger; don’t lay flat.</div>
<p class="muted small">Go deeper: <a href="#notes/pad-icp">Increased ICP, head injury, meningitis</a> · <a href="#notes/pad-stroke">Stroke &amp; TIA</a> · <a href="#notes/pad-sci">Spinal cord injury</a> · <a href="#notes/pad-neurochronic">Seizures, Parkinson’s, MS, MG</a></p>
${FIG.qc([["Earliest sign of increased ICP?","Change in level of consciousness."],["Cushing triad?","Rising SBP (wide pulse pressure), bradycardia, irregular respirations."],["HOB for increased ICP?","30°, head midline."],["First test in suspected stroke?","Noncontrast CT."],["Alteplase window?","Within 3–4.5 hours of last known well, no bleed."],["Before eating after a stroke?","Swallow screen."],["Seizure: first actions?","Protect the head, turn to side, time it; nothing in the mouth."],["Autonomic dysreflexia first action?","Sit the client up, then find the cause (bladder first)."],["Guillain-Barré: priority assessment?","Respiratory function (vital capacity)."],["Right-brain stroke safety risk?","Impulsive, left neglect: high fall risk."],["Clear nasal drainage after head injury?","Check for CSF (halo sign); notify."]])}` },

{ id: 'endocrine', title: 'Endocrine', html: `
<p class="callout">Endocrine questions are about opposites (too much vs too little hormone) and emergencies: hypoglycemia, DKA/HHS, thyroid storm, adrenal crisis. <b>Treat hypoglycemia first</b> when you’re unsure: “when in doubt, give sugar.”</p>
<h4>DKA vs HHS</h4>
<table class="tbl">
<tr><th></th><th>DKA</th><th>HHS</th></tr>
<tr><td>Typical client</td><td>Type 1, younger</td><td>Type 2, older</td></tr>
<tr><td>Glucose</td><td>&gt;250 mg/dL</td><td>Often &gt;600 mg/dL</td></tr>
<tr><td>Ketones / acidosis</td><td>Yes: Kussmaul, fruity breath</td><td>Minimal or none</td></tr>
<tr><td>Main problem</td><td>Acidosis + dehydration</td><td>Severe dehydration, confusion</td></tr>
<tr><td>Treatment</td><td colspan="2">Fluids first → insulin IV (regular) → monitor and replace K (insulin drives K into cells; K under 3.3 is replaced before insulin per protocol); add dextrose when glucose falls to about 200–250</td></tr>
</table>
<h4>Hypoglycemia vs hyperglycemia</h4>
<table class="tbl">
<tr><th>Hypoglycemia (&lt;70)</th><th>Hyperglycemia</th></tr>
<tr><td>Shaky, sweaty, confused, tachycardic, hungry, cool clammy skin</td><td>Polyuria, polydipsia, fatigue, warm dry skin</td></tr>
<tr><td>Rule of 15: 15 g fast carbs, recheck in 15 min, repeat; then a snack. Unconscious: IV D50 or glucagon.</td><td>Check ketones if over 250 when sick; fluids, insulin per order</td></tr>
</table>
<h4>Thyroid, adrenal, pituitary</h4>
<table class="tbl">
<tr><th>Too little</th><th>Too much</th></tr>
<tr><td><b>Hypothyroidism:</b> everything slow: fatigue, cold intolerance, weight gain, constipation, bradycardia. Levothyroxine for life. <b>Myxedema coma</b> is an emergency (hypothermia, low RR).</td><td><b>Hyperthyroidism (Graves):</b> everything fast: heat intolerance, weight loss, tachycardia, exophthalmos. <b>Thyroid storm:</b> fever, tachycardia, delirium → cool, beta-blocker, antithyroid drug.</td></tr>
<tr><td><b>Addison disease</b> (low cortisol): hypotension, hyponatremia, hyperkalemia, hypoglycemia, bronze skin. Crisis: IV hydrocortisone and fluids.</td><td><b>Cushing syndrome</b> (high cortisol): moon face, buffalo hump, hyperglycemia, hypokalemia, infection risk, thin skin, bruising.</td></tr>
<tr><td><b>DI</b> (too little ADH): large volumes of dilute urine, high Na, low urine specific gravity → desmopressin.</td><td><b>SIADH</b> (too much ADH): water retention, low Na, concentrated urine → fluid restriction, seizure precautions.</td></tr>
<tr><td><b>Hypoparathyroidism</b>: low Ca → tetany, Chvostek/Trousseau</td><td><b>Hyperparathyroidism</b>: high Ca → stones, bone pain, weakness</td></tr>
</table>
<h4>Insulin timing</h4>
<table class="tbl">
<tr><th>Type</th><th>Onset / peak</th><th>Note</th></tr>
<tr><td>Rapid (lispro, aspart)</td><td>About 15 min / 1–2 hr</td><td>Give with meals (food within 15 min)</td></tr>
<tr><td>Regular</td><td>30–60 min / 2–4 hr</td><td>Only insulin given IV</td></tr>
<tr><td>NPH</td><td>1–2 hr / 4–12 hr</td><td>Cloudy; hypoglycemia risk mid-afternoon or overnight</td></tr>
<tr><td>Glargine, detemir</td><td>Slow / no real peak</td><td>Basal; don’t mix</td></tr>
</table>
<h4>Oral diabetes drugs and teaching</h4>
<table class="tbl">
<tr><th>Drug / topic</th><th>Key point</th></tr>
<tr><td>Metformin</td><td>GI upset; lactic acidosis; hold before contrast if kidney function is reduced; low hypoglycemia risk alone</td></tr>
<tr><td>Sulfonylureas (glipizide)</td><td>Hypoglycemia risk, especially older adults and missed meals</td></tr>
<tr><td>GLP-1 agonists (-glutide)</td><td>Nausea; report severe abdominal pain (pancreatitis)</td></tr>
<tr><td>SGLT2 inhibitors (-gliflozin)</td><td>Genital/urinary infections, dehydration; ketoacidosis can occur with near-normal glucose</td></tr>
<tr><td>Foot care</td><td>Inspect daily (mirror), well-fitting shoes, no barefoot walking, no heating pads; podiatrist for nails</td></tr>
<tr><td>Exercise</td><td>Check glucose first; carry fast carbs; avoid exercise if over 250 with ketones</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Diabetic, shaky and sweaty</td><td>Hypoglycemia</td><td>Check glucose; give 15 g fast carbs</td></tr>
<tr><td>Unresponsive diabetic, no IV</td><td>Severe hypoglycemia</td><td>Glucagon IM/SC (or nasal)</td></tr>
<tr><td>Glucose 520, Kussmaul, K 5.6</td><td>DKA; K will fall with insulin</td><td>IV fluids (NS), then insulin, monitor K</td></tr>
<tr><td>Post-thyroidectomy tingling lips</td><td>Hypocalcemia</td><td>Check Chvostek/Trousseau; calcium gluconate</td></tr>
<tr><td>Graves client, fever 104°F, HR 150, agitated</td><td>Thyroid storm</td><td>Cool, notify; beta-blocker, antithyroid per order</td></tr>
<tr><td>Long-term prednisone stopped suddenly; hypotension</td><td>Adrenal crisis</td><td>IV hydrocortisone + fluids per order</td></tr>
<tr><td>Head injury, urine output 400 mL/hr, dilute</td><td>Diabetes insipidus</td><td>Notify; replace fluid, desmopressin</td></tr>
<tr><td>Sick day, type 1</td><td>Stress raises glucose</td><td>Keep taking insulin, check glucose and ketones, fluids</td></tr>
</table>
<div class="trap"><b>Trap:</b> don’t stop insulin when a type 1 client is ill and not eating: hyperglycemia/DKA follows.</div>
<div class="trap"><b>Trap:</b> in DKA the first K may be high, but total body K is low; it drops fast once insulin runs.</div>
<div class="trap"><b>Trap:</b> beta-blockers can mask the tachycardia and tremor of hypoglycemia (sweating remains).</div>
<div class="trap"><b>Trap:</b> never stop corticosteroids abruptly: adrenal crisis.</div>
<p class="muted small">Go deeper: <a href="#notes/pad-diabetes">Diabetes, insulin, hypoglycemia, DKA &amp; HHS</a> · <a href="#notes/pad-endocrine">Thyroid, parathyroid, adrenal &amp; pituitary</a> · <a href="#notes/phd-endo">Endocrine drugs</a></p>
${FIG.qc([["Rule of 15?","15 g fast carbs, recheck in 15 min, repeat if still under 70."],["Unconscious hypoglycemic client without IV?","Glucagon."],["First treatment in DKA?","IV fluids, then IV regular insulin."],["Which electrolyte drops with insulin in DKA?","Potassium."],["DKA vs HHS key difference?","DKA has ketones/acidosis; HHS has extreme glucose and dehydration, little or no ketosis."],["Only insulin that can be given IV?","Regular."],["Addison: Na and K?","Low Na, high K."],["Cushing: glucose and infection?","High glucose, higher infection risk."],["SIADH urine and sodium?","Concentrated urine, low Na; restrict fluids."],["DI urine and sodium?","Large dilute urine, high Na; desmopressin."],["Thyroid storm signs?","High fever, tachycardia, agitation/delirium."]])}` },

{ id: 'maternity', title: 'Maternity & newborn', html: `
<p class="callout">Maternity questions test danger signs, fetal heart rate patterns, and the first action in bleeding and labor emergencies. <b>Two clients: protect the mother’s circulation and oxygen to protect the fetus</b> (left side, IV fluids, O2 per protocol).</p>
<h4>Pregnancy</h4>
<table class="tbl">
<tr><th>Condition</th><th>Key signs</th><th>Nursing point</th></tr>
<tr><td>Danger signs (any trimester)</td><td>Vaginal bleeding, severe headache, visual changes, epigastric pain, sudden edema of face and hands, decreased fetal movement, fluid leakage, fever</td><td>Report right away</td></tr>
<tr><td><b>Preeclampsia</b></td><td>BP ≥140/90 after 20 weeks + proteinuria or organ dysfunction; severe: headache, vision change, RUQ/epigastric pain</td><td>Magnesium sulfate to prevent seizures (therapeutic about 4–7 mEq/L); monitor RR, reflexes, urine output; antidote calcium gluconate</td></tr>
<tr><td>HELLP</td><td>Hemolysis, elevated liver enzymes, low platelets; RUQ pain</td><td>Bleeding precautions; birth often planned</td></tr>
<tr><td><b>Placenta previa</b></td><td>Painless bright-red bleeding</td><td>NO vaginal exams; ultrasound; bed rest per order</td></tr>
<tr><td><b>Abruption</b></td><td>Painful bleeding (may be hidden), rigid board-like abdomen</td><td>Emergency: left side, IV, O2, monitor FHR, prepare for birth; DIC risk</td></tr>
<tr><td>Gestational diabetes</td><td>Screened at 24–28 weeks</td><td>Diet, glucose checks, insulin if needed; newborn hypoglycemia risk</td></tr>
<tr><td>Ectopic pregnancy</td><td>One-sided pain, spotting; shoulder pain = rupture</td><td>Emergency if rupture (shock)</td></tr>
<tr><td>Rh-negative mother</td><td>Rh-positive baby</td><td>Rh immune globulin at about 28 weeks and within 72 hrs after birth</td></tr>
</table>
<h4>Labor and fetal monitoring</h4>
<table class="tbl">
<tr><th>Pattern (VEAL CHOP)</th><th>Cause</th><th>Action</th></tr>
<tr><td>Variable decels</td><td>Cord compression</td><td>Reposition; amnioinfusion per order; check for prolapse</td></tr>
<tr><td>Early decels</td><td>Head compression</td><td>None needed (benign)</td></tr>
<tr><td>Accelerations</td><td>Okay (well oxygenated)</td><td>None needed</td></tr>
<tr><td>Late decels</td><td>Placental insufficiency</td><td>Left side, stop oxytocin, IV bolus, O2 if prescribed, notify the provider</td></tr>
</table>
<ul>
<li>FHR baseline 110–160/min; moderate variability (6–25 bpm) is reassuring.</li>
<li>Prolapsed cord: knee-chest (or Trendelenburg), gloved hand lifts the presenting part off the cord, call for help, prepare for cesarean.</li>
<li>Oxytocin: stop if contractions are more frequent than every 2 min, last longer than 90 sec, or FHR is non-reassuring.</li>
<li>Epidural: IV fluid bolus before; watch for hypotension (left side, fluids).</li>
</ul>
<h4>Postpartum (BUBBLE-HE)</h4>
<ul>
<li>Breasts, Uterus, Bladder, Bowels, Lochia, Episiotomy, Homans/legs, Emotions</li>
<li>Fundus at or near the umbilicus in the first day, then descends about 1 cm/day. <b>Boggy → massage. Displaced → void.</b></li>
<li>Lochia: rubra (days 1–3) → serosa (4–10) → alba. Saturating a pad in 15 min or less, or large clots, is excessive.</li>
<li>Hemorrhage: 1,000 mL or more in 24 hrs (or any loss with signs of hypovolemia): massage fundus first, then call, uterotonics per order.</li>
<li>Baby blues (first 2 weeks, mild) vs postpartum depression (lasting, impaired function) vs psychosis (emergency).</li>
</ul>
<h4>Newborn</h4>
<ul>
<li>HR 110–160, RR 30–60. Vitamin K IM and erythromycin eye ointment at birth. Apgar at 1 and 5 min (7–10 normal).</li>
<li>Jaundice within the first 24 hrs is pathologic.</li>
<li>Hypoglycemia signs: jitteriness, poor feeding, temperature instability. Cold stress → hypoglycemia, respiratory distress.</li>
<li>Bulb suction: mouth first, then nose. Back to sleep; rear-facing car seat in the back seat.</li>
</ul>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Late decels on oxytocin</td><td>Uteroplacental insufficiency</td><td>Stop oxytocin, left side, IV bolus</td></tr>
<tr><td>Cord seen at the vagina</td><td>Prolapsed cord</td><td>Hand lifts presenting part, knee-chest, call for help</td></tr>
<tr><td>Magnesium: RR 10, absent reflexes</td><td>Toxicity</td><td>Stop infusion, calcium gluconate per order</td></tr>
<tr><td>Boggy fundus, heavy bleeding</td><td>Uterine atony</td><td>Massage the fundus</td></tr>
<tr><td>Fundus high and to the right</td><td>Full bladder</td><td>Help the client void</td></tr>
<tr><td>Painless bright-red bleeding at 32 weeks</td><td>Previa</td><td>No vaginal exam; monitor, notify</td></tr>
<tr><td>Preeclampsia with headache and epigastric pain</td><td>Severe features; seizure risk</td><td>Notify; seizure precautions</td></tr>
<tr><td>Jaundiced newborn at 12 hrs</td><td>Pathologic jaundice</td><td>Report; bilirubin level</td></tr>
</table>
<div class="trap"><b>Trap:</b> never do a vaginal exam with painless bleeding (previa) until previa is ruled out.</div>
<div class="trap"><b>Trap:</b> early decels are benign; late and prolonged decels need action.</div>
<div class="trap"><b>Trap:</b> heavy bleeding with a firm fundus suggests a laceration, not atony: report.</div>
<p class="muted small">Go deeper: <a href="#notes/hpmd-pregcomp">High-risk pregnancy</a> · <a href="#notes/hpmd-labor">Labor &amp; birth</a> · <a href="#notes/hpmd-laborcomp">Labor complications</a> · <a href="#notes/hpmd-postpartum">Postpartum care</a> · <a href="#notes/hpmd-newborn">Newborn care</a></p>
${FIG.qc([["Normal FHR baseline?","110–160/min."],["Late decelerations mean?","Placental insufficiency: left side, stop oxytocin, IV bolus, notify."],["Variable decelerations mean?","Cord compression: reposition."],["Placenta previa vs abruption?","Previa: painless bright-red bleeding. Abruption: painful, rigid abdomen."],["Magnesium sulfate: monitor what?","RR, deep tendon reflexes, urine output, level."],["Antidote for magnesium toxicity?","Calcium gluconate."],["Boggy fundus: first action?","Massage the fundus."],["Fundus displaced to the right?","Full bladder: void."],["Prolapsed cord: position?","Knee-chest (or Trendelenburg) and lift the presenting part off the cord."],["Jaundice in first 24 hours?","Pathologic: report."],["Rh immune globulin timing?","About 28 weeks and within 72 hours after birth of an Rh-positive baby."],["Newborn meds at birth?","Vitamin K IM and erythromycin eye ointment."]])}` },

{ id: 'peds', title: 'Pediatrics', html: `
<p class="callout">Pediatric questions test normal development (so you can spot what’s not), age-specific approaches, and airway emergencies. <b>Children compensate, then crash:</b> tachycardia and retractions come before low BP and bradycardia.</p>
<h4>Development</h4>
<table class="tbl">
<tr><th>Age</th><th>Milestones</th><th>Erikson / approach</th></tr>
<tr><td>2 mo</td><td>Social smile</td><td rowspan="3">Trust (infant): meet needs, parent present, stranger anxiety from about 6–8 mo</td></tr>
<tr><td>4 mo</td><td>Rolls front to back</td></tr>
<tr><td>6 mo · 9 mo</td><td>Sits with support, rolls both ways · sits alone, crawls, pincer grasp developing</td></tr>
<tr><td>12 mo · 2 yr</td><td>Walks with help, 1–2 words · 2-word phrases, runs</td><td>Autonomy (toddler): simple choices, routines; separation anxiety peaks</td></tr>
<tr><td>3–5 yr</td><td>Rides a tricycle (3), magical thinking</td><td>Initiative (preschool): play, simple explanations; fear of body harm</td></tr>
<tr><td>6–12 yr</td><td>Rules, collections, peers</td><td>Industry (school age): explain with diagrams, involve in care</td></tr>
<tr><td>Teen</td><td>Abstract thinking, body image</td><td>Identity: privacy, talk to them alone, peers matter</td></tr>
</table>
<h4>Conditions</h4>
<table class="tbl">
<tr><th>Condition</th><th>Key signs</th><th>Nursing point</th></tr>
<tr><td><b>Epiglottitis</b></td><td>Drooling, tripod position, stridor, high fever</td><td><b>Do not</b> examine the throat. Airway emergency.</td></tr>
<tr><td>Croup</td><td>Barking cough, stridor, often at night</td><td>Cool mist / humidity, steroids; stridor at rest → racemic epinephrine</td></tr>
<tr><td>RSV / bronchiolitis</td><td>Wheeze, nasal congestion, poor feeding</td><td>Contact precautions, suction nose, hydration</td></tr>
<tr><td>Dehydration in infants</td><td>Sunken fontanel, no tears, fewer wet diapers, lethargy</td><td>Oral rehydration first if able; weigh diapers (1 g = 1 mL)</td></tr>
<tr><td>Pyloric stenosis</td><td>Projectile vomiting, olive-shaped mass</td><td>Metabolic alkalosis; fluids before surgery</td></tr>
<tr><td>Intussusception</td><td>Currant-jelly stools, sausage-shaped mass, colicky pain</td><td>Passing a normal stool = may have reduced: report</td></tr>
<tr><td>Kawasaki disease</td><td>Prolonged fever, strawberry tongue, peeling hands and feet</td><td>IVIG + aspirin; risk of coronary aneurysm; delay live vaccines after IVIG</td></tr>
<tr><td>Cystic fibrosis</td><td>Salty skin, thick mucus, fatty stools</td><td>Pancreatic enzymes with meals and snacks; chest physiotherapy</td></tr>
<tr><td>Sickle cell crisis</td><td>Pain, swelling</td><td>Fluids, O2, pain control (opioids)</td></tr>
<tr><td>Heart defects / HF</td><td>Poor feeding, sweating with feeds, poor weight gain</td><td>Digoxin: count apical pulse 1 min; hold if below the ordered limit (often about 90–110 in infants)</td></tr>
</table>
<ul>
<li><b>Aspirin is avoided in children</b> with viral illness (Reye syndrome), except in Kawasaki disease.</li>
<li><b>Child abuse red flags:</b> injuries that don’t match the story or developmental stage, delay in seeking care, patterned burns. Nurses are mandatory reporters.</li>
<li>Weight-based dosing: check mg/kg; question any dose outside the safe range.</li>
</ul>
<h4>Immunizations and safety</h4>
<table class="tbl">
<tr><th>Topic</th><th>Key point</th></tr>
<tr><td>Live vaccines (MMR, varicella, intranasal flu)</td><td>Not for pregnant or severely immunocompromised clients; MMR/varicella usually start at 12–15 months</td></tr>
<tr><td>Not a reason to delay</td><td>Mild cold, low-grade fever, being on antibiotics</td></tr>
<tr><td>Contraindication</td><td>Severe allergic reaction (anaphylaxis) to a previous dose or component</td></tr>
<tr><td>After a vaccine</td><td>Soreness, low fever: acetaminophen per order; anaphylaxis → epinephrine IM</td></tr>
<tr><td>Poisoning / ingestion</td><td>Call Poison Control; do not induce vomiting</td></tr>
<tr><td>Car seat</td><td>Rear-facing as long as possible (at least to about age 2, per seat limits), back seat</td></tr>
<tr><td>Lead</td><td>Screen high-risk toddlers at 12 and 24 months; peeling paint in older homes</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Drooling child sitting forward, stridor</td><td>Epiglottitis</td><td>Keep calm, no throat exam, emergency airway team</td></tr>
<tr><td>Barking cough, mild stridor only when crying</td><td>Croup (mild)</td><td>Cool mist, steroids per order</td></tr>
<tr><td>Infant with no wet diaper in 8 hrs, sunken fontanel</td><td>Dehydration</td><td>Notify, fluids</td></tr>
<tr><td>Toddler cries when parent leaves</td><td>Separation anxiety (normal)</td><td>Encourage rooming-in, familiar objects</td></tr>
<tr><td>Bruises of different ages on the back of a 6-month-old</td><td>Abuse</td><td>Document objectively, report per law</td></tr>
<tr><td>Child with fever on aspirin, vomiting, lethargy</td><td>Reye syndrome</td><td>Notify; neuro checks</td></tr>
<tr><td>Bulging fontanel in a calm, upright infant</td><td>Increased ICP</td><td>Report now</td></tr>
<tr><td>Child with chickenpox in the waiting room</td><td>Airborne + contact</td><td>Isolate in a negative-pressure room</td></tr>
</table>
<div class="trap"><b>Trap:</b> never inspect the throat or use a tongue blade in suspected epiglottitis.</div>
<div class="trap"><b>Trap:</b> hypotension is a late, ominous sign in children.</div>
<div class="trap"><b>Trap:</b> a toddler’s regression during hospitalization is expected; don’t scold, accept it.</div>
<p class="muted small">Go deeper: <a href="#notes/hpmd-growth">Growth &amp; development</a> · <a href="#notes/hpmd-immunize">Immunizations</a> · <a href="#notes/pad-peds1">Pediatrics 1: heart, respiratory</a> · <a href="#notes/pad-peds2">Pediatrics 2: GI, GU, neuro, blood</a></p>
${FIG.qc([["Erikson stage for a toddler?","Autonomy vs shame and doubt: give simple choices."],["Erikson stage for school age?","Industry vs inferiority."],["Age for pincer grasp developing and sitting alone?","About 9 months."],["Epiglottitis: what not to do?","Examine the throat."],["Croup cough?","Barking, seal-like."],["Pyloric stenosis sign?","Projectile vomiting, olive-shaped mass."],["Intussusception stool?","Currant-jelly."],["Kawasaki treatment?","IVIG and aspirin."],["Why avoid aspirin with viral illness?","Reye syndrome."],["CF: when to give pancreatic enzymes?","With every meal and snack."],["Late sign of shock in children?","Hypotension (and bradycardia)."]])}` },

{ id: 'mental', title: 'Mental health', html: `
<p class="callout">Psychosocial questions test safety first (suicide, violence, withdrawal), then therapeutic communication. <b>Choose the answer that keeps everyone safe, then the one that focuses on the client’s feelings</b>, never the one that judges, reassures falsely or changes the subject.</p>
<h4>Therapeutic communication</h4>
<table class="tbl">
<tr><th>Use</th><th>Avoid</th></tr>
<tr><td>Open-ended questions (“Tell me about…”), reflecting feelings, silence, restating, clarifying, offering self (“I’ll sit with you”), presenting reality</td><td>“Why” questions, false reassurance (“Everything will be fine”), giving advice, changing the subject, agreeing with delusions, minimizing, defending staff</td></tr>
<tr><td>Hallucinations: “I don’t hear voices, but I see you are frightened. What are they saying?” (ask about command voices)</td><td>Arguing with or exploring the content of delusions in depth</td></tr>
</table>
<h4>Safety</h4>
<ul><li>Ask directly about suicide (“Are you thinking of killing yourself?”), then plan, means, timing. Watch for a sudden improvement in mood and for giving away belongings.</li>
<li>Least restrictive first: de-escalation → medication → seclusion → restraint. Restraint needs an order, frequent checks per policy; never as punishment.</li>
<li>Escalating client: calm voice, space, stay between the client and the door (exit available), remove others.</li></ul>
<h4>Compare and contrast</h4>
<table class="tbl">
<tr><th></th><th>Delirium</th><th>Dementia</th></tr>
<tr><td>Onset</td><td>Sudden (hours–days)</td><td>Slow (months–years)</td></tr>
<tr><td>Course</td><td>Fluctuates, worse at night; reversible</td><td>Progressive</td></tr>
<tr><td>Attention</td><td>Impaired</td><td>Intact early</td></tr>
<tr><td>Action</td><td>Find the cause (infection, drugs, hypoxia, electrolytes)</td><td>Routine, safety, reorient gently or validate</td></tr>
</table>
<h4>Substance withdrawal</h4>
<table class="tbl">
<tr><th>Substance</th><th>Withdrawal</th><th>Care</th></tr>
<tr><td>Alcohol</td><td>Starts 6–24 hrs (tremor, anxiety, tachycardia); seizures 12–48 hrs; DTs 48–72 hrs. Can be fatal.</td><td>Benzodiazepines, thiamine (before glucose), seizure precautions, CIWA scoring</td></tr>
<tr><td>Opioids</td><td>Yawning, rhinorrhea, diarrhea, goosebumps, cramps, dilated pupils</td><td>Uncomfortable, but rarely life-threatening; methadone/buprenorphine, clonidine</td></tr>
<tr><td>Benzodiazepines</td><td>Anxiety, insomnia, seizures</td><td>Taper; never stop abruptly</td></tr>
</table>
<h4>Medications</h4>
<table class="tbl">
<tr><th>Drug</th><th>Key point</th></tr>
<tr><td>Lithium</td><td>0.6–1.2 mEq/L (toxic ≥1.5); consistent sodium and fluids (2–3 L/day); toxicity causes GI symptoms and coarse tremor</td></tr>
<tr><td>Antipsychotics</td><td>Watch for NMS (fever, rigidity) and EPS; tardive dyskinesia. <b>Clozapine:</b> agranulocytosis. Atypicals: weight gain, glucose, lipids</td></tr>
<tr><td>SSRIs</td><td>2–4 weeks to take effect; watch suicide risk early on and for serotonin syndrome</td></tr>
<tr><td>MAOIs</td><td>Avoid tyramine; wait about 2 weeks when switching to or from an SSRI</td></tr>
<tr><td>Benzodiazepines</td><td>Sedation, falls; antidote flumazenil; short-term use</td></tr>
<tr><td>Disulfiram</td><td>No alcohol in any form (mouthwash, sauces, lotions)</td></tr>
</table>
<h4>Common defense mechanisms</h4>
<table class="tbl">
<tr><th>Mechanism</th><th>Example</th></tr>
<tr><td>Denial</td><td>“I don’t have a drinking problem” despite two DUIs</td></tr>
<tr><td>Projection</td><td>Blaming others for one’s own unacceptable feelings</td></tr>
<tr><td>Displacement</td><td>Yelling at the nurse after bad news from the provider</td></tr>
<tr><td>Rationalization</td><td>Giving acceptable excuses for behavior</td></tr>
<tr><td>Regression</td><td>Returning to earlier behavior under stress (bedwetting in a hospitalized child)</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Depressed client suddenly calm, giving things away</td><td>Suicide plan</td><td>Ask directly about suicide; close observation</td></tr>
<tr><td>“The voices tell me to hurt someone”</td><td>Command hallucinations</td><td>Safety: assess intent, protect others, notify</td></tr>
<tr><td>Pacing, clenched fists, loud voice</td><td>Escalation</td><td>Calm, low voice, space; offer PRN</td></tr>
<tr><td>Day 2 after admission, tremor, HR 120, sweating (alcohol)</td><td>Alcohol withdrawal</td><td>CIWA, benzodiazepine per order, seizure precautions</td></tr>
<tr><td>Lithium client with vomiting and diarrhea</td><td>Toxicity</td><td>Hold the dose, check level, notify</td></tr>
<tr><td>Older adult, sudden confusion after surgery</td><td>Delirium</td><td>Look for cause (O2, infection, meds), safety</td></tr>
<tr><td>Client asks the nurse to keep a suicide plan secret</td><td>Safety overrides confidentiality</td><td>Tell the client it must be shared with the team</td></tr>
<tr><td>Manic client can’t sit to eat</td><td>High energy need</td><td>Finger foods, high-calorie, to eat on the go</td></tr>
</table>
<div class="trap"><b>Trap:</b> “Why did you do that?” sounds caring but is non-therapeutic: it makes the client defensive.</div>
<div class="trap"><b>Trap:</b> energy returns before mood improves on antidepressants: suicide risk can rise in the first weeks.</div>
<div class="trap"><b>Trap:</b> don’t argue with delusions and don’t agree with them: acknowledge the feeling, present reality.</div>
<div class="trap"><b>Trap:</b> opioid withdrawal is rarely deadly; alcohol and benzodiazepine withdrawal can be.</div>
<p class="muted small">Go deeper: <a href="#notes/psyd-comm">Therapeutic communication</a> · <a href="#notes/psyd-depression">Depression &amp; suicide risk</a> · <a href="#notes/psyd-schizo">Schizophrenia &amp; antipsychotics</a> · <a href="#notes/psyd-substance">Substance use</a> · <a href="#notes/psyd-cognitive">Delirium &amp; dementia</a> · <a href="#notes/psyd-legal">Mental health law</a></p>
${FIG.qc([["Best response to hallucinations?","Acknowledge the client’s experience, state you don’t hear them, ask about command content, focus on reality."],["Warning sign after starting antidepressants?","Sudden calm or energy with giving away belongings: suicide risk."],["Least restrictive order?","De-escalation → medication → seclusion → restraint."],["Alcohol DTs timing?","About 48–72 hours after the last drink."],["Why give thiamine in alcohol withdrawal?","Prevents Wernicke encephalopathy."],["Lithium therapeutic range?","About 0.6–1.2 mEq/L."],["Early lithium toxicity signs?","Vomiting, diarrhea, coarse tremor."],["Delirium vs dementia onset?","Delirium sudden; dementia gradual."],["Clozapine risk?","Agranulocytosis: monitor ANC."],["NMS signs?","High fever, muscle rigidity, unstable VS, confusion."],["Is “Don’t worry, you’ll be fine” therapeutic?","No: false reassurance."]])}` },

{ id: 'positioning', title: 'Positioning & comfort cheat sheet', html: `
<p class="callout">Positioning answers follow physiology: <b>use gravity</b> (dangle arterial legs, elevate venous ones), <b>protect the airway</b> (side-lying if vomiting or unconscious), and <b>keep pressure off what was just repaired.</b> Facility protocols vary for some procedures.</p>
<h4>Position by situation</h4>
<table class="tbl">
<tr><th>Situation</th><th>Position</th><th>Why</th></tr>
<tr><td>Increased ICP</td><td>HOB 30°, head midline</td><td>Venous drainage from the brain</td></tr>
<tr><td>Enteral feeding</td><td>HOB 30–45° (during and 30–60 min after)</td><td>Prevent aspiration</td></tr>
<tr><td>Air embolism</td><td>Left side, head down</td><td>Traps air in the right atrium</td></tr>
<tr><td>Liver biopsy (after)</td><td>Right side</td><td>Pressure on the site to prevent bleeding</td></tr>
<tr><td>Thyroidectomy (after)</td><td>Semi-Fowler’s, support the neck</td><td>Less swelling and strain</td></tr>
<tr><td>Hip replacement</td><td>Abduction; no flexion beyond 90°</td><td>Prevent dislocation</td></tr>
<tr><td>Prolapsed cord</td><td>Knee-chest or Trendelenburg</td><td>Takes pressure off the cord</td></tr>
<tr><td>Pregnancy, late decels</td><td>Left lateral</td><td>Off the vena cava</td></tr>
<tr><td>Autonomic dysreflexia</td><td>Sit upright, legs down</td><td>Lowers BP</td></tr>
<tr><td>Respiratory distress</td><td>High Fowler’s / tripod</td><td>Lung expansion</td></tr>
<tr><td>Acute pulmonary edema</td><td>High Fowler’s, legs dangling</td><td>Less venous return</td></tr>
<tr><td>Enema administration</td><td>Left Sims’</td><td>Follows the colon</td></tr>
<tr><td>Amputation (first 24 hrs)</td><td>Elevate the residual limb, then lie prone to prevent hip contracture</td><td>Edema, then contracture</td></tr>
<tr><td>Thoracentesis</td><td>Sitting, leaning over the bedside table</td><td>Widens rib spaces</td></tr>
<tr><td>Lumbar puncture</td><td>Side-lying knees to chest (or sitting bent forward)</td><td>Opens the spaces between vertebrae</td></tr>
<tr><td>Hypovolemic shock</td><td>Supine, legs raised (if no head/spine injury or breathing trouble)</td><td>Venous return</td></tr>
<tr><td>Unconscious / vomiting / post-tonsillectomy</td><td>Side-lying</td><td>Drainage, airway</td></tr>
<tr><td>GERD / hiatal hernia</td><td>HOB raised, no lying down 2–3 hrs after meals</td><td>Less reflux</td></tr>
<tr><td>Myelomeningocele (newborn)</td><td>Prone, sac covered with sterile moist dressing</td><td>Protect the sac</td></tr>
<tr><td>Cleft lip repair</td><td>Back or side, not prone</td><td>Protect the suture line</td></tr>
<tr><td>Infant sleep</td><td>Back, firm flat surface, nothing in the crib</td><td>SIDS prevention</td></tr>
<tr><td>Arterial insufficiency / venous insufficiency</td><td>Dangle / elevate</td><td>Gravity</td></tr>
<tr><td>Stroke with dysphagia (eating)</td><td>Upright 90°, chin tuck</td><td>Prevents aspiration</td></tr>
<tr><td>One-sided lung disease (adult)</td><td>“Good lung down” on the side</td><td>Better blood flow to the healthy lung</td></tr>
<tr><td>Cataract surgery (after)</td><td>Avoid lying on the operative side; no bending at the waist</td><td>Limits eye pressure</td></tr>
<tr><td>Paracentesis</td><td>Void first; sitting upright or high Fowler’s</td><td>Protects the bladder, fluid pools low</td></tr>
<tr><td>Post-op (general anesthesia, not awake)</td><td>Side-lying until gag reflex returns</td><td>Airway protection</td></tr>
</table>
<h4>Comfort &amp; mobility</h4>
<table class="tbl">
<tr><th>Topic</th><th>Rule</th></tr>
<tr><td>Pressure injury prevention</td><td>Reposition every 2 hrs, keep HOB at 30° or lower when possible, manage moisture, nutrition, no massage of reddened areas</td></tr>
<tr><td>Cane</td><td>Hold on the <b>stronger</b> side; move the cane with the weaker leg</td></tr>
<tr><td>Crutches</td><td>“Up with the good, down with the bad”; weight on the hands, not the armpits (2–3 finger widths below the axilla)</td></tr>
<tr><td>Walker</td><td>Lift and move it forward, then step into it</td></tr>
<tr><td>Transfers</td><td>Lock the bed and wheelchair; lead with the stronger side; gait belt</td></tr>
<tr><td>Logrolling</td><td>Spinal surgery/injury: move as a unit, pillow between legs</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Sudden dyspnea, chest pain while central line is open</td><td>Air embolism</td><td>Clamp, left side head down, O2</td></tr>
<tr><td>Client after hip replacement crosses legs</td><td>Dislocation risk</td><td>Reposition with abduction pillow, reteach</td></tr>
<tr><td>Tube-feeding client lying flat for a bath</td><td>Aspiration risk</td><td>Pause the feeding or raise HOB</td></tr>
<tr><td>Spinal cord injury, BP 200/110</td><td>Autonomic dysreflexia</td><td>Sit up, find the trigger</td></tr>
<tr><td>Laboring client supine and dizzy</td><td>Vena cava compression</td><td>Turn to left side</td></tr>
<tr><td>Client with a left-leg weakness picks up a cane</td><td>Cane on strong side</td><td>Hold it in the right hand</td></tr>
</table>
<div class="trap"><b>Trap:</b> the cane goes on the <b>strong</b> side, not the weak side.</div>
<div class="trap"><b>Trap:</b> Trendelenburg is no longer routine for shock; raise the legs only.</div>
<div class="trap"><b>Trap:</b> don’t elevate the residual limb on a pillow after the first 24 hrs: hip flexion contracture.</div>
<p class="muted small">Go deeper: <a href="#notes/bccd-mobility">Mobility, immobility, body mechanics, transfers</a> · <a href="#notes/bccd-skin">Skin integrity &amp; pressure injuries</a> · <a href="#notes/rrpd-periop">Perioperative care</a> · <a href="#notes/rrpd-diagnostics">Diagnostic tests &amp; procedures</a></p>
${FIG.qc([["Increased ICP position?","HOB 30°, head midline."],["Air embolism position?","Left side, head down."],["After liver biopsy?","Right side."],["Enema position?","Left Sims’."],["Thoracentesis position?","Sitting, leaning over a table."],["Hip replacement: avoid?","Flexion beyond 90°, crossing legs, adduction."],["Prolapsed cord?","Knee-chest or Trendelenburg."],["Cane: which hand?","The stronger side."],["Crutches on stairs?","Up with the good leg, down with the bad."],["Autonomic dysreflexia?","Sit upright, legs down."],["Myelomeningocele?","Prone, sterile moist dressing over the sac."],["Arterial vs venous disease?","Arterial: dangle. Venous: elevate."]])}` }
];
