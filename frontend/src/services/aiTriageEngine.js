// AI Hospital Assistant Triage & Medical Reasoning Engine
// Handles conversational queries, hospital FAQs, and comprehensive clinical symptom triage.

export function analyzeSymptoms(userInput) {
  const text = (userInput || "").trim().toLowerCase();

  // -------------------------------------------------------------
  // 1. GREETINGS & INTRODUCTIONS
  // -------------------------------------------------------------
  const isGreeting = /^(?:h(?:i+|e+y+|ell+o+)|good\s+(?:morning|afternoon|evening)|greetings|howdy|hola)(?:\s+(?:there|how are you|how's it going))?[.!?,\s]*$/i.test(text);

  if (isGreeting) {
    return {
      isConversational: true,
      text: "Hello! I am Dr. Nova AI, your clinical triage assistant at PulseGuard Medical Center. I am here to assist you 24/7 with:\n\n• Assessing symptoms & identifying urgent red flags\n• Recommending the appropriate medical specialty\n• Booking an appointment with our on-duty physicians\n• Providing at-home first aid & questions to ask your doctor\n\nHow are you feeling today, or what symptoms are you experiencing?",
      triageData: null
    };
  }

  // -------------------------------------------------------------
  // 2. GRATITUDE & POLITE CLOSINGS
  // -------------------------------------------------------------
  if (/^(?:(?:ok(?:ay)?|alright|got it)[,\s]+)?(?:thank\s+you(?:\s+so\s+much)?|thanks?(?:\s+(?:a lot|so much))?|thx|ty|appreciate\s+it|bye|goodbye)(?:\s+(?:bye|goodbye))?[.!?,\s]*$/i.test(text)) {
    return {
      isConversational: true,
      text: "You're very welcome! Your health and well-being are our highest priority. If your symptoms change or worsen, please don't hesitate to check back with me or contact our 24/7 Emergency Dispatch at (800) 555-0199. Take care and stay safe!",
      triageData: null
    };
  }

  // -------------------------------------------------------------
  // 3. HOSPITAL INFORMATION & FAQ INQUIRIES
  // -------------------------------------------------------------
  // Visiting hours & timings
  if (text.includes("visiting hour") || text.includes("visiting time") || text.includes("hospital timing") || text.includes("hours of operation") || text.includes("open hour")) {
    return {
      isConversational: true,
      text: "🏥 PulseGuard Medical Center Operating Hours:\n\n• Emergency & Trauma Center (Level 1): Open 24 hours, 7 days a week, 365 days a year.\n• Outpatient Specialty Clinics: Monday - Saturday, 7:00 AM - 9:00 PM.\n• Inpatient Visiting Hours: General Wards 9:00 AM - 8:00 PM; ICU visiting 10:00 AM - 1:00 PM & 5:00 PM - 7:00 PM.\n• Pathology & Diagnostic Radiology: 24/7 for acute cases; walk-ins 6:30 AM - 8:00 PM.",
      triageData: null
    };
  }

  // Location & Address
  if (text.includes("where are you") || text.includes("location") || text.includes("address") || text.includes("where is the hospital") || text.includes("directions")) {
    return {
      isConversational: true,
      text: "📍 Hospital Address & Location:\n\nPulseGuard Medical Center\n742 Medical Center Blvd, Suite 100, Innovation District\nMain Entrance: Gate A (Ambulance Bay at Gate B, Ground Floor)\n\n🚗 Parking: Free 2-hour visitor parking in Parking Deck 1 and valet service at the Main Pavilion.",
      triageData: null
    };
  }

  // Insurance accepted
  if (text.includes("insurance") || text.includes("medicare") || text.includes("medicaid") || text.includes("coverage") || text.includes("cost") || text.includes("billing")) {
    return {
      isConversational: true,
      text: "💳 Accepted Insurance & Payment Programs:\n\nPulseGuard Medical Center accepts major nationwide insurance providers, including:\n• Blue Cross Blue Shield, Aetna, Cigna, UnitedHealthcare\n• Medicare (Part A, B, and Advantage) & State Medicaid\n• Humana, Kaiser Permanente (affiliated referrals)\n• FSA / HSA cards accepted for all consultations and lab services.\n• Transparent, self-pay sliding scale rates available for uninsured patients.",
      triageData: null
    };
  }

  // How to book appointment
  if ((text.includes("book") || text.includes("appointment") || text.includes("schedule")) && (text.includes("how") || text.includes("can i") || text.length < 35)) {
    return {
      isConversational: true,
      text: "📅 Booking an Appointment:\n\nYou can easily book an appointment right here on PulseGuard:\n1. Click the 'Specialist Appointment Booking' tab in the top navigation.\n2. Choose your specialty department (Cardiology, Neurology, Pediatrics, Orthopedics, etc.).\n3. Select your preferred on-duty doctor, date, and convenient time slot.\n4. Confirm your patient details for an instant digital appointment pass!",
      triageData: null
    };
  }

  // -------------------------------------------------------------
  // 4. CRITICAL EMERGENCY RED FLAGS (Cardiac, Stroke, Anaphylaxis, Severe Trauma)
  // -------------------------------------------------------------
  const isCardiacEmergency = 
    (text.includes("chest") && (text.includes("pain") || text.includes("tight") || text.includes("pressure") || text.includes("crushing") || text.includes("heaviness") || text.includes("burn") || text.includes("ache") || text.includes("discomfort"))) ||
    (text.includes("heart") && (text.includes("attack") || text.includes("racing") || text.includes("pounding") || text.includes("fluttering"))) ||
    (text.includes("shortness of breath") && (text.includes("chest") || text.includes("sweat") || text.includes("dizzy") || text.includes("arm")));

  const isStrokeEmergency = 
    text.includes("slurred speech") || 
    text.includes("face drooping") || 
    text.includes("facial droop") ||
    (text.includes("arm") && text.includes("weak")) || 
    text.includes("sudden numbness") ||
    text.includes("can't speak") ||
    text.includes("cant speak") ||
    text.includes("stroke") ||
    text.includes("loss of vision") ||
    text.includes("double vision sudden");

  const isAnaphylaxis = 
    (text.includes("throat") && (text.includes("closing") || text.includes("swelling") || text.includes("tight"))) ||
    text.includes("swollen tongue") || 
    text.includes("swollen lips") ||
    text.includes("difficulty breathing after eating") || 
    (text.includes("bee sting") && text.includes("breath"));

  const isSevereTrauma = 
    text.includes("uncontrolled bleeding") ||
    text.includes("arterial bleed") ||
    text.includes("deep laceration") ||
    text.includes("unconscious") ||
    text.includes("passed out") ||
    text.includes("collapsed") ||
    text.includes("head trauma severe");

  const mentionsFever = /\b(?:fever|febrile|temperature)\b/.test(text);
  const hasOtherTriageSymptoms = /\b(?:cough|breath|wheez|asthma|bronchitis|phlegm|mucus|flu|covid|pneumonia|sore throat|congestion|headache|migraine|aura|concussion|dizz(?:y|iness)|vertigo|faint|stomach|abdomen|abdominal|belly|nausea|vomit|diarrhea|cramp|chest pain|heart attack|rash|itch|eczema|acne|hives|blister|knee|joint|fracture|sprain|back pain|neck pain)\b/.test(text);
  const isFeverEmergency = mentionsFever && (
    text.includes("stiff neck") ||
    text.includes("confusion") ||
    text.includes("seizure") ||
    text.includes("hard to wake") ||
    text.includes("difficult to wake") ||
    text.includes("can't breathe") ||
    text.includes("cannot breathe") ||
    text.includes("blue lips")
  );

  if (isCardiacEmergency || isStrokeEmergency || isAnaphylaxis || isSevereTrauma || isFeverEmergency) {
    const conditionTitle = isCardiacEmergency
      ? "Acute Coronary Syndrome (Myocardial Infarction / Angina)"
      : isStrokeEmergency
      ? "Acute Ischemic Stroke (CVA - Cerebrovascular Accident)"
      : isAnaphylaxis
      ? "Severe Systemic Anaphylaxis / Airway Compromise"
      : isFeverEmergency
      ? "Fever with a potentially serious warning sign"
      : "Major Acute Trauma / Hemorrhagic Shock";

    return {
      isConversational: false,
      text: `🚨 CRITICAL EMERGENCY ALERT: Your symptoms strongly indicate a potential life-threatening emergency. Immediate clinical evaluation is required.`,
      triageData: {
        urgency: "CRITICAL",
        urgencyLabel: "Critical Emergency (Level 1 Trauma ER)",
        badgeColor: "bg-red-600 text-white shadow-md shadow-red-500/30",
        alertClass: "border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200",
        recommendedDept: "emergency",
        departmentName: "Emergency & Trauma Level 1",
        recommendedDoctorId: "doc-6",
        summary: "High-acuity physiological compromise detected. Do not delay or attempt to drive yourself to the clinic; emergency paramedic intervention is indicated immediately.",
        possibleConditions: [
          { name: conditionTitle, likelihood: "High Priority Alert" },
          { name: "Acute Cardiopulmonary / Cerebrovascular Compromise", likelihood: "Rule Out Immediately" },
          { name: "Hemodynamic Instability", likelihood: "Emergency Verification" }
        ],
        firstAid: [
          "Activate the red Emergency SOS button or dial 911 / (800) 555-0199 immediately.",
          isCardiacEmergency ? "If advised by 911 dispatch, chew one 325mg non-enteric Aspirin (unless allergic or actively bleeding)." : "Place patient in a comfortable seated position with head elevated at 30-45 degrees.",
          "Do NOT drive yourself; await paramedic emergency transport equipped with continuous 12-lead ECG telemetry.",
          "Loosen tight neckwear, belts, and constrictive clothing.",
          "If anaphylaxis is suspected and an Epinephrine auto-injector (EpiPen) is available, administer into outer thigh immediately."
        ],
        redFlags: [
          "Radiating pressure to left arm, neck, shoulder blade, or lower jaw",
          "Sudden facial drooping, arm weakness, or slurred/garbled speech (F.A.S.T.)",
          "Inability to inhale sufficient air, audible wheezing, or blue tint around lips (cyanosis)",
          "Loss of consciousness, acute syncope, or profuse cold diaphoresis (clammy sweats)"
        ],
        suggestedQuestions: [
          "What does the immediate 12-lead ECG and high-sensitivity serial troponin panel indicate?",
          "Is emergency cardiac catheterization (PCI) or thrombolytic therapy required?",
          "What are my continuous telemetry oxygenation and blood pressure parameters?"
        ]
      }
    };
  }

  // Fever needs its own assessment instead of falling through to the generic triage.
  if (mentionsFever && !hasOtherTriageSymptoms) {
    const isChild = /\b(?:child|baby|infant|toddler|pediatric|kid|son|daughter|newborn)\b/.test(text);
    const isYoungInfant = /\b(?:under|less than|younger than)\s*(?:3|three)\s*months?\b/.test(text) ||
      (text.includes("newborn") && text.includes("fever"));
    const isHighFever = /\b(?:103|104|105|106)\s*°?\s*(?:f|fahrenheit)\b|\b(?:39[.]?5|40|41)\s*°?\s*(?:c|celsius)\b/.test(text);
    const isProlongedFever = /\b(?:3|three|4|four|5|five)\s+days?\b/.test(text);
    const isUrgentFever = isYoungInfant || isHighFever || isProlongedFever;
    const departmentName = isChild ? "Pediatrics & Child Health" : "Internal Medicine";

    return {
      isConversational: false,
      text: "Fever can have many causes, and I can't determine the cause from fever alone. What is the measured temperature and unit (°C or °F), how long has it lasted, how old is the person, and are there other symptoms?",
      triageData: {
        urgency: isUrgentFever ? "URGENT" : "ROUTINE",
        urgencyLabel: isYoungInfant
          ? "Urgent: Fever in an Infant Under 3 Months"
          : isUrgentFever
          ? "Fever — Prompt Clinical Advice"
          : "Fever Symptom Assessment",
        badgeColor: isUrgentFever ? "bg-amber-500 text-white" : "bg-teal-600 text-white",
        alertClass: "border-amber-300 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200",
        recommendedDept: isChild ? "pediatrics" : "internal",
        departmentName,
        recommendedDoctorId: isChild ? "doc-4" : "doc-5",
        summary: isYoungInfant
          ? "A measured temperature of 38°C (100.4°F) or higher in an infant under 3 months needs prompt medical assessment. Contact a clinician now."
          : "Fever is a symptom, not a diagnosis. Temperature, duration, age, hydration, and accompanying symptoms help determine the right next step.",
        possibleConditions: [],
        firstAid: [
          "Measure the temperature with a thermometer and note the reading, unit, and time.",
          "Drink fluids regularly and rest; wear light, comfortable clothing.",
          "If using a fever medicine, follow its label and a clinician's advice. Do not give aspirin to children."
        ],
        redFlags: [
          "Difficulty breathing, blue lips, confusion, a seizure, or being hard to wake — seek emergency care now.",
          "Stiff neck with fever, or a new purple/non-blanching rash — seek urgent medical care.",
          "A measured temperature of 38°C (100.4°F) or higher in a baby under 3 months — contact a clinician promptly.",
          "Fever around 39.5°C (103°F) or higher, lasting 3 days or more, worsening, or with very little/dark urine — contact a clinician."
        ],
        suggestedQuestions: [
          "What is the measured temperature and how was it taken?",
          "When did the fever start, and is it getting better or worse?",
          "How old is the person, and what other symptoms or medical conditions are present?"
        ]
      }
    };
  }

  // -------------------------------------------------------------
  // 5. GASTROINTESTINAL & ABDOMINAL PAIN
  // -------------------------------------------------------------
  if (text.includes("stomach") || text.includes("abdomen") || text.includes("abdominal") || text.includes("belly") || 
      text.includes("nausea") || text.includes("vomit") || text.includes("diarrhea") || text.includes("cramp") || 
      text.includes("food poisoning") || text.includes("acid reflux") || text.includes("heartburn") || text.includes("constipation")) {
    
    const isAppendicitis = text.includes("lower right") || (text.includes("right side") && text.includes("sharp")) || (text.includes("fever") && text.includes("stomach"));
    const isSevereGI = text.includes("blood in stool") || text.includes("black stool") || text.includes("vomiting blood") || text.includes("unbearable stomach");

    return {
      isConversational: false,
      text: `I have analyzed your gastrointestinal presentation. Here is your clinical triage breakdown:`,
      triageData: {
        urgency: isSevereGI || isAppendicitis ? "CRITICAL" : "URGENT",
        urgencyLabel: isSevereGI || isAppendicitis ? "Urgent / Emergency Surgical Review" : "Urgent Gastroenterology Consult",
        badgeColor: isSevereGI || isAppendicitis ? "bg-red-600 text-white" : "bg-amber-500 text-white",
        alertClass: "border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-950 dark:text-amber-200",
        recommendedDept: isSevereGI || isAppendicitis ? "emergency" : "internal",
        departmentName: isSevereGI || isAppendicitis ? "Emergency & Trauma Level 1" : "Internal Medicine & Gastroenterology",
        recommendedDoctorId: isSevereGI || isAppendicitis ? "doc-6" : "doc-5",
        summary: isAppendicitis 
          ? "Focal right lower quadrant pain with peritoneal signs requires prompt surgical evaluation to rule out acute appendicitis."
          : "Gastrointestinal distress with mucosal irritation. Clinical evaluation advised to rule out acute gastroenteritis, biliary colic, or peptic ulcer disease.",
        possibleConditions: [
          { name: isAppendicitis ? "Acute Appendicitis / Peritonitis" : "Acute Infectious Gastroenteritis", likelihood: "74%" },
          { name: "Peptic Ulcer Disease / Erosive Gastritis", likelihood: "52%" },
          { name: "Biliary Colic / Cholecystitis", likelihood: "35%" }
        ],
        firstAid: [
          "Take nothing by mouth (NPO) except small sips of clear water or electrolyte solution; avoid solid food for 4-6 hours.",
          "Do NOT apply direct high heat or take NSAIDs (ibuprofen, aspirin) as they can aggravate gastrointestinal bleeding or mask surgical signs.",
          "Rest in a side-lying fetal position with knees drawn up to relieve abdominal wall tension.",
          "Sip Oral Rehydration Salts (ORS) slowly if experiencing diarrhea or fluid loss."
        ],
        redFlags: [
          "Rigid, board-like abdomen that hurts intensely when pressed and quickly released (rebound tenderness)",
          "Vomiting red blood or dark coffee-ground material",
          "Dark tarry black stools (melena) or bright red rectal bleeding",
          "High fever (>101.5°F) with inability to keep any fluids down for over 12 hours"
        ],
        suggestedQuestions: [
          "Is an abdominal ultrasound or IV-contrast abdominal CT scan indicated?",
          "Are blood electrolytes, lipase, and liver enzymes within normal parameters?",
          "Should a prescription antiemetic (e.g. Ondansetron) or proton pump inhibitor be initiated?"
        ]
      }
    };
  }

  // -------------------------------------------------------------
  // 6. RESPIRATORY & PULMONOLOGY (Cough, Asthma, Wheezing, Flu, Bronchitis)
  // -------------------------------------------------------------
  if (text.includes("cough") || text.includes("breath") || text.includes("wheez") || text.includes("asthma") || 
      text.includes("bronchitis") || text.includes("phlegm") || text.includes("mucus") || text.includes("flu") || 
      text.includes("covid") || text.includes("pneumonia") || text.includes("sore throat") || text.includes("congestion")) {
    
    const isRespiratoryDistress = text.includes("can't breathe") || text.includes("gasping") || text.includes("blue lips") || text.includes("severe asthma");

    return {
      isConversational: false,
      text: `I have evaluated your respiratory and pulmonary symptoms. Here is your prioritized triage profile:`,
      triageData: {
        urgency: isRespiratoryDistress ? "CRITICAL" : "URGENT",
        urgencyLabel: isRespiratoryDistress ? "Critical Airway Emergency" : "Urgent Pulmonology & Respiratory Care",
        badgeColor: isRespiratoryDistress ? "bg-red-600 text-white" : "bg-teal-600 text-white",
        alertClass: "border-teal-400 bg-teal-50 dark:bg-teal-950/40 text-teal-950 dark:text-teal-200",
        recommendedDept: isRespiratoryDistress ? "emergency" : "internal",
        departmentName: isRespiratoryDistress ? "Emergency & Trauma Level 1" : "Internal Medicine & Pulmonology",
        recommendedDoctorId: isRespiratoryDistress ? "doc-6" : "doc-5",
        summary: mentionsFever
          ? "Respiratory symptoms with fever reported. Record the measured temperature and monitor breathing and hydration; assessment depends on severity, duration, and age."
          : "Respiratory tract involvement noted. Pulse oximetry monitoring, breath sound auscultation, and airway management recommended.",
        possibleConditions: [
          { name: "Acute Bronchitis / Viral Tracheobronchitis", likelihood: "68%" },
          { name: "Reactive Airway Disease / Asthma Exacerbation", likelihood: "54%" },
          { name: "Community-Acquired Pneumonia", likelihood: "38%" }
        ],
        firstAid: [
          ...(mentionsFever ? ["Measure and record the temperature; drink fluids regularly and rest."] : []),
          "Sit upright in a 'tripod position' (leaning forward with hands on knees) to optimize lung expansion.",
          "Use your rescue bronchodilator inhaler (Albuterol) with a spacer if diagnosed with asthma.",
          "Use a warm-mist humidifier or breathe steam from a warm shower to loosen viscous bronchial secretions.",
          "Monitor peripheral oxygen saturation (SpO2) with a pulse oximeter if available (target >= 95%)."
        ],
        redFlags: [
          ...(mentionsFever ? ["Very high or persistent fever, worsening condition, or fever in an infant under 3 months — contact a clinician promptly."] : []),
          "SpO2 dropping below 92% on room air",
          "Intercostal retractions (skin sinking between ribs when breathing)",
          "Coughing up significant amounts of bright red blood (hemoptysis)",
          "Inability to speak in full sentences without pausing to catch breath"
        ],
        suggestedQuestions: [
          "Is a PA/lateral chest X-ray indicated to check for infiltrates or consolidation?",
          "Would a short course of oral corticosteroids or bronchodilator nebulizer help?",
          "Should a viral PCR respiratory multiplex panel (Flu A/B, RSV, SARS-CoV-2) be conducted?"
        ]
      }
    };
  }

  // -------------------------------------------------------------
  // 7. NEUROLOGICAL & HEADACHE (Migraine, Stroke, Concussion, Vertigo)
  // -------------------------------------------------------------
  if (text.includes("headache") || text.includes("migraine") || text.includes("aura") || text.includes("concussion") || 
      text.includes("dizzy") || text.includes("vertigo") || text.includes("head hurt") || text.includes("lighthead") || text.includes("faint")) {
    
    const isThunderclap = text.includes("worst headache") || text.includes("thunderclap") || text.includes("stiff neck") || text.includes("hit by bat");

    return {
      isConversational: false,
      text: `I have processed your neurological symptom profile. Here are the clinical findings and guidance:`,
      triageData: {
        urgency: isThunderclap ? "CRITICAL" : "URGENT",
        urgencyLabel: isThunderclap ? "Critical — Rule Out Subarachnoid Hemorrhage" : "Urgent Neurology Assessment",
        badgeColor: isThunderclap ? "bg-red-600 text-white" : "bg-purple-600 text-white",
        alertClass: "border-purple-300 bg-purple-50 dark:bg-purple-950/40 text-purple-950 dark:text-purple-200",
        recommendedDept: isThunderclap ? "emergency" : "neurology",
        departmentName: "Neurology & Brain Center",
        recommendedDoctorId: "doc-2",
        summary: "Neuro-vascular symptom constellation identified. Assessment focuses on cranial nerve integrity, intracranial pressure, and vascular cephalea.",
        possibleConditions: [
          { name: "Migraine with Sensory / Visual Aura", likelihood: "78%" },
          { name: "Cervicogenic Tension Cephalea", likelihood: "48%" },
          { name: "Benign Paroxysmal Positional Vertigo (BPPV)", likelihood: "32%" }
        ],
        firstAid: [
          "Rest in a quiet, dark, and well-ventilated room with eyes closed.",
          "Place a cool gel pack or cold compress across the forehead and temples.",
          "Hydrate with 500mL of electrolyte-rich fluids; avoid bright screens, caffeine, and aged cheeses.",
          "Take physician-approved migraine-specific abortives (e.g. Triptan) or NSAIDs if early in the attack."
        ],
        redFlags: [
          "Headache that reaches maximum 10/10 explosive intensity in under 60 seconds ('thunderclap')",
          "High fever combined with severe neck stiffness and photophobia (meningismus)",
          "New motor deficit, facial droop, unequal pupil dilation, or confusion"
        ],
        suggestedQuestions: [
          "Is a non-contrast brain CT or brain MRI indicated to exclude structural anomalies?",
          "Would a modern CGRP receptor antagonist (e.g., Ubrogepant, Rimegepant) be suitable?",
          "Are preventative daily prophylactics advised given my attack frequency?"
        ]
      }
    };
  }

  // -------------------------------------------------------------
  // 8. PEDIATRICS & INFANTS
  // -------------------------------------------------------------
  if (text.includes("child") || text.includes("baby") || text.includes("infant") || text.includes("toddler") || 
      text.includes("pediatric") || text.includes("kid") || text.includes("son") || text.includes("daughter") || text.includes("ear tugging")) {
    
    return {
      isConversational: false,
      text: `I have reviewed the pediatric symptoms reported. Here is our pediatric clinical triage review:`,
      triageData: {
        urgency: "URGENT",
        urgencyLabel: "Urgent Pediatric Care",
        badgeColor: "bg-sky-600 text-white",
        alertClass: "border-sky-300 bg-sky-50 dark:bg-sky-950/40 text-sky-950 dark:text-sky-200",
        recommendedDept: "pediatrics",
        departmentName: "Pediatrics & Child Health",
        recommendedDoctorId: "doc-3",
        summary: "Pediatric assessment flagged. Pediatric physiology requires strict weight-adjusted antipyretics and careful hydration surveillance.",
        possibleConditions: [
          { name: "Pediatric Croup (Laryngotracheobronchitis)", likelihood: "68%" },
          { name: "Acute Otitis Media (Middle Ear Infection)", likelihood: "54%" },
          { name: "Viral Bronchiolitis (RSV)", likelihood: "42%" }
        ],
        firstAid: [
          "Offer small, frequent sips of oral electrolyte maintenance solution (Pedialyte).",
          "For barking cough, sit with the child in a steam-filled bathroom for 15 minutes or expose to cool night air.",
          "Check weight before administering pediatric Acetaminophen or Ibuprofen (Never give Aspirin to children).",
          "Ensure child produces at least 3-4 wet diapers or voids every 24 hours."
        ],
        redFlags: [
          "Stridor (high-pitched squeaking sound when breathing in at rest)",
          "Extreme lethargy, floppiness, or inability to wake the child",
          "Sunken fontanelle, absence of tears when crying, or dry sticky lips"
        ],
        suggestedQuestions: [
          "Does my child need an otoscopic exam for tympanic membrane bulging?",
          "What is the exact milligram dosage of antipyretic based on today's weight in kilograms?",
          "Are signs of lower airway bronchospasm present?"
        ]
      }
    };
  }

  // -------------------------------------------------------------
  // 9. ORTHOPEDICS, BONE, JOINTS & TRAUMA
  // -------------------------------------------------------------
  if (text.includes("knee") || text.includes("ankle") || text.includes("joint") || text.includes("bone") || 
      text.includes("sprain") || text.includes("back pain") || text.includes("swelling") || text.includes("shoulder") || 
      text.includes("wrist") || text.includes("fracture") || text.includes("twist") || text.includes("ligament")) {
    
    const isFractureRisk = text.includes("heard pop") || text.includes("pop") || text.includes("cannot walk") || text.includes("cant walk") || text.includes("deformed");

    return {
      isConversational: false,
      text: `I have analyzed your orthopedic and musculoskeletal symptoms. Here is the clinical summary:`,
      triageData: {
        urgency: isFractureRisk ? "URGENT" : "ROUTINE",
        urgencyLabel: isFractureRisk ? "Urgent Orthopedic Evaluation (X-Ray Required)" : "Moderate / Outpatient Orthopedic Consult",
        badgeColor: isFractureRisk ? "bg-amber-600 text-white" : "bg-emerald-600 text-white",
        alertClass: "border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-200",
        recommendedDept: "orthopedics",
        departmentName: "Orthopedics & Sports Medicine",
        recommendedDoctorId: "doc-4",
        summary: "Mechanical joint trauma or structural ligamentous injury. Imaging and joint laxity tests are recommended to determine structural stability.",
        possibleConditions: [
          { name: "Ligamentous Sprain (ACL / MCL or ATFL Sprain)", likelihood: "64%" },
          { name: "Meniscal Cartilage Tear / Micro-fracture", likelihood: "51%" },
          { name: "Acute Tendinitis or Joint Effusion", likelihood: "36%" }
        ],
        firstAid: [
          "Follow the P.R.I.C.E. protocol: Protect, Rest, Ice (15 mins on / 30 mins off), Compress, and Elevate above heart level.",
          "Do not bear weight on the injured limb if sharp pain or buckling occurs; use crutches or splinting.",
          "Apply an elastic compression wrap starting from distal to proximal, ensuring good capillary refill in toes/fingers.",
          "Take an approved anti-inflammatory (NSAID) with food if not contraindicated."
        ],
        redFlags: [
          "Inability to bear weight for more than 4 steps immediately and in the clinic (Ottawa criteria)",
          "Visible anatomical limb deformity or abnormal joint angle",
          "Loss of sensation, tingling, or coldness in the extremity below the injury"
        ],
        suggestedQuestions: [
          "Do I need digital weight-bearing X-rays or high-resolution MRI of the joint?",
          "Is a hinged stabilizer brace or cast immobilization indicated?",
          "What is the recommended physical therapy protocol before return to sports?"
        ]
      }
    };
  }

  // -------------------------------------------------------------
  // 10. DERMATOLOGY, SKIN & RASH
  // -------------------------------------------------------------
  if (text.includes("skin") || text.includes("rash") || text.includes("mole") || text.includes("itch") || 
      text.includes("eczema") || text.includes("acne") || text.includes("hives") || text.includes("blister") || text.includes("burn")) {
    
    return {
      isConversational: false,
      text: `I have reviewed your dermatological symptoms. Here is the clinical assessment:`,
      triageData: {
        urgency: "ROUTINE",
        urgencyLabel: "Routine Dermatology Consultation",
        badgeColor: "bg-pink-600 text-white",
        alertClass: "border-pink-300 bg-pink-50 dark:bg-pink-950/40 text-pink-950 dark:text-pink-200",
        recommendedDept: "dermatology",
        departmentName: "Dermatology & Skin Science",
        recommendedDoctorId: "doc-7",
        summary: "Cutaneous eruption or epidermal barrier compromise. Dermoscopic inspection and targeted topical pharmacotherapy indicated.",
        possibleConditions: [
          { name: "Contact Dermatitis / Allergic Eczema", likelihood: "72%" },
          { name: "Acute Urticaria (Hives)", likelihood: "46%" },
          { name: "Nummular Dermatitis / Psoriasis Vulgaris", likelihood: "32%" }
        ],
        firstAid: [
          "Avoid hot water and scented soaps; cleanse with lukewarm water and a syndet barrier cleanser.",
          "Apply a ceramide-rich emollient cream or 1% hydrocortisone to intact skin twice daily.",
          "Avoid scratching to prevent secondary bacterial infection (impetigo); trim fingernails short.",
          "Take an oral second-generation antihistamine (Cetirizine, Loratadine) if itching interferes with sleep."
        ],
        redFlags: [
          "Rapidly spreading rash with facial/lip swelling or breathing distress",
          "Skin peeling off in sheets or mucosal blisters in mouth, eyes, or genitals (Stevens-Johnson syndrome)",
          "Petechial purple rash that does NOT turn pale when a clear glass is pressed against it"
        ],
        suggestedQuestions: [
          "Could this be a drug eruption or contact allergy to a specific allergen?",
          "Would a prescription topical calcineurin inhibitor (e.g. Tacrolimus) be suitable?",
          "Is a punch skin biopsy or patch testing recommended?"
        ]
      }
    };
  }

  // -------------------------------------------------------------
  // 11. GENERAL INTERNAL MEDICINE & SYSTEMIC INQUIRIES
  // -------------------------------------------------------------
  return {
    isConversational: false,
    text: `I have evaluated your symptoms: "${userInput}". Based on clinical triage protocols, here is your prioritized assessment:`,
    triageData: {
      urgency: "ROUTINE",
      urgencyLabel: "Routine Internal Medicine Consultation",
      badgeColor: "bg-teal-600 text-white",
      alertClass: "border-teal-300 bg-teal-50 dark:bg-teal-950/40 text-teal-950 dark:text-teal-200",
      recommendedDept: "internal",
      departmentName: "Internal Medicine & Prevention",
      recommendedDoctorId: "doc-5",
      summary: "Non-emergent systemic presentation. Recommended for comprehensive clinical evaluation, baseline blood chemistry, and preventive workup.",
      possibleConditions: [
        { name: "Metabolic or Micronutrient Variation (Iron, Vit D, Thyroid TSH)", likelihood: "58%" },
        { name: "Viral Upper Respiratory / Post-Viral Syndrome", likelihood: "44%" },
        { name: "Physiological Fatigue / Allostatic Stress Reaction", likelihood: "36%" }
      ],
      firstAid: [
        "Prioritize 7-8 hours of regular, restorative sleep in a cool, quiet room.",
        "Maintain adequate hydration (2.0 to 2.5 liters of water daily).",
        "Keep a daily symptom log noting triggers, severity from 1-10, and times of onset.",
        "Eat balanced, whole-food meals to stabilize blood sugar and avoid rapid energy dips."
      ],
      redFlags: [
        "Unexplained rapid weight loss or drenching night sweats",
        "Persistent high fever (>102°F) lasting longer than 72 hours",
        "Development of acute chest tightness or difficulty breathing"
      ],
      suggestedQuestions: [
        "Should we order a Comprehensive Metabolic Panel, CBC, Thyroid TSH, and Ferritin test?",
        "Are there specific lifestyle or nutritional adjustments indicated?",
        "When is the recommended follow-up interval for re-evaluation?"
      ]
    }
  };
}
