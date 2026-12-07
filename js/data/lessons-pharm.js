/* NCLEX Prep — full lessons: Pharmacological and Parenteral Therapies (original content). */
window.NCLEX_NOTES.push(

{ id: 'ph-principles', cat: 'pharm', title: 'Medication safety & dosage calculation', html: `
<p class="callout">The NCLEX tests whether you <b>catch the error before the drug reaches the client</b>: the right checks, the right assessment before giving, and safe math. Rule #1: if anything about an order is unclear, unsafe, or doesn’t fit the client, <b>hold and clarify with the prescriber</b> before giving it.</p>
<h4>Rights of medication administration</h4>
<div class="mn"><div><b>1</b>Right client (2 IDs)</div><div><b>2</b>Right drug</div><div><b>3</b>Right dose</div><div><b>4</b>Right route</div><div><b>5</b>Right time</div><div><b>6</b>Right documentation</div><div><b>7</b>Right reason</div><div><b>8</b>Right response</div></div>
<p>Plus the client’s <b>right to refuse</b> and <b>right to education</b>. Check the order against the MAR <b>3 times</b>. Two identifiers = name + DOB (or MRN), <b>never</b> the room number.</p>
<h4>Assess before you give</h4>
<table class="tbl">
<tr><th>Drug</th><th>Check first</th><th>Usual hold / report (per order)</th></tr>
<tr><td>Digoxin</td><td>Apical pulse 1 full min; K; dig level</td><td>HR under 60 (adult); K under 3.5; N/V or vision changes</td></tr>
<tr><td>Beta-blockers</td><td>Apical pulse, BP</td><td>HR under 60 or SBP under 90</td></tr>
<tr><td>Antihypertensives</td><td>BP (orthostatic if dizzy)</td><td>SBP under 90 or symptomatic hypotension</td></tr>
<tr><td>Opioids, sedatives</td><td>RR, sedation level, SpO2</td><td>RR under 12 or increasingly sedated</td></tr>
<tr><td>Loop / thiazide diuretics</td><td>K, BP, I&amp;O, weight</td><td>K under 3.5, hypotension</td></tr>
<tr><td>Warfarin / heparin</td><td>INR / aPTT, platelets, bleeding</td><td>INR above goal (often over 3); any active bleeding</td></tr>
<tr><td>Insulin</td><td>Glucose; is a meal coming?</td><td>Low glucose; rapid-acting without food available</td></tr>
</table>
<h4>Safety rules</h4>
<ul>
<li><b>Do NOT crush:</b> enteric-coated (EC), extended-release (ER, XR, XL, SR, CR, LA), sublingual, buccal</li>
<li>Don’t give meds prepared by someone else; don’t leave meds at the bedside</li>
<li><b>High-alert drugs</b> (insulin, heparin/anticoagulants, opioids, IV potassium, chemo, magnesium sulfate): independent double-check per facility policy; IV potassium is <b>never</b> given IV push</li>
<li><b>Older adults:</b> start low, go slow (decreased kidney and liver function, polypharmacy, fall risk). Check the <b>Beers criteria</b> drugs (anticholinergics, benzodiazepines).</li>
<li><b>Children:</b> weight-based dosing (kg); double-check calculations; oral syringe; never call medicine "candy."</li>
<li><b>Error made?</b> Assess the client first → notify the prescriber → incident (safety) report. The report is not charted or mentioned in the chart.</li>
</ul>
<h4>Injection basics</h4>
<table class="tbl">
<tr><th>Route</th><th>Angle</th><th>Sites / notes</th></tr>
<tr><td>Intradermal</td><td>10–15°</td><td>TB test (forearm): read in 48–72 hrs</td></tr>
<tr><td>Subcutaneous</td><td>45–90°</td><td>Abdomen (2 inches from the umbilicus), upper arm, thigh; heparin and insulin: don’t rub</td></tr>
<tr><td>IM</td><td>90°</td><td><b>Ventrogluteal</b> preferred in adults; <b>vastus lateralis</b> in infants; deltoid for small volumes (up to 1 mL)</td></tr>
<tr><td>Z-track IM</td><td>90°</td><td>Iron, irritating drugs. Don’t massage.</td></tr>
</table>
<h4>Dosage calculation formulas</h4>
<div class="flow"><div><b>Tablets / liquids</b>(Desired ÷ Have) × Quantity</div><div><b>mL/hr</b>Total mL ÷ hours</div><div><b>gtt/min</b>(mL × drop factor) ÷ minutes</div><div><b>Weight-based</b>mg/kg × kg</div></div>
<ul><li>1 kg = 2.2 lb · 1 g = 1,000 mg · 1 mg = 1,000 mcg · 1 tsp = 5 mL · 1 oz = 30 mL</li>
<li>Round drops to whole numbers. Pediatric doses often go to tenths or hundredths.</li>
<li><b>Leading zero</b> always (0.5 mg). <b>Never a trailing zero</b> (5 mg, not 5.0 mg). Write out “units” and “daily” (no U, IU, QD).</li></ul>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Order is illegible, incomplete, or the dose looks too high</td><td>Unsafe order</td><td>Hold; clarify with the prescriber</td></tr>
<tr><td>Client says “That pill looks different”</td><td>Possible error</td><td>Stop and recheck the order/MAR before giving</td></tr>
<tr><td>Client refuses a med</td><td>Right to refuse</td><td>Explore why, educate, document, notify the prescriber</td></tr>
<tr><td>Client can’t swallow an ER tablet</td><td>Do not crush</td><td>Ask the prescriber/pharmacy for another form</td></tr>
<tr><td>Wrong dose already given</td><td>Error</td><td>Assess the client (vitals, effects) first</td></tr>
<tr><td>Apical pulse 54 before digoxin</td><td>Hold parameter</td><td>Hold, recheck, notify</td></tr>
<tr><td>Calculation gives 8 tablets or 6 mL IM</td><td>Math error likely</td><td>Recalculate; verify before giving</td></tr>
<tr><td>Client has no ID band</td><td>Can’t verify</td><td>Don’t give until ID is confirmed and a band applied</td></tr>
</table>
<div class="trap">Room number or bed name is <b>never</b> an identifier, even if the client is “well known” to you.</div>
<div class="trap">After an error, “fill out an incident report” is not the first step: <b>assess the client</b> first.</div>
<div class="trap">“Give it and then call” is wrong whenever a hold parameter is met: <b>hold</b>, then notify.</div>
<div class="memo">Do the math, then ask: <b>"Does this make sense?"</b> Giving 10 tablets or 50 mL IM is almost always a calculation error.</div>
<p class="muted small">Go deeper: <a href="#notes/phd-principles">Medication safety, routes &amp; high-alert drugs</a></p>
${FIG.qc([["How many identifiers, and which ones?","Two: e.g., full name and date of birth (or MRN). Never the room number."],["Order: 250 mg. On hand: 500 mg/5 mL. How many mL?","2.5 mL (250 ÷ 500 × 5)."],["1,000 mL over 8 hrs: mL/hr?","125 mL/hr."],["500 mL over 4 hrs, drop factor 15: gtt/min?","About 31 gtt/min (500 × 15 ÷ 240 = 31.25)."],["Child weighs 44 lb; order 10 mg/kg. Dose?","200 mg (44 ÷ 2.2 = 20 kg × 10)."],["Preferred adult IM site?","Ventrogluteal."],["Preferred infant IM site?","Vastus lateralis."],["Angle for an intradermal TB test, and when is it read?","10–15°; read in 48–72 hrs."],["Write 5 mg correctly: “5.0 mg” or “5 mg”? And .5 mg?","5 mg (no trailing zero); 0.5 mg (always a leading zero)."],["Can you crush an XL tablet?","No: extended-release, enteric-coated, SL and buccal forms are never crushed."],["First step after giving the wrong drug?","Assess the client, then notify the prescriber, then complete the incident report."]])}` },

{ id: 'ph-cardio', cat: 'pharm', title: 'Cardiovascular & blood drugs', html: `
<p class="callout">NCLEX cardio-pharm = <b>what to check before giving</b> (pulse, BP, K, INR/aPTT) and <b>which adverse effect is an emergency</b> (angioedema, digoxin toxicity, bleeding, high K). Rule #1: know each drug’s hold parameter and its antidote.</p>
<h4>Antihypertensives &amp; diuretics</h4>
<table class="tbl">
<tr><th>Drug / class</th><th>Key adverse effect</th><th>Hold / monitor</th><th>Teach</th></tr>
<tr><td>ACE inhibitors (-pril): lisinopril, enalapril</td><td>Dry cough, <b>angioedema</b>, high K, first-dose hypotension</td><td>BP, K, creatinine</td><td>Not in pregnancy; swelling of lips/tongue = emergency</td></tr>
<tr><td>ARBs (-sartan): losartan, valsartan</td><td>High K, dizziness; no cough</td><td>BP, K</td><td>Not in pregnancy</td></tr>
<tr><td>Beta-blockers (-olol): metoprolol, atenolol, propranolol</td><td>Bradycardia, hypotension; nonselective ones can cause bronchospasm</td><td>Hold if HR under 60 or SBP under 90 (per order)</td><td><b>Masks hypoglycemia</b>; don’t stop abruptly</td></tr>
<tr><td>Calcium channel blockers: amlodipine, diltiazem, verapamil</td><td>Hypotension, edema, constipation (verapamil), bradycardia (diltiazem, verapamil)</td><td>HR, BP</td><td><b>No grapefruit</b></td></tr>
<tr><td>Loop diuretics: furosemide, bumetanide</td><td>Low K, low Na, dehydration, ototoxicity with fast IV push</td><td>K, BP, I&amp;O, daily weight</td><td>Morning dose; eat K-rich foods</td></tr>
<tr><td>Thiazides: hydrochlorothiazide</td><td>Low K, <b>high</b> glucose, high uric acid (gout), high Ca</td><td>K, glucose</td><td>Morning dose</td></tr>
<tr><td>K-sparing: spironolactone</td><td><b>High K</b>, gynecomastia</td><td>K</td><td>Avoid salt substitutes (KCl)</td></tr>
</table>
<h4>Other heart drugs</h4>
<table class="tbl">
<tr><th>Drug</th><th>Key adverse effect</th><th>Hold / monitor</th><th>Antidote / teach</th></tr>
<tr><td>Digoxin</td><td>Toxicity: N/V, anorexia, <b>yellow-green vision</b>, dysrhythmias; worse with <b>low K</b></td><td>Apical pulse 1 full min, hold if under 60; level 0.5–2.0 ng/mL</td><td>Digoxin immune fab</td></tr>
<tr><td>Nitroglycerin</td><td>Headache, hypotension</td><td>BP</td><td>SL every 5 min, up to 3 doses (call 911 if pain isn’t better 5 min after the first); <b>no sildenafil or tadalafil</b>; patch: rotate sites, remove at night per order (nitrate-free period)</td></tr>
<tr><td>Amiodarone</td><td>Pulmonary toxicity, thyroid and liver effects, photosensitivity, bradycardia</td><td>ECG, PFTs, TFTs, LFTs</td><td>Sunscreen; report cough/dyspnea</td></tr>
<tr><td>Adenosine</td><td>Brief asystole is <b>expected</b>; flushing, chest pressure</td><td>Continuous ECG</td><td>Rapid IV push + rapid flush</td></tr>
<tr><td>Statins</td><td>Muscle pain (<b>rhabdomyolysis</b>), liver injury</td><td>LFTs, lipids</td><td>Evening dosing (some); report muscle pain; avoid grapefruit</td></tr>
</table>
<h4>Anticoagulants, antiplatelets &amp; thrombolytics</h4>
<table class="tbl">
<tr><th>Drug</th><th>Lab</th><th>Reversal</th></tr>
<tr><td>Heparin (IV)</td><td>aPTT (1.5–2.5× control) or anti-Xa; platelets (HIT)</td><td>Protamine sulfate</td></tr>
<tr><td>Enoxaparin (SC)</td><td>Platelets, anti-Xa if needed</td><td>Protamine (partial)</td></tr>
<tr><td>Warfarin (PO)</td><td>INR (2–3 usually)</td><td>Vitamin K; PCC</td></tr>
<tr><td>Apixaban, rivaroxaban</td><td>No routine monitoring</td><td>Andexanet alfa</td></tr>
<tr><td>Dabigatran</td><td>No routine monitoring</td><td>Idarucizumab</td></tr>
<tr><td>Aspirin, clopidogrel</td><td>-</td><td>Platelet transfusion if needed</td></tr>
<tr><td>Alteplase (thrombolytic)</td><td>Neuro checks, bleeding</td><td>Stop the infusion</td></tr>
</table>
<div class="keybox">All anticoagulants: <b>bleeding precautions</b>: soft toothbrush, electric razor, no NSAIDs or aspirin unless prescribed, report black stools, bleeding gums, or blood in urine. Warfarin takes <b>3–5 days</b> to work, so heparin is overlapped at first. Warfarin: keep vitamin K foods (leafy greens) <b>consistent</b>, not eliminated.</div>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Client on lisinopril has swollen lips/tongue</td><td>Angioedema: airway</td><td>Stop the drug; assess airway; call rapid response</td></tr>
<tr><td>Digoxin + K 3.1 + nausea, seeing yellow halos</td><td>Digoxin toxicity</td><td>Hold digoxin; notify; check level; replace K per order</td></tr>
<tr><td>Apical HR 52 before metoprolol</td><td>Hold parameter</td><td>Hold; notify prescriber</td></tr>
<tr><td>Platelets fall by 50% on day 6 of heparin</td><td>HIT</td><td>Stop all heparin (flushes too); notify</td></tr>
<tr><td>INR 6 with gum bleeding on warfarin</td><td>Over-anticoagulation</td><td>Hold warfarin; notify; expect vitamin K</td></tr>
<tr><td>Sudden headache/drowsiness during alteplase</td><td>Intracranial bleed</td><td>Stop the infusion; neuro check; notify</td></tr>
<tr><td>Statin user reports muscle aches + dark urine</td><td>Rhabdomyolysis</td><td>Hold; notify; expect CK, creatinine</td></tr>
<tr><td>Chest pain after taking sildenafil</td><td>Nitrate contraindicated</td><td>Don’t give nitroglycerin; notify</td></tr>
</table>
<div class="trap">ACE-inhibitor <b>cough</b> is a nuisance (report, may switch to an ARB); <b>angioedema</b> is the emergency.</div>
<div class="trap">Brief asystole after adenosine is the <b>expected</b> effect, not a reason to call a code.</div>
<div class="trap">Spironolactone + ACE inhibitor + salt substitute = dangerous <b>hyperkalemia</b>.</div>
<div class="trap">Don’t mix up antidotes: protamine = heparin; vitamin K = warfarin.</div>
<div class="memo">Loop &amp; thiazide <b>lose K</b>; spironolactone <b>spares K</b>. “Prils and sartans <b>save</b> K too.”</div>
<p class="muted small">Go deeper: <a href="#notes/phd-cardio">Cardiovascular &amp; blood drugs</a> · <a href="#notes/pad-hf">Heart failure</a> · <a href="#notes/pad-vascular">Hypertension &amp; DVT</a></p>
${FIG.qc([["Digoxin therapeutic level?","0.5–2.0 ng/mL."],["Digoxin antidote?","Digoxin immune fab."],["Which electrolyte imbalance makes digoxin toxicity more likely?","Low potassium (hypokalemia)."],["Heparin antidote and lab?","Protamine sulfate; aPTT about 1.5–2.5× control (or anti-Xa)."],["Usual warfarin INR goal?","2–3."],["Dabigatran reversal agent?","Idarucizumab."],["Which antihypertensive causes a dry cough?","ACE inhibitors (-pril)."],["Thiazide effect on glucose and uric acid?","Raises both (watch diabetics and gout)."],["Max nitroglycerin SL doses, and when to call 911?","3 doses 5 min apart; call 911 if pain isn’t better 5 min after the first."],["Why caution beta-blockers in diabetes?","They mask hypoglycemia signs (tachycardia, tremor)."],["Statin side effect to report right away?","Unexplained muscle pain or weakness (rhabdomyolysis)."],["Food to avoid with CCBs and many statins?","Grapefruit."]])}` },

{ id: 'ph-resp', cat: 'pharm', title: 'Respiratory drugs & inhalers', html: `
<p class="callout">NCLEX respiratory pharm tests <b>rescue vs controller</b>, inhaler technique, and TB drug teaching. Rule #1: in an acute attack, the answer is the <b>short-acting bronchodilator (albuterol)</b>, never a LABA or inhaled steroid.</p>
<h4>Asthma / COPD drugs</h4>
<table class="tbl">
<tr><th>Drug</th><th>Use</th><th>Key adverse effect</th><th>Teach / monitor</th></tr>
<tr><td>Albuterol (SABA)</td><td><b>Rescue</b>: acute bronchospasm</td><td>Tachycardia, tremor, nervousness</td><td>Using it more than usual = poor control; report</td></tr>
<tr><td>Salmeterol, formoterol (LABA)</td><td>Long-term control</td><td>Tachycardia</td><td><b>Never for acute attacks</b>; used with an inhaled steroid in asthma</td></tr>
<tr><td>Ipratropium, tiotropium (anticholinergic)</td><td>COPD maintenance</td><td>Dry mouth</td><td>Caution in glaucoma and BPH</td></tr>
<tr><td>Inhaled corticosteroids (fluticasone, budesonide)</td><td>Controller, reduces inflammation</td><td>Oral thrush, hoarseness</td><td><b>Rinse mouth after</b>; not for rescue</td></tr>
<tr><td>Montelukast</td><td>Asthma and allergy control</td><td>Mood changes, suicidal thoughts</td><td>Take daily (evening), not for rescue</td></tr>
<tr><td>Theophylline</td><td>Bronchodilator (rarely used)</td><td>Toxicity: tachycardia, N/V, restlessness, seizures</td><td>Level 10–20 mcg/mL; limit caffeine</td></tr>
<tr><td>Prednisone (systemic)</td><td>Exacerbations</td><td>Hyperglycemia, infection risk</td><td>Taper if long-term</td></tr>
</table>
<div class="memo">Two inhalers? <b>Bronchodilator first</b> (opens the airway), wait about 5 minutes, then the <b>steroid</b> (gets in deeper), then rinse your mouth. "<b>Open the door before you let the guest in.</b>"</div>
<h4>Metered-dose inhaler technique</h4>
<div class="flow"><div><b>Shake</b>and remove the cap</div><div><b>Exhale</b>fully</div><div><b>Press + inhale</b>slowly and deeply</div><div><b>Hold</b>10 seconds</div><div><b>Wait</b>about 1 min between puffs</div></div>
<p>A <b>spacer</b> improves delivery (especially for children and older adults). Dry-powder inhalers: <b>inhale quickly and forcefully</b>, and don’t shake.</p>
<h4>TB drugs</h4>
<table class="tbl">
<tr><th>Drug</th><th>Key adverse effect</th><th>Monitor</th><th>Teach</th></tr>
<tr><td>Isoniazid (INH)</td><td>Liver toxicity, peripheral neuropathy</td><td>LFTs; jaundice, dark urine</td><td>No alcohol; take <b>vitamin B6</b></td></tr>
<tr><td>Rifampin</td><td><b>Orange-red body fluids</b>; liver toxicity</td><td>LFTs</td><td>Stains soft contacts; makes birth control less effective (use backup)</td></tr>
<tr><td>Ethambutol</td><td>Optic neuritis: vision changes (color vision)</td><td>Baseline and periodic eye exams</td><td>Report blurred vision or red-green changes</td></tr>
<tr><td>Pyrazinamide</td><td>Liver toxicity, high uric acid</td><td>LFTs, uric acid</td><td>Report joint pain; fluids</td></tr>
</table>
<h4>Cold, cough &amp; mucus drugs</h4>
<table class="tbl">
<tr><th>Drug</th><th>Key adverse effect</th><th>Teach</th></tr>
<tr><td>Diphenhydramine (1st-gen antihistamine)</td><td>Drowsiness, anticholinergic effects; confusion and falls in older adults (Beers list)</td><td>No driving; avoid alcohol</td></tr>
<tr><td>Guaifenesin (expectorant)</td><td>GI upset</td><td>Drink fluids to thin secretions</td></tr>
<tr><td>Dextromethorphan (cough suppressant)</td><td>Drowsiness; serotonin syndrome with MAOIs</td><td>For dry cough, not productive cough</td></tr>
<tr><td>Acetylcysteine (inhaled mucolytic)</td><td>Bronchospasm; sulfur (rotten-egg) odor</td><td>Have a bronchodilator and suction ready</td></tr>
<tr><td>Pseudoephedrine (decongestant)</td><td>Raises BP and HR, insomnia</td><td>Caution with hypertension, heart disease</td></tr>
</table>
<p>TB therapy lasts 6–9 months, often with directly observed therapy (DOT). Usually non-infectious after about 2–3 weeks of therapy with improving symptoms, but follow 3 negative sputum smears for airborne isolation decisions (per facility).</p>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Wheezing, SpO2 dropping in a client with asthma</td><td>Acute bronchospasm</td><td>Albuterol (SABA) now; sit upright; O2</td></tr>
<tr><td>Client plans to use salmeterol for an attack</td><td>Wrong drug for rescue</td><td>Reteach: LABA is maintenance only</td></tr>
<tr><td>White patches in the mouth on fluticasone</td><td>Oral thrush</td><td>Teach rinsing after each use; report</td></tr>
<tr><td>Uses albuterol 4×/day lately</td><td>Asthma not controlled</td><td>Report; controller therapy needs review</td></tr>
<tr><td>Teen on montelukast is withdrawn, sad</td><td>Neuropsychiatric effect</td><td>Assess for suicidal thoughts; notify</td></tr>
<tr><td>INH client has numb, tingling feet</td><td>Peripheral neuropathy</td><td>Report; vitamin B6 (pyridoxine)</td></tr>
<tr><td>Orange urine/tears on rifampin</td><td>Expected</td><td>Reassure; teach about contacts</td></tr>
<tr><td>Theophylline level 24 + tachycardia, vomiting</td><td>Toxicity</td><td>Hold; notify; seizure precautions</td></tr>
</table>
<div class="trap">Orange body fluids on rifampin are <b>expected</b>; jaundice or dark urine on INH/rifampin is <b>not</b> (liver).</div>
<div class="trap">Inhaled steroids and LABAs are <b>controllers</b>; picking them for acute distress is the classic wrong answer.</div>
<div class="trap">MDI: inhale <b>slowly</b>. Dry-powder: inhale <b>fast and hard</b>, no shaking, no spacer.</div>
<p class="muted small">Go deeper: <a href="#notes/phd-resp">Respiratory drugs</a> · <a href="#notes/pad-obstructive">COPD &amp; asthma</a> · <a href="#notes/pad-infect-resp">Pneumonia &amp; TB</a></p>
${FIG.qc([["Rescue inhaler for an acute asthma attack?","Albuterol (short-acting beta-2 agonist)."],["Two inhalers: which first?","The bronchodilator, wait ~5 min, then the inhaled steroid; rinse mouth."],["Why rinse after an inhaled steroid?","To prevent oral thrush (candidiasis)."],["Breath hold after an MDI puff?","About 10 seconds."],["Dry-powder inhaler technique difference?","Don’t shake; inhale quickly and forcefully."],["Common albuterol side effects?","Tachycardia, tremor, nervousness."],["Ipratropium caution conditions?","Glaucoma and BPH (anticholinergic)."],["Theophylline therapeutic level?","10–20 mcg/mL."],["INH: which vitamin and why?","Vitamin B6 (pyridoxine), to prevent peripheral neuropathy."],["Rifampin teaching?","Orange-red body fluids (stains contacts); birth control less effective."],["Ethambutol adverse effect?","Vision changes (optic neuritis, red-green color vision)."],["Montelukast warning?","Mood changes, suicidal thoughts."]])}` },

{ id: 'ph-endo', cat: 'pharm', title: 'Endocrine drugs: insulin, diabetes, thyroid, steroids', html: `
<p class="callout">NCLEX endocrine pharm centers on <b>insulin timing</b> (when hypoglycemia happens), mixing, and the dangerous adverse effect of each oral drug. Rule #1: a client who is shaky, sweaty, or confused on insulin gets a <b>glucose check and fast carbs</b> before anything else.</p>
<h4>Insulin</h4>
<table class="tbl">
<tr><th>Type</th><th>Examples</th><th>Onset</th><th>Peak</th><th>Duration</th></tr>
<tr><td>Rapid</td><td>lispro, aspart</td><td>About 15 min</td><td>About 1 hr</td><td>3–5 hr</td></tr>
<tr><td>Short</td><td>regular</td><td>30–60 min</td><td>2–3 hr</td><td>5–8 hr</td></tr>
<tr><td>Intermediate</td><td>NPH (cloudy)</td><td>1–2 hr</td><td>4–12 hr</td><td>12–18 hr</td></tr>
<tr><td>Long</td><td>glargine, detemir</td><td>1–2 hr</td><td>No peak</td><td>About 24 hr</td></tr>
</table>
<div class="memo">"<b>Clear before cloudy</b>." Only <b>regular</b> insulin goes IV. <b>Hypoglycemia happens at the peak.</b> Never mix glargine.</div>
<ul><li>Rapid-acting: give when the <b>meal tray is there</b> (within about 15 min of eating).</li>
<li>Hypoglycemia (under 70 mg/dL), alert: <b>15 g fast carbs → recheck in 15 min</b>; repeat if still low, then a snack. Unable to swallow: glucagon IM/SC or IV dextrose.</li>
<li>Sick days: keep taking insulin, check glucose more often, fluids; report vomiting or ketones.</li></ul>
<h4>Oral and non-insulin diabetes drugs</h4>
<table class="tbl">
<tr><th>Drug</th><th>Key adverse effect</th><th>Hold / monitor</th><th>Teach</th></tr>
<tr><td>Metformin</td><td>GI upset; <b>lactic acidosis</b>; rarely causes hypoglycemia alone</td><td>Hold around iodinated contrast (often 48 hrs after, until kidney function OK) and with kidney injury</td><td>First-line; take with meals; limit alcohol</td></tr>
<tr><td>Sulfonylureas (glipizide, glyburide)</td><td><b>Hypoglycemia</b>, especially in older adults</td><td>Glucose</td><td>Don’t skip meals</td></tr>
<tr><td>SGLT2 inhibitors (-gliflozin)</td><td>Genital and urinary infections, dehydration, euglycemic DKA</td><td>Hydration, ketones if ill</td><td>Hygiene; fluids</td></tr>
<tr><td>GLP-1 agonists (-glutide)</td><td>Nausea, weight loss; pancreatitis</td><td>Severe abdominal pain → report</td><td>Not with a history of medullary thyroid cancer</td></tr>
<tr><td>DPP-4 inhibitors (-gliptin)</td><td>Generally well tolerated; pancreatitis rare</td><td>Abdominal pain</td><td>-</td></tr>
</table>
<h4>Thyroid, steroids, pituitary</h4>
<table class="tbl">
<tr><th>Drug</th><th>Key adverse effect</th><th>Monitor</th><th>Teach</th></tr>
<tr><td>Levothyroxine</td><td>Overdose looks like hyperthyroidism (tachycardia, chest pain, heat intolerance)</td><td>TSH, HR</td><td>Morning, empty stomach, 30–60 min before breakfast, lifelong</td></tr>
<tr><td>Methimazole / PTU</td><td><b>Agranulocytosis</b>; liver toxicity (PTU)</td><td>CBC, LFTs</td><td>Report sore throat or fever; PTU preferred in the 1st trimester</td></tr>
<tr><td>Radioactive iodine</td><td>Hypothyroidism later</td><td>TSH</td><td>Radiation precautions for a few days</td></tr>
<tr><td>Corticosteroids (prednisone, hydrocortisone)</td><td>↑ glucose, ↑ infection risk, ↓ K (some), ↑ Na and fluid, osteoporosis, mood changes, insomnia</td><td>Glucose, BP, weight, K</td><td>Morning with food; <b>never stop abruptly</b> after long-term use (adrenal crisis): taper; stress doses may be needed during surgery or illness</td></tr>
<tr><td>Desmopressin (DDAVP)</td><td>Water intoxication, <b>hyponatremia</b> (headache, confusion)</td><td>Daily weight, Na, I&amp;O</td><td>For diabetes insipidus</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Shaky and sweaty at 1130 after NPH at 0700</td><td>NPH peak hypoglycemia</td><td>Check glucose; 15 g fast carbs if alert</td></tr>
<tr><td>Unresponsive client with glucose 40</td><td>Can’t swallow</td><td>Glucagon or IV dextrose; nothing by mouth</td></tr>
<tr><td>Lispro due but the tray hasn’t arrived</td><td>Rapid onset</td><td>Wait to give until food is there</td></tr>
<tr><td>Metformin + CT with contrast today</td><td>Lactic acidosis risk</td><td>Hold per protocol; check creatinine</td></tr>
<tr><td>Sore throat and fever on methimazole</td><td>Agranulocytosis</td><td>Hold; notify; CBC</td></tr>
<tr><td>HR 118, palpitations on levothyroxine</td><td>Too much thyroid hormone</td><td>Hold; notify; check TSH</td></tr>
<tr><td>Long-term prednisone, client stopped it, now hypotensive</td><td>Adrenal crisis</td><td>Notify urgently; IV fluids and steroids expected</td></tr>
<tr><td>Headache, confusion on DDAVP</td><td>Hyponatremia</td><td>Hold; check Na; notify</td></tr>
</table>
<div class="trap">Glargine has no peak and is <b>not</b> mixed; it is usually still given when NPO (dose may be reduced per order).</div>
<div class="trap">For an alert hypoglycemic client, <b>food/juice first</b>, not calling the provider and not glucagon.</div>
<div class="trap">Levothyroxine is lifelong; clients must not stop it when they “feel better.”</div>
<p class="muted small">Go deeper: <a href="#notes/phd-endo">Endocrine drugs</a> · <a href="#notes/pad-diabetes">Diabetes</a> · <a href="#notes/pad-endocrine">Thyroid, adrenal &amp; pituitary</a></p>
${FIG.qc([["Which insulin can go IV?","Regular insulin only."],["Mixing regular and NPH: draw which first?","Regular (clear) first, then NPH (cloudy)."],["NPH peak time?","About 4–12 hrs after the dose."],["Lispro onset and when to give?","About 15 min; give when the meal is there."],["Rule for treating an alert client with glucose 60?","15 g fast carbs, recheck in 15 min, repeat if still low."],["Serious metformin adverse effect?","Lactic acidosis (hold around iodinated contrast and with kidney injury)."],["Oral drug class most likely to cause hypoglycemia?","Sulfonylureas (glipizide, glyburide)."],["GLP-1 agonist symptom to report?","Severe abdominal pain (pancreatitis)."],["How to take levothyroxine?","Morning, empty stomach, 30–60 min before breakfast."],["Methimazole symptom to report?","Sore throat or fever (agranulocytosis)."],["Why taper long-term steroids?","Stopping abruptly can cause adrenal crisis."],["Desmopressin danger?","Water intoxication and hyponatremia (headache, confusion)."]])}` },

{ id: 'ph-neuro', cat: 'pharm', title: 'Neuro drugs & pain medications', html: `
<p class="callout">NCLEX tests <b>toxicity signs</b> of antiseizure drugs, myasthenia vs cholinergic crisis, and <b>opioid safety</b> (sedation comes before respiratory depression). Rule #1: before every opioid dose check <b>sedation level and RR</b>; increasing sedation = hold and reassess.</p>
<h4>Antiepileptics</h4>
<table class="tbl">
<tr><th>Drug</th><th>Key adverse effect</th><th>Monitor</th><th>Teach</th></tr>
<tr><td>Phenytoin</td><td>Gingival hyperplasia; nystagmus or ataxia = toxicity; many interactions</td><td>Level 10–20 mcg/mL</td><td>Oral hygiene; IV with NS only, slowly</td></tr>
<tr><td>Valproate</td><td>Liver toxicity, pancreatitis, low platelets</td><td>LFTs, platelets</td><td>Teratogenic (neural tube defects)</td></tr>
<tr><td>Carbamazepine</td><td>Agranulocytosis, SJS, hyponatremia</td><td>CBC, Na</td><td>Report sore throat, fever, rash</td></tr>
<tr><td>Levetiracetam</td><td>Mood changes, irritability</td><td>Mood</td><td>Few interactions</td></tr>
<tr><td>Lamotrigine</td><td>Rash → SJS</td><td>Skin</td><td>Report any rash right away</td></tr>
</table>
<p>Never stop antiepileptics abruptly (status epilepticus). Wear medical ID. Many reduce birth control effectiveness.</p>
<h4>Parkinson, MG, Alzheimer’s</h4>
<table class="tbl">
<tr><th>Drug</th><th>Key adverse effect</th><th>Teach / monitor</th></tr>
<tr><td>Carbidopa-levodopa</td><td>Orthostatic hypotension, dyskinesias, dark urine or sweat</td><td>High-protein meals reduce absorption; rise slowly</td></tr>
<tr><td>Pyridostigmine (myasthenia gravis)</td><td>Too much → <b>cholinergic crisis</b> (SLUDGE symptoms, bradycardia)</td><td>Give on time, 30–60 min before meals (for chewing and swallowing)</td></tr>
<tr><td>Donepezil, memantine</td><td>Donepezil can cause bradycardia</td><td>Slow decline; don’t cure</td></tr>
</table>
<table class="tbl">
<tr><th></th><th>Myasthenic crisis</th><th>Cholinergic crisis</th></tr>
<tr><td>Cause</td><td><b>Too little</b> medication (or illness, stress)</td><td><b>Too much</b> anticholinesterase</td></tr>
<tr><td>Clues</td><td>Weakness, ptosis, trouble swallowing; HR may rise</td><td>Weakness plus SLUDGE, bradycardia, small pupils</td></tr>
<tr><td>Both</td><td colspan="2">Can cause respiratory failure → airway first. Antidote for cholinergic crisis: <b>atropine</b>.</td></tr>
</table>
<h4>Pain medications</h4>
<table class="tbl">
<tr><th>Drug</th><th>Key adverse effect</th><th>Hold / monitor</th><th>Antidote / teach</th></tr>
<tr><td>Opioids (morphine, hydromorphone, oxycodone, fentanyl)</td><td>Sedation → respiratory depression, constipation, nausea, itching, urinary retention</td><td>Sedation level, RR, SpO2; hold if RR under 12 or increasing sedation (per protocol)</td><td><b>Naloxone</b> (may wear off before the opioid, so watch for recurrence); stool softener + laxative</td></tr>
<tr><td>Fentanyl patch</td><td>Same as opioids</td><td>Lasts 72 hrs</td><td>Heat increases absorption; not for opioid-naive clients</td></tr>
<tr><td>Benzodiazepines</td><td>Sedation, respiratory depression (worse with opioids)</td><td>RR, sedation, falls</td><td>Flumazenil (seizure risk with long-term use)</td></tr>
<tr><td>Acetaminophen</td><td>Liver toxicity</td><td>Max 4 g/day (less with liver disease or alcohol)</td><td>Antidote: acetylcysteine; check combination products</td></tr>
<tr><td>NSAIDs (ibuprofen, ketorolac, naproxen)</td><td>GI bleed, kidney injury, raise BP</td><td>Creatinine, stools</td><td>Take with food; ketorolac max 5 days</td></tr>
<tr><td>Aspirin</td><td>Tinnitus = toxicity; bleeding</td><td>-</td><td>Not for children with viral illness (Reye syndrome)</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Post-op client on morphine is hard to arouse, RR 8</td><td>Opioid overdose</td><td>Stimulate, stop opioid, support airway/O2, naloxone</td></tr>
<tr><td>30 min after naloxone, drowsy again</td><td>Naloxone wore off</td><td>Reassess; repeat naloxone per order</td></tr>
<tr><td>Phenytoin client with nystagmus, unsteady gait</td><td>Toxicity</td><td>Hold; check level; notify; fall precautions</td></tr>
<tr><td>New rash on lamotrigine</td><td>Possible SJS</td><td>Hold; notify right away</td></tr>
<tr><td>MG client: weakness, drooling, bradycardia after extra doses</td><td>Cholinergic crisis</td><td>Airway; hold drug; atropine ready</td></tr>
<tr><td>Fentanyl patch client using a heating pad</td><td>Increased absorption</td><td>Remove heat; assess sedation</td></tr>
<tr><td>Aspirin user reports ringing in the ears</td><td>Salicylate toxicity</td><td>Hold; notify</td></tr>
<tr><td>Client taking 6 g acetaminophen/day (several products)</td><td>Liver toxicity risk</td><td>Notify; teach to read labels</td></tr>
</table>
<div class="trap">Sedation <b>precedes</b> respiratory depression: a sleepy client with normal RR still needs the dose held and reassessed.</div>
<h4>Expected vs report now</h4>
<table class="tbl">
<tr><th>Drug</th><th>Expected (teach / manage)</th><th>Report now</th></tr>
<tr><td>Opioids</td><td>Constipation, mild itching, nausea</td><td>Hard to arouse, RR under 12, snoring respirations</td></tr>
<tr><td>Phenytoin</td><td>Gum overgrowth (oral care)</td><td>Nystagmus, ataxia, slurred speech, rash</td></tr>
<tr><td>Carbamazepine</td><td>Mild dizziness at start</td><td>Sore throat, fever, bruising, blistering rash</td></tr>
<tr><td>Carbidopa-levodopa</td><td>Dark urine or sweat</td><td>Hallucinations, severe involuntary movements</td></tr>
<tr><td>NSAIDs</td><td>Mild stomach upset (take with food)</td><td>Black stools, coffee-ground emesis, low urine output</td></tr>
</table>
<div class="trap">Both MG crises cause weakness; <b>SLUDGE + bradycardia</b> points to cholinergic (too much drug).</div>
<div class="trap">Naloxone reverses pain relief too: titrate it slowly per order to avoid sudden severe pain and withdrawal.</div>
<div class="memo">Cholinergic overdose = <b>SLUDGE</b>: Salivation, Lacrimation, Urination, Diarrhea, GI cramps, Emesis.</div>
<p class="muted small">Go deeper: <a href="#notes/phd-neuro">Neuro &amp; psych drugs</a> · <a href="#notes/phd-pain">Pain &amp; anti-inflammatory drugs</a> · <a href="#notes/pad-neurochronic">Seizures, Parkinson’s, MG</a></p>
${FIG.qc([["Phenytoin therapeutic level?","10–20 mcg/mL."],["Phenytoin IV compatibility?","Normal saline only, given slowly."],["Phenytoin long-term oral adverse effect?","Gingival hyperplasia: good oral hygiene."],["Antiseizure drug linked to neural tube defects and liver toxicity?","Valproate."],["Rash on lamotrigine means?","Possible Stevens-Johnson syndrome: hold and report."],["Antidote for cholinergic crisis?","Atropine."],["When to give pyridostigmine?","On time, 30–60 min before meals."],["What do high-protein meals do to levodopa?","Reduce its absorption."],["Opioid antidote, and why keep watching?","Naloxone; it may wear off before the opioid."],["Benzodiazepine antidote?","Flumazenil."],["Acetaminophen max and antidote?","4 g/day (less with liver disease or alcohol); acetylcysteine."],["Ketorolac max duration?","5 days."]])}` },

{ id: 'ph-antiinf', cat: 'pharm', title: 'Antibiotics, antivirals & antifungals', html: `
<p class="callout">NCLEX anti-infective items test <b>allergy and anaphylaxis</b>, culture timing, the classic <b>organ toxicity per class</b>, and peak/trough. Rule #1: <b>cultures before the first dose</b>, then start the antibiotic on time.</p>
<h4>Before the first dose</h4>
<div class="flow"><div><b>Allergies</b>Ask about previous reactions</div><div><b>Cultures</b>Draw cultures BEFORE the first dose</div><div><b>Give</b>Watch for anaphylaxis, especially in the first 30 min</div><div><b>Teach</b>Finish the full course</div></div>
<h4>Antibiotic classes</h4>
<table class="tbl">
<tr><th>Class</th><th>Examples</th><th>Key adverse effect</th><th>Monitor / teach</th></tr>
<tr><td>Penicillins</td><td>amoxicillin, piperacillin</td><td>Allergy (most common), rash, diarrhea</td><td>Reduces birth control effectiveness (backup method)</td></tr>
<tr><td>Cephalosporins</td><td>cephalexin, ceftriaxone</td><td>Small cross-sensitivity with penicillin allergy</td><td>Some cause a disulfiram-like reaction with alcohol</td></tr>
<tr><td>Aminoglycosides</td><td>gentamicin, tobramycin</td><td><b>Nephrotoxic + ototoxic</b> (tinnitus, hearing loss, vertigo)</td><td>Peak and trough levels; creatinine, hearing</td></tr>
<tr><td>Vancomycin</td><td>-</td><td>Flushing reaction if infused fast; nephrotoxic and ototoxic</td><td>Infuse over at least 60 min; trough (or AUC) levels per pharmacy</td></tr>
<tr><td>Fluoroquinolones</td><td>ciprofloxacin, levofloxacin</td><td><b>Tendon rupture</b>, QT prolongation, photosensitivity</td><td>Separate from antacids, iron, and calcium; report heel/calf pain</td></tr>
<tr><td>Tetracyclines</td><td>doxycycline</td><td>Teeth staining; <b>photosensitivity</b>; esophagitis</td><td>Not under age 8 or in pregnancy; not with dairy or antacids; stay upright after taking</td></tr>
<tr><td>Macrolides</td><td>azithromycin, erythromycin</td><td>GI upset, QT prolongation</td><td>ECG if at risk</td></tr>
<tr><td>Metronidazole</td><td>-</td><td>Metallic taste; disulfiram-like reaction</td><td><b>No alcohol</b> during and for about 3 days after</td></tr>
<tr><td>Sulfonamides</td><td>sulfamethoxazole-trimethoprim</td><td>Crystals, SJS, high K, photosensitivity</td><td>Drink plenty of fluids</td></tr>
<tr><td>Linezolid</td><td>-</td><td>Low platelets, serotonin syndrome with SSRIs</td><td>Tyramine interaction (avoid aged cheese, cured meats)</td></tr>
</table>
<h4>Peak and trough</h4>
<div class="vs"><div class="a"><h5>Trough</h5><ul><li>Drawn <b>just before</b> the next dose (about 30 min before)</li><li>Too high = toxicity risk → hold and notify</li></ul></div>
<div class="b"><h5>Peak</h5><ul><li>Drawn about 30 min after an IV dose finishes (timing per lab protocol)</li><li>Too low = not effective</li></ul></div></div>
<h4>Antivirals and antifungals</h4>
<table class="tbl">
<tr><th>Drug</th><th>Key point</th></tr>
<tr><td>Acyclovir</td><td>Fluids (kidney crystals)</td></tr>
<tr><td>Oseltamivir</td><td>Start within 48 hrs of flu symptoms</td></tr>
<tr><td>HIV antiretrovirals</td><td>Strict adherence (resistance); many interactions</td></tr>
<tr><td>Amphotericin B</td><td>Infusion reactions (fever, chills; premedicate), nephrotoxic, low K</td></tr>
<tr><td>Nystatin</td><td>Swish and swallow for thrush</td></tr>
<tr><td>Fluconazole</td><td>Liver toxicity</td></tr>
</table>
<div class="keybox">Long antibiotic course + watery diarrhea (3+ stools a day) → suspect <b>C. difficile</b>: stool test, contact precautions, soap and water.</div>
<h4>Expected vs report now</h4>
<table class="tbl">
<tr><th>Drug</th><th>Expected (teach / manage)</th><th>Report now</th></tr>
<tr><td>Any antibiotic</td><td>Mild loose stools, nausea</td><td>3+ watery stools a day (C. diff); hives, wheezing</td></tr>
<tr><td>Aminoglycosides, vancomycin</td><td>-</td><td>Tinnitus, vertigo, hearing loss, rising creatinine, low urine output</td></tr>
<tr><td>Fluoroquinolones</td><td>Mild GI upset</td><td>Tendon pain, palpitations or fainting (QT)</td></tr>
<tr><td>Sulfonamides, penicillins, cephalosporins</td><td>-</td><td>Blistering or peeling rash, mouth sores (SJS)</td></tr>
<tr><td>Rifampin</td><td>Orange-red fluids</td><td>Jaundice, dark urine (liver)</td></tr>
<tr><td>Antibiotics in women</td><td>Vaginal yeast infection (treatable)</td><td>-</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Wheezing, hives, throat tightness minutes into a dose</td><td>Anaphylaxis</td><td>Stop the infusion; airway; IM epinephrine; call for help</td></tr>
<tr><td>New antibiotic ordered, cultures not yet drawn</td><td>Sequence</td><td>Draw cultures first, then give</td></tr>
<tr><td>Vancomycin trough above target, dose due</td><td>Accumulation</td><td>Hold; notify prescriber/pharmacy</td></tr>
<tr><td>Flushed face and neck during vancomycin</td><td>Infusion reaction</td><td>Stop/slow the infusion; notify</td></tr>
<tr><td>Gentamicin client reports ringing in ears</td><td>Ototoxicity</td><td>Hold; notify; check levels</td></tr>
<tr><td>Older adult on levofloxacin: heel pain</td><td>Tendon damage</td><td>Rest the leg; hold; notify</td></tr>
<tr><td>Metronidazole client plans to drink wine</td><td>Disulfiram-like reaction</td><td>Teach: no alcohol</td></tr>
<tr><td>Frequent watery stools on day 9 of antibiotics</td><td>C. difficile</td><td>Contact precautions; stool test; notify</td></tr>
</table>
<div class="trap">Alcohol-based gel does <b>not</b> kill C. difficile spores: <b>soap and water</b>.</div>
<div class="trap">A high trough means <b>toxicity</b>; a low peak means the drug isn’t working. Don’t swap them.</div>
<div class="trap">Penicillin allergy is not an automatic absolute ban on cephalosporins, but always <b>report it before the first dose</b>.</div>
<p class="muted small">Go deeper: <a href="#notes/phd-antiinf">Anti-infectives</a></p>
${FIG.qc([["What comes before the first antibiotic dose?","Allergy check and cultures."],["When is a trough drawn?","Just before the next dose (about 30 min before)."],["Two big aminoglycoside toxicities?","Nephrotoxicity and ototoxicity."],["Minimum vancomycin infusion time?","At least 60 minutes."],["Fluoroquinolone adverse effect to report?","Tendon pain (tendon rupture)."],["Why no tetracyclines under age 8?","Permanent tooth staining."],["Metronidazole + alcohol?","Disulfiram-like reaction: avoid alcohol."],["Sulfonamide teaching?","Drink plenty of fluids (crystals); report rash; sun protection."],["Linezolid interactions?","SSRIs (serotonin syndrome) and tyramine foods."],["Oseltamivir timing?","Start within 48 hrs of flu symptoms."],["Amphotericin B: two lab concerns?","Kidney function (nephrotoxic) and low potassium."],["Hand hygiene for C. difficile?","Soap and water (gel doesn’t kill spores)."]])}` },

{ id: 'ph-other', cat: 'pharm', title: 'GI, GU, bone, gout, oncology & immunosuppressant drugs', html: `
<p class="callout">These drugs are tested through <b>administration teaching</b> (alendronate, PPIs), <b>expected vs dangerous</b> effects, and infection risk in chemo/immunosuppressed clients. Rule #1: a <b>fever</b> in a neutropenic or immunosuppressed client is an emergency.</p>
<h4>GI</h4>
<table class="tbl">
<tr><th>Drug</th><th>Key adverse effect</th><th>Teach</th></tr>
<tr><td>PPIs (-prazole)</td><td>Long-term: C. diff, fractures, low Mg and B12</td><td>30–60 min before breakfast</td></tr>
<tr><td>H2 blockers (famotidine)</td><td>Confusion in older adults</td><td>-</td></tr>
<tr><td>Antacids</td><td>Aluminum → constipation; magnesium → diarrhea</td><td>Separate from other drugs by 1–2 hrs</td></tr>
<tr><td>Sucralfate</td><td>Constipation</td><td>Coats ulcers; empty stomach; separate from other drugs</td></tr>
<tr><td>Ondansetron</td><td>QT prolongation, headache, constipation</td><td>-</td></tr>
<tr><td>Metoclopramide</td><td>EPS and tardive dyskinesia</td><td>Report involuntary movements</td></tr>
<tr><td>Lactulose</td><td>Diarrhea, low K</td><td>For hepatic encephalopathy, goal 2–3 soft stools/day</td></tr>
</table>
<h4>GU, bone &amp; gout</h4>
<table class="tbl">
<tr><th>Drug</th><th>Key adverse effect</th><th>Teach</th></tr>
<tr><td>Tamsulosin (alpha blocker for BPH)</td><td>Orthostatic hypotension</td><td>Take 30 min after the same meal daily; rise slowly</td></tr>
<tr><td>Finasteride</td><td>Sexual dysfunction</td><td>Pregnant women shouldn’t handle crushed tablets; takes months to work</td></tr>
<tr><td>Oxybutynin</td><td>Anticholinergic: dry mouth, constipation, confusion in older adults</td><td>-</td></tr>
<tr><td>Phenazopyridine</td><td>Orange urine (expected)</td><td>Short-term only</td></tr>
<tr><td>Sildenafil</td><td>Hypotension with nitrates</td><td>Never with nitrates</td></tr>
<tr><td>Alendronate</td><td>Esophagitis</td><td>Morning, empty stomach, full glass of water, upright 30 min</td></tr>
<tr><td>Calcium + vitamin D</td><td>Constipation</td><td>Calcium carbonate with food, citrate any time</td></tr>
<tr><td>Allopurinol</td><td>Rash (can be severe)</td><td>Prevents gout attacks (not for acute attacks); drink 2–3 L/day; report rash</td></tr>
<tr><td>Colchicine</td><td>GI upset (diarrhea) is an early toxicity sign</td><td>For acute gout</td></tr>
</table>
<h4>Oncology</h4>
<ul><li>Chemotherapy kills rapidly dividing cells: <b>bone marrow suppression</b> (nadir about 7–14 days), mouth sores, hair loss, N/V (give antiemetics before), infertility</li>
<li><b>Neutropenia:</b> infection precautions; fever (100.4°F / 38°C) is an emergency. <b>Thrombocytopenia:</b> bleeding precautions.</li>
<li><b>Vesicant extravasation:</b> stop the infusion and follow protocol</li>
<li>Handle chemo with chemo gloves and gowns; dispose in hazardous waste</li></ul>
<table class="tbl">
<tr><th>Chemo drug</th><th>Signature toxicity</th><th>Nursing point</th></tr>
<tr><td>Cyclophosphamide</td><td>Hemorrhagic cystitis</td><td>Lots of fluids, void often; report blood in urine</td></tr>
<tr><td>Doxorubicin</td><td>Cardiotoxicity; red urine (expected); vesicant</td><td>Baseline heart function (echo); watch for HF signs</td></tr>
<tr><td>Vincristine</td><td>Peripheral neuropathy, constipation; vesicant</td><td>Report numbness, tingling; bowel regimen</td></tr>
<tr><td>Cisplatin</td><td>Nephrotoxic, ototoxic, severe N/V</td><td>Hydration, I&amp;O, hearing; antiemetics before</td></tr>
<tr><td>Tamoxifen</td><td>Clots (DVT/PE), endometrial cancer risk</td><td>Report leg swelling, chest pain, abnormal vaginal bleeding</td></tr>
</table>
<h4>Blood-cell boosters, immunosuppressants &amp; biologics</h4>
<table class="tbl">
<tr><th>Drug</th><th>Key adverse effect</th><th>Monitor / teach</th></tr>
<tr><td>Filgrastim</td><td>Bone pain</td><td>Boosts neutrophils; CBC</td></tr>
<tr><td>Epoetin</td><td>Hypertension, clots</td><td>Boosts red cells; BP, Hgb (hold if above target per order)</td></tr>
<tr><td>Cyclosporine, tacrolimus</td><td>Nephrotoxic, hypertension, infection risk</td><td>Trough levels; no grapefruit</td></tr>
<tr><td>TNF inhibitors (adalimumab, infliximab)</td><td>Infection risk (TB reactivation)</td><td><b>TB test before starting</b>; no live vaccines</td></tr>
<tr><td>Methotrexate</td><td>Liver toxicity, bone marrow suppression, teratogenic</td><td>Folic acid supplementation; no alcohol</td></tr>
</table>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Day 10 after chemo, temp 100.6°F</td><td>Neutropenic fever (nadir)</td><td>Notify now; cultures, then antibiotics</td></tr>
<tr><td>Burning and swelling at a vesicant IV site</td><td>Extravasation</td><td>Stop the infusion; follow protocol; notify</td></tr>
<tr><td>Alendronate client plans to lie down after</td><td>Esophagitis risk</td><td>Reteach: upright 30 min</td></tr>
<tr><td>Lip smacking, tongue movements on metoclopramide</td><td>Tardive dyskinesia</td><td>Hold; report</td></tr>
<tr><td>Lactulose client: 1 hard stool, confused</td><td>Not at goal</td><td>Give as ordered; notify (goal 2–3 soft stools)</td></tr>
<tr><td>Rash after starting allopurinol</td><td>Hypersensitivity</td><td>Stop; report</td></tr>
<tr><td>New order for infliximab</td><td>Latent TB</td><td>Confirm a TB test was done</td></tr>
<tr><td>Dizzy on standing after first tamsulosin dose</td><td>Orthostatic hypotension</td><td>Sit/lie down; teach to rise slowly</td></tr>
</table>
<div class="trap">Allopurinol <b>prevents</b> gout; it doesn’t treat an acute attack (colchicine/NSAIDs do).</div>
<div class="trap">Orange urine on phenazopyridine is expected, not a reason to stop.</div>
<div class="trap">Immunosuppressed clients may have only a <b>low-grade fever</b> as a sign of serious infection: report it.</div>
<div class="trap">No <b>live vaccines</b> (MMR, varicella, intranasal flu) on biologics or chemo.</div>
<p class="muted small">Go deeper: <a href="#notes/phd-gigu">GI, GU &amp; reproductive drugs</a> · <a href="#notes/phd-onc-immuno">Oncology, immunosuppressant &amp; musculoskeletal drugs</a> · <a href="#notes/pad-onc">Cancer care</a></p>
${FIG.qc([["When to take a PPI?","30–60 min before breakfast."],["Aluminum vs magnesium antacids: bowel effect?","Aluminum constipates; magnesium causes diarrhea."],["Lactulose goal for hepatic encephalopathy?","2–3 soft stools a day."],["Metoclopramide risk?","EPS and tardive dyskinesia."],["Alendronate instructions?","Morning, empty stomach, full glass of water, upright 30 min."],["Allopurinol: acute attack or prevention?","Prevention; drink 2–3 L/day; report rash."],["Early sign of colchicine toxicity?","GI upset, especially diarrhea."],["Tamsulosin teaching?","Take 30 min after the same meal daily; rise slowly (orthostatic hypotension)."],["Chemo nadir timing?","About 7–14 days after the dose."],["Filgrastim common side effect?","Bone pain."],["Test before starting a TNF inhibitor?","TB test."],["Methotrexate supplement?","Folic acid."]])}` },

{ id: 'ph-iv', cat: 'pharm', title: 'IV fluids, blood products & TPN', html: `
<p class="callout">NCLEX tests <b>which fluid fits which problem</b> (and when it’s dangerous), the <b>transfusion reaction sequence</b>, and TPN safety. Rule #1: any transfusion reaction → <b>STOP the blood first</b>, then keep the vein open with saline through new tubing.</p>
<h4>IV fluids</h4>
<table class="tbl">
<tr><th>Type</th><th>Examples</th><th>Use</th><th>Caution</th></tr>
<tr><td><b>Isotonic</b></td><td>0.9% NaCl, lactated Ringer’s</td><td>Hypovolemia, blood loss, shock, burns (LR)</td><td>Fluid overload (heart failure, kidney failure); LR not with severe liver disease or lactic acidosis</td></tr>
<tr><td><b>Hypotonic</b></td><td>0.45% NaCl (D5W acts hypotonic once glucose is used)</td><td>Cellular dehydration, hypernatremia, DKA (later)</td><td><b>Not with increased ICP</b> (cells swell) or hypovolemia</td></tr>
<tr><td><b>Hypertonic</b></td><td>3% NaCl, D10W, D5NS</td><td>Severe hyponatremia (3% NaCl), cerebral edema</td><td>Fluid overload; give slowly in ICU</td></tr>
</table>
<div class="memo"><b>HYPOtonic</b> = water goes INTO cells (cells swell, like a hippo). <b>HYPERtonic</b> = water is pulled OUT of cells (cells shrink).</div>
<h4>IV potassium</h4>
<table class="tbl">
<tr><th>Rule</th><th>Why</th></tr>
<tr><td><b>Never IV push</b>; always diluted, on a pump</td><td>Cardiac arrest</td></tr>
<tr><td>Peripheral: usually no faster than about 10 mEq/hr (higher only centrally with a monitor, per protocol)</td><td>Dysrhythmias, vein burning</td></tr>
<tr><td>Confirm urine output (at least 30 mL/hr) first</td><td>Kidneys must excrete K</td></tr>
</table>
<h4>Blood transfusion</h4>
<div class="flow"><div><b>Verify</b>Consent, 2 nurses check the client and blood bank IDs</div><div><b>Prepare</b>18–20 gauge IV, 0.9% NaCl only, baseline vital signs</div><div><b>Start slow</b>Stay with the client for the first 15 min</div><div><b>Finish</b>Within 4 hrs</div></div>
<div class="keybox">Any reaction (fever, chills, back pain, hives, dyspnea, hypotension): <b>STOP the transfusion → saline through NEW tubing → stay with the client → notify the provider and blood bank</b> → send the bag and tubing back.</div>
<table class="tbl">
<tr><th>Reaction</th><th>Signs</th><th>Key action</th></tr>
<tr><td>Acute hemolytic</td><td>Fever, chills, <b>low back pain</b>, hypotension, dark urine; within minutes</td><td>Stop; saline; support BP and urine output</td></tr>
<tr><td>Febrile</td><td>Fever and chills, no hemolysis</td><td>Stop; antipyretic per order</td></tr>
<tr><td>Allergic</td><td>Hives, itching; anaphylaxis if severe</td><td>Stop; antihistamine; epinephrine if anaphylaxis</td></tr>
<tr><td>Circulatory overload (TACO)</td><td>Dyspnea, crackles, hypertension, JVD</td><td>Slow or stop, sit upright, diuretic</td></tr>
</table>
<h4>TPN</h4>
<ul><li>Central line (high glucose concentration), infusion pump, filter</li>
<li>Check glucose every 4–6 hrs (hyperglycemia); weigh daily; monitor electrolytes and liver function</li>
<li>Change tubing every 24 hrs; strict aseptic technique (infection risk)</li>
<li>Never speed up to "catch up." If the bag runs out, hang <b>D10W</b> to prevent rebound hypoglycemia.</li>
<li>Lipid emulsions: watch for allergy (egg or soy)</li>
<li>Starting nutrition in a malnourished client: watch for <b>refeeding syndrome</b> (low phosphorus, K, Mg)</li></ul>
<h4>Cue → think → do</h4>
<table class="tbl">
<tr><th>If the stem says…</th><th>Think…</th><th>First action</th></tr>
<tr><td>Back pain and chills 10 min into a unit of PRBCs</td><td>Acute hemolytic reaction</td><td>Stop the transfusion</td></tr>
<tr><td>Older adult with HF, crackles midway through a unit</td><td>TACO</td><td>Slow/stop; sit upright; notify; diuretic</td></tr>
<tr><td>Client with head injury, order for 0.45% NaCl</td><td>Hypotonic worsens ICP</td><td>Question the order</td></tr>
<tr><td>Order: KCl 20 mEq IV push</td><td>Never push K</td><td>Don’t give; clarify</td></tr>
<tr><td>TPN 2 hrs behind schedule</td><td>Don’t catch up</td><td>Run at the ordered rate; notify</td></tr>
<tr><td>TPN bag empty, new bag not ready</td><td>Rebound hypoglycemia</td><td>Hang D10W per protocol</td></tr>
<tr><td>Blood arrives; D5W is running</td><td>Hemolysis risk</td><td>Use 0.9% NaCl only</td></tr>
<tr><td>Fever and new glucose spikes on TPN</td><td>Line infection</td><td>Notify; cultures per order</td></tr>
</table>
<div class="trap">After a reaction, don’t flush the old line: saline goes through <b>new tubing</b> so no more blood reaches the client.</div>
<div class="trap">D5W looks isotonic in the bag but acts <b>hypotonic</b> in the body: avoid it with increased ICP.</div>
<div class="trap">The first action for a reaction is <b>stop</b>, not “call the provider” or “check vitals.”</div>
<p class="muted small">Go deeper: <a href="#notes/phd-fluids-blood">IV fluids, electrolytes, blood products &amp; TPN</a> · <a href="#notes/pad-fluids">Fluids, electrolytes &amp; acid-base</a></p>
${FIG.qc([["Only IV fluid used with blood?","0.9% NaCl (normal saline)."],["How long must the nurse stay with the client at the start of a transfusion?","The first 15 minutes."],["Max time to finish a unit of blood?","4 hours."],["First action for a suspected transfusion reaction?","Stop the transfusion; then saline through new tubing."],["Classic sign of acute hemolytic reaction?","Low back pain with fever, chills, hypotension, dark urine."],["Signs of TACO?","Dyspnea, crackles, hypertension, JVD."],["Fluid to avoid with increased ICP?","Hypotonic fluids (e.g., 0.45% NaCl, D5W once metabolized)."],["Isotonic examples?","0.9% NaCl and lactated Ringer’s."],["Can IV potassium be pushed?","Never; diluted on a pump, about 10 mEq/hr max peripherally."],["TPN bag runs out: what to hang?","D10W (prevents rebound hypoglycemia)."],["How often to check glucose on TPN?","Every 4–6 hrs."],["TPN behind schedule: speed up?","No; never catch up. Run at the ordered rate."]])}` }
);
