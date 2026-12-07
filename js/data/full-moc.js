/* NCLEX Prep — IN-DEPTH lessons: Management of Care. Original content. */
window.NCLEX_NOTES.push(

{ id: 'mocd-priority', cat: 'moc', full: true, title: 'Prioritization: frameworks, “who first” & worked examples', quiz: /prioriti|who to see first|act now|unstable|expected|Maslow|rapid response|time management/i, html: `
<p class="callout">Priority questions ask: <b>“Which client or action is most urgent, right now?”</b> They are the most common question type in Management of Care, and they hide inside every other category too. Often <b>all four options are correct nursing actions</b>. You are choosing the one that comes <b>first</b>, or the client who would be harmed most by waiting.</p>

<h4>Step 1: Spot a priority question</h4>
<div class="dz"><h4>Words in the question that mean “rank these”</h4>
<dl><dt>Signal words</dt><dd><b>first, priority, initial, immediate, most important, most urgent, best, next, essential, see first, report to the provider first, highest risk</b>.</dd>
<dt>Negative words</dt><dd><b>least</b> urgent, <b>can wait</b>, “which client can the nurse see <b>last</b>,” “which task is <b>appropriate to delegate</b>” (= the most stable or routine one). Flip your thinking: choose the most stable, predictable option.</dd>
<dt>Timing words</dt><dd>“at the beginning of the shift,” “after receiving report,” “upon arrival,” “before administering”: these tell you what the nurse already knows and what is still missing.</dd>
<dt>Rule</dt><dd>Read the <b>last sentence first</b> (the real question), then the stem. Underline the client’s diagnosis, age, how long since surgery or admission, and any <b>change</b>.</dd></dl></div>

<h4>Step 2: Use the priority ladder</h4>
${FIG.ladder()}
<div class="flow"><div><b>1. Life threat?</b>ABCs / CAB in arrest</div><div><b>2. Unstable vs stable</b>Unexpected change → priority</div><div><b>3. Acute vs chronic</b>New problem beats long-standing</div><div><b>4. Actual vs potential</b>Real problem beats a risk</div><div><b>5. Maslow</b>Physiological → safety → love → esteem</div></div>
${FIG.maslow()}
<div class="dz"><h4>Each framework explained</h4>
<dl><dt>ABCs</dt><dd><b>Airway</b> (stridor, swelling, choking, secretions, unconscious, burns to face/neck, anaphylaxis) → <b>Breathing</b> (RR, SpO2, effort, accessory muscles, can’t speak in full sentences) → <b>Circulation</b> (bleeding, shock, chest pain, perfusion, pulses). Exception: cardiac arrest (no pulse) → <b>CAB</b> (compressions first).</dd>
<dt>Expected vs unexpected</dt><dd>Findings expected for the condition are lower priority (crackles in known pneumonia, serosanguineous drainage on post-op day 1, mild pain after surgery, barrel chest in COPD). An <b>unexpected or sudden change</b> is the priority (new confusion, sudden dyspnea, new chest pain, drop in BP, sudden loss of drainage from a chest tube or NG tube).</dd>
<dt>Acute vs chronic</dt><dd>A client with chronic joint pain from arthritis can wait; a client with <b>new</b> calf pain after surgery cannot (possible DVT).</dd>
<dt>Actual vs potential</dt><dd>A client who <b>is</b> bleeding beats a client <b>at risk</b> for bleeding. Note: a <b>potential</b> problem that is life-threatening and about to happen (airway swelling after neck surgery) can beat an actual minor problem.</dd>
<dt>Maslow</dt><dd>Physiological → safety → love/belonging → esteem → self-actualization. Teaching, anxiety, grief and discharge planning matter, but they come after physical needs are safe. Exception: a psychosocial need that is a <b>safety threat</b> (active suicide plan, violent threats) jumps to the top.</dd>
<dt>Safety</dt><dd>Risk of harm (falls, suicide, violence, infection spread, wrong drug) comes right after physiological needs.</dd>
<dt>Least invasive first</dt><dd>Reposition before medicating, non-drug before drug when appropriate, noninvasive before invasive (oral before IV, nasal cannula before intubation).</dd>
<dt>Time-critical meds</dt><dd>Insulin with meals, antibiotics on schedule (especially the first dose in sepsis), anticoagulants, anti-seizure, Parkinson’s and myasthenia gravis drugs (must be on time), pain meds before they lapse.</dd></dl></div>

<h4>Step 3: Expected vs unexpected, by condition</h4>
<p>Most “see first” questions are decided here. Learn these pairs.</p>
<table class="tbl"><tr><th>Client</th><th>Expected (can wait)</th><th>Unexpected (act now)</th></tr>
<tr><td>COPD</td><td>SpO2 88–92%, barrel chest, mild dyspnea on exertion</td><td>SpO2 under 88% with confusion, drowsiness (CO2 narcosis), new chest pain</td></tr>
<tr><td>Pneumonia</td><td>Crackles, productive cough, low-grade fever</td><td>New confusion, SpO2 dropping, RR over 28, hypotension (sepsis)</td></tr>
<tr><td>Post-op day 1</td><td>Pain 4–6/10, low-grade temp under 100.4°F, small serosanguineous drainage</td><td>Saturated dressing, SBP drop + HR rise, rigid abdomen, sudden dyspnea, calf pain</td></tr>
<tr><td>Chest tube</td><td>Gentle tidaling in water seal, intermittent bubbling with a pneumothorax</td><td>Continuous bubbling in water seal (air leak), drainage over 100 mL/hr or bright red, tube dislodged, tracheal shift</td></tr>
<tr><td>Heart failure</td><td>Mild ankle edema, 2-pillow orthopnea at baseline</td><td>Weight gain over 2–3 lb in a day or 5 lb in a week, pink frothy sputum, new crackles high in lungs</td></tr>
<tr><td>Diabetes</td><td>Glucose 180–220 before a meal</td><td>Glucose under 70 with symptoms; over 300 with ketones; shaky, sweaty, confused</td></tr>
<tr><td>Cast / fracture</td><td>Itching, mild swelling day 1</td><td>Pain not relieved by opioids, pain on passive stretch, numbness, pale cold toes (compartment syndrome)</td></tr>
<tr><td>Labor</td><td>Contractions every 3 min in active labor, bloody show</td><td>Late decelerations, contraction lasting over 2 min, sudden sharp pain, cord seen</td></tr>
<tr><td>Dialysis / CKD</td><td>Creatinine high, mild anemia</td><td>K over 6, peaked T waves, no bruit/thrill in fistula</td></tr>
<tr><td>Stroke (day 2)</td><td>Stable weakness, needs help eating</td><td>New decline in LOC, new headache, BP spike, choking</td></tr>
<tr><td>Psychiatric</td><td>Hearing voices that are familiar and not commanding</td><td>Command hallucinations to hurt self/others, a sudden calm after depression (may have a suicide plan)</td></tr></table>

<h4>Step 4: Assess, act, or call?</h4>
<table class="tbl"><tr><th>Situation</th><th>Do this first</th><th>Example</th></tr>
<tr><td>You don’t have enough data</td><td><b>Assess</b> (focused, at the bedside)</td><td>Client says “I feel funny” → check vital signs, SpO2, glucose</td></tr>
<tr><td>Clear emergency and a safe nursing action exists</td><td><b>Act</b> (intervene, then assess and call)</td><td>Transfusion reaction → stop the blood; arrest → start CPR; anaphylaxis → epinephrine; dislodged chest tube → cover the site</td></tr>
<tr><td>Problem needs an order you don’t have</td><td>Stabilize what you can, then <b>call</b> (SBAR)</td><td>Low urine output after fluids already given; abnormal lab result</td></tr>
<tr><td>Client is deteriorating fast</td><td>Call the <b>rapid response team</b> and stay with the client</td><td>Acute change in mental status, SBP under 90, RR over 28</td></tr>
<tr><td>Routine task</td><td>Delegate or do it later</td><td>Daily weight on a stable client, bath, ambulation of a stable client</td></tr></table>
<div class="trap">“Call the provider” is rarely the <b>first</b> answer. Ask yourself whether there is something the nurse can do within nursing scope right now: position the client, give oxygen, stop an infusion, or check the client. If there is, do that first. Calling first is right only when there is nothing the nurse can do and the problem needs a provider (for example, an abnormal lab result that needs a new order).</div>

<h4>Step 5: Lab values that change the priority</h4>
<table class="tbl"><tr><th>Lab</th><th>Act now when…</th><th>Why</th></tr>
<tr><td>Potassium</td><td>Under 3.0 or over 6.0 mEq/L</td><td>Dysrhythmias (monitor, hold digoxin if low)</td></tr>
<tr><td>Sodium</td><td>Under 125 or over 155 mEq/L, or with confusion/seizure</td><td>Brain swelling or shrinking</td></tr>
<tr><td>Glucose</td><td>Under 70 mg/dL with symptoms</td><td>Brain needs glucose: treat before anything else in that client</td></tr>
<tr><td>Hemoglobin</td><td>Under 7 g/dL or a sudden drop of 2 g/dL</td><td>Bleeding, poor oxygen delivery</td></tr>
<tr><td>Platelets</td><td>Under 50,000 (bleeding risk); under 20,000 (spontaneous bleeding)</td><td>Bleeding precautions, hold injections</td></tr>
<tr><td>WBC / ANC</td><td>ANC under 500</td><td>Neutropenic precautions</td></tr>
<tr><td>INR (on warfarin)</td><td>Over 3–4 or any bleeding</td><td>Hold warfarin, call</td></tr>
<tr><td>aPTT (on heparin)</td><td>Over about 2.5 times control or bleeding</td><td>Stop infusion per protocol, call</td></tr>
<tr><td>Digoxin level</td><td>Over 2.0 ng/mL</td><td>Toxicity: hold, check HR and K</td></tr>
<tr><td>Lithium level</td><td>Over 1.5 mEq/L</td><td>Toxicity: hold, call</td></tr>
<tr><td>Troponin</td><td>Any rise with chest pain</td><td>Myocardial infarction</td></tr>
<tr><td>ABG</td><td>pH under 7.30 or over 7.50, PaO2 under 60</td><td>Respiratory failure, acidosis</td></tr></table>

<h4>Step 6: Practice — who do you see first?</h4>
${FIG.tabs([
 ['Case 1', '<p><b>Clients:</b> A) COPD client with SpO2 89% on 2 L. B) Post-op day 1 client with pain 6/10. C) New admission with chest pain and diaphoresis. D) Diabetic with glucose 210 before lunch.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> Possible MI = unstable, life-threatening. A is expected for COPD; B and D need attention but are stable.</span></button>'],
 ['Case 2', '<p><b>Clients:</b> A) Client 2 hrs post-thyroidectomy with new hoarseness and noisy breathing. B) Client with cast reporting itching. C) Client with stage 2 pressure injury. D) Client requesting discharge teaching.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: A.</b> Stridor/airway compromise (swelling, hematoma, or hypocalcemia laryngospasm).</span></button>'],
 ['Case 3', '<p><b>Clients:</b> A) Client with a K of 3.4. B) Client on digoxin with HR 52 and nausea. C) Client with heart failure who gained 0.5 lb. D) Client with pneumonia and temp 100.6°F.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Signs of digoxin toxicity (bradycardia + GI) can cause dysrhythmias. A is mildly low (still needs follow-up), C is minimal, D is expected.</span></button>'],
 ['Case 4', '<p><b>Clients:</b> A) Client with chest tube with intermittent bubbling in the water seal. B) Client 1 day post-hip replacement who suddenly is short of breath and anxious. C) Client with ileostomy with liquid output. D) Client with Alzheimer’s wandering in the hallway.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Sudden dyspnea + anxiety after orthopedic surgery = possible PE (or fat embolism). A and C are expected; D is a safety issue but not life-threatening right now.</span></button>'],
 ['Case 5', '<p><b>Clients:</b> A) Child with croup sleeping, mild barking cough. B) Child with epiglottitis who is drooling and sitting forward. C) Child with sickle cell crisis rating pain 7/10. D) Infant with RSV needing nasal suction before feeding.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Airway emergency. C is high priority (pain) but airway comes first.</span></button>'],
 ['Case 6', '<p><b>Actions for a client with sudden dyspnea after a central line was placed:</b> A) Call the provider. B) Assess breath sounds and SpO2. C) Apply oxygen and stay with the client. D) Document the event.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C</b> (then B, A, D). Sudden dyspnea after central line placement suggests pneumothorax or air embolism; oxygen helps either way. When the danger is clear and the action is low-risk and helpful, intervene first; some questions use “assess first” when you lack data, so read the stem carefully.</span></button>'],
 ['Case 7', '<p><b>Clients:</b> A) Client with schizophrenia who says the TV is talking about him. B) Client with depression who suddenly gave away her belongings and seems calm. C) Client with anorexia who refuses lunch. D) Client with alcohol use disorder whose last drink was 6 hours ago, BP 150/90, mild tremor.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Giving things away plus sudden calm = possible suicide plan. Safety comes first. D is next: withdrawal is starting and needs a CIWA score and medication soon.</span></button>'],
 ['Case 8', '<p><b>Clients:</b> A) Client on heparin infusion with aPTT 2 times control. B) Client receiving the 1st unit of blood, 10 minutes in, now with back pain and chills. C) Client with new-onset atrial fibrillation, HR 98, BP 128/76. D) Client with HF who needs IV furosemide now (due).</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Acute hemolytic transfusion reaction: stop the transfusion now, keep the line open with NS and new tubing. A is therapeutic; C is rate-controlled and stable; D is time-sensitive but stable.</span></button>'],
 ['Case 9', '<p><b>Clients:</b> A) Client 4 hrs after cardiac catheterization (femoral) with a warm, pink foot and soft site. B) Client 2 hrs after a lumbar puncture with a mild headache. C) Client after a femoral angiogram who says “my leg feels wet” under the blanket. D) Client after a colonoscopy passing flatus.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> Possible bleeding from the arterial puncture site. Check the site and apply firm pressure above it. A, B and D are expected findings.</span></button>'],
 ['Case 10', '<p><b>Clients:</b> A) Client with type 1 diabetes, glucose 62, alert, eating lunch now. B) Client with a stroke 2 days ago who coughs while drinking water. C) Client with cirrhosis who has new confusion and asterixis. D) Client with pancreatitis, pain 5/10, 2 hours after an opioid dose.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> New confusion = hepatic encephalopathy (rising ammonia): unexpected change in mental status. B needs NPO and a swallow evaluation soon (aspiration risk). A is being treated by eating.</span></button>'],
 ['Case 11', '<p><b>Clients after report (labor and delivery):</b> A) Primipara at 4 cm, contractions every 5 min, requesting an epidural. B) Client on oxytocin with contractions every 90 seconds lasting 80 seconds. C) Client 1 hr postpartum with a firm fundus at the umbilicus. D) Client at 38 weeks with mild ankle swelling.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Tachysystole on oxytocin threatens oxygen to the baby: stop the oxytocin, turn to the side, give fluids. C and D are expected.</span></button>'],
 ['Case 12', '<p><b>Which client can the nurse see LAST?</b> A) Client with a new tracheostomy whose SpO2 dropped to 90%. B) Client with Addison’s disease, BP 84/50, vomiting. C) Client with hypothyroidism asking about levothyroxine timing. D) Client with SIADH, Na 122, headache.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> A teaching need in a stable client. A (airway), B (possible adrenal crisis) and D (seizure risk) are unstable. Note the negative wording: LAST = most stable.</span></button>']
], 'Cover the answer, decide, then tap. Say WHY each other client can wait. That is the real skill.')}

<div class="dz"><h4>Common distractors (why wrong answers look right)</h4>
<dl><dt>“Most tasks” trap</dt><dd>The client with the most orders or the longest to-do list is not the priority. Choose the one most likely to <b>deteriorate or die</b> without you.</dd>
<dt>Emotional pull</dt><dd>A crying family member, an angry client, or a request for pain medication for chronic pain feels urgent but is not a physical threat.</dd>
<dt>Abnormal but expected</dt><dd>A creatinine of 4.0 in a dialysis client or a PaCO2 of 50 in COPD is “abnormal” but is their baseline.</dd>
<dt>Documentation, notifying family, calling the provider</dt><dd>Usually <b>after</b> you have made the client safe.</dd>
<dt>Teaching</dt><dd>Never before a physical need is met. A client in pain or short of breath can’t learn.</dd>
<dt>Assessment answers that are too broad</dt><dd>“Perform a full head-to-toe assessment” is wrong when a <b>focused</b> assessment (check the airway, check the site) is what matters.</dd></dl></div>

<div class="dz"><h4>Rapid response triggers (call early)</h4>
<dl><dt>Typical criteria</dt><dd>Acute change in HR (under 40 or over 130), SBP under 90, RR under 8 or over 28, SpO2 under 90% despite O2, <b>acute change in mental status</b>, urine output under 50 mL in 4 hrs, a staff member worried about the client, new chest pain, seizure.</dd>
<dt>Nurse’s role</dt><dd>Stay with the client, call the team, give focused data (SBAR), have the chart, meds and equipment ready.</dd></dl></div>
<div class="dz"><h4>Time management on a real shift</h4>
<dl><dt>Start of shift</dt><dd>Receive handoff, identify unstable clients and time-critical tasks (meds due, pre-op checks, glucose checks before meals), make a plan, see the most unstable client first, delegate appropriate tasks.</dd>
<dt>During</dt><dd>Cluster care, <b>reprioritize after every new piece of information</b>, don’t leave a client in distress to do routine tasks.</dd>
<dt>Discharge vs admission</dt><dd>When a bed is needed, discharge the most stable client with teaching completed; admit/transfer the least stable to the higher level of care.</dd>
<dt>Assigning a float or new nurse</dt><dd>Give stable, predictable clients; keep complex, unstable or specialty clients with experienced unit nurses.</dd></dl></div>

<div class="dz"><h4>Priority in NGN item formats</h4>
<dl><dt>Highlight</dt><dd>“Highlight the findings that require <b>immediate follow-up</b>” = highlight only unexpected or dangerous cues, not every abnormal number.</dd>
<dt>Matrix</dt><dd>Mark each finding as “expected” or “requires follow-up,” or each action as “indicated,” “not indicated” or “contraindicated.”</dd>
<dt>Bowtie</dt><dd>Condition most likely → 2 actions to take → 2 parameters to monitor. Priority thinking picks the actions that address the most dangerous problem.</dd>
<dt>Drop-down (cloze)</dt><dd>“The client is at highest risk for ___ as evidenced by ___.” Link the cue to the danger.</dd></dl></div>

<div class="memo">A one-line rule to remember: <b>“Who will die first if I don’t go?”</b> If no one will, go to the client whose problem is <b>new</b>, then <b>unsafe</b>, then <b>uncomfortable</b>, then whoever has questions.</div>
<div class="trap">“The nurse receives report on 4 clients. Which client should the nurse see first?” Ignore “who has the most tasks.” Choose the client most likely to <b>deteriorate or die</b> without immediate action.</div>
${FIG.qc([["Arrest: ABC or CAB?","CAB: compressions first."],["Expected finding: crackles in pneumonia; priority?","Lower priority than an unexpected change."],["When can you skip ‘assess first’?","Emergencies where delay causes harm (CPR, stopping a transfusion, epinephrine)."],["Maslow: safety vs physiological?","Physiological first."],["Sudden new confusion in a post-op client?","Priority: unexpected change (hypoxia, bleeding, sepsis)."],["“Which client can wait?” means choose…","The most stable, predictable client."],["Depressed client suddenly calm and giving things away?","Suicide risk: safety priority."],["Is ‘call the provider’ usually first?","No: first do what nursing can do within scope."],["K 6.4 with peaked T waves?","Act now: cardiac monitor, notify, treat."],["Highlight ‘immediate follow-up’?","Only unexpected or dangerous cues."]])}` },

{ id: 'mocd-delegation', cat: 'moc', full: true, title: 'Delegation, assignment & supervision: RN, LPN/LVN, AP', quiz: /delegat|assign|supervis|LPN|who can do it|five rights|floating|scope of practice|refusing an assignment/i, html: `
<p class="callout"><b>Core rule:</b> The RN can hand off <b>tasks</b>, but never the <b>nursing process</b>. Assessment, planning, evaluation, teaching, clinical judgment and the care of <b>unstable or unpredictable</b> clients stay with the RN. Delegation questions on the NCLEX look like “Which task can the nurse delegate to the assistive personnel (AP)?” or “Which client should the charge nurse assign to the LPN?” The right answer is almost always the <b>most stable, routine, predictable</b> task with a standard procedure and an expected outcome. The RN who delegates is still <b>accountable</b> for the client.</p>

<h4>The concept: why delegation works the way it does</h4>
<p>Think of three circles of training. The <b>RN</b> is educated to collect data, put it together, decide what it means, plan, teach and evaluate. The <b>LPN/LVN</b> is educated to give care to <b>stable</b> clients, collect data and reinforce what the RN started, working under RN (or provider) supervision. The <b>assistive personnel (AP)</b> — also called UAP, CNA, patient care tech, nursing assistant — is trained in personal care and simple measurements that need no interpretation.</p>
<p>So the test question is really: <b>“Does this task require judgment, or could it change suddenly?”</b> If the answer is yes, it stays with the RN. If the task is a step-by-step routine on a client whose response is predictable, it can be delegated (within state law, facility policy and the delegatee’s competence).</p>
<div class="vs"><div><b>Delegation</b><br>The RN transfers the authority to perform a <b>specific task</b> to someone who would not normally do it on their own (for example, RN → AP: “Please obtain the 1400 vital signs on rooms 4 and 6”). The RN keeps accountability and must supervise.</div><div><b>Assignment</b><br>Giving a staff member responsibility for care that is <b>already within their scope</b> and job description (for example, charge nurse → RN: “You have rooms 1–5”; charge nurse → LPN: “You have the three stable clients in 7, 8 and 9”).</div></div>
<div class="memo">Don’t delegate what you <b>EAT</b>: <b>E</b>valuate, <b>A</b>ssess, <b>T</b>each — plus anything <b>U</b>nstable or needing <b>J</b>udgment. Say it as “EAT + UJ: keep it with you.”</div>

<h4>Who can do what: the master table</h4>
<table class="tbl"><tr><th>RN only</th><th>LPN/LVN (stable clients)</th><th>Assistive personnel (AP)</th></tr>
<tr><td>Admission and initial assessment; assessment after any change in condition; first post-op / post-procedure assessment<br>Care planning and <b>evaluation</b> of outcomes<br><b>Initial teaching</b> and discharge teaching<br>Unstable, new, complex or unpredictable clients<br>IV push medications; initiating blood transfusions and monitoring the first 15 minutes; central line care and meds; chemotherapy (with certification)<br>Triage; deciding to call rapid response<br>Interpreting data (is this SpO2 OK for <i>this</i> client?)<br>Pain <b>assessment</b> for a new or changed complaint</td><td>Data collection and focused <b>reassessment</b> of stable clients (report changes to the RN)<br><b>Oral, SC, IM, topical, rectal, inhaled, enteral</b> medications to stable clients<br>Sterile and clean dressing changes, wound care on established wounds<br>Tracheal suctioning and trach care on a <b>stable, established</b> trach<br>Urinary catheter insertion; NG tube feedings and checking residual per policy<br><b>Reinforce</b> teaching the RN already began<br>Ostomy care, enemas, glucose checks with sliding-scale insulin per policy<br>Peripheral IV: monitoring and some IV therapy tasks <b>per state practice act</b></td><td><b>ADLs</b>: bathing, oral care, hair care, dressing, toileting, perineal care<br>Feeding clients <b>without</b> swallowing problems<br><b>Vital signs</b> on stable clients (with report-back parameters)<br>Ambulating, turning, positioning stable clients; ROM exercises<br>I&amp;O, daily weights, height, linen changes<br>Point-of-care glucose fingersticks (per policy, if trained)<br>Collecting routine urine, stool, sputum specimens<br>Applying SCDs, TED hose; reinforcing (not changing) a dressing per policy<br>Transporting stable clients; postmortem care<br>Stocking, making beds, simple comfort measures</td></tr></table>
<div class="trap">Common trap: “The AP is very experienced and has worked on this unit 20 years.” Experience does <b>not</b> expand scope. An AP still cannot assess, teach, or give medications, no matter how skilled.</div>

<h4>The five rights of delegation</h4>
<div class="flow"><div><b>1. Right task</b>Routine, repetitive, standard procedure, within the delegatee’s scope and job description.</div><div><b>2. Right circumstance</b>Stable client, predictable outcome, the right setting and equipment.</div><div><b>3. Right person</b>Trained, competent (checked), legally allowed in your state.</div><div><b>4. Right direction / communication</b>Specific, clear: what, when, how, and <b>what to report and by when</b>.</div><div><b>5. Right supervision / evaluation</b>Follow up, check the result, give feedback, step in if needed.</div></div>
<div class="dz"><h4>Right communication: what a good delegation sounds like</h4>
<dl><dt>Weak</dt><dd>“Can you check on room 12?” (vague; no task, no time, no report limits)</dd>
<dt>Strong</dt><dd>“Please take Mr. Ruiz’s vital signs at 1000 and 1200. Tell me <b>right away</b> if his systolic BP is under 100 or over 160, his heart rate is over 110, his oxygen is under 92%, or he says he is dizzy. Otherwise write them in the flowsheet and tell me by 1215.”</dd>
<dt>Two-way</dt><dd>Ask the delegatee to repeat back the key points and to tell you if they are not comfortable with the task. The delegatee has the right (and duty) to decline a task they are not trained to do.</dd>
<dt>Why it matters</dt><dd>The AP collects the data; the RN decides what it means. Clear limits make sure abnormal data reach the RN fast.</dd></dl></div>

<h4>Decision path: can I delegate this?</h4>
<div class="flow"><div><b>1. Is the client stable?</b>New admission, fresh post-op, change in condition, unstable vitals → RN keeps the client.</div><div><b>2. Does the task need assessment, teaching, evaluation or judgment?</b>Yes → RN.</div><div><b>3. Is it allowed by state law, policy and job description?</b>No → do not delegate.</div><div><b>4. Is the person competent?</b>Not trained → teach/observe first or do it yourself.</div><div><b>5. Can I supervise?</b>Yes → delegate with clear instructions, then follow up.</div></div>
<table class="tbl"><tr><th>Task</th><th>AP?</th><th>LPN?</th><th>Why</th></tr>
<tr><td>Ambulate a client 2 days after hip replacement (stable)</td><td>Yes</td><td>Yes</td><td>Routine mobility in a stable client</td></tr>
<tr><td>Ambulate a client for the <b>first time</b> after surgery</td><td>No</td><td>Per policy</td><td>First time = assess tolerance, orthostatic BP</td></tr>
<tr><td>Feed a client with a new stroke</td><td>No</td><td>No (until swallow screen)</td><td>Aspiration risk; needs swallow screen/SLP evaluation</td></tr>
<tr><td>Feed a client with chronic dementia, no swallowing problems</td><td>Yes</td><td>Yes</td><td>Stable, routine</td></tr>
<tr><td>Vital signs on a client admitted 10 minutes ago</td><td>No (RN does admission assessment)</td><td>No</td><td>Baseline of a new client = assessment</td></tr>
<tr><td>Vital signs every 4 hrs on a stable client</td><td>Yes</td><td>Yes</td><td>Routine data with report parameters</td></tr>
<tr><td>Check a fingerstick glucose before lunch</td><td>Yes (trained, per policy)</td><td>Yes</td><td>Standard procedure; RN or LPN interprets and treats</td></tr>
<tr><td>Give sliding-scale SC insulin</td><td>No</td><td>Yes</td><td>Medication administration</td></tr>
<tr><td>Give IV push morphine</td><td>No</td><td>No (generally)</td><td>IV push = RN</td></tr>
<tr><td>Insert an indwelling urinary catheter</td><td>No (generally)</td><td>Yes</td><td>Sterile procedure on a stable client</td></tr>
<tr><td>Suction an established tracheostomy in a stable client</td><td>No</td><td>Yes</td><td>Sterile skill on a stable airway</td></tr>
<tr><td>Oral suction (Yankauer) for a stable client</td><td>Per policy, often yes</td><td>Yes</td><td>Simple oral suction in some facilities</td></tr>
<tr><td>Teach a new diabetic to self-inject insulin</td><td>No</td><td>No (can reinforce later)</td><td>Initial teaching = RN</td></tr>
<tr><td>Reinforce crutch-walking teaching already done by PT/RN</td><td>No</td><td>Yes</td><td>Reinforcement is LPN scope</td></tr>
<tr><td>Measure and record I&amp;O</td><td>Yes</td><td>Yes</td><td>Measurement, no interpretation</td></tr>
<tr><td>Assess a client reporting new chest pain</td><td>No</td><td>No</td><td>Change in condition = RN</td></tr>
<tr><td>Postmortem care</td><td>Yes</td><td>Yes</td><td>Routine after death pronounced</td></tr>
<tr><td>Hang the first unit of blood</td><td>No</td><td>No</td><td>RN verifies and monitors the first 15 minutes</td></tr>
<tr><td>Take a stable client’s vitals during a transfusion (after the RN’s first 15 minutes)</td><td>Yes, per policy</td><td>Yes</td><td>RN must still assess any reaction</td></tr>
<tr><td>Apply a cold pack to a sprained ankle</td><td>Yes</td><td>Yes</td><td>Simple comfort measure (RN sets the time limit)</td></tr></table>
<div class="trap">Common trap: the option says “<b>monitor</b>,” “<b>check</b>” or “<b>evaluate</b>” the client’s response (to a drug, to teaching, to a treatment). Evaluating a response is RN work. An AP may <b>measure and report</b> (“record the BP 30 minutes after the dose”), but may not decide whether the drug worked.</div>

<h4>Expected vs. report-now: what the AP must tell you immediately</h4>
<table class="tbl"><tr><th>AP finding</th><th>Usually expected / routine</th><th>Report to RN now (RN assesses)</th></tr>
<tr><td>Blood pressure</td><td>Within the client’s usual range</td><td>SBP under 90–100 or over 160–180 (per parameters), a big change from baseline, dizziness</td></tr>
<tr><td>Heart rate</td><td>60–100, regular</td><td>Under 50 or over 110–120, new irregular pulse, palpitations</td></tr>
<tr><td>Respirations / SpO2</td><td>12–20; SpO2 at baseline (88–92% may be the target in COPD)</td><td>RR under 10 or over 24–28, SpO2 below the client’s target, new shortness of breath</td></tr>
<tr><td>Temperature</td><td>Under 100.4°F (38°C)</td><td>100.4°F or higher, shaking chills</td></tr>
<tr><td>Glucose fingerstick</td><td>70–180 mg/dL (per facility)</td><td>Under 70 or over 250–300, or client is shaky, sweaty, confused</td></tr>
<tr><td>Urine output</td><td>At least 30 mL/hr (0.5 mL/kg/hr)</td><td>Under 30 mL/hr for 2 hrs, dark red urine, no urine</td></tr>
<tr><td>Skin</td><td>Intact; redness that blanches</td><td>Non-blanching redness, an open area, a new rash</td></tr>
<tr><td>Behavior</td><td>Client’s usual mental status</td><td>New confusion, agitation, slurred speech, facial droop, a fall</td></tr>
<tr><td>Pain / comfort</td><td>Client says pain is controlled</td><td>Any new pain, chest pain, calf pain, pain out of proportion</td></tr>
<tr><td>Weight</td><td>Stable</td><td>Gain over 2–3 lb (about 1 kg) in 24 hrs in heart failure or kidney disease</td></tr></table>
<p>When the AP reports an abnormal value, the RN’s next action is to <b>go assess the client</b> (not to have the AP recheck, not to document first, not to call the provider before seeing the client — unless the client is clearly crashing, in which case call rapid response).</p>

<h4>The LPN/LVN: assigning the right clients</h4>
<div class="dz"><h4>Good vs. poor LPN assignments</h4>
<table class="tbl"><tr><th>Appropriate for the LPN</th><th>Keep with the RN</th></tr>
<tr><td>Client with stable type 2 diabetes needing scheduled oral and SC meds</td><td>Client in diabetic ketoacidosis on an insulin drip</td></tr>
<tr><td>Client 3 days after an uncomplicated appendectomy needing a dressing change</td><td>Client returning from surgery 30 minutes ago</td></tr>
<tr><td>Client with chronic stable COPD needing nebulizer treatments</td><td>Client with COPD whose SpO2 is dropping and who is getting drowsy</td></tr>
<tr><td>Client with a stable tracheostomy who needs routine suctioning</td><td>Client with a new tracheostomy placed this morning</td></tr>
<tr><td>Client awaiting placement in a nursing home, stable</td><td>Client being admitted from the ED</td></tr>
<tr><td>Client with a stable fracture in skeletal traction, pin care ordered</td><td>Client being discharged today who needs discharge teaching</td></tr>
<tr><td>Client with an established colostomy</td><td>Client receiving a blood transfusion or IV chemotherapy</td></tr></table></div>
<div class="dz"><h4>What the LPN may and may not do with teaching and data</h4>
<dl><dt>Can</dt><dd>Collect data (lung sounds, edema, pain rating) on stable clients and report it; reinforce teaching (“Remember to rotate your injection sites”); give planned care.</dd>
<dt>Cannot</dt><dd>Do the admission/initial assessment, create or change the care plan alone, do initial or discharge teaching, evaluate whether the plan is working, triage, or care for clients who are unstable.</dd>
<dt>IV therapy</dt><dd>Varies the most by state. On the NCLEX, assume the LPN does <b>not</b> give IV push meds, start blood, or manage central lines. Some states allow LPNs to monitor and regulate peripheral IV fluids after certification.</dd></dl></div>

<h4>Assignment and staffing decisions</h4>
<div class="dz"><h4>Charge nurse rules</h4>
<dl><dt>Make assignments by</dt><dd>Client acuity and stability, staff competence and experience, continuity of care, workload balance, geography of the unit.</dd>
<dt>Float nurses</dt><dd>Give a float nurse <b>stable clients whose care is similar to their home unit</b>. A med-surg float to the cardiac step-down unit should get a stable client with heart failure on oral meds, not a client on an amiodarone drip with new chest pain. A float from pediatrics to adult med-surg may take a stable young adult, not the most complex older adult. Never assign specialty-only tasks (chemo, telemetry interpretation) without training.</dd>
<dt>Agency / travel nurse</dt><dd>Same as a float: stable, predictable clients until competency is confirmed.</dd>
<dt>New graduate / orientee</dt><dd>Stable, less complex clients with a preceptor available; avoid the most unstable client.</dd>
<dt>Experienced RN</dt><dd>The most unstable, complex, unpredictable clients (fresh post-ops, new admissions, clients on titrated drips, clients who may need rapid response).</dd>
<dt>Pregnant staff</dt><dd>Avoid clients with sealed radioactive implants, those receiving or preparing chemotherapy, and clients with CMV or rubella; standard precautions handle most other infections.</dd>
<dt>Immunocompromised client</dt><dd>Do not assign the same nurse to a client with an infection (e.g., draining wound, C. difficile) and to a neutropenic client if avoidable.</dd></dl></div>
<div class="dz"><h4>Refusing an assignment and short staffing</h4>
<dl><dt>Refusing</dt><dd>A nurse may refuse an assignment that they are <b>not competent</b> to perform safely (e.g., a med-surg nurse asked to manage a ventilated neonate). Notify the charge nurse/supervisor promptly, explain the specific concern, offer to do what you <b>can</b> safely do, and document per policy (some facilities use an “assignment despite objection” form).</dd>
<dt>Abandonment</dt><dd>Once you have accepted the assignment and taken report, you may not leave without handing off to another nurse. Refusing <b>before</b> accepting is not abandonment; walking out <b>after</b> accepting is.</dd>
<dt>Unsafe staffing</dt><dd>Report up the chain of command; document; do not simply leave.</dd></dl></div>

<h4>Supervision: problems and how to fix them</h4>
<table class="tbl"><tr><th>Situation</th><th>Best RN action</th></tr>
<tr><td>AP reports a client’s BP is 82/48</td><td>Go assess the client immediately</td></tr>
<tr><td>AP did not record the 1200 vitals</td><td>Ask the AP directly, privately; get the data; clarify expectations</td></tr>
<tr><td>AP is seen using poor technique (e.g., not washing hands, unsafe transfer)</td><td>Intervene now if the client is at risk; then talk privately and re-teach/observe</td></tr>
<tr><td>AP refuses a task, saying “I was never trained for that”</td><td>Do not force; do the task yourself or arrange training. The AP is correct to speak up.</td></tr>
<tr><td>AP repeatedly fails to complete tasks</td><td>Discuss privately first; if it continues, report to the nurse manager</td></tr>
<tr><td>LPN reports that a stable client now has new crackles</td><td>RN assesses the client (change in condition moves care back to the RN)</td></tr>
<tr><td>Two staff members are arguing at the desk</td><td>Move the conversation to a private area; address it directly; escalate only if unresolved</td></tr>
<tr><td>AP performed a task outside scope (e.g., gave a client an oral med)</td><td>Assess the client first, then address the AP, notify the charge nurse, complete an incident report</td></tr></table>
<div class="trap">Common trap: “Tell the AP to recheck the blood pressure in 15 minutes.” When a value is dangerous, the RN must <b>see the client</b>. Rechecking by the AP delays an assessment that only the RN can do.</div>
<div class="trap">Common trap: choosing to have the AP “ask the client about pain level” or “find out whether the client understands the discharge instructions.” Both are assessment/evaluation. The AP may ask “Do you need anything?” and report, but the pain assessment and evaluation of learning belong to the nurse.</div>

<h4>Special settings and populations</h4>
<div class="dz"><h4>Older adults, pediatrics, home health, long-term care</h4>
<dl><dt>Older adults</dt><dd>Feeding a client with dementia who has <b>no</b> swallowing problem = AP; feeding a client with a known dysphagia diet or new coughing during meals = RN assesses first (aspiration risk). Fall-risk clients: AP can help ambulate and toilet with a gait belt; the RN does the fall-risk assessment.</dd>
<dt>Pediatrics</dt><dd>AP can weigh infants, measure I&amp;O by weighing diapers, take vitals on a stable child, and help feed. RN assesses the dehydrated or febrile infant and teaches parents.</dd>
<dt>Long-term care</dt><dd>RN supervises LPNs and APs; LPNs often pass medications to stable residents. The RN assesses any acute change (new confusion often means infection, dehydration or a drug effect in older adults).</dd>
<dt>Home health</dt><dd>Home health aides do personal care and housekeeping; the RN does the start-of-care assessment, teaching and evaluation; LPNs may make follow-up visits for stable clients.</dd>
<dt>Obstetrics</dt><dd>AP can take vitals on a stable postpartum client, help with peri care and ambulation. RN assesses fundus/lochia for the first postpartum checks, monitors fetal heart rate patterns, and teaches newborn care.</dd></dl></div>

<h4>Teaching and evaluation in delegation questions</h4>
<p>Delegation itself has an “evaluate” step: the RN checks that the task was done correctly and that the client responded as expected. These are statements from staff that show you whether your direction was understood.</p>
<table class="tbl"><tr><th>Statement</th><th>Shows understanding?</th></tr>
<tr><td>AP: “I’ll tell you right away if his oxygen drops under 92 percent, instead of waiting to chart it.”</td><td>Yes: knows the report parameter</td></tr>
<tr><td>AP: “If her blood sugar is low, I’ll give her orange juice and recheck in 15 minutes.”</td><td>Needs correction: the AP must tell the nurse right away; the nurse assesses and treats per the hypoglycemia protocol (some facilities let a trained AP give juice under protocol, but the nurse is still notified first)</td></tr>
<tr><td>LPN: “I will reinforce the low-sodium diet teaching you did this morning and tell you if he has questions I can’t answer.”</td><td>Yes: reinforcing is LPN scope</td></tr>
<tr><td>AP: “I can feed the man who had a stroke today because he is hungry.”</td><td>Needs correction: swallow screen first</td></tr>
<tr><td>New RN: “I’ll ask the AP to take the vital signs of the client coming back from surgery so I can finish charting.”</td><td>Needs more teaching: immediate post-op assessment is RN</td></tr>
<tr><td>AP: “I’ll keep the gait belt on him and walk on his weak side.”</td><td>Yes: safe ambulation</td></tr></table>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p><b>Which task should the RN delegate to the AP?</b> A) Obtain a urine specimen from a client with a suspected UTI. B) Check the IV site of a client receiving vancomycin. C) Ask a post-op client to rate pain after a dose of oxycodone. D) Help a client with a new colostomy learn to empty the pouch.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: A.</b> Collecting a routine specimen is a standard procedure. B is assessment of an IV site (phlebitis, infiltration) — nurse. C is evaluation of the response to a medication — nurse. D is initial teaching — RN.</span></button>'],
 ['Case 2', '<p><b>Which client is most appropriate to assign to the LPN?</b> A) Client admitted 1 hour ago with acute pancreatitis. B) Client with heart failure on oral furosemide who needs a daily weight and lung check. C) Client who needs discharge teaching about warfarin. D) Client with a potassium of 6.2 on a cardiac monitor.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Stable, chronic, predictable, on oral meds; the LPN collects data and reports changes. A is a new admission (RN assessment). C is discharge teaching (RN). D is unstable (risk of dysrhythmia).</span></button>'],
 ['Case 3', '<p><b>SATA — Which tasks can the RN delegate to the AP? Select all that apply.</b> A) Apply sequential compression devices. B) Measure the output from a Jackson-Pratt drain and record it. C) Perform the first ambulation of a client 6 hours after knee surgery. D) Give a bed bath to a client on contact precautions. E) Assess the skin of a client at high risk for pressure injury. F) Reposition a stable client every 2 hours.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: A, B, D, F.</b> A: routine device application. B: measuring and recording output (no interpretation; report bright red or large amounts). D: ADL with correct PPE. F: routine positioning. C is the first time out of bed after surgery — RN assesses orthostatic tolerance. E is skin assessment — nurse (the AP can report redness noticed during the bath).</span></button>'],
 ['Case 4', '<p>The AP tells the RN, “Mrs. Kim’s heart rate is 128 and she says she feels funny.” <b>What should the RN do first?</b> A) Ask the AP to recheck the pulse manually. B) Go to the room and assess the client. C) Call the provider. D) Check the client’s medication record for beta blockers.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> A new abnormal finding with a symptom = change in condition; the RN must assess (rhythm, BP, SpO2, LOC). A delays the RN assessment. C comes after the RN has data to report in SBAR. D is chart review while the client may be unstable.</span></button>'],
 ['Case 5', '<p>A nurse from the postpartum unit floats to a medical unit. <b>Which client should the charge nurse assign to the float nurse?</b> A) Client with new-onset atrial fibrillation on a diltiazem drip. B) Client with stable type 2 diabetes awaiting discharge tomorrow, already taught. C) Client with a GI bleed who is receiving the second unit of blood. D) Client with COPD on BiPAP whose ABGs are worsening.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Stable, predictable, and diabetes care is familiar to postpartum nurses (gestational diabetes). A needs titration and cardiac skill, C has bleeding risk and transfusion monitoring, D is deteriorating.</span></button>'],
 ['Case 6', '<p>The RN sees the AP lifting a client up in bed alone by pulling under the client’s arms. <b>Best action?</b> A) Report the AP to the nurse manager. B) Help the AP reposition the client correctly using a lift sheet, then discuss safe technique privately. C) Document the event in the client’s chart. D) Tell the AP in front of the client that the method is wrong.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Protect the client right now, then coach privately (supervision). A skips direct communication. C: an AP performance issue does not belong in the client’s chart (document only client findings if injured). D is unprofessional and embarrasses staff.</span></button>'],
 ['Case 7', '<p><b>Which instruction to the AP is best?</b> A) “Check on Mr. Ahmed sometime this morning.” B) “Take Mr. Ahmed’s vital signs at 0800 and tell me right away if his temperature is 100.4 or higher or his heart rate is over 110.” C) “Let me know if Mr. Ahmed looks sick.” D) “Monitor Mr. Ahmed’s response to the antibiotic.”</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Specific task, time and report parameters (right communication). A and C are vague. D asks the AP to evaluate a drug response, which is nursing judgment.</span></button>'],
 ['Case 8', '<p><b>Which action by the AP requires the RN to intervene?</b> A) Raises the two upper side rails and lowers the bed after helping a client back to bed. B) Gives a client with a fluid restriction an extra pitcher of ice water because the client is thirsty. C) Uses a gait belt to walk a client with Parkinson’s disease. D) Weighs a client with heart failure before breakfast on the same scale as yesterday.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Ice counts as fluid; extra water breaks the fluid restriction and could worsen fluid overload. The RN should stop this, explain the restriction, and offer comfort measures (mouth care, sugar-free hard candy if allowed). A (bed low, rails per policy), C (gait belt) and D (same time, same scale) are correct actions.</span></button>']
], 'Before tapping, name the rule you used: stability, scope, or judgment.')}

<div class="trap">Common trap: “The client is stable, so the AP can do the <b>admission</b> vital signs and history.” Admission = initial assessment = RN, even when the client looks well.</div>

${FIG.qc([["Can the RN delegate assessment?","No. Evaluate, Assess, Teach and unstable clients stay with the RN."],["Can an LPN do discharge teaching for a new diagnosis?","No: initial and discharge teaching are RN; the LPN can reinforce."],["Can the AP take vitals on a stable client?","Yes, with clear report parameters."],["AP reports BP 82/48. Next step?","RN goes to assess the client right away."],["Who gives IV push medication?","The RN."],["Who hangs the first unit of blood?","The RN, and stays for the first 15 minutes."],["Can the AP feed a client with a stroke today?","No: swallow screen/assessment first."],["Can the LPN suction a stable established trach?","Yes."],["Can the LPN give an IM injection to a stable client?","Yes."],["Float from med-surg gets which client?","A stable client whose care is like med-surg."],["Delegation vs assignment?","Delegation hands off a task outside one’s usual role; assignment gives care within scope."],["Who stays accountable after delegating?","The delegating RN."],["Five rights of delegation?","Task, circumstance, person, direction/communication, supervision/evaluation."],["AP says “I was never trained for that.”","Do not force; do it yourself or arrange training."],["Refusing an assignment after taking report?","Abandonment if you leave without handoff."],["Can the AP measure JP drain output?","Yes, measure and record; RN interprets."],["Pregnant nurse should avoid?","Radioactive implants, chemo, CMV, rubella."],["LPN reports new crackles in a stable client?","RN assesses; client may no longer be stable."]])}
` },

{ id: 'mocd-legal', cat: 'moc', full: true, title: 'Legal practice: consent, negligence, documentation, HIPAA & reporting', quiz: /consent|negligence|malpractice|HIPAA|confidential|documentation|incident|mandatory|Good Samaritan|abandonment|minors|against medical advice|telephone orders|social media|advance directive|DNR|health care proxy|restraints legal|client rights|client refuses/i, html: `
<p class="callout">Legal questions ask: <b>“Is this action within the law and the standard of care, and does it protect the client’s rights?”</b> The NCLEX tests informed consent (who gets it, when it is invalid), the difference between negligence and intentional torts (assault, battery, false imprisonment), documentation and incident reports, confidentiality/HIPAA, mandatory reporting, advance directives, restraints, leaving against medical advice, and handling orders. A typical item: “Which action by the nurse is a <b>breach</b> of confidentiality?” or “Which action <b>requires the charge nurse to intervene</b>?” Look for the option that <b>violates a right or skips a safeguard</b>.</p>

<h4>The concept: where nursing law comes from</h4>
<div class="dz"><h4>Sources of law and the standard of care</h4>
<dl><dt>Nurse practice act</dt><dd>Each state’s law defining nursing scope; enforced by the <b>board of nursing</b>, which licenses, investigates and disciplines.</dd>
<dt>Standard of care</dt><dd>What a reasonable, prudent nurse with similar training would do in the same situation. Set by the practice act, professional standards (ANA), facility policies and procedures, and evidence-based guidelines. Courts compare your actions to this standard.</dd>
<dt>Civil vs. criminal</dt><dd>Civil law handles harm between people (negligence, malpractice) → money damages. Criminal law handles offenses against society (diverting opioids, falsifying records to hide harm, intentional killing) → fines, prison, license loss.</dd>
<dt>Facility policy</dt><dd>If a policy is stricter than the law, follow the policy. If an order contradicts policy, clarify before acting.</dd></dl></div>

<h4>Informed consent</h4>
<div class="flow"><div><b>1. Provider explains</b>Procedure, risks, benefits, alternatives, risk of doing nothing, right to refuse.</div><div><b>2. Client understands</b>Competent, not sedated, in their language (professional interpreter).</div><div><b>3. Voluntary</b>No pressure or threats.</div><div><b>4. Client signs</b>Nurse witnesses the signature.</div><div><b>5. Nurse confirms</b>Client can explain what will happen; questions → back to the provider.</div></div>
<div class="dz"><h4>Consent details tested often</h4>
<dl><dt>Nurse’s role</dt><dd>Witness that the <b>right person</b> signed, that they appear competent and are signing voluntarily. Assess understanding. If the client is unsure, has new questions, or says “I don’t really know what they’re doing,” <b>stop and notify the provider</b>; do not explain the procedure yourself as a substitute, and do not send the client to surgery.</dd>
<dt>Timing</dt><dd>Obtain before any sedating or opioid premedication. Consent signed after the client got IV midazolam or morphine is not valid.</dd>
<dt>Language</dt><dd>Use a trained medical interpreter (in person, phone or video), not family. Document the interpreter’s name/ID.</dd>
<dt>Minors</dt><dd>A parent or legal guardian consents. Exceptions (vary by state): <b>emancipated minors</b> (married, active military, financially independent, parents themselves); and in most states minors may consent to STI testing/treatment, contraception, pregnancy care, and often substance use and outpatient mental health care.</dd>
<dt>Adults who cannot consent</dt><dd>Use the health care proxy/durable power of attorney for health care, then legal guardian, then the next of kin in the order set by state law.</dd>
<dt>Emergency</dt><dd>Implied consent when delay would risk life or limb and no one can consent. Document the emergency.</dd>
<dt>Withdrawal</dt><dd>A competent client can withdraw consent at any time, even on the procedure table. Stop and notify the provider.</dd></dl></div>
<div class="trap">Common trap: “The nurse explains the risks of the procedure to the client so the client can sign.” Explaining risks and alternatives is the <b>provider’s</b> duty. The nurse may clarify and reinforce, but the legal disclosure belongs to the person doing the procedure.</div>

<h4>Negligence and malpractice</h4>
<table class="tbl"><tr><th>Element</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>Duty</b></td><td>A nurse–client relationship existed</td><td>The nurse was assigned to the client</td></tr>
<tr><td><b>Breach</b></td><td>The nurse did not meet the standard of care</td><td>Did not use the bed alarm or reassess a high-fall-risk client per policy</td></tr>
<tr><td><b>Causation</b></td><td>The breach caused the harm</td><td>The client fell because of that missing safeguard</td></tr>
<tr><td><b>Harm (damages)</b></td><td>Actual injury occurred</td><td>Hip fracture</td></tr></table>
<p>All four must be present for malpractice. A medication error that caused no harm is still an error to report, but it is not malpractice in court.</p>
<div class="dz"><h4>Common negligent acts</h4>
<ul><li><b>Failure to assess and monitor</b> (not checking a post-op client for 4 hours; ignoring a falling BP trend)</li>
<li><b>Failure to communicate/report</b> (not calling the provider about a deterioration; not using the chain of command when the provider does not respond)</li>
<li><b>Medication errors</b> (wrong drug, dose, route, time, client; giving a drug the client is allergic to)</li>
<li><b>Failure to follow policy or orders</b> (no fall precautions, no two identifiers)</li>
<li><b>Failure to use equipment correctly</b> (heating pad burns, alarms silenced)</li>
<li><b>Failure to protect from harm</b> (suicide precautions not followed, client left in restraints without checks)</li>
<li><b>Failure to document</b> (“not documented = not done” in court)</li></ul></div>

<h4>Intentional torts and other wrongs</h4>
<table class="tbl"><tr><th>Wrong</th><th>What it is</th><th>Nursing example</th></tr>
<tr><td><b>Assault</b></td><td>A threat that makes a person fear harmful touch</td><td>“If you don’t take this pill, I’ll get the staff to hold you down.”</td></tr>
<tr><td><b>Battery</b></td><td>Touching without consent</td><td>Giving an injection the client refused; drawing blood from a client who said no; surgery on the wrong site</td></tr>
<tr><td><b>False imprisonment</b></td><td>Confining a person without legal authority</td><td>Restraining a competent client to keep them from leaving AMA; locking a voluntary psych client in a room; using a restraint without an order (non-emergency)</td></tr>
<tr><td><b>Invasion of privacy</b></td><td>Sharing private information or images without consent</td><td>Posting a photo of a client’s wound online; telling a neighbor a client was admitted</td></tr>
<tr><td><b>Defamation</b></td><td>False statements that damage reputation: <b>libel</b> (written), <b>slander</b> (spoken)</td><td>Charting “the provider is incompetent”; telling coworkers a client is a drug seeker without evidence</td></tr>
<tr><td><b>Fraud</b></td><td>Deliberate deception</td><td>Charting care that was not given</td></tr></table>
<div class="memo"><b>“Threat, Touch, Trap”</b>: Assault = <b>threat</b>, Battery = <b>touch</b>, False imprisonment = <b>trap</b>.</div>

<h4>Documentation</h4>
<div class="vs"><div><b>Do</b><ul><li>Chart objective facts: what you saw, heard, measured, did</li><li>Quote the client’s words</li><li>Chart in real time, after care is done</li><li>Label late entries “late entry” with the current time</li><li>Use approved abbreviations</li><li>Paper error: single line, “error” (or “mistaken entry”), initials, date</li><li>Document notification: who, when, what was said, orders received</li></ul></div><div><b>Don’t</b><ul><li>Chart before giving care</li><li>Erase, white out, or delete</li><li>Chart for someone else or let someone use your login</li><li>Write opinions or blame (“client is uncooperative and rude”)</li><li>Write “incident report filed” in the chart</li><li>Leave blank lines</li><li>Alter records after an event</li></ul></div></div>
<div class="dz"><h4>Do-not-use abbreviations</h4>
<dl><dt>Examples</dt><dd>“U” (write “unit”), “IU” (write “international unit”), Q.D./Q.O.D. (write “daily”/“every other day”), trailing zero (write 1 mg, not 1.0 mg), missing leading zero (write 0.5 mg, not .5 mg), MS/MSO4/MgSO4 (write morphine sulfate or magnesium sulfate).</dd></dl></div>

<h4>Incident (occurrence) reports</h4>
<div class="flow"><div><b>1. Client first</b>Assess and give care.</div><div><b>2. Notify</b>Provider and charge nurse.</div><div><b>3. Chart facts</b>In the medical record: what happened, assessment, care, notification.</div><div><b>4. File report</b>Factual, prompt; do not copy it; do not mention it in the chart.</div></div>
<p>Incident reports are <b>quality improvement</b> tools, not punishment. Report falls (even with no injury), medication errors, near misses, equipment failures, visitor and staff injuries, and unusual events.</p>

<h4>Confidentiality, HIPAA and social media</h4>
<table class="tbl"><tr><th>Breach (needs intervention)</th><th>Acceptable</th></tr>
<tr><td>Discussing a client in the elevator or cafeteria</td><td>Handoff report at the bedside or in a private area</td></tr>
<tr><td>Looking up a coworker’s, family member’s or celebrity’s chart out of curiosity</td><td>Accessing records of clients you are caring for</td></tr>
<tr><td>Leaving a computer screen open in the hallway</td><td>Logging off; using privacy screens</td></tr>
<tr><td>Posting about a “crazy shift” with details that could identify a client, even without names</td><td>Talking in general terms with no identifying details, off social media</td></tr>
<tr><td>Giving test results to a caller who says they are the client’s son</td><td>Sharing with people the client authorized, after verifying identity (code/password per policy)</td></tr>
<tr><td>Faxing or emailing records to an unverified number</td><td>Sending through secure, approved channels</td></tr>
<tr><td>Telling a visitor which room a client who opted out of the directory is in</td><td>Following the client’s directory preference</td></tr>
<tr><td>Throwing a report sheet with client names in the regular trash</td><td>Shredding / confidential bins</td></tr></table>
<div class="dz"><h4>When information may be shared without client permission</h4>
<dl><dt>Allowed / required</dt><dd>Members of the care team who need it for treatment; payment and operations; mandatory reports (abuse, reportable diseases); court order or subpoena (per legal department); duty to warn of a credible threat to an identifiable person; organ procurement organization; public health emergencies.</dd>
<dt>Client’s own record</dt><dd>Clients have a right to see and get a copy of their record (follow the facility process).</dd>
<dt>Minimum necessary</dt><dd>Share only what the person needs to do their job.</dd></dl></div>
<div class="trap">Common trap: the post “has no name, so it is fine.” Details such as the unit, date, unusual diagnosis or a photo of a tattoo can identify a client. Any client information on personal social media is a breach.</div>

<h4>Mandatory reporting and duty to warn</h4>
<div class="dz"><h4>What nurses must report</h4>
<dl><dt>Abuse/neglect</dt><dd>Suspected child, older adult, or dependent adult abuse or neglect: report <b>suspicion</b> (proof is not needed) to the agency named in state law (child protective services, adult protective services). Report in good faith = legal protection.</dd>
<dt>Communicable diseases</dt><dd>Per health department lists: e.g., TB, syphilis, gonorrhea, chlamydia, HIV (per state), measles, pertussis, hepatitis, foodborne outbreaks.</dd>
<dt>Injuries</dt><dd>Gunshot and stab wounds (most states); certain burns; dog bites (some states).</dd>
<dt>Duty to warn</dt><dd>A client makes a credible threat against an identifiable person → notify the treatment team/provider so that the person and law enforcement can be warned per policy.</dd>
<dt>Impaired or unsafe practice</dt><dd>Report a colleague who appears impaired or practices unsafely to the supervisor; the board of nursing per state law.</dd>
<dt>Vital statistics</dt><dd>Births and deaths; deaths under suspicious circumstances to the medical examiner.</dd></dl></div>

<h4>Client rights: refusal, AMA, restraints, and advance directives</h4>
<div class="dz"><h4>Refusal and leaving against medical advice (AMA)</h4>
<dl><dt>Refusal</dt><dd>A competent adult may refuse any treatment, including life-saving ones (blood products for a Jehovah’s Witness, chemotherapy, dialysis). Nurse: explore why, make sure the client understands consequences, notify the provider, document the refusal and teaching.</dd>
<dt>AMA</dt><dd>Stay calm and ask why; address fixable reasons (pain, childcare, fear); notify the provider; explain risks; ask the client to sign the AMA form (they may refuse to sign — document that); remove IV catheter safely; provide discharge instructions/prescriptions if the provider orders them. <b>Do not</b> block the door, hide clothes, or restrain a competent client.</dd>
<dt>Exceptions</dt><dd>Clients on an <b>involuntary</b> psychiatric hold, clients who lack decision-making capacity (delirium, intoxication with danger), or those under legal custody follow different rules per law and policy.</dd></dl></div>
<div class="dz"><h4>Restraints: legal rules</h4>
<dl><dt>Last resort</dt><dd>Try least-restrictive alternatives first: reorient, bed/chair alarms, sitter, toileting schedule, treat pain, remove triggers, cover IV sites.</dd>
<dt>Order</dt><dd>Needs a provider order that is time-limited; never a PRN order. In an emergency the nurse may apply restraints and must obtain the order promptly (per policy).</dd>
<dt>Monitoring</dt><dd>Check circulation, skin, and comfort; offer fluids, toileting, ROM per policy (often every 2 hrs; violent/self-destructive restraint has more frequent checks and face-to-face evaluation within 1 hr).</dd>
<dt>Tie</dt><dd>Quick-release knot, to the bed frame (not the side rail), two fingers fit under the device.</dd>
<dt>Seclusion and restraint for behavior</dt><dd>Only for imminent danger to self/others; never for staff convenience or punishment.</dd></dl></div>
<div class="dz"><h4>Advance directives</h4>
<dl><dt>Patient Self-Determination Act</dt><dd>On admission, ask whether the client has an advance directive and give written information on the right to make one.</dd>
<dt>Living will</dt><dd>Written wishes about life-sustaining treatment if the client cannot speak for themselves.</dd>
<dt>Durable power of attorney for health care (health care proxy)</dt><dd>Person chosen to decide when the client cannot; must follow the client’s known wishes, not their own.</dd>
<dt>DNR / DNAR / AND</dt><dd>Provider order: no CPR. It does <b>not</b> mean “do not treat”: pain control, antibiotics, oxygen, nutrition and other care continue as the client wishes.</dd>
<dt>POLST/MOLST</dt><dd>Portable provider orders for seriously ill clients that follow them across settings.</dd>
<dt>Changes</dt><dd>A competent client can change or revoke a directive anytime, even verbally. Notify the provider and document.</dd></dl></div>

<h4>Orders, scope and other legal duties</h4>
<div class="dz"><h4>Orders</h4>
<dl><dt>Verbal and telephone orders</dt><dd>Use only when necessary (emergency, provider can’t enter it). Write it down, <b>read it back</b> and get confirmation; the provider signs within the time set by policy. AP and unlicensed staff cannot take orders.</dd>
<dt>Questionable order</dt><dd>Dose seems unsafe, drug interacts with an allergy, order is unclear → hold, <b>clarify with the prescriber</b>, then use the chain of command if still unresolved. Carrying out an order you know is unsafe makes you liable.</dd>
<dt>Critical lab results</dt><dd>Read back, notify the provider promptly, document time and response.</dd>
<dt>Provider does not respond</dt><dd>Keep trying, then go to the charge nurse/supervisor and chain of command; document each attempt. Waiting silently is negligence.</dd></dl></div>
<div class="dz"><h4>Good Samaritan, abandonment, and licensure</h4>
<dl><dt>Good Samaritan laws</dt><dd>Protect people who give emergency help in good faith, without pay, within their training, outside of work. They do not protect gross negligence. Once you start helping, stay until someone equally or more qualified takes over.</dd>
<dt>Abandonment</dt><dd>Leaving assigned clients without handoff (walking out mid-shift, leaving during a strike without notice).</dd>
<dt>Licensure</dt><dd>Practice only within your state’s scope (or compact license rules). Never practice while impaired.</dd>
<dt>Malpractice insurance</dt><dd>Recommended even with employer coverage.</dd></dl></div>

<h4>Expected vs. intervene-now: legal situations</h4>
<table class="tbl"><tr><th>Situation</th><th>Legally appropriate</th><th>Needs intervention now</th></tr>
<tr><td>Consent</td><td>Client signs before premedication; nurse witnesses</td><td>Client signs after IV opioid; client says “I’m not sure what this is for”</td></tr>
<tr><td>Restraints</td><td>Order in place, checked per policy, quick-release knot to frame</td><td>Restraint tied to side rail; no order; no check in 4 hours</td></tr>
<tr><td>Confidentiality</td><td>Report given privately to the oncoming nurse</td><td>Nurse discussing a client’s HIV status at the nurses’ station where visitors stand</td></tr>
<tr><td>Medications</td><td>Clarifying an unclear order before giving it</td><td>Giving a dose that seems 10 times too high “because it was ordered”</td></tr>
<tr><td>Documentation</td><td>Late entry labeled as late</td><td>Nurse charting vitals that were not taken</td></tr>
<tr><td>Client leaving</td><td>Notify provider, explain risks, ask to sign AMA form</td><td>Security told to stop a competent client at the door</td></tr></table>

<h4>Teaching: which statements show understanding?</h4>
<table class="tbl"><tr><th>Statement by a nurse or client</th><th>Effective or needs more teaching?</th></tr>
<tr><td>New nurse: “I’ll make sure the client signs the consent before I give the preoperative midazolam.”</td><td>Effective</td></tr>
<tr><td>New nurse: “I’ll write in the chart that an incident report was completed.”</td><td>Needs more teaching</td></tr>
<tr><td>Client: “My health care proxy will decide based on what I have told her I want.”</td><td>Effective</td></tr>
<tr><td>Family member: “A DNR means the staff will stop giving Mom her pain medicine.”</td><td>Needs more teaching: DNR = no CPR only</td></tr>
<tr><td>New nurse: “If the client wants to leave, I can hide his clothes until the doctor comes.”</td><td>Needs more teaching: false imprisonment</td></tr>
<tr><td>New nurse: “I’ll report suspected child abuse even though I can’t prove it.”</td><td>Effective</td></tr>
<tr><td>Client: “I can change my living will whenever I want.”</td><td>Effective (while competent)</td></tr></table>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p>A client signed consent for a colectomy. While the nurse completes the pre-op checklist, the client says, “I thought they were just taking a biopsy. Will I have a bag?” <b>What should the nurse do?</b> A) Explain what a colectomy is and how a colostomy works. B) Reassure the client that the surgeon is very skilled. C) Notify the surgeon that the client does not understand the procedure and hold the pre-op medication. D) Send the client to surgery since the form is signed.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> Consent is valid only if informed; the surgeon must re-explain. A substitutes the nurse for the provider’s duty. B is false reassurance. D ignores clear lack of understanding.</span></button>'],
 ['Case 2', '<p><b>SATA — Which actions are breaches of confidentiality? Select all that apply.</b> A) The nurse discusses a client’s test results with the client’s spouse, whom the client listed as authorized. B) The nurse posts a photo of a client’s unusual tattoo on social media with no name. C) The nurse checks the lab results of a neighbor admitted to another unit. D) The nurse gives report at the bedside to the oncoming nurse. E) The nurse tells a caller who says he is the client’s brother that the client is “doing better after surgery” without checking the privacy code. F) The nurse reports a case of active TB to the health department.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B, C, E.</b> B: identifiable image without consent. C: accessing a record without a care need. E: sharing without verification. A is authorized. D is appropriate handoff with the client involved. F is a mandatory public health report.</span></button>'],
 ['Case 3', '<p>An alert, oriented client with pneumonia tells the nurse, “I’m leaving. I have to take care of my dog.” <b>Best first action?</b> A) Call security to keep the client on the unit. B) Ask about the client’s concern and whether someone can care for the dog, and notify the provider. C) Remove the IV and give the client discharge papers. D) Tell the client insurance will not pay if they leave.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Explore and solve the reason, and involve the provider; the client may stay once the problem is solved. A is false imprisonment. C skips the provider and AMA process. D is a coercive and usually untrue statement.</span></button>'],
 ['Case 4', '<p><b>Which statement by a nurse is an example of assault?</b> A) “If you don’t stay in bed, I’ll have to tie your arms down.” B) “I am going to give you your insulin now; is that OK?” C) “You have the right to refuse this medication.” D) “I will ask your provider about another option.”</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: A.</b> A threat that causes fear of unwanted touch = assault (if carried out without an order = battery and false imprisonment). B asks permission, C respects rights, D is advocacy.</span></button>'],
 ['Case 5', '<p>A nurse gave 10 units of regular insulin instead of 1 unit. <b>Put the actions in order.</b> A) Complete an incident report. B) Check the client’s glucose and assess for hypoglycemia. C) Notify the provider. D) Document the dose given, assessment and notification in the medical record.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B, C, D, A.</b> Client safety first, then the provider for orders (e.g., frequent glucose checks, dextrose), then factual charting, then the incident report — which is never mentioned in the chart.</span></button>'],
 ['Case 6', '<p>The nurse finds a client with dementia in a vest restraint tied to the side rail. No order is in the chart. The client is pulling at the vest. <b>Which action first?</b> A) Retie the restraint to the bed frame. B) Remove the restraint, stay with the client, and use alternatives while contacting the provider. C) Document the finding. D) Ask the family to stay with the client tomorrow.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> A restraint without an order is false imprisonment, and tying to a rail risks injury. Remove it, keep the client safe in person, try alternatives, and get an order only if truly needed. A fixes the knot but not the missing order. C and D are later.</span></button>'],
 ['Case 7', '<p>A client with a DNR order develops a fever and a urinary tract infection. The new nurse says, “Since she’s DNR, we don’t need to start the antibiotic.” <b>Best response by the charge nurse?</b> A) “That is correct; DNR means comfort only.” B) “DNR means no CPR if her heart stops. We still give the treatments she wants, including the antibiotic.” C) “Ask the family what they prefer.” D) “Hold it until the provider rounds tomorrow.”</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> DNR is not “do not treat.” A confuses DNR with comfort-only orders. C bypasses the client’s known wishes and the order. D delays ordered care.</span></button>'],
 ['Case 8', '<p>A 15-year-old asks the clinic nurse for chlamydia testing and does not want her parents told. <b>Best response?</b> A) “I need a parent’s signature first.” B) “In this state you can consent to STI testing and treatment yourself; I’ll keep this confidential, with a few safety exceptions I can explain.” C) “I will call your mother after the test.” D) “You are too young to be tested.”</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Most states allow minors to consent to STI care. The nurse should also screen for abuse and explain limits of confidentiality (e.g., abuse reporting). A, C and D create barriers and breach confidentiality.</span></button>']
], 'Ask yourself: which right is protected, and which safeguard is skipped?')}

<div class="trap">Common trap: “Document that the client was difficult and refused care.” Write objective facts and the client’s own words (“Client stated, ‘I do not want the injection.’ Risks explained; provider notified at 1420.”).</div>

${FIG.qc([["Who obtains informed consent?","The provider doing the procedure; the nurse witnesses the signature."],["Consent signed after IV morphine?","Not valid; get it before sedation."],["Client unsure what surgery involves?","Notify the provider; hold pre-op meds."],["Four elements of malpractice?","Duty, breach, causation, harm."],["Threatening to restrain a client?","Assault."],["Giving a med the client refused?","Battery."],["Restraining a competent client who wants to leave?","False imprisonment."],["Mention the incident report in the chart?","No."],["Correct a paper charting error?","Single line, ‘error,’ initials, date."],["Read-back required for?","Verbal and telephone orders and critical results."],["DNR means?","No CPR; other wanted care continues."],["Health care proxy decides based on?","The client’s known wishes."],["Suspect child abuse but no proof?","Report the suspicion."],["Client photo posted without a name?","Still a confidentiality breach."],["Provider not answering about a deteriorating client?","Use the chain of command; document attempts."],["Good Samaritan law covers?","Emergency care in good faith, unpaid, within training."],["Emancipated minor examples?","Married, military, self-supporting, a parent."],["Restraint tied to?","Bed frame with a quick-release knot."]])}
` },

{ id: 'mocd-ethics', cat: 'moc', full: true, title: 'Ethics, advocacy, client rights & organ donation', quiz: /ethic|advocacy|organ donation|client rights|cultural care|culture/i, html: `
<p class="callout">Ethics questions ask: <b>“Whose right or value is at stake, and how does the nurse protect it?”</b> Law tells you what you <b>must</b> do; ethics guides what you <b>should</b> do when good values clash. The NCLEX tests the named principles (autonomy, beneficence, nonmaleficence, justice, fidelity, veracity), the nurse as <b>advocate</b>, client rights, culturally respectful care, and organ donation. The correct answer usually <b>respects the competent client’s choice</b>, tells the truth, keeps the client safe, and uses the proper channel (provider, ethics committee, chain of command) instead of acting alone.</p>

<h4>The concept: values, principles and dilemmas</h4>
<p>An <b>ethical dilemma</b> is a situation in which two good principles point in different directions and no answer satisfies both. Example: a competent client refuses dialysis (autonomy) while the team wants to keep him alive (beneficence). The nurse’s job is not to win the argument but to make sure the client has accurate information, is free from pressure, and that the decision process is fair.</p>
<p>The <b>ANA Code of Ethics</b> states the nurse’s primary commitment is to the <b>client</b> (individual, family, group or community). That is why, on the exam, the nurse sides with the client’s informed wishes over the family’s, the provider’s or the nurse’s own opinion.</p>

<h4>Ethical principles</h4>
<table class="tbl"><tr><th>Principle</th><th>Meaning</th><th>Nurse in action</th><th>Violation</th></tr>
<tr><td><b>Autonomy</b></td><td>Right to make one’s own decisions</td><td>Supporting a competent client who refuses chemotherapy</td><td>Pressuring a client to accept surgery; deciding for them</td></tr>
<tr><td><b>Beneficence</b></td><td>Do good, act in the client’s best interest</td><td>Advocating for better pain control</td><td>Ignoring a client’s request for help</td></tr>
<tr><td><b>Nonmaleficence</b></td><td>Do no harm; avoid unnecessary risk</td><td>Questioning an unsafe dose; reporting an impaired colleague</td><td>Giving a drug you know is wrong because it was ordered</td></tr>
<tr><td><b>Justice</b></td><td>Fairness; distribute care and resources by need</td><td>Triage by acuity, not insurance, status or likability</td><td>Giving a VIP faster care than a sicker client</td></tr>
<tr><td><b>Fidelity</b></td><td>Keep promises; be faithful to commitments</td><td>Returning in 30 minutes as promised</td><td>Promising to come back and not doing it</td></tr>
<tr><td><b>Veracity</b></td><td>Tell the truth</td><td>Answering honestly; disclosing errors</td><td>Deceptive placebo; lying about a diagnosis</td></tr>
<tr><td><b>Accountability</b></td><td>Accept responsibility for actions</td><td>Reporting your own medication error</td><td>Hiding an error</td></tr>
<tr><td><b>Respect for persons / dignity</b></td><td>Treat every person with worth</td><td>Covering the client during care; using preferred name and pronouns</td><td>Joking about a client within earshot</td></tr></table>
<div class="memo"><b>“A Bee Never Just Feels Very Angry”</b>: <b>A</b>utonomy, <b>B</b>eneficence, <b>N</b>onmaleficence, <b>J</b>ustice, <b>F</b>idelity, <b>V</b>eracity, <b>A</b>ccountability.</div>
<div class="dz"><h4>Paternalism, utilitarianism and other terms</h4>
<dl><dt>Paternalism</dt><dd>Making decisions for the client “for their own good” — overrides autonomy. Example: withholding a cancer diagnosis because the family asked.</dd>
<dt>Utilitarianism</dt><dd>The greatest good for the greatest number — used in disaster triage and resource allocation.</dd>
<dt>Deontology</dt><dd>Duty-based: some actions are right or wrong no matter the outcome (always tell the truth).</dd>
<dt>Moral distress</dt><dd>The nurse knows the right action but feels blocked from doing it (e.g., continued aggressive care the nurse feels is futile). Healthy responses: talk with the team, ethics consult, employee support; not quitting mid-shift or refusing care.</dd>
<dt>Double effect</dt><dd>An action meant to do good (relieve pain in a dying client with opioids) is ethical even if a foreseen but unintended effect occurs (slower breathing), as long as the intent is comfort and the dose is titrated to symptoms.</dd></dl></div>

<h4>Solving an ethical dilemma</h4>
<div class="flow"><div><b>1. Gather facts</b>Medical facts, client’s wishes, capacity, advance directive.</div><div><b>2. Identify the conflict</b>Which principles clash? Who are the stakeholders?</div><div><b>3. List options</b>And the likely result of each.</div><div><b>4. Consult</b>Provider, team, <b>ethics committee</b>, chaplain, social work.</div><div><b>5. Decide and act</b>Choose the option that best respects the client.</div><div><b>6. Evaluate</b>Did it honor the client’s values?</div></div>
<div class="dz"><h4>Classic dilemmas and the nurse’s best answer</h4>
<dl><dt>Family wants a diagnosis withheld</dt><dd>A competent adult has the right to know. Explore the family’s worry (often cultural or protective), involve the provider, and <b>ask the client</b> how much they want to know and who should receive information. Some clients choose to let family hear the news — that is also autonomy.</dd>
<dt>Client refuses a life-saving treatment</dt><dd>Check capacity and understanding, explore reasons, correct misinformation, make sure alternatives were offered, notify the provider, document. Then respect the decision.</dd>
<dt>Family disagrees with the proxy or the advance directive</dt><dd>The client’s documented wishes and legal proxy guide care. Offer a family meeting, chaplain, ethics consult.</dd>
<dt>Futile care</dt><dd>Team, family and ethics committee discuss goals of care; palliative care consult; the nurse supports and advocates for comfort.</dd>
<dt>Conscientious objection</dt><dd>A nurse may decline to take part in a procedure that conflicts with deeply held beliefs (per policy and law), but must tell the supervisor <b>in advance</b>, make sure another nurse takes over, and never abandon a client in an emergency or refuse basic care because of who the client is.</dd>
<dt>Limited resources</dt><dd>Justice: allocate by need and likely benefit, using transparent criteria.</dd></dl></div>

<h4>Advocacy and the chain of command</h4>
<p>An advocate speaks up for the client’s wishes, rights and safety — especially when the client cannot. Advocacy can mean questioning an order, asking the provider to re-explain a procedure, getting an interpreter, requesting a palliative consult, or protecting a vulnerable client from abuse.</p>
<div class="flow"><div><b>1. Directly</b>Talk to the person involved (provider, colleague).</div><div><b>2. Charge nurse</b>If unresolved or unsafe.</div><div><b>3. Nurse manager / house supervisor</b></div><div><b>4. Director of nursing / medical director / chief of staff</b></div><div><b>5. Ethics committee, risk management, outside agencies</b>As appropriate.</div></div>
<div class="trap">Common trap: going straight to the director of nursing or the board of nursing. Start at the lowest level that can solve the problem, unless a client is in danger right now.</div>
<div class="trap">Common trap: the nurse “convinces” the client to accept treatment. Advocacy is helping the client make an <b>informed</b> choice and then <b>supporting</b> it — not changing it to what the nurse or family prefers.</div>

<h4>Client rights</h4>
<div class="dz"><h4>Rights every client has</h4>
<ul><li>Considerate, respectful care free from discrimination (race, religion, gender identity, sexual orientation, disability, ability to pay)</li>
<li>Information about diagnosis, treatment and prognosis in understandable terms, with an interpreter if needed</li>
<li>Informed consent and the right to refuse treatment or research participation</li>
<li>Privacy and confidentiality; access to their own records</li>
<li>Advance directives and having them honored</li>
<li>Pain management</li>
<li>Freedom from unnecessary restraints and seclusion</li>
<li>Knowing the names and roles of caregivers; a second opinion</li>
<li>Filing a complaint/grievance without retaliation</li>
<li>Psychiatric clients keep their civil rights (vote, send mail, see a lawyer, refuse treatment unless legally ordered)</li></ul></div>
<div class="dz"><h4>Capacity vs. competence</h4>
<dl><dt>Capacity</dt><dd>Clinical judgment (by the provider) that the client can understand information, appreciate consequences, reason, and communicate a choice — for <b>this</b> decision, at <b>this</b> time. It can fluctuate (delirium, sedation).</dd>
<dt>Competence</dt><dd>A legal determination made by a court.</dd>
<dt>Nurse’s role</dt><dd>Report signs that the client may lack capacity (confusion, intoxication, unable to repeat information); do not decide this alone. Age, a psychiatric diagnosis, or a “bad” choice alone does not mean a client lacks capacity.</dd></dl></div>

<h4>Expected vs. needs intervention: ethics at the bedside</h4>
<table class="tbl"><tr><th>Situation</th><th>Ethical (expected)</th><th>Needs intervention</th></tr>
<tr><td>Refusal</td><td>Nurse explores the refusal, informs the provider, documents</td><td>Nurse hides the medication in applesauce for a competent client</td></tr>
<tr><td>Truth-telling</td><td>Nurse says, “I don’t know, but I’ll find out and come back by 1500.”</td><td>Nurse says, “Everything will be fine,” when results are not back</td></tr>
<tr><td>Fairness</td><td>Clients seen in order of acuity</td><td>Nurse delays care for a client with a substance use disorder because of personal bias</td></tr>
<tr><td>Promises</td><td>Nurse returns at the time promised</td><td>Nurse promises to keep a suicide plan secret</td></tr>
<tr><td>Dignity</td><td>Door closed, client covered during care</td><td>Staff discuss a client’s weight in front of other clients</td></tr>
<tr><td>Culture</td><td>Nurse asks about preferences and uses a professional interpreter</td><td>A client’s 12-year-old child interprets a cancer diagnosis</td></tr></table>
<div class="trap">Common trap: promising to keep a secret. Confidentiality has limits: threats to self or others and abuse must be shared with the team. The nurse should say, “I can’t keep that secret if your safety is at risk.”</div>

<h4>Culturally respectful care</h4>
<div class="dz"><h4>How to assess culture without stereotyping</h4>
<dl><dt>Ask, don’t assume</dt><dd>“What do you call your problem? What do you think caused it? What treatment do you hope for? Who helps you make health decisions? Are there foods, practices or prayers that are important while you’re here?”</dd>
<dt>Decision-making</dt><dd>Some clients prefer family-centered decisions. Respect it when the client chooses it — the client may delegate decisions to family.</dd>
<dt>Communication</dt><dd>Eye contact, touch, personal space and silence have different meanings. Follow the client’s lead.</dd>
<dt>Modesty and gender</dt><dd>Offer a caregiver of the same gender when possible.</dd>
<dt>Diet and religion</dt><dd>Kosher, halal, vegetarian, fasting (e.g., Ramadan — discuss medication timing with provider/pharmacist), refusal of blood products (Jehovah’s Witnesses — ask which products/alternatives are acceptable).</dd>
<dt>Traditional and complementary practices</dt><dd>Ask about herbs, healers and remedies; allow harmless practices (amulets, prayer); check for drug interactions (e.g., St. John’s wort, ginkgo with anticoagulants).</dd>
<dt>Death and dying</dt><dd>Ask about rituals, who should be present, care of the body. Some families want to wash the body or keep it untouched.</dd></dl></div>
<div class="dz"><h4>Interpreters</h4>
<dl><dt>Use</dt><dd>A trained medical interpreter (in person, phone or video) for consent, assessments, teaching and bad news. Federal law requires language access in facilities receiving federal funds.</dd>
<dt>Avoid</dt><dd>Family members (especially children), bilingual staff who are not trained interpreters, or guessing with gestures.</dd>
<dt>Technique</dt><dd>Speak to and look at the <b>client</b>, not the interpreter; use short sentences; pause; check understanding with teach-back.</dd>
<dt>Deaf clients</dt><dd>Certified sign language interpreter (in person or video). Lip reading is not reliable for health information.</dd></dl></div>

<h4>Organ and tissue donation</h4>
<div class="dz"><h4>How donation works</h4>
<dl><dt>Required referral</dt><dd>Hospitals must notify the <b>organ procurement organization (OPO)</b> of every death and imminent death. The OPO decides suitability.</dd>
<dt>Who asks the family</dt><dd>A <b>trained requester</b> (usually OPO staff), working with the team — not the bedside nurse on their own, and the discussion is separate from the death announcement when possible.</dd>
<dt>First-person authorization</dt><dd>A donor registry entry or driver’s license designation is legal consent in most states; the family is informed, not asked to approve.</dd>
<dt>Brain death</dt><dd>Irreversible loss of all brain function, including the brainstem, determined by a provider following hospital criteria. The client is legally dead. Ventilator and medications continue only to keep organs perfused until recovery.</dd>
<dt>Donation after circulatory death</dt><dd>Life support is withdrawn per family/client wishes; donation occurs after death by cardiac criteria.</dd>
<dt>Facts for families</dt><dd>No cost to the donor family; an open-casket funeral is usually still possible; most major religions support donation; donation does not change the quality of care before death.</dd>
<dt>Living donors</dt><dd>Kidney, part of liver: must be voluntary, without payment; full evaluation and informed consent.</dd>
<dt>Nursing care of the potential donor</dt><dd>Maintain perfusion and oxygenation (BP, fluids, temperature, glucose) per protocol; support the family; give clear, consistent explanations (“brain death is death”).</dd></dl></div>
<div class="trap">Common trap: telling the family their loved one is “on life support” after brain death. This sounds like the person might recover. Say gently that the person has died, and that the machines keep the organs working.</div>

<h4>Teaching and evaluation: statements to judge</h4>
<table class="tbl"><tr><th>Statement</th><th>Effective or needs more teaching?</th></tr>
<tr><td>New nurse: “Because she is competent, her decision to stop dialysis must be respected after we make sure she understands the outcome.”</td><td>Effective</td></tr>
<tr><td>New nurse: “His son can interpret since he speaks both languages well.”</td><td>Needs more teaching</td></tr>
<tr><td>Family: “If we donate his organs, we can still have an open-casket funeral.”</td><td>Effective (usually true)</td></tr>
<tr><td>Family: “He’s brain dead but might wake up if we wait.”</td><td>Needs more teaching (offer support and clear explanation)</td></tr>
<tr><td>New nurse: “I won’t care for that client because I don’t approve of his lifestyle.”</td><td>Needs more teaching: discrimination; conscientious objection is about procedures, not people</td></tr>
<tr><td>Client: “I’d like my daughter to make decisions and hear the results first.”</td><td>Acceptable: autonomy includes choosing to delegate</td></tr></table>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p>An alert 84-year-old with a new cancer diagnosis declines surgery. Her daughter asks the nurse to “talk some sense into her.” <b>Best response?</b> A) “I’ll explain why surgery is her best option.” B) “Your mother has the right to decide. Let’s make sure she has all the information and talk about her reasons together, if she agrees.” C) “I’ll ask the provider to get a psychiatric consult.” D) “You can sign the consent as her next of kin.”</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Autonomy, with support for an informed decision. A is paternalism. C implies a refusal means incapacity — age and disagreement are not evidence. D is wrong: a competent client signs for herself.</span></button>'],
 ['Case 2', '<p>A nurse promised a client to return in 15 minutes to help with a walk but was pulled into another task. <b>Which principle is at risk, and what should the nurse do?</b></p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Fidelity.</b> Ask a colleague to tell the client about the delay and give a realistic time, or arrange someone else to help. Keeping (or honestly updating) promises builds trust.</span></button>'],
 ['Case 3', '<p><b>SATA — Which actions show the nurse acting as a client advocate? Select all that apply.</b> A) Requesting a palliative care consult for a client with uncontrolled pain at end of life. B) Calling the provider when a client says he does not understand the procedure. C) Persuading a client to take a medication he refused. D) Arranging a video interpreter before discharge teaching. E) Telling the family the client’s diagnosis before the client knows, at the family’s request. F) Questioning an opioid dose that seems too high.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: A, B, D, F.</b> Each protects comfort, informed consent, understanding or safety. C overrides autonomy. E breaches confidentiality and autonomy.</span></button>'],
 ['Case 4', '<p>During triage, a city council member asks to be seen before others in the waiting room. Her complaint is a sprained ankle. A client with chest pain arrived after her. <b>Which principle guides the nurse?</b></p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: Justice.</b> Resources go by clinical need. The chest-pain client is seen first; the council member is triaged like everyone else.</span></button>'],
 ['Case 5', '<p>A client who is a Jehovah’s Witness has Hgb 6.8 g/dL and declines a blood transfusion. <b>Best nursing action?</b> A) Ask the family to override the decision. B) Explore which treatments the client will accept (e.g., iron, erythropoietin, volume expanders, cell salvage per beliefs), notify the provider, and document the informed refusal. C) Give the blood if the client becomes unconscious. D) Tell the client the refusal is unreasonable.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Respect autonomy and look for acceptable alternatives. A and C violate a known, competent refusal (C = battery). D is judgmental.</span></button>'],
 ['Case 6', '<p>A client was declared brain dead. The OPO has been notified. The mother asks the nurse, “Why is his chest still moving if he’s dead?” <b>Best reply?</b> A) “He might still be able to hear you.” B) “The ventilator is moving air into his lungs and keeping his organs supplied with oxygen; his brain has stopped working completely, and that means he has died.” C) “Don’t worry, he’s comfortable.” D) “Ask the doctor.”</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Honest, clear, compassionate (veracity). A gives false hope. C avoids the question. D passes off a question the nurse can answer.</span></button>'],
 ['Case 7', '<p>A nurse finds that a colleague documented giving a scheduled antibiotic that is still in the medication drawer. <b>Best first action?</b> A) Ignore it to avoid conflict. B) Give the antibiotic now (if still appropriate per policy), assess the client, and talk with the colleague; report through the proper channel. C) Post about it in a staff group chat. D) Change the colleague’s documentation.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Client safety, accountability and honest records. A risks harm. C is unprofessional. D is falsification.</span></button>']
], 'Name the principle in each case before reading the answer.')}

${FIG.qc([["Competent client refuses treatment: principle?","Autonomy."],["Do good?","Beneficence."],["Do no harm?","Nonmaleficence."],["Fair distribution by need?","Justice."],["Keeping promises?","Fidelity."],["Telling the truth?","Veracity."],["Deciding for a client ‘for their own good’?","Paternalism (violates autonomy)."],["Who resolves complex ethical dilemmas?","The team, with an ethics committee consult."],["Family asks to hide a diagnosis?","Ask the competent client what they want to know."],["Unresolved safety concern after talking to charge nurse?","Go up the chain of command."],["Who interprets for health information?","A trained medical interpreter, not family."],["Who asks families about organ donation?","A trained requester / OPO staff."],["Hospitals must notify whom of deaths?","The organ procurement organization."],["Brain death means?","Legal death; ventilator only keeps organs perfused."],["Can a nurse refuse to care for a client because of lifestyle?","No: that is discrimination."],["Conscientious objection requires?","Notify supervisor in advance; never abandon a client."],["Promise to keep a suicide plan secret?","No: safety overrides confidentiality."],["Older age = lacks capacity?","No; capacity is decision-specific."]])}
` },

{ id: 'mocd-collab', cat: 'moc', full: true, title: 'Communication, collaboration, handoff, referrals & discharge planning', quiz: /SBAR|handoff|collaboration|interprofessional|conflict|referral|case management|continuity|discharge planning|utilization|early discharge|reporting/i, html: `
<p class="callout">Most harm in hospitals involves a <b>communication failure</b>: a change not reported, a detail lost at handoff, a referral never made. The NCLEX tests whether you can <b>report clearly (SBAR)</b>, <b>give and receive handoff</b>, choose the <b>right team member</b> for a problem (PT vs. OT vs. speech vs. social work vs. case manager), <b>plan discharge from admission</b>, and <b>resolve conflict</b> professionally. The right answer usually gets the right information to the right person at the right time, with the client’s safety at the center.</p>

<h4>The concept: why structured communication works</h4>
<p>Under stress, people tell stories in the order they happened and leave out the key point. Structured tools (SBAR, I-PASS, read-back) force the speaker to lead with the <b>problem</b> and finish with a <b>clear request</b>, and force the listener to confirm what they heard. That is why the NCLEX rewards structure, read-back, and face-to-face handoff with time for questions.</p>

<h4>SBAR: reporting to a provider or rapid response team</h4>
<div class="dz"><h4>SBAR with an example</h4>
<dl><dt>Before calling</dt><dd>Assess the client yourself; have vitals, trends, recent labs, current meds and allergies, I&amp;O, code status and the chart open.</dd>
<dt>S: Situation</dt><dd>“This is Ana, RN on 4 West, calling about Mr. Lee in room 12. He is short of breath, SpO2 86% on 2 L.”</dd>
<dt>B: Background</dt><dd>“He is 68, admitted yesterday with pneumonia, history of heart failure. He received 2 L of IV fluid overnight.”</dd>
<dt>A: Assessment</dt><dd>“RR 30, crackles to mid-lung both sides, HR 118, BP 150/90, new 3+ ankle edema. I think he is fluid overloaded.”</dd>
<dt>R: Recommendation / request</dt><dd>“I’d like you to see him now. Do you want IV furosemide and a chest x-ray? Should I increase his oxygen?” Then <b>read back</b> any orders and document the call: time, who, what was reported, orders.</dd></dl></div>
<div class="trap">Common trap: opening the call with a long history (“He came in three days ago, and his wife says…”). Lead with the <b>situation</b>: who you are, which client, what the problem is now.</div>
<div class="dz"><h4>Critical results and escalation</h4>
<dl><dt>Critical lab value</dt><dd>Lab calls the nurse → write it down and <b>read it back</b> → assess the client → notify the provider within the time set by policy (often 30–60 min) → document.</dd>
<dt>No response or unsafe plan</dt><dd>Call again; if still unresolved, go to the charge nurse/house supervisor and the chain of command. Document each attempt.</dd>
<dt>Rapid response</dt><dd>Call when the client meets criteria (acute change in mental status, SBP under 90, RR under 8 or over 28, SpO2 under 90% on oxygen, staff worry). You do not need the provider’s permission.</dd>
<dt>CUS / two-challenge rule</dt><dd>“I am <b>C</b>oncerned, I am <b>U</b>ncomfortable, this is a <b>S</b>afety issue.” State a concern at least twice; if ignored, escalate.</dd></dl></div>

<h4>Handoff report</h4>
<div class="vs"><div><b>Good handoff</b><ul><li>Face-to-face, ideally <b>at the bedside</b> with the client participating</li><li>Structured (SBAR, I-PASS)</li><li>Focus on changes, trends, pending results, due meds, lines/drains, safety risks (falls, isolation, suicide risk, allergies, code status)</li><li>Time for questions; receiver summarizes back</li><li>Check pumps, lines and the client together</li></ul></div><div><b>Poor handoff</b><ul><li>Rushed, in the hallway, with interruptions</li><li>Personal opinions (“she’s a difficult client”)</li><li>Reading the whole chart aloud</li><li>Leaving out pending labs or a recent change</li><li>Taped report with no chance to ask questions</li></ul></div></div>
<div class="dz"><h4>I-PASS</h4>
<dl><dt>I</dt><dd><b>Illness severity</b>: stable, “watcher,” unstable.</dd>
<dt>P</dt><dd><b>Patient summary</b>: diagnosis, events, assessment, plan.</dd>
<dt>A</dt><dd><b>Action list</b>: what needs doing, by when.</dd>
<dt>S</dt><dd><b>Situation awareness and contingency</b>: “If his pressure drops below 90, give the bolus and call.”</dd>
<dt>S</dt><dd><b>Synthesis by receiver</b>: the receiving nurse summarizes and asks questions.</dd></dl></div>
<div class="dz"><h4>Transfers between units and facilities</h4>
<dl><dt>Steps</dt><dd>Report to the receiving nurse <b>before</b> the client moves; send the record, medication administration record and belongings; reconcile medications; arrange the right level of transport (a nurse travels with an unstable client); tell the family.</dd>
<dt>Medication reconciliation</dt><dd>Compare home meds with current orders at <b>every</b> transition: admission, transfer, discharge. Clarify omissions and duplications with the provider.</dd></dl></div>

<h4>The interprofessional team: who solves which problem</h4>
<table class="tbl"><tr><th>Problem</th><th>Refer to</th><th>Example</th></tr>
<tr><td>Walking, transfers, strength, gait, crutches/walker</td><td><b>Physical therapist (PT)</b></td><td>Client after hip replacement learning to use a walker</td></tr>
<tr><td>Dressing, bathing, cooking, fine motor, adaptive devices, home safety set-up</td><td><b>Occupational therapist (OT)</b></td><td>Client after stroke needs a long-handled sponge and button hook</td></tr>
<tr><td>Swallowing, speech, aphasia, cognitive-communication</td><td><b>Speech-language pathologist (SLP)</b></td><td>Client who coughs while drinking after a stroke</td></tr>
<tr><td>Nutrition, calorie counts, tube-feeding formula, special diets</td><td><b>Registered dietitian</b></td><td>Client with a pressure injury and low albumin</td></tr>
<tr><td>Breathing treatments, ventilator, oxygen, airway clearance</td><td><b>Respiratory therapist</b></td><td>Client on BiPAP or needing chest physiotherapy</td></tr>
<tr><td>Money, insurance, housing, transport, abuse, counseling, placement, advance directive help</td><td><b>Social worker</b></td><td>Client cannot afford medications; suspected elder abuse</td></tr>
<tr><td>Coordinating care across settings, discharge level, insurance approval, length of stay</td><td><b>Case manager</b></td><td>Client needs home health and equipment arranged</td></tr>
<tr><td>Drug interactions, dosing, renal adjustments, IV compatibility</td><td><b>Pharmacist</b></td><td>Two IV drugs that may be incompatible</td></tr>
<tr><td>Spiritual distress, end-of-life rituals</td><td><b>Chaplain</b></td><td>Client asks, “Why is God punishing me?”</td></tr>
<tr><td>Symptom management in serious illness at any stage</td><td><b>Palliative care</b></td><td>Uncontrolled pain and dyspnea in advanced heart failure</td></tr>
<tr><td>Prognosis about 6 months or less, comfort-focused</td><td><b>Hospice</b></td><td>Client stops curative cancer treatment</td></tr></table>
<div class="memo"><b>PT = legs, OT = hands and home, SLP = mouth</b> (talk and swallow), <b>SW = money and safety</b>, <b>CM = connects the dots</b>.</div>
<div class="trap">Common trap: referring a client who can’t afford medications to the pharmacist or the provider. Financial and insurance barriers go to the <b>social worker</b> (or case manager).</div>

<h4>Case management and utilization review</h4>
<div class="dz"><h4>Key terms</h4>
<dl><dt>Case management</dt><dd>A collaborative process to coordinate care for high-cost, high-risk or complex clients across the continuum; goals: quality outcomes, avoiding readmission, efficient use of resources.</dd>
<dt>Utilization review</dt><dd>Checks that admissions, tests, length of stay and level of care are necessary and appropriate (often for insurers).</dd>
<dt>Critical pathway / clinical pathway</dt><dd>A timeline of expected care and outcomes for a common diagnosis. A <b>variance</b> is a deviation (e.g., client not walking on post-op day 1 as expected) → nurse investigates and reports.</dd>
<dt>Continuity of care</dt><dd>Smooth handoffs between settings so nothing is lost: discharge summaries, follow-up appointments, home health referrals.</dd></dl></div>

<h4>Discharge planning</h4>
<div class="flow"><div><b>1. Start on admission</b>Screen for discharge needs on day one.</div><div><b>2. Assess</b>Home, support, ADLs, finances, transport, literacy, equipment.</div><div><b>3. Refer</b>PT/OT, SW, case manager, home health, DME.</div><div><b>4. Teach</b>Meds, warning signs, follow-up, diet/activity; teach-back.</div><div><b>5. Reconcile and hand off</b>Med list, appointments, summary to next provider.</div></div>
<table class="tbl"><tr><th>Level of care</th><th>Who it fits</th></tr>
<tr><td><b>Acute inpatient rehabilitation</b></td><td>Can tolerate about 3 hrs of therapy a day, 5 days a week; expected to improve (e.g., stroke, spinal cord injury)</td></tr>
<tr><td><b>Skilled nursing facility (SNF)</b></td><td>Needs daily skilled nursing or therapy but can’t tolerate intensive rehab (IV antibiotics, complex wounds)</td></tr>
<tr><td><b>Home health</b></td><td>Homebound; needs intermittent skilled care (wound care, injections, teaching, PT) — not 24-hr care</td></tr>
<tr><td><b>Assisted living</b></td><td>Needs help with some ADLs and meds, not skilled nursing</td></tr>
<tr><td><b>Long-term care</b></td><td>Needs 24-hr custodial care permanently</td></tr>
<tr><td><b>Hospice</b></td><td>Life expectancy about 6 months or less; comfort goals (home or facility)</td></tr>
<tr><td><b>Adult day care / respite</b></td><td>Caregiver support; supervision during the day</td></tr></table>
<div class="dz"><h4>Expected vs. report-now before discharge</h4>
<table class="tbl"><tr><th>Finding on the day of discharge</th><th>Expected / OK to go</th><th>Report now (may delay discharge)</th></tr>
<tr><td>Vital signs</td><td>Stable, afebrile</td><td>New fever, new tachycardia, low SpO2</td></tr>
<tr><td>Pain</td><td>Controlled with oral meds</td><td>Needs IV opioids; new severe pain</td></tr>
<tr><td>Nutrition/elimination</td><td>Tolerating diet; voiding</td><td>Vomiting; no bowel function after abdominal surgery; urinary retention</td></tr>
<tr><td>Mobility/safety</td><td>Safe with device as taught</td><td>Unsafe on stairs at home, no one to help</td></tr>
<tr><td>Teaching</td><td>Correct teach-back, return demonstration</td><td>Cannot state warning signs or draw up insulin correctly</td></tr>
<tr><td>Resources</td><td>Meds obtained, ride home, follow-up booked</td><td>Cannot afford meds; no transport; homeless</td></tr></table></div>

<h4>Conflict and professional communication</h4>
<div class="dz"><h4>Resolving conflict</h4>
<dl><dt>Approach</dt><dd>Address it early, privately and directly with the person; use “I” statements (“I’m worried when the vitals aren’t recorded because I can’t see trends”); focus on the client and the issue, not personality; look for a shared goal; escalate through the chain of command if it is unsafe or unresolved.</dd>
<dt>Styles</dt><dd><b>Collaborating</b> (win-win; best for important issues), compromising (both give a little), accommodating (one side gives in), avoiding (useful only for trivial issues or cooling off), competing (needed only in an emergency).</dd>
<dt>Disruptive or abusive behavior</dt><dd>Stay calm and professional, redirect to the client’s needs, remove yourself if unsafe, report per policy. Bullying and lateral violence are reportable.</dd>
<dt>Client or family complaint</dt><dd>Listen, acknowledge feelings, avoid defensiveness, fix what you can, involve the charge nurse or patient relations.</dd></dl></div>
<div class="trap">Common trap: complaining to the nurse manager about a coworker before talking to the coworker. Unless there is a safety emergency or misconduct (impairment, abuse), the first step is a <b>private, direct</b> conversation.</div>

<h4>Teaching and evaluation: is the communication working?</h4>
<table class="tbl"><tr><th>Statement</th><th>Effective or needs more teaching?</th></tr>
<tr><td>New nurse: “Before I call the provider, I’ll assess the client and have the latest vitals and labs ready.”</td><td>Effective</td></tr>
<tr><td>New nurse: “I’ll start discharge planning the day before she goes home.”</td><td>Needs more teaching: start on admission</td></tr>
<tr><td>New nurse: “I’ll ask the speech therapist to evaluate his swallowing before he eats.”</td><td>Effective</td></tr>
<tr><td>New nurse: “I’ll refer her to physical therapy to learn to button her shirt with one hand.”</td><td>Needs more teaching: that’s OT</td></tr>
<tr><td>Receiving nurse: “So the potassium is pending, the next antibiotic is due at 1400, and he’s a high fall risk. Anything else?”</td><td>Effective (synthesis/read-back)</td></tr>
<tr><td>New nurse: “I’ll leave a voicemail for the provider and check back tomorrow about the SpO2 of 85%.”</td><td>Needs more teaching: escalate now</td></tr></table>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p>A nurse is about to call the provider about a post-op client with a BP of 84/50. <b>Which statement should the nurse say first?</b> A) “He had a bowel resection yesterday and has a history of hypertension.” B) “This is Jo, RN on 5 East, calling about Mr. Diaz in 510. His BP dropped to 84/50 and his HR is 122.” C) “Could you order a fluid bolus?” D) “His Hgb this morning was 10.1.”</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B</b> (Situation). A is Background, D is Assessment data, C is the Recommendation — all needed, in that order after B.</span></button>'],
 ['Case 2', '<p><b>Which referral is most appropriate?</b> A client with a recent stroke has right-sided weakness, coughs when drinking thin liquids, and lives alone. A) Dietitian for a high-protein diet. B) Speech-language pathologist for a swallow evaluation. C) Social worker for home care. D) Physical therapist for gait training.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B</b> first — coughing with liquids signals aspiration risk, an immediate safety issue. C and D will be needed for discharge; A after the safe diet texture is known.</span></button>'],
 ['Case 3', '<p><b>SATA — Which elements belong in a safe bedside handoff? Select all that apply.</b> A) Code status. B) The off-going nurse’s opinion that the family is annoying. C) Pending lab results. D) Fall risk and safety measures in place. E) Times of the next due medications. F) Checking the IV pump settings together.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: A, C, D, E, F.</b> B is a personal judgment that adds bias and can be overheard by the client; it has no place in handoff.</span></button>'],
 ['Case 4', '<p>A client after a hip fracture repair tolerates only about 30 minutes of therapy before becoming exhausted, needs daily wound care, and lives alone. <b>Most appropriate discharge setting?</b> A) Home with outpatient PT. B) Acute inpatient rehabilitation. C) Skilled nursing facility. D) Long-term care.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> Daily skilled care with lower-intensity therapy. B requires tolerance of about 3 hrs/day. A is unsafe (lives alone, needs daily care). D is for permanent custodial needs.</span></button>'],
 ['Case 5', '<p>A nurse has asked the provider twice to evaluate a client whose urine output has been 15 mL/hr for 3 hours. The provider says, “It’ll pick up.” <b>Next action?</b> A) Document and recheck in 4 hours. B) Notify the charge nurse/house supervisor and follow the chain of command. C) Give a fluid bolus without an order. D) Call the client’s family.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Oliguria under 30 mL/hr is unsafe; the concern was raised twice — escalate. A delays care. C is outside scope. D does not solve the clinical problem.</span></button>'],
 ['Case 6', '<p>Two nurses argue loudly at the station about who should take a new admission. <b>Best action by the charge nurse?</b> A) Assign the admission to herself to end the argument. B) Ask both nurses to step into a private room and discuss workload, then decide based on acuity. C) Report both to the manager. D) Ignore it; they will work it out.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Private, direct, focused on client needs and fair assignment. A avoids the issue. C skips direct resolution. D lets conflict affect care and is overheard by clients.</span></button>'],
 ['Case 7', '<p>On the day of discharge, a client with new heart failure says, “I can’t afford all these pills, so I’ll just take the water pill when my feet swell.” <b>Best action?</b> A) Tell the client the medications are necessary. B) Refer to the social worker/case manager for medication assistance and notify the provider; re-teach the purpose of each med. C) Cancel the discharge. D) Ask the pharmacist to give samples.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Fix the barrier (cost) and the misunderstanding. A lectures without solving cost. C is not the nurse’s decision alone. D is not the usual pathway and does not provide ongoing access.</span></button>']
], 'Name the tool or team member that solves each problem.')}

${FIG.qc([["SBAR stands for?","Situation, Background, Assessment, Recommendation."],["First thing said in SBAR?","Who you are, which client, the current problem."],["After receiving a phone order?","Write it down and read it back."],["Best handoff location?","Bedside, with the client involved."],["I-PASS last step?","Synthesis by the receiver."],["When does discharge planning start?","On admission."],["Who evaluates swallowing?","Speech-language pathologist."],["Who teaches walker use?","Physical therapist."],["Who provides adaptive ADL equipment?","Occupational therapist."],["Client can’t afford meds: refer to?","Social worker / case manager."],["Can tolerate 3 hrs therapy/day?","Acute inpatient rehab."],["Homebound, needs intermittent skilled care?","Home health."],["Med reconciliation happens when?","Admission, transfer and discharge."],["Provider dismisses a safety concern twice?","Chain of command."],["First step in conflict with a coworker?","Private, direct conversation with ‘I’ statements."],["Clinical pathway variance means?","Client is off the expected timeline: investigate and report."],["Need permission to call rapid response?","No."]])}
` },

{ id: 'mocd-teaching', cat: 'moc', full: true, title: 'Client teaching, health literacy & learning principles', quiz: /teaching|health literacy|interpreters|hearing loss|learning/i, html: `
<p class="callout">Teaching is an <b>RN responsibility</b> that cannot be delegated (the LPN may reinforce). On the NCLEX, teaching items come in two forms: <b>how to teach</b> (assess readiness first, choose the right method, adapt to literacy, language, age and senses) and <b>how to evaluate</b> (“Which statement shows the teaching was effective?” / “Which statement indicates a need for further teaching?”). Evaluating outcomes is a weak area for many test takers, so this lesson spends extra time on reading client statements.</p>

<h4>The concept: why people learn (or don’t)</h4>
<p>Adults learn when the information is <b>relevant now</b>, builds on what they already know, and arrives when their body and mind are ready. A client in pain, short of breath, very anxious, or in denial cannot take in new information — the brain is busy with survival. That is why the NCLEX puts physical needs first and teaching later, and why your first teaching step is always <b>assessment</b>.</p>
<div class="flow"><div><b>1. Assess</b>Readiness, what they know, barriers, preferences.</div><div><b>2. Plan</b>Measurable outcome: “Client will demonstrate…”</div><div><b>3. Implement</b>Right method for the domain; plain language.</div><div><b>4. Evaluate</b>Teach-back, return demonstration, behavior change.</div><div><b>5. Re-teach</b>Different approach if needed; document.</div></div>

<h4>Assess before teaching</h4>
<div class="dz"><h4>Readiness and ability</h4>
<dl><dt>Physical readiness</dt><dd>Pain controlled, rested, not nauseated, not just sedated, oxygenation adequate. Reschedule teaching when the client is uncomfortable.</dd>
<dt>Emotional readiness</dt><dd><b>Mild anxiety</b> helps focus; moderate-to-severe anxiety, anger or denial blocks learning. If a client in denial says, “I won’t need insulin for long,” first acknowledge feelings, then teach small pieces.</dd>
<dt>Motivation</dt><dd>Link learning to the client’s own goals (“so you can get back to work,” “so you can see your grandson graduate”).</dd>
<dt>Knowledge</dt><dd>Start with “What do you already know about…?” to build on correct knowledge and fix misunderstandings.</dd>
<dt>Barriers</dt><dd>Health literacy, language, vision, hearing, cognition, culture, finances, fatigue, and the setting (noise, interruptions).</dd>
<dt>Preferences</dt><dd>Reading, video, hands-on, family included (with consent).</dd></dl></div>
<div class="trap">Common trap: starting with a pamphlet. The first action is to <b>assess</b> readiness and what the client already knows. A pamphlet the client can’t read is wasted.</div>

<h4>Learning domains and matching methods</h4>
<table class="tbl"><tr><th>Domain</th><th>What is learned</th><th>Best method</th><th>Best evaluation</th></tr>
<tr><td><b>Cognitive</b></td><td>Knowledge, facts (signs of hypoglycemia, drug side effects)</td><td>Discussion, short reading, video, diagrams</td><td>Teach-back, answering questions, written quiz</td></tr>
<tr><td><b>Psychomotor</b></td><td>Skills (insulin injection, crutch walking, ostomy pouch change, inhaler)</td><td>Demonstration, then supervised practice</td><td><b>Return demonstration</b></td></tr>
<tr><td><b>Affective</b></td><td>Attitudes, values, feelings (accepting a diagnosis, body image)</td><td>Discussion, role-play, support groups, peer visitors</td><td>Client expresses acceptance, participates in care, behavior change</td></tr></table>
<div class="memo"><b>Head, Hands, Heart</b>: cognitive = head (teach-back), psychomotor = hands (return demonstration), affective = heart (talk, role-play, support groups).</div>

<h4>Health literacy and plain language</h4>
<p><b>Health literacy</b> is the ability to find, understand and use health information. Many adults — including well-educated ones — have trouble with medical terms, numbers (dosing, glucose ranges) and forms. You cannot tell by looking, so use <b>universal precautions</b>: teach everyone as if they might struggle.</p>
<div class="dz"><h4>Plain-language techniques</h4>
<ul><li>Written materials at about a <b>5th–6th grade</b> reading level; large font, white space, pictures</li>
<li>Everyday words: “high blood pressure,” not “hypertension”; “swelling,” not “edema”</li>
<li>Limit to <b>2–3 key messages</b> per session; most important first and last</li>
<li>Show, don’t just tell: models, pictures, the actual device</li>
<li>Use numbers simply (“take 1 pill in the morning and 1 at night,” not “BID”)</li>
<li>Pill organizers, picture-based schedules, phone alarms</li>
<li>Avoid asking “Do you understand?” — people say yes to avoid embarrassment</li>
<li>Signs of low literacy: “I forgot my glasses,” takes forms home, can’t name meds but recognizes pills by color, missed appointments</li></ul></div>

<h4>Teach-back and return demonstration</h4>
<div class="vs"><div><b>Teach-back (cognitive)</b><br>“I want to be sure I explained this clearly. Can you tell me in your own words what you will do if your blood sugar is 60?” The burden is on the <b>nurse’s</b> explanation, not the client’s intelligence. If the client is wrong, re-teach differently and check again.</div><div><b>Return demonstration (psychomotor)</b><br>The client performs the skill (draw up and inject insulin, use a metered-dose inhaler with spacer, walk with crutches on stairs) while the nurse watches and corrects. One correct demonstration may not be enough — repeat until confident.</div></div>
<div class="trap">Common trap: choosing “The client says they understand” or “The client signs the teaching form” as evidence of learning. Neither proves anything. Look for the client <b>saying the correct content in their own words</b> or <b>doing the skill correctly</b>.</div>

<h4>Adapting to the learner</h4>
<table class="tbl"><tr><th>Learner</th><th>How to adapt</th></tr>
<tr><td><b>Older adult</b></td><td>Extra time, short sessions, one idea at a time; large print, high contrast (avoid blue/green on white), good lighting without glare; lower-pitched voice, reduce background noise; relate to past experience; involve caregiver with consent; check that the client can open containers and read labels</td></tr>
<tr><td><b>Toddler</b></td><td>Simple words just before the procedure; let them handle safe equipment; parent present</td></tr>
<tr><td><b>Preschooler</b></td><td>Play with dolls or puppets; short, concrete explanations; correct magical thinking (“the shot is not a punishment”)</td></tr>
<tr><td><b>School-age</b></td><td>Diagrams, how and why; give choices and tasks (“you can hold the gauze”); prepare a few days ahead</td></tr>
<tr><td><b>Adolescent</b></td><td>Privacy, talk to them directly (not only the parent), respect body image and peer concerns, involve in decisions, use apps or videos</td></tr>
<tr><td><b>Hearing loss</b></td><td>Face the client, good light on your face, speak clearly at normal volume (don’t shout), lower pitch, rephrase rather than repeat, written backup, check hearing aids, sign language interpreter if the client uses ASL</td></tr>
<tr><td><b>Low vision</b></td><td>Large print, audio recordings, tactile cues, describe where items are, good lighting</td></tr>
<tr><td><b>Limited English proficiency</b></td><td>Trained medical interpreter; translated written materials; speak to the client, not the interpreter; avoid idioms</td></tr>
<tr><td><b>Cognitive impairment</b></td><td>Teach the caregiver; simple routines; one-step instructions; memory aids</td></tr>
<tr><td><b>Pregnancy / new parents</b></td><td>Short sessions timed when mother is rested; demonstration with the newborn; involve partner</td></tr></table>

<h4>Expected vs. needs re-teaching: reading the evidence</h4>
<table class="tbl"><tr><th>What you see</th><th>Teaching effective</th><th>Needs re-teaching / report</th></tr>
<tr><td>Insulin injection</td><td>Rotates sites within the abdomen; draws up clear before cloudy when mixing</td><td>Injects through clothing; shakes NPH vigorously; uses the same spot daily</td></tr>
<tr><td>Inhalers</td><td>Uses rescue (albuterol) for symptoms; rinses mouth after steroid inhaler</td><td>Uses the steroid inhaler for an acute attack</td></tr>
<tr><td>Warfarin</td><td>Keeps vitamin K intake consistent; reports dark stools; keeps INR appointments</td><td>Stops eating all green vegetables; takes aspirin for headaches</td></tr>
<tr><td>Crutches</td><td>Weight on hands, not armpits; up with the good leg, down with the bad</td><td>Rests armpits on the crutch pads</td></tr>
<tr><td>Heart failure</td><td>Weighs daily same time; reports gain over 2–3 lb/day or 5 lb/week</td><td>Weighs “when my clothes feel tight”</td></tr>
<tr><td>Antibiotics</td><td>Finishes the full course</td><td>Stops when feeling better; saves the rest</td></tr>
<tr><td>Behavior change</td><td>Glucose log is complete and accurate at follow-up</td><td>No log; ED visits for the same problem</td></tr></table>
<div class="dz"><h4>How to answer “needs further teaching” items</h4>
<dl><dt>Step 1</dt><dd>Read the question twice. “Effective” = pick the <b>correct</b> statement. “Needs further teaching” = pick the <b>incorrect</b> statement.</dd>
<dt>Step 2</dt><dd>Judge each option as true or false on its own (true/false method). For “needs further teaching,” the answer is the <b>false</b> one.</dd>
<dt>Step 3</dt><dd>Watch for absolute words in client statements (“I’ll <b>never</b> eat salt again,” “I can <b>stop</b> when I feel better”), and for statements that confuse two drugs or two procedures.</dd>
<dt>Step 4</dt><dd>Prefer behavior and demonstration over feelings (“I feel confident”).</dd></dl></div>
<div class="trap">Common trap: in a “needs further teaching” question, picking the correct statement because it looks familiar. Before you choose, say to yourself “I’m looking for the <b>wrong</b> one.”</div>

<h4>Discharge and medication teaching essentials</h4>
<div class="dz"><h4>What every discharge teaching plan includes</h4>
<ul><li>Each medication: name, purpose, dose, time, key side effects, what to avoid (foods, OTC drugs, alcohol)</li>
<li>Warning signs and <b>who to call / when to go to the ED</b></li>
<li>Activity limits, diet, wound or device care</li>
<li>Follow-up appointments and tests</li>
<li>Written instructions in the client’s language and reading level</li>
<li>Teach-back for knowledge; return demonstration for skills; involve caregivers</li></ul></div>
<div class="dz"><h4>Setting and timing</h4>
<dl><dt>Timing</dt><dd>Teach in short sessions throughout the stay, not all at once on the day of discharge. Avoid times of pain, after sedating meds, or during visitors unless the client wants them included.</dd>
<dt>Environment</dt><dd>Quiet, private, good light, no interruptions; client sitting up with glasses/hearing aids on.</dd>
<dt>Sequence</dt><dd>Simple to complex; known to unknown; most important (safety) content first.</dd>
<dt>Documentation</dt><dd>What was taught, to whom, method, interpreter used, the client’s response (teach-back/return demo results), and plans for follow-up.</dd></dl></div>

<h4>Delegation and safety in teaching</h4>
<table class="tbl"><tr><th>Task</th><th>Who</th></tr>
<tr><td>Assess learning needs and readiness</td><td>RN</td></tr>
<tr><td>Initial teaching (new diagnosis, new drug, new device), discharge teaching</td><td>RN</td></tr>
<tr><td>Reinforce teaching already started (“remember to rotate sites”)</td><td>LPN/LVN</td></tr>
<tr><td>Evaluate whether learning occurred</td><td>RN</td></tr>
<tr><td>Remind a client of routine already taught (“use your incentive spirometer”)</td><td>AP may remind and report non-use</td></tr></table>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p>A client was diagnosed with type 1 diabetes this morning. She is crying and says, “Why me? I can’t deal with needles.” <b>Best initial action?</b> A) Demonstrate insulin injection now so she can practice. B) Give her the diabetes booklet to read tonight. C) Acknowledge her feelings and explore her concerns before starting teaching. D) Teach her husband instead.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> High emotion blocks learning; address readiness first. A and B ignore readiness. D excludes the client without her consent (the husband may be included later if she wishes).</span></button>'],
 ['Case 2', '<p>A nurse taught a client to self-inject enoxaparin. <b>Which finding best shows the teaching was effective?</b> A) The client says, “I understand.” B) The client watches a video about injections. C) The client correctly injects into the abdomen at least 2 inches from the navel without expelling the air bubble. D) The client signs the education record.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> Return demonstration proves a psychomotor skill. A and D are not evidence. B is a teaching method, not an outcome. (The prefilled syringe air bubble is not expelled, per manufacturer instructions.)</span></button>'],
 ['Case 3', '<p><b>SATA — After teaching about warfarin, which client statements indicate a need for further teaching? Select all that apply.</b> A) “I’ll use an electric razor.” B) “I’ll stop eating spinach and broccoli completely.” C) “I can take ibuprofen for my back pain.” D) “I’ll keep my INR appointments.” E) “I’ll tell my dentist I take warfarin.” F) “If I miss a dose, I’ll take two the next day.”</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B, C, F.</b> B: vitamin K intake should be <b>consistent</b>, not eliminated. C: NSAIDs increase bleeding risk (acetaminophen is preferred, per provider). F: never double up; call the provider. A, D and E are correct.</span></button>'],
 ['Case 4', '<p>An older adult with mild hearing loss is being taught about new medications. <b>Which approach is best?</b> A) Speak loudly into the client’s ear. B) Sit facing the client in good light, speak clearly in a lower pitch, and give written instructions in large print. C) Teach in the busy hallway on the way to discharge. D) Give all instructions to the daughter only.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Shouting distorts sound (A). C has noise and no privacy. D excludes a capable client.</span></button>'],
 ['Case 5', '<p>A client asks the nurse to explain a medication. The client struggles to read the label and says, “I’ll read it later; I forgot my glasses.” <b>What might this suggest, and what should the nurse do?</b></p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer:</b> Possible low health literacy (or poor vision). Without embarrassing the client, use plain language, pictures, a pill chart with symbols/colors, and teach-back; check whether the client has glasses available. Do not assume understanding from written material alone.</span></button>'],
 ['Case 6', '<p>A 15-year-old with new asthma is being taught inhaler use; her mother answers every question. <b>Best approach?</b> A) Teach only the mother. B) Speak directly to the adolescent, include her in decisions, and have her return-demonstrate; include the mother as support. C) Delay teaching until she is 18. D) Give a pamphlet.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Adolescents need autonomy and involvement for adherence. A excludes the user of the inhaler. C and D are inadequate.</span></button>'],
 ['Case 7', '<p>The nurse taught a client with heart failure about a 2-g sodium diet. <b>Which lunch choice shows the teaching was effective?</b> A) Canned chicken noodle soup and crackers. B) Grilled chicken breast, fresh green beans and a baked potato. C) Ham sandwich with pickles. D) Frozen pepperoni pizza.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Fresh, unprocessed foods are low in sodium. A, C and D are processed or cured, high in sodium. A food choice is an example of behavior change as evidence of learning.</span></button>']
], 'Before tapping: is the question asking for the RIGHT statement or the WRONG one?')}

${FIG.qc([["First step before teaching?","Assess readiness and what the client already knows."],["Best evaluation of a skill?","Return demonstration."],["Best evaluation of knowledge?","Teach-back in the client’s own words."],["“Do you understand?” is useful?","No: yes/no tells you nothing."],["Which anxiety level helps learning?","Mild."],["Reading level for handouts?","About 5th–6th grade."],["“Needs further teaching” — choose?","The incorrect client statement."],["Affective domain method?","Discussion, role-play, support groups."],["Teaching an older adult?","Short sessions, large print, good light, less noise, extra time."],["Client with hearing loss: shout?","No: face the client, clear normal speech, lower pitch."],["Who does initial teaching?","The RN."],["Can the LPN reinforce teaching?","Yes."],["Preschooler teaching method?","Play with dolls or puppets, simple words."],["Adolescent teaching?","Privacy, talk to them directly, involve in decisions."],["Interpreter choice?","Trained medical interpreter, not family."],["Client in severe pain: teach now?","No: relieve pain first, teach later."],["Teach-back shows a wrong answer?","Re-teach a different way and check again."]])}
` },

{ id: 'mocd-quality', cat: 'moc', full: true, title: 'Quality improvement, safety culture, errors & evidence-based practice', quiz: /performance improvement|root cause|near miss|medication error|evidence-based|quality|sentinel|impaired colleague|time-out|restraint audit/i, html: `
<p class="callout">Quality and safety questions test whether the nurse thinks about <b>systems</b>, not blame: report errors and near misses, follow safety goals (two identifiers, time-out, read-back), respond correctly after a medication error (<b>assess the client first</b>), handle an impaired colleague, and use <b>evidence-based practice</b>. A typical NCLEX item: “The nurse realizes she gave the wrong dose. What is the <b>first</b> action?” or “Which action by the nurse <b>best</b> supports a culture of safety?”</p>

<h4>The concept: why errors happen and how systems prevent them</h4>
<p>Most errors are made by capable people working inside flawed systems: look-alike drug packages, interruptions, unclear orders, alarm overload, short staffing. Punishing individuals makes people hide errors, so the same error happens again. A <b>culture of safety</b> encourages everyone to report so the system can be fixed. Picture several slices of Swiss cheese, each with holes; harm happens when the holes line up. Safety checks (barcode scanning, independent double-checks, time-outs) add slices so the holes rarely line up.</p>
<div class="dz"><h4>Key definitions</h4>
<dl><dt>Adverse event</dt><dd>Harm caused by care rather than by the disease.</dd>
<dt>Near miss (good catch)</dt><dd>An error caught <b>before</b> it reached the client (e.g., the barcode scanner flags the wrong drug). Report it — it reveals system weak spots at no cost to a client.</dd>
<dt>No-harm event</dt><dd>Error reached the client but caused no harm. Still report.</dd>
<dt>Sentinel event</dt><dd>Unexpected event causing death, permanent harm or severe temporary harm: wrong-site/wrong-client surgery, retained foreign object, infant abduction or discharge to the wrong family, suicide in a staffed setting, severe hemolytic transfusion reaction, fall with serious injury, rape/assault in the facility. Requires a <b>root cause analysis</b>.</dd>
<dt>Root cause analysis (RCA)</dt><dd>Team review asking “why” repeatedly to find system causes (staffing, labeling, policy gaps), then an action plan.</dd>
<dt>Failure mode and effects analysis (FMEA)</dt><dd><b>Proactive</b>: study a process before an error happens (e.g., a new IV pump) to find where it could fail.</dd></dl></div>

<h4>Just culture</h4>
<table class="tbl"><tr><th>Behavior</th><th>Example</th><th>Response</th></tr>
<tr><td><b>Human error</b> (slip, lapse)</td><td>Nurse picks up the wrong vial from look-alike packaging while interrupted</td><td><b>Console</b>; fix the system (separate storage, tall-man lettering)</td></tr>
<tr><td><b>At-risk behavior</b> (drift, shortcut)</td><td>Nurse skips scanning because “the scanner is slow”</td><td><b>Coach</b>; remove incentives for shortcuts; fix the scanner</td></tr>
<tr><td><b>Reckless behavior</b> (conscious disregard of substantial risk)</td><td>Nurse knowingly gives a drug to a client with a documented anaphylaxis allergy without checking</td><td><b>Discipline</b></td></tr></table>
<div class="memo"><b>“Console, Coach, Correct”</b> — error, at-risk, reckless.</div>

<h4>Medication errors: what to do</h4>
<div class="flow"><div><b>1. Assess the client</b>Vitals, LOC, the drug’s expected effects (HR/BP for beta blockers, glucose for insulin, RR for opioids).</div><div><b>2. Notify the provider</b>Get orders: monitoring, antidote, labs.</div><div><b>3. Intervene</b>Carry out orders (naloxone, dextrose, vitamin K per order).</div><div><b>4. Document facts</b>In the chart: what was given, assessment, notification, care. Not the words “incident report.”</div><div><b>5. Incident report</b>Factual, prompt; not copied, not in the chart.</div><div><b>6. Disclose</b>Inform the client per facility disclosure policy (honesty).</div></div>
<div class="trap">Common trap: “Complete an incident report” as the <b>first</b> action. The client always comes first. The report is filed after the client is safe and the provider is notified.</div>
<div class="dz"><h4>Common antidotes after an error (per provider order)</h4>
<table class="tbl"><tr><th>Drug given in error/excess</th><th>Watch for</th><th>Antidote / treatment</th></tr>
<tr><td>Opioid</td><td>RR under 10–12, sedation, pinpoint pupils</td><td>Naloxone; stay, monitor, it may wear off before the opioid</td></tr>
<tr><td>Insulin</td><td>Glucose under 70, sweating, confusion</td><td>15 g fast carbs if awake (recheck in 15 min); IV dextrose or glucagon if not</td></tr>
<tr><td>Heparin</td><td>Bleeding, high aPTT</td><td>Protamine sulfate</td></tr>
<tr><td>Warfarin</td><td>Bleeding, high INR</td><td>Vitamin K (phytonadione); prothrombin complex concentrate for serious bleeding</td></tr>
<tr><td>Benzodiazepine</td><td>Sedation, low RR</td><td>Flumazenil (caution: seizures)</td></tr>
<tr><td>Beta blocker</td><td>Bradycardia, hypotension</td><td>Atropine, fluids, glucagon per provider</td></tr>
<tr><td>Digoxin</td><td>Nausea, vision changes, dysrhythmias, high K</td><td>Digoxin immune fab</td></tr>
<tr><td>Acetaminophen</td><td>Liver injury (signs may be delayed)</td><td>Acetylcysteine</td></tr>
<tr><td>Magnesium sulfate</td><td>Loss of reflexes, RR under 12</td><td>Calcium gluconate</td></tr></table></div>

<h4>National Patient Safety Goals and core safety practices</h4>
<div class="dz"><h4>Practices tested often</h4>
<dl><dt>Identify clients correctly</dt><dd><b>Two identifiers</b> (e.g., full name and date of birth) before meds, blood, specimens, procedures. Never the room number or bed. Label specimens <b>at the bedside</b> in front of the client.</dd>
<dt>Communication</dt><dd>Read back verbal/telephone orders and critical results; report critical results promptly.</dd>
<dt>Medication safety</dt><dd>Label every medication/syringe/basin, especially off the sterile field; extra caution with anticoagulants; medication reconciliation at every transition; high-alert drugs (insulin, heparin, opioids, potassium chloride concentrate, chemo) with independent double-checks per policy.</dd>
<dt>Alarm safety</dt><dd>Never silence alarms permanently or turn them off; set parameters for the client; respond promptly — <b>alarm fatigue</b> is a known cause of deaths.</dd>
<dt>Infection prevention</dt><dd>Hand hygiene (the single most effective measure), central-line and catheter bundles, surgical site infection prevention.</dd>
<dt>Risk assessment</dt><dd>Screen for suicide risk (behavioral health concerns, all clients in some settings), falls, pressure injuries.</dd>
<dt>Universal Protocol for procedures</dt><dd>Pre-procedure verification → site marking by the person doing the procedure (with the client awake and involved) → <b>time-out</b> immediately before the incision, when all activity stops and the team confirms client, procedure and site. Any team member can stop the procedure if something is wrong.</dd></dl></div>
<div class="trap">Common trap: identifying a client by asking “Are you Mr. Jones?” A confused client may say yes. Ask the client to <b>state</b> their name and date of birth, and compare with the wristband and the order.</div>

<h4>Expected vs. intervene-now: safety on the unit</h4>
<table class="tbl"><tr><th>Observation</th><th>Safe practice</th><th>Intervene now</th></tr>
<tr><td>Identification</td><td>Nurse checks wristband name + DOB against the MAR</td><td>Nurse identifies the client by room number</td></tr>
<tr><td>Alarms</td><td>Alarm limits set for the client; response within seconds</td><td>Telemetry alarm volume turned off at the station</td></tr>
<tr><td>Procedures</td><td>Team pauses for a time-out before the incision</td><td>Surgeon starts without a time-out to “save time”</td></tr>
<tr><td>Medications</td><td>Barcode scanned; insulin double-checked per policy</td><td>Nurse prepares meds for three clients at once and carries unlabeled syringes</td></tr>
<tr><td>Specimens</td><td>Labeled at the bedside</td><td>Tubes labeled later at the station</td></tr>
<tr><td>Hand hygiene</td><td>Before and after each client contact</td><td>Gloves used instead of hand hygiene</td></tr>
<tr><td>Restraints</td><td>Audit shows orders renewed and checks documented</td><td>Restraint without a current order</td></tr></table>

<h4>Impaired or unsafe colleague</h4>
<div class="dz"><h4>Recognize and respond</h4>
<dl><dt>Signs of impairment</dt><dd>Alcohol odor, slurred speech, unsteady gait, mood swings; frequent trips to the bathroom; volunteers to give opioids; many “wasted” doses or count discrepancies; clients report no pain relief after documented doses; late or absent often; poor charting.</dd>
<dt>Action now</dt><dd>If the colleague is impaired <b>right now</b>, protect clients: tell the charge nurse/supervisor immediately so the nurse is removed from client care. Do not confront alone, gossip, or ignore it.</dd>
<dt>Later</dt><dd>Supervisor follows policy (testing, investigation); the board of nursing may be notified; most states have <b>peer assistance / alternative-to-discipline programs</b> focused on treatment and safe return.</dd>
<dt>Drug diversion</dt><dd>Never co-sign a waste you did not witness. Report count discrepancies right away.</dd></dl></div>
<div class="trap">Common trap: “Talk privately with the nurse first” is right for most conflicts, but <b>not</b> when the nurse appears impaired while caring for clients. Client safety means reporting to the supervisor now.</div>

<h4>Quality improvement methods</h4>
<div class="dz"><h4>Tools and terms</h4>
<dl><dt>PDSA</dt><dd><b>Plan</b> a change → <b>Do</b> it on a small scale → <b>Study</b> the data → <b>Act</b> (adopt, adapt or abandon). Example: test hourly rounding on one unit for a month and track falls.</dd>
<dt>Indicators</dt><dd><b>Structure</b> (staffing ratios, equipment), <b>process</b> (percent of clients with fall-risk screening), <b>outcome</b> (fall rate per 1,000 patient-days, CLABSI rate, readmissions).</dd>
<dt>Nurse-sensitive indicators</dt><dd>Falls with injury, hospital-acquired pressure injuries, CAUTI, CLABSI, restraint use, staff mix, client satisfaction with pain management.</dd>
<dt>Benchmarking</dt><dd>Compare the unit’s data with similar units or national data.</dd>
<dt>Audits</dt><dd>Chart review of compliance (restraint orders, pain reassessment, hand hygiene). Nurses may be asked to collect or review the data.</dd>
<dt>Nurse’s role</dt><dd>Report events, join unit councils, collect data, suggest changes, follow new protocols.</dd></dl></div>

<h4>Evidence-based practice (EBP)</h4>
<div class="vs"><div><b>EBP =</b><br>best current <b>research evidence</b> + the nurse’s <b>clinical expertise</b> + the client’s <b>preferences and values</b>.</div><div><b>Not EBP:</b><br>“We’ve always done it this way,” tradition, a single coworker’s opinion, or a policy that has not been reviewed against current evidence.</div></div>
<table class="tbl"><tr><th>Level (strongest → weakest)</th><th>Type of evidence</th></tr>
<tr><td>1</td><td>Systematic review / meta-analysis of randomized controlled trials; evidence-based clinical guidelines</td></tr>
<tr><td>2</td><td>Well-designed randomized controlled trial (RCT)</td></tr>
<tr><td>3</td><td>Controlled trial without randomization (quasi-experimental)</td></tr>
<tr><td>4</td><td>Cohort and case-control studies</td></tr>
<tr><td>5</td><td>Systematic review of descriptive/qualitative studies</td></tr>
<tr><td>6</td><td>Single descriptive or qualitative study</td></tr>
<tr><td>7</td><td>Expert opinion, committee reports</td></tr></table>
<div class="dz"><h4>PICOT and research basics</h4>
<dl><dt>PICOT</dt><dd><b>P</b>opulation, <b>I</b>ntervention, <b>C</b>omparison, <b>O</b>utcome, <b>T</b>ime. Example: “In adults after abdominal surgery (P), does chewing gum (I) compared with usual care (C) shorten time to first bowel movement (O) during the first 3 post-op days (T)?”</dd>
<dt>Research protections</dt><dd>Institutional review board (IRB) approval; informed consent; right to withdraw without losing care; confidentiality.</dd>
<dt>Nurse’s role</dt><dd>Question practices with weak evidence, read and share research, help implement guidelines, protect clients enrolled in studies (report any concern).</dd></dl></div>

<h4>Resource management and cost-effective care</h4>
<div class="dz"><h4>Using resources wisely</h4>
<dl><dt>Do</dt><dd>Open sterile supplies only when needed; return unused items per policy; avoid duplicate tests by checking existing results; cluster lab draws; use the least costly safe option (oral before IV when appropriate, per provider); discharge-plan early to avoid extra days.</dd>
<dt>Never</dt><dd>Reuse single-use items, skip PPE, or ration needed care to save money.</dd>
<dt>Utilization review</dt><dd>Checks that admission, length of stay and level of care meet criteria.</dd></dl></div>

<h4>Teaching: statements to evaluate</h4>
<table class="tbl"><tr><th>Statement by a new nurse</th><th>Effective or needs more teaching?</th></tr>
<tr><td>“I caught the wrong dose before giving it, so there is nothing to report.”</td><td>Needs more teaching: report near misses</td></tr>
<tr><td>“After a med error, I check the client first, then call the provider.”</td><td>Effective</td></tr>
<tr><td>“I’ll ask the client his name and birthday and compare it to the armband.”</td><td>Effective</td></tr>
<tr><td>“I’ll silence the bed alarm because it keeps going off.”</td><td>Needs more teaching</td></tr>
<tr><td>“Expert opinion is the strongest evidence because they have the most experience.”</td><td>Needs more teaching</td></tr>
<tr><td>“I’ll co-sign the morphine waste after she tells me she wasted it.”</td><td>Needs more teaching: witness it yourself</td></tr></table>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p>The nurse realizes metoprolol 50 mg was given to the wrong client. <b>First action?</b> A) Complete an incident report. B) Assess the client’s heart rate and blood pressure. C) Notify the charge nurse. D) Inform the client of the error.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> A beta blocker can cause bradycardia and hypotension; assess first, then notify the provider (and charge nurse), document, report, disclose. A, C and D all come after the client is assessed.</span></button>'],
 ['Case 2', '<p><b>SATA — Which events should be reported through the facility’s event-reporting system? Select all that apply.</b> A) A client falls but has no injury. B) The pharmacy sends the wrong strength, and the nurse catches it before giving it. C) A client refuses a scheduled medication. D) An IV pump delivers fluid faster than programmed. E) A visitor slips on a wet floor. F) A client’s BP is 150/88 on admission.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: A, B, D, E.</b> Fall (even without injury), near miss, equipment failure, visitor injury. C is a client right — document and notify, not an incident. F is a clinical finding to document and act on.</span></button>'],
 ['Case 3', '<p>A nurse notices a colleague has slurred speech and an alcohol odor while preparing medications. <b>Best action?</b> A) Wait until the end of the shift and talk with the colleague. B) Report immediately to the charge nurse/supervisor so the colleague is removed from client care. C) Ask other staff whether they noticed it too. D) Call the board of nursing right now.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Clients are at risk now. A delays protection. C is gossip. D is not the first step; the facility follows policy and the board is notified per law.</span></button>'],
 ['Case 4', '<p>The OR team is ready to begin a left knee arthroscopy. The circulating nurse notices the site marking is on the right knee. <b>What should the nurse do?</b> A) Say nothing; the surgeon knows the plan. B) Call a stop and request the time-out to re-verify the site with the consent and the client. C) Fix the marking on the left knee. D) Document after the procedure.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Any team member can stop a procedure for a safety concern; Universal Protocol prevents wrong-site surgery (a sentinel event). C: marking is done by the person performing the procedure with the client involved. A and D allow harm.</span></button>'],
 ['Case 5', '<p>A unit has a rise in falls among older adults at night. The nurse manager wants to try hourly rounding. <b>Which is the best next step?</b> A) Require hourly rounding on all units right away. B) Test hourly rounding on one unit for a set period, track fall rates, then decide. C) Discipline nurses on duty during falls. D) Apply restraints to high-risk clients at night.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B</b> — a PDSA cycle with data. A skips testing. C blames individuals for a system problem. D increases injury risk and violates restraint rules.</span></button>'],
 ['Case 6', '<p>A nurse wants to change the unit’s practice of routinely flushing peripheral IVs with heparin. <b>Which source gives the strongest evidence?</b> A) The opinion of the unit’s most experienced nurse. B) A single descriptive study. C) A meta-analysis of randomized controlled trials comparing saline with heparin flushes. D) A manufacturer’s brochure.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: C.</b> Highest level of evidence. A is expert opinion (lowest). B is a low-level design. D may be biased.</span></button>'],
 ['Case 7', '<p>A client received 10 mg of IV morphine instead of 2 mg. RR is now 8 and the client is hard to rouse. <b>Priority action?</b> A) Notify the provider. B) Stimulate the client, support breathing, and give naloxone per protocol/standing order; call for help. C) Fill out an incident report. D) Recheck the order.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Respiratory depression is a life threat — airway and breathing first, reversal per protocol, then the provider (A), documentation, and the report (C). Naloxone may wear off before morphine, so keep monitoring. D does not help the client now.</span></button>']
], 'Ask: is this about the client right now, or about fixing the system afterward?')}

${FIG.qc([["First action after a medication error?","Assess the client."],["Near miss: report it?","Yes, it reveals system weaknesses."],["Incident report in the chart?","No; document facts of care only."],["Two client identifiers?","Name and date of birth (never room number)."],["Time-out is done when?","Immediately before the procedure/incision."],["Who marks the surgical site?","The person doing the procedure, with the client involved."],["Sentinel event requires?","Root cause analysis."],["Proactive risk analysis?","FMEA (failure mode and effects analysis)."],["Just culture response to human error?","Console and fix the system."],["At-risk shortcut?","Coach."],["Reckless behavior?","Discipline."],["Colleague impaired on duty?","Report to supervisor now; remove from client care."],["PDSA?","Plan, Do, Study, Act."],["Strongest evidence?","Systematic review/meta-analysis of RCTs."],["EBP combines?","Research, clinical expertise, client preferences."],["PICOT?","Population, Intervention, Comparison, Outcome, Time."],["Antidote for heparin?","Protamine sulfate."],["Most effective infection-prevention measure?","Hand hygiene."],["Co-sign a waste you didn’t witness?","Never."]])}
` },

{ id: 'mocd-disaster', cat: 'moc', full: true, title: 'Emergency preparedness: disaster triage, bioterrorism & discharge decisions', quiz: /disaster|triage|bioterror|shelter in place|emergency plan|radiation exposure|bed availability/i, html: `
<p class="callout">Disaster care flips everyday priorities. In normal care, the sickest client gets everything. In a <b>mass-casualty incident (MCI)</b>, resources are limited, so the goal becomes <b>the greatest good for the greatest number</b>: treat first those who will die without quick care but <b>can be saved</b>. The NCLEX tests triage tags (red, yellow, green, black), START/JumpSTART, which hospitalized clients can be discharged to free beds, decontamination, bioterrorism agents and isolation, radiation and chemical exposure, fire safety, and the nurse’s role in the facility emergency plan.</p>

<h4>The concept: why disaster triage is different</h4>
<p>Picture 40 injured people and 6 nurses. If a team spends 30 minutes doing CPR on one pulseless victim (who is very unlikely to survive blunt trauma arrest), three people with treatable airway problems or bleeding may die while waiting. Disaster triage therefore sorts victims quickly (under 60 seconds each) by <b>breathing, perfusion and mental status</b>, gives only simple life-saving actions during sorting (open the airway, control bleeding with pressure or a tourniquet), and moves on. Triage is <b>repeated</b> often because victims change.</p>
<div class="vs"><div><b>Everyday ED triage (ESI)</b><br>Every client gets full resources; sickest first; a pulseless client gets CPR.</div><div><b>Mass-casualty triage</b><br>Resources are rationed; survivable and critical first; a pulseless, apneic victim is tagged expectant/deceased (black).</div></div>

<h4>Triage tags</h4>
<table class="tbl"><tr><th>Tag</th><th>Meaning</th><th>Examples</th></tr>
<tr><td><b>Red</b> (immediate, priority 1)</td><td>Life-threatening but <b>survivable with immediate care</b></td><td>Airway obstruction, tension pneumothorax, sucking chest wound with distress, uncontrolled bleeding/shock, partial-thickness burns of about 20–60% TBSA, altered mental status after head injury with a pulse</td></tr>
<tr><td><b>Yellow</b> (delayed, priority 2)</td><td>Serious but stable; can wait 30 min to 2 hours</td><td>Open fracture with a pulse distal, stable abdominal injury, moderate burns without airway involvement, spinal injury with stable vitals, large lacerations with bleeding controlled</td></tr>
<tr><td><b>Green</b> (minor, priority 3, “walking wounded”)</td><td>Minor injuries; can wait hours; may help others</td><td>Sprains, small cuts, abrasions, closed simple fractures, minor burns, emotional distress</td></tr>
<tr><td><b>Black</b> (expectant / deceased)</td><td>Dead or not expected to survive with available resources</td><td>Not breathing after the airway is opened, massive head injury with brain matter exposed, full-thickness burns over about 90% TBSA, cardiac arrest from trauma</td></tr></table>
<div class="memo"><b>Red = Ready to die but Rescuable; Yellow = Yes, but wait; Green = Go walk; Black = Beyond help</b>. Expectant clients still receive comfort care (pain relief) when resources allow.</div>

<h4>START (adults) and JumpSTART (children)</h4>
<div class="flow"><div><b>1. Can walk?</b>Yes → green (direct to a gathering area).</div><div><b>2. Breathing?</b>No → open airway. Still no → black. Starts breathing → red.</div><div><b>3. Respiratory rate</b>Over 30 → red.</div><div><b>4. Perfusion</b>No radial pulse or capillary refill over 2 sec → red (control bleeding).</div><div><b>5. Mental status</b>Can’t follow simple commands → red. Otherwise → yellow.</div></div>
<div class="memo"><b>“30 – 2 – Can do”</b>: RR over 30, cap refill over 2 sec, can’t do simple commands → red.</div>
<div class="dz"><h4>JumpSTART for children (about 1–8 years)</h4>
<dl><dt>Why different</dt><dd>Children often stop breathing from airway problems while their heart still beats, so a few rescue breaths may restart breathing.</dd>
<dt>Steps</dt><dd>Walking → green. Not breathing → open airway; if still apneic <b>but has a pulse</b>, give <b>5 rescue breaths</b>; breathing resumes → red; still apneic → black. RR under 15 or over 45 → red. No palpable pulse → red. AVPU: inappropriate response to pain (posturing) or unresponsive → red. Otherwise → yellow.</dd>
<dt>Infants who cannot walk</dt><dd>Assess them rather than tagging green automatically.</dd></dl></div>
<div class="trap">Common trap: tagging the loudest, most upset victim first. Screaming means an open airway and good perfusion. The quiet victim with rapid breathing and no radial pulse is red.</div>

<h4>Everyday ED triage: Emergency Severity Index (ESI)</h4>
<table class="tbl"><tr><th>ESI level</th><th>Description</th><th>Example</th></tr>
<tr><td>1 — Resuscitation</td><td>Needs immediate life-saving intervention</td><td>Cardiac arrest, apnea, severe respiratory distress, unresponsive</td></tr>
<tr><td>2 — Emergent</td><td>High-risk, new confusion, severe pain/distress, or danger vital signs</td><td>Chest pain suggestive of ACS, stroke symptoms, suicidal with a plan, febrile neonate</td></tr>
<tr><td>3 — Urgent</td><td>Stable, needs 2 or more resources (labs, imaging, IV)</td><td>Abdominal pain needing labs and CT</td></tr>
<tr><td>4 — Less urgent</td><td>One resource</td><td>Simple laceration needing sutures; ankle x-ray</td></tr>
<tr><td>5 — Nonurgent</td><td>No resources</td><td>Prescription refill, minor rash</td></tr></table>

<h4>Freeing beds: who can be discharged or transferred</h4>
<p>When a hospital activates its disaster plan, it may need to discharge clients quickly. The nurse identifies clients who are <b>stable</b>, have <b>low risk of complications</b>, and can safely continue care at home, in outpatient care or at a lower level of care.</p>
<table class="tbl"><tr><th>Can usually be discharged / moved</th><th>Should stay (needs inpatient care)</th></tr>
<tr><td>Client 2–3 days after an uncomplicated appendectomy, tolerating diet, pain controlled on oral meds</td><td>Client 1 day after major abdominal surgery with an NG tube</td></tr>
<tr><td>Client with stable chronic illness awaiting placement in a nursing home</td><td>Client on a titrated IV drip (insulin, heparin, vasopressor)</td></tr>
<tr><td>Client admitted for observation (e.g., chest pain with negative serial troponins)</td><td>Client with new MI or unstable dysrhythmia</td></tr>
<tr><td>Client receiving oral antibiotics, afebrile</td><td>Client in DKA, sepsis, or on a ventilator</td></tr>
<tr><td>Client with cellulitis improving, can switch to oral antibiotics with home follow-up</td><td>Client with a new chest tube, fresh tracheostomy, or active bleeding</td></tr>
<tr><td>Postpartum client and healthy newborn after uncomplicated vaginal birth (per criteria)</td><td>Client with preeclampsia on magnesium sulfate</td></tr></table>
<div class="trap">Common trap: choosing the client who “wants to go home” or who has been in the hospital the longest. Choose based on <b>stability and risk</b>, not preference or length of stay.</div>

<h4>Expected vs. act-now during a disaster</h4>
<table class="tbl"><tr><th>Finding</th><th>Expected / can wait</th><th>Act now</th></tr>
<tr><td>Breathing</td><td>RR 16–24, talking in full sentences</td><td>RR over 30, stridor, apnea that responds to airway opening</td></tr>
<tr><td>Circulation</td><td>Radial pulse present, cap refill under 2 sec</td><td>Absent radial pulse, spurting bleeding (tourniquet/pressure)</td></tr>
<tr><td>Mental status</td><td>Follows commands, anxious</td><td>Cannot follow commands</td></tr>
<tr><td>Exposure</td><td>Clothes removed, decontaminated</td><td>Contaminated victim walking into the ED (stop, decontaminate first)</td></tr>
<tr><td>Behavior</td><td>Crying, asking about family</td><td>Pinpoint pupils, drooling, twitching (nerve agent)</td></tr></table>

<h4>Bioterrorism agents</h4>
<table class="tbl"><tr><th>Agent</th><th>Key signs</th><th>Person-to-person?</th><th>Precautions</th><th>Treatment</th></tr>
<tr><td><b>Anthrax</b> (inhalation)</td><td>Flu-like illness → sudden severe dyspnea, shock; widened mediastinum on chest x-ray</td><td><b>No</b></td><td>Standard</td><td>Ciprofloxacin or doxycycline (also prophylaxis after exposure); vaccine</td></tr>
<tr><td>Anthrax (cutaneous)</td><td>Painless sore → black eschar</td><td>Rare (contact with lesion drainage)</td><td>Standard (contact if draining)</td><td>Antibiotics</td></tr>
<tr><td><b>Smallpox</b></td><td>High fever, then rash on face and extremities, <b>all lesions at the same stage</b></td><td>Yes</td><td><b>Airborne + contact</b>, negative-pressure room</td><td>Vaccine (within days of exposure), antivirals, supportive</td></tr>
<tr><td><b>Pneumonic plague</b></td><td>Fever, cough, bloody sputum, rapid pneumonia</td><td>Yes (droplets)</td><td><b>Droplet</b></td><td>Antibiotics (e.g., streptomycin, gentamicin, doxycycline, fluoroquinolones)</td></tr>
<tr><td><b>Botulism</b></td><td>Descending flaccid paralysis, double vision, drooping eyelids, trouble swallowing; alert</td><td>No</td><td>Standard</td><td>Antitoxin; ventilator support</td></tr>
<tr><td><b>Tularemia</b></td><td>Fever, pneumonia, skin ulcer</td><td>No</td><td>Standard</td><td>Antibiotics</td></tr>
<tr><td><b>Viral hemorrhagic fever</b> (e.g., Ebola)</td><td>Fever, bleeding, vomiting, diarrhea</td><td>Yes (blood/body fluids)</td><td>Contact + droplet, enhanced PPE per CDC (airborne for aerosol procedures)</td><td>Supportive</td></tr></table>
<div class="dz"><h4>Clues that suggest a bioterrorism event</h4>
<ul><li>Many people with the same unusual illness in a short period</li><li>A disease rare for the season, region or age group</li><li>Sick animals or deaths in the same area</li><li>Report immediately to infection prevention and the health department (mandatory)</li></ul></div>
<div class="trap">Common trap: putting the anthrax client in airborne isolation. Inhalation anthrax does <b>not</b> spread from person to person — standard precautions are enough. Smallpox, by contrast, needs airborne + contact.</div>

<h4>Chemical and radiation exposure</h4>
<div class="dz"><h4>Chemical exposure</h4>
<dl><dt>Decontaminate first</dt><dd>Before the victim enters the ED (unless they need immediate life-saving care that can’t wait). Staff wear the appropriate PPE. <b>Remove clothing</b> (removes most contamination), bag it, then wash skin with soap and lukewarm water; flush eyes. Dry chemicals (like lime): brush off before water.</dd>
<dt>Nerve agents (sarin, organophosphates)</dt><dd>Signs of cholinergic excess: pinpoint pupils, drooling, tearing, sweating, vomiting, diarrhea, bronchospasm, muscle twitching, seizures (“SLUDGE”). Treatment: <b>atropine</b> (dries secretions) + <b>pralidoxime</b> (reactivates the enzyme) + benzodiazepine for seizures. Airway first.</dd>
<dt>Cyanide</dt><dd>Sudden dyspnea, confusion, seizures, cherry-red skin (sometimes); hydroxocobalamin.</dd>
<dt>Choking agents (chlorine, phosgene)</dt><dd>Airway irritation, pulmonary edema; remove from area, oxygen, supportive care.</dd>
<dt>Vesicants (mustard)</dt><dd>Delayed skin blisters, eye and lung injury; decontaminate early.</dd></dl></div>
<div class="dz"><h4>Radiation exposure</h4>
<dl><dt>Principles</dt><dd><b>Time</b> (short), <b>distance</b> (far), <b>shielding</b> (lead). Life-saving care comes first; radiation contamination rarely endangers staff wearing standard PPE.</dd>
<dt>External contamination</dt><dd>Remove clothing, wash with soap and water, do not scrub hard (broken skin absorbs more); use a radiation detector (Geiger counter) to check; bag and label clothing.</dd>
<dt>Internal contamination</dt><dd><b>Potassium iodide (KI)</b> protects the <b>thyroid</b> from radioactive iodine only (not other organs); give per public health instruction. Prussian blue for cesium; DTPA for certain metals.</dd>
<dt>Acute radiation syndrome</dt><dd>Nausea, vomiting, diarrhea, then bone marrow suppression (infection and bleeding risk) — earlier symptoms mean a higher dose.</dd></dl></div>

<h4>Facility emergency plans and fire safety</h4>
<div class="dz"><h4>Roles and plans</h4>
<dl><dt>Incident command system</dt><dd>A single chain of command for the event: incident commander, operations, planning, logistics, finance. Each staff member reports to one person.</dd>
<dt>Nurse’s role</dt><dd>Know your facility plan; report to your assigned area (labor pool) when called; do not self-dispatch to the scene; triage, care, reassess; document; staff your own family plan so you can work.</dd>
<dt>Shelter in place</dt><dd>For an outside chemical release: stay indoors, close windows and doors, turn off ventilation and air intake per facility instruction, seal openings if directed.</dd>
<dt>Evacuation</dt><dd>Horizontal (to another smoke compartment on the same floor) first, then vertical (down floors) if needed. In general move ambulatory clients first, then those in wheelchairs, then bedbound clients — but a client in immediate danger is always moved first.</dd>
<dt>Debriefing</dt><dd>After the event, critical incident stress debriefing and employee support help prevent burnout and PTSD in staff.</dd></dl></div>
<div class="flow"><div><b>R — Rescue</b>Move clients in immediate danger.</div><div><b>A — Alarm</b>Pull the alarm, call the facility emergency number.</div><div><b>C — Contain</b>Close doors and windows; turn off oxygen to the area if safe.</div><div><b>E — Extinguish / Evacuate</b>Use the extinguisher only for a small fire.</div></div>
<div class="memo">Fire extinguisher: <b>PASS</b> — Pull the pin, Aim at the base of the fire, Squeeze the handle, Sweep side to side.</div>

<h4>Delegation, special populations and teaching in disasters</h4>
<div class="dz"><h4>Who does what</h4>
<dl><dt>RN</dt><dd>Triage, assessment, decisions about discharge, IV meds, complex care.</dd>
<dt>LPN</dt><dd>Care of stable clients, oral and IM meds, wound care, reassessment of stable clients.</dd>
<dt>AP and volunteers</dt><dd>Transport, vital signs on stable clients, comfort, supplies, escorting green-tag victims, staying with clients.</dd>
<dt>Green-tag victims</dt><dd>May be asked to help others (applying pressure) — keeps them occupied and supervised.</dd></dl></div>
<div class="dz"><h4>Special populations</h4>
<dl><dt>Children</dt><dd>Higher surface area → faster hypothermia during decontamination (warm water, warm blankets); breathe faster → more inhaled toxin; reunification with family; JumpSTART.</dd>
<dt>Older adults</dt><dd>Chronic illness, mobility limits, medication needs, hearing/vision loss; may not show typical signs.</dd>
<dt>Pregnancy</dt><dd>Two clients: maternal stability protects the fetus; tilt to the left if in late pregnancy and supine.</dd>
<dt>People with disabilities</dt><dd>Plan for evacuation help, power-dependent devices (ventilators, oxygen concentrators), service animals.</dd></dl></div>
<table class="tbl"><tr><th>Statement</th><th>Effective or needs more teaching?</th></tr>
<tr><td>New nurse: “I’ll tag the victim who is not breathing after I open the airway as black and move on.”</td><td>Effective</td></tr>
<tr><td>New nurse: “The man with anthrax needs a negative-pressure room.”</td><td>Needs more teaching</td></tr>
<tr><td>New nurse: “Before a contaminated client enters the ED, clothing comes off and skin is washed.”</td><td>Effective</td></tr>
<tr><td>Community member: “Potassium iodide protects my whole body from radiation.”</td><td>Needs more teaching: thyroid only</td></tr>
<tr><td>Family: “Our emergency kit has water for 3 days, medications, and copies of documents.”</td><td>Effective</td></tr></table>

<h4>Worked cases</h4>
${FIG.tabs([
 ['Case 1', '<p>Bus crash, MCI declared. <b>Which victim is tagged red?</b> A) Adult walking, with a forearm laceration. B) Adult with RR 36, confused, radial pulse weak. C) Adult not breathing after the airway is repositioned. D) Adult with an open tibia fracture, RR 22, follows commands, radial pulse present.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> RR over 30 and altered mental status = red. A is green (walking). C is black. D is yellow (serious but stable).</span></button>'],
 ['Case 2', '<p>The hospital needs beds for disaster victims. <b>Which client should the charge nurse recommend for discharge?</b> A) Client on a heparin infusion for a new pulmonary embolism. B) Client 2 days after a laparoscopic cholecystectomy, tolerating diet, pain controlled with oral meds. C) Client with COPD exacerbation on BiPAP. D) Client admitted 4 hours ago with new-onset atrial fibrillation.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Stable, predictable recovery, low risk. A needs titration and monitoring, C is unstable respiratory status, D is new and not yet stable.</span></button>'],
 ['Case 3', '<p><b>SATA — A client arrives after a sarin exposure. Which actions are appropriate? Select all that apply.</b> A) Decontaminate before entering the ED, with staff in PPE. B) Prepare atropine and pralidoxime. C) Place in airborne isolation for 21 days. D) Suction secretions and support the airway. E) Have seizure medication available. F) Encourage the client to keep contaminated clothing for evidence.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: A, B, D, E.</b> Nerve agents cause heavy secretions, bronchospasm and seizures. C: chemical exposure is not an infection. F: clothing is removed and bagged (labeled) — not kept on the client.</span></button>'],
 ['Case 4', '<p>Several clients come to the ED with fever, cough and a rash on the face and arms, all lesions looking the same. <b>Priority nursing action?</b> A) Place in a single room with the door open. B) Place in airborne and contact precautions and notify infection prevention. C) Give antipyretics and discharge. D) Use droplet precautions only.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Possible smallpox: airborne + contact, negative-pressure room, report to public health. A, C and D allow spread.</span></button>'],
 ['Case 5', '<p>During triage, a 5-year-old is not breathing after airway positioning but has a palpable pulse. <b>Next action per JumpSTART?</b> A) Tag black. B) Give 5 rescue breaths and reassess. C) Start full CPR. D) Tag yellow.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Children often have a respiratory cause of apnea; if breathing resumes → red; if not → black. A skips the rescue breaths. C is not done in MCI triage. D is wrong for an apneic child.</span></button>'],
 ['Case 6', '<p>A fire starts in a client’s room. The client is in bed near the flames. <b>Nurse’s first action?</b> A) Pull the fire alarm. B) Move the client out of the room. C) Close the door. D) Use the extinguisher.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B</b> — Rescue (RACE). Then alarm, contain (close doors, shut off oxygen), extinguish if small.</span></button>'],
 ['Case 7', '<p>A nurse off duty hears about a nearby factory explosion. <b>Best action?</b> A) Drive to the scene to help. B) Follow the hospital’s emergency plan: wait to be called or report to the assigned staging area. C) Call the ED to ask how many victims there are. D) Go to the ED and begin triage.</p><button type="button" class="qc qc-wide"><span class="qc-q">🤔 Decide first, then tap to see the answer</span><span class="qc-a"><b>Answer: B.</b> Self-dispatching (A, D) creates chaos and safety risk. C ties up emergency phone lines.</span></button>']
], 'Remember: greatest good for the greatest number.')}

${FIG.qc([["Walking wounded tag?","Green."],["Airway problem, survivable?","Red."],["Stable open fracture?","Yellow."],["Apneic after airway opened (adult MCI)?","Black (expectant)."],["START red criteria?","RR over 30, cap refill over 2 sec or no radial pulse, can’t follow commands."],["JumpSTART apneic child with pulse?","Give 5 rescue breaths."],["Disaster triage goal?","Greatest good for the greatest number."],["ESI level 1?","Needs immediate life-saving intervention."],["Disaster discharge choice?","Stable client with low risk of complications."],["Anthrax isolation?","Standard precautions."],["Smallpox isolation?","Airborne + contact."],["Pneumonic plague isolation?","Droplet."],["Botulism paralysis?","Descending, flaccid."],["Chemical exposure first step?","Decontaminate: remove clothing, wash."],["Nerve agent antidotes?","Atropine + pralidoxime."],["Potassium iodide protects?","The thyroid only."],["Radiation protection?","Time, distance, shielding."],["RACE?","Rescue, Alarm, Contain, Extinguish/Evacuate."],["PASS?","Pull, Aim, Squeeze, Sweep."],["Shelter in place?","Stay inside, close windows/doors, shut ventilation."]])}
` }

);
