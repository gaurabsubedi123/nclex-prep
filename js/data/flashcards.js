/* NCLEX Prep — high-yield flashcards. deck groups cards for filtering. */
window.NCLEX_FLASHCARDS = (function () {
  const c = (deck, front, back) => ({ deck, front, back });
  const list = [
    // Lab values
    c('Lab values', 'Sodium (Na) normal range', '135–145 mEq/L'),
    c('Lab values', 'Potassium (K) normal range', '3.5–5.0 mEq/L'),
    c('Lab values', 'Calcium (total) normal range', '9.0–10.5 mg/dL'),
    c('Lab values', 'Magnesium normal range', '1.8–2.6 mEq/L'),
    c('Lab values', 'Phosphorus normal range', '3.0–4.5 mg/dL'),
    c('Lab values', 'Chloride normal range', '98–106 mEq/L'),
    c('Lab values', 'Fasting blood glucose normal', '70–99 mg/dL'),
    c('Lab values', 'HbA1c: normal and diabetes goal', 'Normal under 5.7%. Prediabetes 5.7–6.4%. Diabetes 6.5% or higher. Usual treatment goal under 7%.'),
    c('Lab values', 'BUN normal range', '10–20 mg/dL'),
    c('Lab values', 'Creatinine normal range', 'About 0.6–1.2 mg/dL (slightly lower in females)'),
    c('Lab values', 'Hemoglobin normal range', 'Male 14–18 g/dL · Female 12–16 g/dL'),
    c('Lab values', 'Hematocrit normal range', 'Male 42–52% · Female 37–47%'),
    c('Lab values', 'WBC normal range', '5,000–10,000/mm³'),
    c('Lab values', 'Platelets normal range', '150,000–400,000/mm³ (bleeding precautions under 50,000; spontaneous bleeding risk under 20,000)'),
    c('Lab values', 'INR: normal and on warfarin', 'Normal 0.8–1.1. Therapeutic on warfarin usually 2–3 (2.5–3.5 for mechanical valves).'),
    c('Lab values', 'aPTT: normal and on heparin', 'Normal about 30–40 sec. Therapeutic on heparin 1.5–2.5 × control.'),
    c('Lab values', 'Absolute neutrophil count: neutropenic precautions', 'ANC under 1,000/mm³ (severe under 500)'),
    c('Lab values', 'Serum albumin normal', '3.5–5.0 g/dL'),
    c('Lab values', 'Serum osmolality normal', '285–295 mOsm/kg'),
    c('Lab values', 'Urine specific gravity normal', '1.005–1.030'),
    c('Lab values', 'Lactate: normal and sepsis concern', 'Normal under 2 mmol/L. 4 or higher = severe hypoperfusion and a 30 mL/kg fluid bolus.'),

    // ABGs
    c('ABGs', 'ABG normal values', 'pH 7.35–7.45 · PaCO2 35–45 mmHg · HCO3 22–26 mEq/L · PaO2 80–100 mmHg'),
    c('ABGs', 'What does ROME stand for?', 'Respiratory Opposite (pH and PaCO2 move in opposite directions). Metabolic Equal (pH and HCO3 move in the same direction).'),
    c('ABGs', 'Common cause of respiratory alkalosis', 'Hyperventilation (anxiety, pain, early PE, high altitude)'),
    c('ABGs', 'Common causes of metabolic acidosis', 'DKA, lactic acidosis (shock, sepsis), renal failure, diarrhea'),
    c('ABGs', 'Common causes of metabolic alkalosis', 'Vomiting, NG suction, excessive antacids or bicarbonate, hypokalemia from diuretics'),

    // Therapeutic drug levels
    c('Drug levels', 'Digoxin therapeutic level', '0.5–2.0 ng/mL. Hold if adult apical pulse is under 60.'),
    c('Drug levels', 'Lithium therapeutic level', '0.6–1.2 mEq/L. Toxicity above 1.5.'),
    c('Drug levels', 'Phenytoin therapeutic level', '10–20 mcg/mL'),
    c('Drug levels', 'Theophylline therapeutic level', '10–20 mcg/mL'),
    c('Drug levels', 'Magnesium sulfate therapeutic level (preeclampsia)', 'About 4–7 mEq/L. Monitor RR (at least 12), reflexes, and urine output (at least 30 mL/hr).'),

    // Antidotes
    c('Antidotes', 'Heparin antidote', 'Protamine sulfate'),
    c('Antidotes', 'Warfarin antidote', 'Vitamin K (phytonadione); PCC for severe bleeding'),
    c('Antidotes', 'Opioid antidote', 'Naloxone'),
    c('Antidotes', 'Benzodiazepine antidote', 'Flumazenil'),
    c('Antidotes', 'Acetaminophen antidote', 'Acetylcysteine'),
    c('Antidotes', 'Digoxin antidote', 'Digoxin immune fab'),
    c('Antidotes', 'Magnesium sulfate toxicity antidote', 'Calcium gluconate'),
    c('Antidotes', 'Dabigatran reversal', 'Idarucizumab'),
    c('Antidotes', 'Iron toxicity antidote', 'Deferoxamine'),
    c('Antidotes', 'Organophosphate poisoning treatment', 'Atropine + pralidoxime'),
    c('Antidotes', 'Methotrexate toxicity rescue', 'Leucovorin (folinic acid)'),
    c('Antidotes', 'Anticholinergic toxicity antidote', 'Physostigmine'),

    // Isolation
    c('Isolation', 'Airborne precautions: which diseases?', '"MTV": Measles, TB, Varicella (also disseminated zoster). Negative-pressure room, N95.'),
    c('Isolation', 'Droplet precautions: which diseases?', 'Influenza, pertussis, mumps, rubella, N. meningitidis, mycoplasma pneumonia, diphtheria (pharyngeal), adenovirus. Surgical mask within 3–6 ft.'),
    c('Isolation', 'Contact precautions: which conditions?', 'MRSA, VRE, C. diff, scabies, lice, RSV, herpes simplex, impetigo, wound infections. Gown + gloves.'),
    c('Isolation', 'C. diff hand hygiene', 'Soap and water. Alcohol does NOT kill spores. Clean with bleach.'),
    c('Isolation', 'Order for donning PPE', 'Gown → Mask/respirator → Goggles/face shield → Gloves'),
    c('Isolation', 'Order for removing PPE', 'Gloves → Goggles/face shield → Gown → Mask/respirator → hand hygiene'),

    // Signs
    c('Signs', 'Chvostek and Trousseau signs indicate…', 'Hypocalcemia (also hypomagnesemia)'),
    c('Signs', 'Kernig and Brudzinski signs indicate…', 'Meningeal irritation (meningitis)'),
    c('Signs', 'Cullen and Grey Turner signs indicate…', 'Retroperitoneal bleeding (e.g., hemorrhagic pancreatitis)'),
    c('Signs', 'Murphy sign indicates…', 'Cholecystitis'),
    c('Signs', 'McBurney point tenderness / rebound tenderness indicates…', 'Appendicitis. Sudden pain RELIEF may mean rupture.'),
    c('Signs', 'Cushing triad', 'Widening pulse pressure (systolic HTN), bradycardia, irregular respirations: a LATE sign of increased ICP'),
    c('Signs', 'Beck triad', 'Hypotension, muffled heart sounds, JVD: cardiac tamponade'),
    c('Signs', 'Earliest sign of increased ICP', 'Change in level of consciousness'),
    c('Signs', 'Earliest sign of hypoxia', 'Restlessness/anxiety, then tachycardia. Cyanosis is late.'),

    // Positioning
    c('Positioning', 'Increased ICP positioning', 'HOB 30°, head midline, avoid neck and hip flexion'),
    c('Positioning', 'Suspected air embolism', 'Left side with head down (left lateral Trendelenburg)'),
    c('Positioning', 'After liver biopsy', 'Right side (lying on the site applies pressure)'),
    c('Positioning', 'Prolapsed umbilical cord', 'Knee-chest or Trendelenburg. Gloved hand lifts the presenting part off the cord. Call for help.'),
    c('Positioning', 'After total hip replacement (posterior approach)', 'Abduction pillow. No hip flexion beyond 90°, no crossing legs, no internal rotation.'),
    c('Positioning', 'Late decelerations / supine hypotension in pregnancy', 'Left lateral position'),
    c('Positioning', 'Hypovolemic shock', 'Supine with legs elevated (passive leg raise). Avoid full Trendelenburg.'),
    c('Positioning', 'Autonomic dysreflexia', 'Sit upright and lower the legs, then find the cause (usually a full bladder)'),
    c('Positioning', 'After a supratentorial craniotomy', 'HOB 30° or higher'),

    // Insulin
    c('Insulin', 'Rapid-acting insulin (lispro, aspart): onset/peak', 'Onset about 15 min · Peak about 1 hr · Duration 3–4 hr. Give with meals.'),
    c('Insulin', 'Short-acting (regular) insulin: onset/peak', 'Onset 30–60 min · Peak 2–3 hr · Duration 5–8 hr. The insulin given IV.'),
    c('Insulin', 'Intermediate (NPH) insulin: onset/peak', 'Onset 1–2 hr · Peak 4–12 hr · Duration 12–18 hr. Cloudy; roll, don’t shake.'),
    c('Insulin', 'Long-acting (glargine, detemir)', 'No pronounced peak, about 24 hr. Never mix with other insulins.'),
    c('Insulin', 'Mixing insulins', 'Clear (regular) before cloudy (NPH)'),

    // Med classes
    c('Med classes', '-pril', 'ACE inhibitors: dry cough, angioedema, hyperkalemia'),
    c('Med classes', '-sartan', 'ARBs: hyperkalemia, no cough'),
    c('Med classes', '-olol', 'Beta-blockers: bradycardia, hypotension, may mask hypoglycemia. Caution in asthma (nonselective).'),
    c('Med classes', '-dipine', 'Calcium channel blockers (dihydropyridine): hypotension, peripheral edema. Avoid grapefruit.'),
    c('Med classes', '-statin', 'HMG-CoA reductase inhibitors: report muscle pain (rhabdomyolysis). Check liver function.'),
    c('Med classes', '-prazole', 'Proton pump inhibitors: take before breakfast'),
    c('Med classes', '-tidine', 'H2 receptor blockers'),
    c('Med classes', '-azepam / -azolam', 'Benzodiazepines: sedation, respiratory depression'),
    c('Med classes', '-mycin / -micin (aminoglycosides)', 'Gentamicin, tobramycin: nephrotoxic and ototoxic. Monitor peak and trough. Careful: erythromycin, azithromycin and clarithromycin also end in -mycin but are macrolides, not aminoglycosides.'),
    c('Med classes', '-floxacin', 'Fluoroquinolones: tendon rupture, QT prolongation'),
    c('Med classes', '-parin', 'Heparins (heparin, enoxaparin): bleeding, HIT. Monitor platelets.'),
    c('Med classes', '-xaban', 'Factor Xa inhibitors (apixaban, rivaroxaban): bleeding'),

    // Maternity & peds
    c('Maternity', 'VEAL CHOP', 'Variable = Cord compression · Early = Head compression · Accelerations = OK · Late = Placental insufficiency'),
    c('Maternity', 'Normal fetal heart rate', '110–160/min'),
    c('Maternity', 'Magnesium toxicity signs', 'RR under 12, absent DTRs, urine output under 30 mL/hr, decreased LOC. Stop the infusion and give calcium gluconate.'),
    c('Maternity', 'APGAR scored at…', '1 and 5 minutes: heart rate, respiratory effort, muscle tone, reflex irritability, color. 7–10 normal.'),
    c('Maternity', 'Normal newborn heart rate and respirations', 'HR 110–160/min · RR 30–60/min'),
    c('Maternity', 'Rho(D) immune globulin is given when…', 'Rh-negative, unsensitized mother: at 28 weeks and within 72 hours of birth of an Rh-positive infant'),
    c('Development', 'Erikson: infant (0–1 yr)', 'Trust vs mistrust'),
    c('Development', 'Erikson: toddler (1–3 yr)', 'Autonomy vs shame and doubt'),
    c('Development', 'Erikson: preschool (3–6 yr)', 'Initiative vs guilt'),
    c('Development', 'Erikson: school age (6–12 yr)', 'Industry vs inferiority'),
    c('Development', 'Erikson: adolescent', 'Identity vs role confusion'),
    c('Development', 'When does the posterior fontanel close?', 'By 2–3 months (anterior by 12–18 months)'),
    c('Development', 'Birth weight doubles / triples by…', 'Doubles by 5–6 months, triples by 12 months')
  ];
  return list.map((x, i) => Object.assign({ id: 'fc' + i }, x));
})();
