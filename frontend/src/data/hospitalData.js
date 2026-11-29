export const hospitalInfo = {
  name: "PulseGuard Medical Center",
  tagline: "AI-Integrated Autonomous Healthcare & Clinical Hub",
  address: "Plot 14, Health City, Outer Ring Road, Bengaluru, Karnataka 560103",
  phone: "1800-555-PULSE / +91 80 4567 8900",
  emergencyPhone: "108 / 112 / +91 80 4567 8999",
  accreditation: "NABH & JCI Accredited • Level 1 Trauma & Critical Care Facility",
  operatingHours: "24/7 Emergency & Inpatient Services • OPD Clinics 8:00 AM - 8:00 PM"
};

export const liveTelemetry = {
  erWaitMinutes: 8,
  erTriageQueue: 3,
  icuBedsAvailable: 5,
  icuBedsTotal: 24,
  generalBedsAvailable: 38,
  generalBedsTotal: 140,
  activeDoctorsOnDuty: 42,
  activeNursesOnDuty: 118,
  activeAmbulancesReady: 9,
  activeAmbulanceDispatches: 2,
  orSurgeriesToday: 18
};

export const departments = [
  {
    id: "cardiology",
    name: "Cardiology & Vascular",
    icon: "HeartPulse",
    color: "from-rose-500 to-red-600",
    bgColor: "bg-rose-50 text-rose-700 border-rose-200",
    description: "Advanced cardiac intervention, rhythm management, and non-invasive telemetry.",
    leadDoctor: "Dr. Sarah Jenkins, MD, FACC",
    floor: "Wing C, Level 3",
    waitEstimate: "15 mins"
  },
  {
    id: "neurology",
    name: "Neurology & Brain Center",
    icon: "Brain",
    color: "from-purple-500 to-indigo-600",
    bgColor: "bg-purple-50 text-purple-700 border-purple-200",
    description: "Stroke rapid-response, epilepsy monitoring, cognitive neuroscience, and neurosurgery.",
    leadDoctor: "Dr. Marcus Vance, MD, PhD",
    floor: "Wing B, Level 4",
    waitEstimate: "20 mins"
  },
  {
    id: "emergency",
    name: "Emergency & Trauma Level 1",
    icon: "Siren",
    color: "from-amber-500 to-red-600",
    bgColor: "bg-red-50 text-red-700 border-red-200",
    description: "Immediate triage resuscitation, acute cardiac/trauma care, helicopter landing pad.",
    leadDoctor: "Dr. Robert Hayes, MD, FACEP",
    floor: "Ground Floor, ER Bay 1",
    waitEstimate: "8 mins"
  },
  {
    id: "pediatrics",
    name: "Pediatrics & Child Health",
    icon: "Baby",
    color: "from-sky-500 to-blue-600",
    bgColor: "bg-sky-50 text-sky-700 border-sky-200",
    description: "Compassionate neonatology, developmental assessment, and adolescent medicine.",
    leadDoctor: "Dr. Elena Rostova, MD",
    floor: "Wing A, Level 2",
    waitEstimate: "10 mins"
  },
  {
    id: "orthopedics",
    name: "Orthopedics & Sports Medicine",
    icon: "Bone",
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    description: "Robotic joint replacement, spinal rehabilitation, and athletic trauma recovery.",
    leadDoctor: "Dr. David Chen, MD, FAAOS",
    floor: "Wing C, Level 1",
    waitEstimate: "25 mins"
  },
  {
    id: "internal",
    name: "Internal Medicine & Prevention",
    icon: "Stethoscope",
    color: "from-teal-500 to-cyan-600",
    bgColor: "bg-teal-50 text-teal-700 border-teal-200",
    description: "Holistic chronic illness management, metabolic disorders, and diagnostic workups.",
    leadDoctor: "Dr. Amara Patel, MD",
    floor: "Wing B, Level 2",
    waitEstimate: "12 mins"
  },
  {
    id: "dermatology",
    name: "Dermatology & Skin Science",
    icon: "Sparkles",
    color: "from-fuchsia-500 to-pink-600",
    bgColor: "bg-pink-50 text-pink-700 border-pink-200",
    description: "Dermatopathology, oncologic screening, psoriasis clinic, and laser therapeutics.",
    leadDoctor: "Dr. Liam Thorne, MD",
    floor: "Wing A, Level 3",
    waitEstimate: "30 mins"
  },
  {
    id: "oncology",
    name: "Comprehensive Oncology",
    icon: "Activity",
    color: "from-violet-500 to-purple-700",
    bgColor: "bg-violet-50 text-violet-700 border-violet-200",
    description: "Targeted molecular chemotherapy, immunotherapies, and compassionate palliative care.",
    leadDoctor: "Dr. Rachel Gomez, MD",
    floor: "Cancer Pavilion, Level 1-2",
    waitEstimate: "15 mins"
  }
];

export const doctors = [
  {
    id: "doc-1",
    name: "Dr. Sarah Jenkins",
    title: "Chief of Interventional Cardiology",
    credentials: "MD, FACC, Harvard Medical School",
    department: "cardiology",
    experienceYears: 16,
    rating: 4.98,
    reviewsCount: 342,
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400",
    nextAvailable: "Today at 2:30 PM",
    availableSlots: ["Today 2:30 PM", "Today 4:00 PM", "Tomorrow 10:15 AM", "Tomorrow 3:00 PM"],
    fee: "₹1,800",
    telehealth: true,
    languages: ["English", "Hindi"],
    bio: "Pioneered transcatheter aortic valve procedures. Passionate about AI-assisted preventative cardiology and cardiac longevity."
  },
  {
    id: "doc-2",
    name: "Dr. Marcus Vance",
    title: "Senior Neurosurgeon & Stroke Lead",
    credentials: "MD, PhD, Stanford University School of Medicine",
    department: "neurology",
    experienceYears: 14,
    rating: 4.95,
    reviewsCount: 288,
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
    nextAvailable: "Tomorrow at 9:00 AM",
    availableSlots: ["Tomorrow 9:00 AM", "Tomorrow 11:30 AM", "Friday 2:00 PM"],
    fee: "₹2,200",
    telehealth: true,
    languages: ["English", "Hindi"],
    bio: "Specializing in microvascular decompression, complex brain tumor resections, and artificial intelligence EEG pattern mapping."
  },
  {
    id: "doc-3",
    name: "Dr. Elena Rostova",
    title: "Pediatric Critical Care Specialist",
    credentials: "MD, Johns Hopkins Children's Center",
    department: "pediatrics",
    experienceYears: 11,
    rating: 4.99,
    reviewsCount: 410,
    avatar: "https://images.unsplash.com/photo-1594824813585-64547926b009?auto=format&fit=crop&q=80&w=400",
    nextAvailable: "Today at 3:15 PM",
    availableSlots: ["Today 3:15 PM", "Tomorrow 8:45 AM", "Tomorrow 1:15 PM"],
    fee: "₹1,200",
    telehealth: true,
    languages: ["English", "Hindi"],
    bio: "Dedicated to gentle, holistic pediatric wellness, pediatric respiratory illnesses, and childhood immunology."
  },
  {
    id: "doc-4",
    name: "Dr. David Chen",
    title: "Head of Orthopedic Reconstruction",
    credentials: "MD, FAAOS, Mayo Clinic Alum",
    department: "orthopedics",
    experienceYears: 15,
    rating: 4.92,
    reviewsCount: 260,
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400",
    nextAvailable: "Today at 4:45 PM",
    availableSlots: ["Today 4:45 PM", "Thursday 10:00 AM", "Thursday 2:30 PM"],
    fee: "₹1,500",
    telehealth: false,
    languages: ["English", "Hindi"],
    bio: "Specialist in minimally invasive knee and hip arthroplasty, rotator cuff repair, and elite sports injury recovery."
  },
  {
    id: "doc-5",
    name: "Dr. Amara Patel",
    title: "Director of Internal Medicine & Diagnostics",
    credentials: "MD, FACP, Cleveland Clinic",
    department: "internal",
    experienceYears: 10,
    rating: 4.97,
    reviewsCount: 520,
    avatar: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=400",
    nextAvailable: "Today at 1:45 PM",
    availableSlots: ["Today 1:45 PM", "Today 3:30 PM", "Tomorrow 11:00 AM"],
    fee: "₹1,000",
    telehealth: true,
    languages: ["English", "Hindi", "Gujarati"],
    bio: "Expert in complex multisystem conditions, metabolic syndrome reversal, diagnostic puzzles, and longevity medicine."
  },
  {
    id: "doc-6",
    name: "Dr. Robert Hayes",
    title: "Emergency Medicine Director & Trauma Fellow",
    credentials: "MD, FACEP, Columbia University",
    department: "emergency",
    experienceYears: 18,
    rating: 4.96,
    reviewsCount: 680,
    avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400",
    nextAvailable: "On Duty Now in ER",
    availableSlots: ["Immediate Walk-in ER", "Tele-Emergency Triage"],
    fee: "Covered (Ayushman / Insurance)",
    telehealth: true,
    languages: ["English", "Hindi"],
    bio: "Over 18 years directing rapid trauma resuscitation, acute myocardial infarction pathways, and emergency crisis logistics."
  },
  {
    id: "doc-7",
    name: "Dr. Liam Thorne",
    title: "Chief of Dermatology & Skin Oncology",
    credentials: "MD, FAAD, NYU Grossman School of Medicine",
    department: "dermatology",
    experienceYears: 13,
    rating: 4.94,
    reviewsCount: 315,
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400",
    nextAvailable: "Today at 3:00 PM",
    availableSlots: ["Today 3:00 PM", "Today 5:15 PM", "Tomorrow 9:30 AM", "Tomorrow 2:00 PM"],
    fee: "₹1,500",
    telehealth: true,
    languages: ["English", "Hindi"],
    bio: "Board-certified dermatologist specializing in melanoma early detection, psoriasis biologic therapy, dermatoscopic AI-screening, and advanced cosmetic dermatology."
  },
  {
    id: "doc-8",
    name: "Dr. Nadia Okonkwo",
    title: "Dermatology & Cosmetic Skin Specialist",
    credentials: "MD, Board Certified Dermatologist, UCLA",
    department: "dermatology",
    experienceYears: 9,
    rating: 4.91,
    reviewsCount: 198,
    avatar: "https://images.unsplash.com/photo-1594824813585-64547926b009?auto=format&fit=crop&q=80&w=400",
    nextAvailable: "Tomorrow at 10:00 AM",
    availableSlots: ["Tomorrow 10:00 AM", "Tomorrow 1:30 PM", "Friday 9:00 AM", "Friday 3:45 PM"],
    fee: "₹1,400",
    telehealth: true,
    languages: ["English", "Hindi"],
    bio: "Expert in acne scar revision, eczema biologic management, vitiligo therapeutics, ethnic skin care, and phototherapy. Pioneer in teledermatology consultations."
  }
];

// Sample scheduled consultations for the logged-in patient
export const samplePatientAppointments = [
  {
    id: "apt-1",
    appointmentId: "APT-90412",
    doctorName: "Dr. Sarah Jenkins",
    doctorTitle: "Chief of Interventional Cardiology",
    department: "Cardiology & Vascular",
    departmentColor: "from-rose-500 to-red-600",
    date: "November 3, 2026",
    time: "10:30 AM",
    visitType: "In-Person Consultation",
    location: "Wing C, Level 3, Room 312",
    status: "Confirmed",
    statusColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300",
    reason: "Routine cardiac screening & AI-assisted ECG review",
    notes: "Please bring previous ECG reports and fasting blood work results.",
    estimatedDuration: "30 mins"
  },
  {
    id: "apt-2",
    appointmentId: "APT-90587",
    doctorName: "Dr. Amara Patel",
    doctorTitle: "Director of Internal Medicine & Diagnostics",
    department: "Internal Medicine & Prevention",
    departmentColor: "from-teal-500 to-cyan-600",
    date: "November 5, 2026",
    time: "1:45 PM",
    visitType: "Telehealth Video Call",
    location: "Virtual Consult Room (Zoom Link)",
    status: "Confirmed",
    statusColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300",
    reason: "Follow-up on metabolic panel results & pre-diabetic glucose levels",
    notes: "Lipid panel and HbA1c results will be reviewed. Dietary log recommended.",
    estimatedDuration: "20 mins"
  },
  {
    id: "apt-3",
    appointmentId: "APT-91204",
    doctorName: "Dr. Liam Thorne",
    doctorTitle: "Chief of Dermatology & Skin Oncology",
    department: "Dermatology & Skin Science",
    departmentColor: "from-fuchsia-500 to-pink-600",
    date: "November 8, 2026",
    time: "3:00 PM",
    visitType: "In-Person Consultation",
    location: "Wing A, Level 3, Room 305",
    status: "Pending Confirmation",
    statusColor: "bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300",
    reason: "Annual mole mapping & dermatoscopic melanoma screening",
    notes: "Avoid applying any creams or makeup on the areas of concern before the visit.",
    estimatedDuration: "45 mins"
  },
  {
    id: "apt-4",
    appointmentId: "APT-88104",
    doctorName: "Dr. Marcus Vance",
    doctorTitle: "Senior Neurosurgeon & Stroke Lead",
    department: "Neurology & Brain Center",
    departmentColor: "from-purple-500 to-indigo-600",
    date: "October 20, 2026",
    time: "11:30 AM",
    visitType: "In-Person Consultation",
    location: "Wing B, Level 4, Room 402",
    status: "Completed",
    statusColor: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
    reason: "Migraine assessment & brain MRI results discussion",
    notes: "MRI cleared. Prescribed Sumatriptan 50mg for acute migraine episodes.",
    estimatedDuration: "25 mins"
  }
];

export const sampleLabReports = [
  {
    id: "lab-1",
    title: "Comprehensive Metabolic & Lipid Panel",
    date: "October 24, 2026",
    laboratory: "PulseGuard Central Pathology Lab",
    patientName: "Alex M. Johnson",
    summary: "Mild hypercholesterolemia and elevated fasting glucose. Liver and kidney biomarkers demonstrate optimal function.",
    triageFlag: "Attention Needed",
    flagColor: "amber",
    markers: [
      { name: "Total Cholesterol", value: "228 mg/dL", reference: "< 200 mg/dL", status: "high" },
      { name: "LDL 'Bad' Cholesterol", value: "148 mg/dL", reference: "< 100 mg/dL", status: "high" },
      { name: "HDL 'Good' Cholesterol", value: "54 mg/dL", reference: "> 40 mg/dL", status: "normal" },
      { name: "Triglycerides", value: "130 mg/dL", reference: "< 150 mg/dL", status: "normal" },
      { name: "Fasting Glucose", value: "106 mg/dL", reference: "70 - 99 mg/dL", status: "elevated" },
      { name: "eGFR (Kidney)", value: "98 mL/min", reference: "> 60 mL/min", status: "normal" },
      { name: "ALT (Liver Enzyme)", value: "22 U/L", reference: "7 - 56 U/L", status: "normal" }
    ],
    aiInsights: [
      "Your LDL cholesterol is elevated (148 mg/dL). Clinical guidelines recommend target < 100 mg/dL to preserve arterial elasticity.",
      "Fasting blood glucose (106 mg/dL) falls within the pre-diabetic borderline range. An HbA1c test is advised within 30 days.",
      "Kidney filtration (eGFR 98) and liver transaminases (ALT 22) are within healthy reference ranges.",
      "Recommended action: Schedule a preventative follow-up with Dr. Amara Patel (Internal Medicine)."
    ]
  },
  {
    id: "lab-2",
    title: "Complete Blood Count (CBC) with Differential",
    date: "September 15, 2026",
    laboratory: "PulseGuard Central Pathology Lab",
    patientName: "Alex M. Johnson",
    summary: "Hemoglobin and hematocrit show mild microcytic anemia. White blood cell indices and platelets are healthy.",
    triageFlag: "Mild Anomaly",
    flagColor: "blue",
    markers: [
      { name: "White Blood Cells (WBC)", value: "6.8 x10^3/uL", reference: "4.5 - 11.0", status: "normal" },
      { name: "Red Blood Cells (RBC)", value: "4.1 x10^6/uL", reference: "4.3 - 5.9", status: "low" },
      { name: "Hemoglobin (Hgb)", value: "12.8 g/dL", reference: "13.5 - 17.5", status: "low" },
      { name: "Hematocrit (Hct)", value: "37.5 %", reference: "41.0 - 50.0", status: "low" },
      { name: "Platelet Count", value: "245 x10^3/uL", reference: "150 - 450", status: "normal" },
      { name: "MCV", value: "79 fL", reference: "80 - 100", status: "low" }
    ],
    aiInsights: [
      "Low Hemoglobin (12.8 g/dL) accompanied by low MCV points toward possible mild iron deficiency or nutritional deficit.",
      "Immune markers (WBC 6.8) are well-balanced with no evidence of acute bacterial or viral infection.",
      "Suggestion: Test Serum Ferritin & Iron Saturation; incorporate iron-dense foods with Vitamin C."
    ]
  },
  {
    id: "lab-3",
    title: "Emergency Cardiac Biomarker / Troponin-I",
    date: "July 02, 2026",
    laboratory: "PulseGuard Rapid Response ER Lab",
    patientName: "Alex M. Johnson",
    summary: "High-sensitivity Cardiac Troponin I and CK-MB levels are strictly negative. Acute myocardial infarction ruled out.",
    triageFlag: "Cleared / Normal",
    flagColor: "emerald",
    markers: [
      { name: "hs-Troponin I (0h)", value: "< 0.01 ng/mL", reference: "< 0.04 ng/mL", status: "normal" },
      { name: "hs-Troponin I (3h follow)", value: "< 0.01 ng/mL", reference: "< 0.04 ng/mL", status: "normal" },
      { name: "CK-MB", value: "2.1 ng/mL", reference: "< 5.0 ng/mL", status: "normal" },
      { name: "D-Dimer", value: "0.22 ug/mL", reference: "< 0.50 ug/mL", status: "normal" },
      { name: "BNP (Heart Function)", value: "38 pg/mL", reference: "< 100 pg/mL", status: "normal" }
    ],
    aiInsights: [
      "Zero elevation in serial high-sensitivity Troponin-I effectively rules out active cardiac muscle necrosis or heart attack.",
      "D-Dimer (0.22) is well below the threshold, indicating low likelihood of deep pulmonary embolism.",
      "Normal BNP confirms heart ventricular filling pressures are optimal."
    ]
  }
];

export const samplePatient = {
  name: "Alex M. Johnson",
  patientId: "PG-892410-X",
  age: 38,
  dob: "March 14, 1988",
  gender: "Male",
  bloodGroup: "O+",
  height: "5 ft 11 in (180 cm)",
  weight: "174 lbs (79 kg)",
  bmi: "24.3 (Normal)",
  primaryPhysician: "Dr. Amara Patel, MD",
  allergies: ["Penicillin (Hives)", "Sulfa Drugs"],
  emergencyContact: "Elena Johnson (Spouse) — +91 98765 12345",
  insurance: "Star Health Premier / Ayushman Bharat (PM-JAY) #SH-992147-IND",
  vitals: {
    heartRate: 72,
    heartRateStatus: "Optimal",
    bloodPressure: "118 / 76",
    bloodPressureStatus: "Normal",
    oxygenSat: 99,
    oxygenStatus: "Optimal",
    bloodGlucose: 94,
    glucoseStatus: "Normal Fasting",
    bodyTemp: "98.4 °F",
    lastSynced: "12 mins ago (Via Smart Health Ring)"
  },
  activePrescriptions: [
    {
      id: "rx-1",
      name: "Atorvastatin Calcium",
      dosage: "10 mg Tablet",
      frequency: "Once daily before sleep",
      refillsLeft: 3,
      prescribedBy: "Dr. Amara Patel",
      nextDose: "Tonight at 10:00 PM",
      purpose: "Cholesterol Regulation"
    },
    {
      id: "rx-2",
      name: "Cholecalciferol (Vitamin D3)",
      dosage: "2,000 IU Capsule",
      frequency: "Daily with morning meal",
      refillsLeft: 5,
      prescribedBy: "Dr. Amara Patel",
      nextDose: "Tomorrow at 8:00 AM",
      purpose: "Bone & Immune Support"
    },
    {
      id: "rx-3",
      name: "Levocetirizine",
      dosage: "5 mg Tablet",
      frequency: "As needed for seasonal allergies",
      refillsLeft: 2,
      prescribedBy: "Dr. Liam Thorne",
      nextDose: "As needed",
      purpose: "Allergy Relief"
    }
  ]
};

export const sampleDoctorQueue = [
  {
    id: "queue-1",
    patientName: "Michael Chang",
    age: 58,
    time: "10 mins ago",
    urgency: "CRITICAL",
    badgeColor: "bg-red-500 text-white",
    symptoms: "Sudden pressure in chest radiating to left shoulder, diaphoresis (sweating), dyspnea.",
    aiTriage: "High likelihood of Acute Coronary Syndrome (ACS). Route to ER Cath Lab immediately.",
    dept: "Cardiology & ER",
    status: "Bed Assigned: ER Bay 2"
  },
  {
    id: "queue-2",
    patientName: "Chloe Davenport",
    age: 29,
    time: "24 mins ago",
    urgency: "MODERATE",
    badgeColor: "bg-amber-500 text-white",
    symptoms: "Persistent hemi-cranial throbbing, aura with flashes of light, nausea.",
    aiTriage: "Classic Migraine with neurological aura. Rule out secondary causes if atypical.",
    dept: "Neurology",
    status: "Awaiting Triage Bay 4"
  },
  {
    id: "queue-3",
    patientName: "Lucas Bennett",
    age: 7,
    time: "32 mins ago",
    urgency: "URGENT",
    badgeColor: "bg-orange-500 text-white",
    symptoms: "Fever 102.8°F, barking cough, mild inspiratory stridor.",
    aiTriage: "Pediatric Croup (Laryngotracheobronchitis). Assess work of breathing & dexamethasone.",
    dept: "Pediatrics",
    status: "In Exam Room 3"
  },
  {
    id: "queue-4",
    patientName: "Sophia Martinez",
    age: 44,
    time: "45 mins ago",
    urgency: "ROUTINE",
    badgeColor: "bg-emerald-500 text-white",
    symptoms: "Right knee pain after 5k jogging. Mild effusion, weight-bearing intact.",
    aiTriage: "Patellofemoral pain syndrome vs mild meniscal strain. Physical exam & MRI recommended.",
    dept: "Orthopedics",
    status: "Checked In - Waiting Lounge"
  }
];

export const symptomPresets = [
  {
    label: "Chest Discomfort & Breathlessness",
    icon: "Activity",
    category: "Cardiovascular",
    severity: "emergency",
    prompt: "I feel a tightening pressure in the center of my chest when climbing stairs, and I got unusually short of breath."
  },
  {
    label: "Severe Throbbing Headache & Vision Aura",
    icon: "Brain",
    category: "Neurology",
    severity: "urgent",
    prompt: "I have a severe pulsating headache on the left side of my head with zig-zag visual sparkles and nausea."
  },
  {
    label: "High Fever & Child Barking Cough",
    icon: "Baby",
    category: "Pediatrics",
    severity: "urgent",
    prompt: "My 6-year-old child has had a 102°F fever for two days with a hoarse, barking seal-like cough at night."
  },
  {
    label: "Sharp Knee Swelling After Twisting",
    icon: "Bone",
    category: "Orthopedics",
    severity: "moderate",
    prompt: "I twisted my right knee playing tennis yesterday. It popped, swelled up overnight, and hurts to put full weight on."
  },
  {
    label: "Ongoing Fatigue & Blood Work Review",
    icon: "Stethoscope",
    category: "General Medicine",
    severity: "routine",
    prompt: "I've been feeling chronic fatigue and brain fog for 3 weeks despite sleeping 8 hours. Need advice on routine tests."
  },
  {
    label: "Itchy Skin Rash & Red Patches",
    icon: "Sparkles",
    category: "Dermatology",
    severity: "moderate",
    prompt: "I have an itchy red rash on my forearms and neck that appeared a week ago. It's spreading with small bumps and dry flaky patches."
  }
];
