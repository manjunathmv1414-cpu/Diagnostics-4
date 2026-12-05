import heroInteriorImg from '../assets/images/hero_indian_diagnostics_interior_1795597702482.jpg';
import labSpecialistImg from '../assets/images/indian_lab_specialist_sample_1795597703199.jpg';
import ultrasoundSuiteImg from '../assets/images/indian_ultrasound_examination_1795597711918.jpg';
import xraySuiteImg from '../assets/images/indian_xray_imaging_suite_1795597707439.jpg';
import cardiacSuiteImg from '../assets/images/indian_cardiac_ecg_tmt_1795597707317.jpg';
import doctorConsultationImg from '../assets/images/indian_doctor_consultation_1795597714838.jpg';
import wellnessLoungeImg from '../assets/images/indian_preventive_health_wellness_1795597715515.jpg';
import collectionSuiteImg from '../assets/images/indian_blood_collection_lounge_1795597717099.jpg';

export type RoutePath =
  | '/'
  | '/about'
  | '/diagnostics'
  | '/services/blood-labs'
  | '/services/ultrasound'
  | '/services/xray'
  | '/services/ecg'
  | '/services/tmt'
  | '/health-packages'
  | '/departments'
  | '/doctors'
  | '/patient-guide'
  | '/contact'
  | '/appointment'
  | '/articles'
  | '/privacy-policy'
  | '/terms-and-conditions'
  | '/medical-disclaimer'
  | string;

export const SITE_IMAGES = {
  heroInterior: {
    src: heroInteriorImg,
    alt: 'Sunlit reception and architectural arches inside Svara Diagnostics with a clinical coordinator welcoming an Indian patient',
  },
  labSpecialist: {
    src: labSpecialistImg,
    alt: 'Indian clinical pathologist carefully preparing a blood sample tube at an automated laboratory analyser',
  },
  ultrasoundSuite: {
    src: ultrasoundSuiteImg,
    alt: 'Indian radiologist preparing an ultrasound examination beside a diagnostic console in a calm, naturally lit suite',
  },
  xraySuite: {
    src: xraySuiteImg,
    alt: 'Indian radiology technologist reviewing a digital chest radiograph at a workstation in a modern X-Ray suite',
  },
  cardiacSuite: {
    src: cardiacSuiteImg,
    alt: 'Cardiac diagnostics suite featuring a 12-lead ECG unit and clinical stress-test treadmill with cardiac waveform display',
  },
  doctorConsultation: {
    src: doctorConsultationImg,
    alt: 'Indian physician calmly reviewing a printed diagnostic report with a patient across an oak desk in a sunlit studio',
  },
  wellnessLounge: {
    src: wellnessLoungeImg,
    alt: 'Indian family relaxing comfortably in the sunlit botanical waiting lounge of Svara Diagnostics',
  },
  collectionSuite: {
    src: collectionSuiteImg,
    alt: 'Private blood sample collection suite with an ergonomic phlebotomy chair and sterile sample tubes',
  },
} as const;

export const CENTRE_INFO = {
  name: 'Svara Diagnostics',
  tagline: 'A Clearer Picture of Your Health.',
  addressLine1: 'No. 418, 100 Feet Road, HAL 2nd Stage',
  addressLine2: 'Indiranagar, Bengaluru, Karnataka 560038',
  phoneDisplay: '+91 80 4128 7400',
  phoneHref: 'tel:+918041287400',
  whatsappDisplay: '+91 98450 74128',
  whatsappHref: 'https://wa.me/919845074128?text=Hello%20Svara%20Diagnostics%2C%20I%20would%20like%20to%20enquire%20about%20a%20diagnostic%20appointment.',
  email: 'care@svaradiagnostics.in',
  hoursWeekday: 'Monday – Saturday: 7:00 AM – 8:00 PM',
  hoursSunday: 'Sunday: 7:30 AM – 2:00 PM',
  mapsUrl: 'https://maps.google.com/?q=100+Feet+Road+Indiranagar+Bengaluru+560038',
};

export interface DiagnosticService {
  id: 'blood-labs' | 'ultrasound' | 'xray' | 'ecg' | 'tmt' | 'health-packages' | 'consultation';
  index: string;
  name: string;
  shortName: string;
  route: RoutePath;
  accentTone: 'blush' | 'aqua';
  tagline: string;
  summary: string;
  indicativeTariff: string;
  image: { src: string; alt: string };
  graphicType: 'cells' | 'ultrasound' | 'xray' | 'ecg' | 'tmt' | 'wellness' | 'consultation';
  highlights: string[];
  categories: { name: string; detail: string; tariff: string }[];
  processSteps: { title: string; detail: string }[];
  preparationNote: string;
  safetyOrReportNote: string;
  faqs: { q: string; a: string }[];
}

export const DIAGNOSTIC_SERVICES: DiagnosticService[] = [
  {
    id: 'blood-labs',
    index: '01',
    name: 'Blood Labs',
    shortName: 'Blood Investigations',
    route: '/services/blood-labs',
    accentTone: 'blush',
    tagline: 'Clinical biochemistry, haematology, thyroid, and metabolic panels.',
    summary:
      'Every sample is handled with structured barcoded tracking and careful laboratory protocols to support clear, dependable clinical assessment.',
    indicativeTariff: 'Individual tests from ₹250',
    image: SITE_IMAGES.labSpecialist,
    graphicType: 'cells',
    highlights: [
      'Complete Blood Count (CBC) & Haematology',
      'Lipid, Liver & Kidney Function Panels',
      'HbA1c, Fasting Glucose & Thyroid Profile',
      'Vitamin D, Vitamin B12 & Iron Studies',
    ],
    categories: [
      {
        name: 'Haematology & Routine Panels',
        detail: 'Complete Blood Count (CBC), ESR, blood grouping, peripheral smear, and coagulation studies.',
        tariff: '₹250 – ₹950',
      },
      {
        name: 'Metabolic & Diabetes Assessment',
        detail: 'Fasting and post-prandial blood glucose, HbA1c, fasting insulin, and C-peptide testing.',
        tariff: '₹180 – ₹1,200',
      },
      {
        name: 'Organ Function Biochemistry',
        detail: 'Liver Function Test (LFT), Kidney Function Test (KFT), Serum Electrolytes, and Lipid Profile.',
        tariff: '₹650 – ₹1,450',
      },
      {
        name: 'Hormones & Micronutrients',
        detail: 'Thyroid profile (T3, T4, TSH), Vitamin D (25-OH), Vitamin B12, Ferritin, and reproductive hormones.',
        tariff: '₹550 – ₹2,100',
      },
    ],
    processSteps: [
      {
        title: 'Test Verification & Registration',
        detail: 'Our front desk verifies your clinician prescription or selected test panel and generates unique barcoded sample labels.',
      },
      {
        title: 'Calm Sample Collection',
        detail: 'A trained phlebotomist collects your sample in a quiet, private collection suite using single-use sterile vacutainers.',
      },
      {
        title: 'Laboratory Analysis & Review',
        detail: 'Samples undergo automated analysis and pathologist verification before structured reports are released.',
      },
    ],
    preparationNote:
      'Preparation depends strictly on the specific blood investigation requested. While tests such as fasting lipid profile or fasting blood glucose generally require 8–12 hours of overnight fasting (plain water is usually permitted), many routine tests like CBC or HbA1c do not require fasting. Always confirm preparation instructions with our desk or your physician before visiting.',
    safetyOrReportNote:
      'Reports are provided in both printed and digital formats as per the centre’s reporting schedule for each assay. Reference ranges are displayed alongside results, and clinical interpretation should always be completed by your treating physician.',
    faqs: [
      {
        q: 'Do I need to fast before every blood test?',
        a: 'No. Fasting is only required for specific investigations such as fasting blood glucose, lipid profiles, or certain metabolic panels. Our team will let you know exact instructions when scheduling.',
      },
      {
        q: 'Can I drink plain water while fasting for blood labs?',
        a: 'In most fasting blood investigations, drinking plain water is encouraged so you remain hydrated and sample collection is comfortable. Avoid tea, coffee, milk, or sweetened beverages.',
      },
      {
        q: 'Should I pause my regular daily medications before testing?',
        a: 'Never stop prescribed medications without asking your doctor first. Please inform our collection staff of any medicines you have taken so it can be noted for your clinician.',
      },
    ],
  },
  {
    id: 'ultrasound',
    index: '02',
    name: 'Ultrasound',
    shortName: 'Diagnostic Ultrasound',
    route: '/services/ultrasound',
    accentTone: 'aqua',
    tagline: 'Non-invasive acoustic imaging for abdominal, pelvic, and vascular clarity.',
    summary:
      'High-frequency sound-wave imaging performed in calm, thoughtfully lit rooms with patient comfort and clear radiologist reporting at the forefront.',
    indicativeTariff: 'Scans from ₹1,200',
    image: SITE_IMAGES.ultrasoundSuite,
    graphicType: 'ultrasound',
    highlights: [
      'Whole Abdomen & Pelvis Ultrasound',
      'Thyroid, Neck & Small Parts Scans',
      'Obstetric & Antenatal Monitoring',
      'Colour Doppler Vascular Studies',
    ],
    categories: [
      {
        name: 'Abdominal & Pelvic Sonography',
        detail: 'Evaluation of liver, gallbladder, kidneys, spleen, pancreas, and pelvic organs.',
        tariff: '₹1,200 – ₹1,800',
      },
      {
        name: 'Obstetric & Pregnancy Scans',
        detail: 'Routine growth scans and antenatal assessments conducted in strict adherence to PCPNDT guidelines.',
        tariff: '₹1,500 – ₹2,800',
      },
      {
        name: 'Small Parts & Soft Tissue',
        detail: 'Targeted high-frequency imaging of thyroid gland, neck structures, breast, and superficial soft tissues.',
        tariff: '₹1,400 – ₹2,200',
      },
      {
        name: 'Colour Doppler Studies',
        detail: 'Assessment of arterial and venous blood flow in limbs, carotid vessels, or renal arteries.',
        tariff: '₹2,200 – ₹3,600',
      },
    ],
    processSteps: [
      {
        title: 'Pre-Scan Comfort & Briefing',
        detail: 'The radiologist explains the scan area, positioning, and expected duration before beginning.',
      },
      {
        title: 'Acoustic Imaging',
        detail: 'Warm water-based gel is applied to the skin while a smooth handheld transducer glides gently over the examined area.',
      },
      {
        title: 'Radiologist Interpretation',
        detail: 'Captured views and measurements are reviewed by our radiologist to compile your structured imaging report.',
      },
    ],
    preparationNote:
      'Ultrasound preparation varies by scan type. Upper abdominal scans often require avoiding food for 6 hours to reduce bowel gas and keep the gallbladder distended, whereas pelvic or early pregnancy scans typically require a comfortably full bladder. Thyroid and limb Doppler scans usually need no special fasting.',
    safetyOrReportNote:
      'Diagnostic ultrasound uses sound waves rather than ionising radiation. For all antenatal ultrasound examinations in India, a valid government photo ID and clinician referral are mandatory under the PCPNDT Act.',
    faqs: [
      {
        q: 'Is an ultrasound examination painful?',
        a: 'Ultrasound is non-invasive and painless. You may feel light pressure from the probe, especially if a full bladder is needed for pelvic visualisation.',
      },
      {
        q: 'What documents should I bring for a pregnancy ultrasound?',
        a: 'Please carry your doctor’s referral slip, previous antenatal scan reports if any, and a valid government-issued photo identity card as required by Indian regulatory guidelines.',
      },
      {
        q: 'How long does a typical ultrasound take?',
        a: 'Most routine scans take between 15 and 30 minutes depending on the region being examined.',
      },
    ],
  },
  {
    id: 'xray',
    index: '03',
    name: 'X-Ray',
    shortName: 'Digital Radiography',
    route: '/services/xray',
    accentTone: 'blush',
    tagline: 'Structured digital radiography with clear skeletal and chest visualisation.',
    summary:
      'Digital X-Ray imaging designed for swift positioning, sharp diagnostic detail, and disciplined adherence to clinical radiation safety practices.',
    indicativeTariff: 'Views from ₹450',
    image: SITE_IMAGES.xraySuite,
    graphicType: 'xray',
    highlights: [
      'Digital Chest Radiography (PA / Lateral)',
      'Orthopaedic Spine & Joint Views',
      'Abdominal & KUB Radiography',
      'Sinus & Dental-Adjacent Projections',
    ],
    categories: [
      {
        name: 'Chest Radiography',
        detail: 'PA, AP, and lateral chest views to assist evaluation of lungs, airways, and thoracic structures.',
        tariff: '₹450 – ₹750',
      },
      {
        name: 'Orthopaedic & Musculoskeletal',
        detail: 'Digital views of knees, shoulders, wrists, ankles, hips, and limbs for alignment and fracture assessment.',
        tariff: '₹500 – ₹1,100',
      },
      {
        name: 'Cervical, Thoracic & Lumbar Spine',
        detail: 'AP, lateral, and flexion-extension projections supporting orthopaedic and neurology consultations.',
        tariff: '₹650 – ₹1,400',
      },
      {
        name: 'Abdomen & KUB Views',
        detail: 'Erect and supine abdominal views requested for specific urological or gastrointestinal assessments.',
        tariff: '₹600 – ₹900',
      },
    ],
    processSteps: [
      {
        title: 'Preparation & Shielding',
        detail: 'You will be asked to remove metal jewellery, watches, or garments with buttons over the area being imaged. Protective lead aprons are used where appropriate.',
      },
      {
        title: 'Guided Positioning',
        detail: 'Our radiographer assists you into the exact standing or lying posture and may ask you to hold a brief breath for crisp image clarity.',
      },
      {
        title: 'Digital Review & Film Output',
        detail: 'Digital images are checked immediately for diagnostic quality and sent to the radiologist for formal reporting.',
      },
    ],
    preparationNote:
      'Most routine chest and limb X-Rays require no fasting or dietary change. Wearing loose, comfortable two-piece clothing without metallic zips or embroidery helps make the process smoother. A clean cotton gown is provided whenever needed.',
    safetyOrReportNote:
      'Radiation Safety Notice: X-Ray examinations use carefully controlled, low-level ionising radiation following the ALARA (As Low As Reasonably Achievable) principle. Always inform the radiographer beforehand if you are pregnant or suspect you may be pregnant.',
    faqs: [
      {
        q: 'Can I have an X-Ray if I might be pregnant?',
        a: 'Please notify our radiographer and your referring doctor immediately before the examination if you are pregnant or think you could be pregnant so alternative imaging or protective protocols can be evaluated.',
      },
      {
        q: 'Do I receive both the X-Ray image and a written report?',
        a: 'Yes. We provide a formal radiologist report alongside digital access or printed film as requested by your referring clinician.',
      },
      {
        q: 'Why do I need to remove jewellery before an X-Ray?',
        a: 'Metal objects absorb X-rays and create bright white shadows on the radiograph that can obscure important anatomical details.',
      },
    ],
  },
  {
    id: 'ecg',
    index: '04',
    name: 'ECG',
    shortName: '12-Lead Electrocardiogram',
    route: '/services/ecg',
    accentTone: 'aqua',
    tagline: 'Resting electrical activity recording of the heart in a calm clinical setting.',
    summary:
      'A quick, non-invasive 12-lead electrocardiogram that records the heart’s electrical rhythm and conduction pattern for your physician’s review.',
    indicativeTariff: 'Resting 12-Lead ECG ₹350',
    image: SITE_IMAGES.cardiacSuite,
    graphicType: 'ecg',
    highlights: [
      'Resting 12-Lead Cardiac Tracing',
      'Non-Invasive & Completed in Minutes',
      'Pre-Operative & Preventive Heart Screening',
      'Structured Rhythm & Waveform Printout',
    ],
    categories: [
      {
        name: 'Resting 12-Lead ECG',
        detail: 'Standard multi-lead surface tracing recording cardiac rhythm, rate, and electrical axis at rest.',
        tariff: '₹350',
      },
      {
        name: 'Rhythm Strip Evaluation',
        detail: 'Extended lead-II rhythm recording when advised by a physician to observe intermittent beat variations.',
        tariff: '₹450',
      },
    ],
    processSteps: [
      {
        title: 'Resting Calibration',
        detail: 'You rest comfortably on the examination couch for a few moments so your breathing and heart rate settle naturally.',
      },
      {
        title: 'Electrode Placement',
        detail: 'Soft adhesive sensor pads are placed gently on the chest, wrists, and ankles. The machine only records electrical signals—no electricity enters the body.',
      },
      {
        title: 'Tracing Capture',
        detail: 'While you lie still and breathe calmly for roughly 30 seconds, the 12-lead waveform is recorded cleanly for clinical interpretation.',
      },
    ],
    preparationNote:
      'Avoid applying oily skin lotions, creams, or talcum powder on your chest and limbs on the day of the ECG, as these can reduce electrode contact. Wear a comfortable shirt or top that allows easy access to the chest area.',
    safetyOrReportNote:
      'An ECG records a snapshot of the heart’s electrical activity at the time of testing. While valuable, a resting ECG alone does not evaluate every cardiac condition; always review your tracing together with your physician.',
    faqs: [
      {
        q: 'Does an ECG send any electrical shock into my body?',
        a: 'No. An ECG is completely passive and painless—the electrodes simply detect the natural electrical impulses already generated by your heart.',
      },
      {
        q: 'Do I need to fast before an ECG?',
        a: 'No fasting is required for a standard resting ECG, though avoiding very cold drinks or strenuous rushing immediately before the test helps keep your resting trace steady.',
      },
      {
        q: 'How long will the ECG appointment take?',
        a: 'The entire process, including electrode placement and recording, usually takes about 10 minutes.',
      },
    ],
  },
  {
    id: 'tmt',
    index: '05',
    name: 'TMT',
    shortName: 'Treadmill Stress Test',
    route: '/services/tmt',
    accentTone: 'blush',
    tagline: 'Clinically supervised exercise evaluation of cardiac response under graded exertion.',
    summary:
      'Continuous ECG and blood pressure observation while walking on a graded treadmill, helping physicians understand how your heart performs during physical effort.',
    indicativeTariff: 'Supervised TMT ₹1,850',
    image: SITE_IMAGES.cardiacSuite,
    graphicType: 'tmt',
    highlights: [
      'Continuous Multi-Lead ECG Telemetry',
      'Graded Speed & Incline Walking Stages',
      'Pre-Test & Recovery Blood Pressure Checks',
      'Supervised Clinical Observation Throughout',
    ],
    categories: [
      {
        name: 'Standard Exercise Stress Test (TMT)',
        detail: 'Supervised Bruce or modified-Bruce protocol treadmill evaluation with continuous 12-lead monitoring and recovery tracing.',
        tariff: '₹1,850',
      },
    ],
    processSteps: [
      {
        title: 'Baseline ECG & Clinical Screening',
        detail: 'Before stepping onto the treadmill, resting blood pressure and a baseline 12-lead ECG are recorded and reviewed.',
      },
      {
        title: 'Graded Walking Stages',
        detail: 'The treadmill begins at a gentle walking pace and gradually increases speed and slope every few minutes while ECG waveforms and blood pressure are tracked.',
      },
      {
        title: 'Monitored Cool-Down & Recovery',
        detail: 'You walk slowly and then rest seated while heart rate and blood pressure return toward baseline under supervision.',
      },
    ],
    preparationNote:
      'Wear comfortable walking shoes (sneakers/trainers) and loose, breathable athletic wear. Eat only a light meal 2–3 hours prior and avoid caffeine, nicotine, or heavy meals immediately beforehand. Ask your prescribing doctor whether any heart-rate-altering medications should be continued or paused prior to TMT.',
    safetyOrReportNote:
      'TMT is conducted strictly under appropriate clinical supervision with immediate stopping criteria if fatigue, breathlessness, chest discomfort, or concerning waveform changes appear. Please bring your doctor’s referral note.',
    faqs: [
      {
        q: 'Do I have to run during a Treadmill Test?',
        a: 'Most patients complete the test with a brisk uphill walk rather than running. The protocol starts gently and adjusts progressively.',
      },
      {
        q: 'Can I stop the treadmill if I feel tired or uncomfortable?',
        a: 'Yes. You should tell the supervising clinician immediately if you feel dizzy, unusually breathless, fatigued, or experience any chest discomfort—the test can be slowed and stopped safely at any time.',
      },
      {
        q: 'What should I wear for a TMT?',
        a: 'Comfortable lace-up sports or walking shoes and loose two-piece clothing (such as a cotton t-shirt and track trousers) work best.',
      },
    ],
  },
  {
    id: 'health-packages',
    index: '06',
    name: 'Health Packages',
    shortName: 'Preventive Care Panels',
    route: '/health-packages',
    accentTone: 'aqua',
    tagline: 'Curated multi-system health checks structured around age and preventive needs.',
    summary:
      'Thoughtfully grouped laboratory and diagnostic assessments designed to make periodic preventive screening straightforward, clear, and accessible.',
    indicativeTariff: 'Packages from ₹1,450',
    image: SITE_IMAGES.wellnessLounge,
    graphicType: 'wellness',
    highlights: [
      'Basic & Comprehensive Annual Panels',
      'Women’s Wellness & Senior Care Checks',
      'Executive Multi-Modality Assessments',
      'Transparent Indian Rupee Tariff Guides',
    ],
    categories: [],
    processSteps: [],
    preparationNote:
      'Most preventive packages include fasting blood investigations and may also include abdominal ultrasound or cardiac screening. Detailed package-specific preparation instructions are shared upon enquiry.',
    safetyOrReportNote:
      'Package availability, exact inclusions, and applicable tariffs are confirmed by our care coordinator at the time of appointment confirmation.',
    faqs: [],
  },
  {
    id: 'consultation',
    index: '07',
    name: 'Departments & Doctor Consultation',
    shortName: 'Clinical Consultation',
    route: '/doctors',
    accentTone: 'blush',
    tagline: 'Human-centred medical guidance to interpret findings and plan next steps.',
    summary:
      'Diagnostic clarity matters most when paired with thoughtful medical conversation. Connect with our clinical consultation desk to schedule specialist appointments.',
    indicativeTariff: 'Consultations from ₹700',
    image: SITE_IMAGES.doctorConsultation,
    graphicType: 'consultation',
    highlights: [
      'Internal Medicine & Preventive Review',
      'Diagnostic Report Interpretation Support',
      'Radiology & Cardiology Coordination',
      'Women’s & Senior Health Guidance',
    ],
    categories: [],
    processSteps: [],
    preparationNote:
      'Please carry any previous medical summaries, current medication lists, and recent laboratory or imaging reports so your clinician has complete context.',
    safetyOrReportNote:
      'Consultation availability varies by specialty and clinician schedule. Our front desk confirms exact consultation slots upon enquiry.',
    faqs: [],
  },
];

export interface HealthPackage {
  id: string;
  name: string;
  subtitle: string;
  tariffInr: number;
  tariffFormatted: string;
  parameterSummary: string;
  recommendedFor: string;
  fastingNote: string;
  inclusions: {
    group: string;
    items: string[];
  }[];
  comparisonFlags: {
    cbcMetabolic: boolean;
    thyroidVitamins: boolean;
    ultrasoundImaging: boolean;
    cardiacEcg: boolean;
    tmtOrExtendedCardiac: boolean;
    doctorReview: boolean;
  };
}

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: 'basic-health',
    name: 'Basic Health Check',
    subtitle: 'Foundational annual wellness baseline',
    tariffInr: 1450,
    tariffFormatted: '₹1,450',
    parameterSummary: '42 Laboratory Parameters',
    recommendedFor: 'Young adults establishing an annual preventive baseline',
    fastingNote: '8–10 hours overnight fasting recommended for glucose and lipid accuracy',
    inclusions: [
      { group: 'Haematology & Routine', items: ['Complete Blood Count (CBC)', 'ESR', 'Urine Routine Examination'] },
      { group: 'Metabolic & Organ Baseline', items: ['Fasting Blood Glucose', 'Lipid Profile', 'Liver Function Test (Basic)', 'Serum Creatinine & Blood Urea'] },
      { group: 'Thyroid Screening', items: ['TSH (Thyroid Stimulating Hormone)'] },
    ],
    comparisonFlags: {
      cbcMetabolic: true,
      thyroidVitamins: false,
      ultrasoundImaging: false,
      cardiacEcg: false,
      tmtOrExtendedCardiac: false,
      doctorReview: false,
    },
  },
  {
    id: 'comprehensive-health',
    name: 'Comprehensive Health Check',
    subtitle: 'Full-body biochemical & diagnostic overview',
    tariffInr: 3400,
    tariffFormatted: '₹3,400',
    parameterSummary: '68 Parameters · ECG · Chest X-Ray',
    recommendedFor: 'Adults aged 30+ seeking periodic multi-organ screening',
    fastingNote: '10–12 hours overnight fasting; plain water allowed',
    inclusions: [
      { group: 'Core & Extended Blood Labs', items: ['Complete Blood Count (CBC) & ESR', 'Fasting Glucose & HbA1c', 'Complete Lipid, Liver & Kidney Panels', 'Serum Electrolytes & Uric Acid'] },
      { group: 'Hormones & Micronutrients', items: ['Complete Thyroid Profile (T3, T4, TSH)', 'Vitamin D (25-OH)', 'Vitamin B12'] },
      { group: 'Imaging & Cardiac', items: ['Resting 12-Lead ECG', 'Digital Chest X-Ray (PA View)', 'Report Review Consultation'] },
    ],
    comparisonFlags: {
      cbcMetabolic: true,
      thyroidVitamins: true,
      ultrasoundImaging: false,
      cardiacEcg: true,
      tmtOrExtendedCardiac: false,
      doctorReview: true,
    },
  },
  {
    id: 'womens-health',
    name: "Women's Health Package",
    subtitle: 'Tailored metabolic, nutritional & imaging care',
    tariffInr: 3850,
    tariffFormatted: '₹3,850',
    parameterSummary: '64 Parameters · Ultrasound Pelvis & Abdomen',
    recommendedFor: 'Women across life stages focusing on nutritional, thyroid, and reproductive wellness',
    fastingNote: '8–10 hours fasting; comfortably full bladder required prior to pelvic ultrasound',
    inclusions: [
      { group: 'Blood, Iron & Micronutrients', items: ['Complete Blood Count (CBC)', 'Iron Studies & Serum Ferritin', 'Calcium, Vitamin D & Vitamin B12'] },
      { group: 'Endocrine & Organ Assessment', items: ['Complete Thyroid Profile (T3, T4, TSH)', 'HbA1c & Fasting Glucose', 'Lipid, Liver & Kidney Profiles'] },
      { group: 'Diagnostic Imaging & Consultation', items: ['Ultrasound Whole Abdomen & Pelvis', 'Resting 12-Lead ECG', 'Physician Report Discussion'] },
    ],
    comparisonFlags: {
      cbcMetabolic: true,
      thyroidVitamins: true,
      ultrasoundImaging: true,
      cardiacEcg: true,
      tmtOrExtendedCardiac: false,
      doctorReview: true,
    },
  },
  {
    id: 'senior-health',
    name: 'Senior Health Package',
    subtitle: 'Thoughtful preventive review for adults 60+',
    tariffInr: 4600,
    tariffFormatted: '₹4,600',
    parameterSummary: '74 Parameters · Ultrasound · ECG · X-Ray',
    recommendedFor: 'Older adults monitoring bone, cardiac, renal, and metabolic health',
    fastingNote: '10 hours overnight fasting; consult your physician regarding morning medicines',
    inclusions: [
      { group: 'Senior Metabolic & Renal Care', items: ['CBC, ESR & Urine Microalbumin', 'Fasting & Post-Prandial Glucose + HbA1c', 'Complete Kidney, Electrolytes & Liver Panels'] },
      { group: 'Bone, Thyroid & Nutritional Markers', items: ['Serum Calcium, Phosphorus & Vitamin D', 'Vitamin B12 & Iron Profile', 'Thyroid Profile (T3, T4, TSH)'] },
      { group: 'Imaging & Cardiac Assessment', items: ['Ultrasound Whole Abdomen', 'Digital Chest X-Ray', 'Resting 12-Lead ECG & Physician Review'] },
    ],
    comparisonFlags: {
      cbcMetabolic: true,
      thyroidVitamins: true,
      ultrasoundImaging: true,
      cardiacEcg: true,
      tmtOrExtendedCardiac: false,
      doctorReview: true,
    },
  },
  {
    id: 'executive-health',
    name: 'Executive Health Check',
    subtitle: 'In-depth multi-modality preventive assessment',
    tariffInr: 6800,
    tariffFormatted: '₹6,800',
    parameterSummary: '82 Parameters · Ultrasound · X-Ray · ECG · TMT',
    recommendedFor: 'Professionals seeking a thorough laboratory, imaging, and stress-cardiac evaluation in one visit',
    fastingNote: '10–12 hours fasting; bring walking shoes for TMT after breakfast break',
    inclusions: [
      { group: 'Extensive Laboratory Suite', items: ['CBC, ESR, Urine Routine & Stool Routine', 'HbA1c, Fasting Glucose & Insulin', 'Complete Lipid, Liver, Kidney & Electrolytes', 'Thyroid Profile, Vitamin D, B12, Ferritin & hs-CRP'] },
      { group: 'Diagnostic Imaging', items: ['Ultrasound Whole Abdomen & Pelvis', 'Digital Chest X-Ray (PA View)'] },
      { group: 'Cardiac & Clinical Consultation', items: ['Resting 12-Lead ECG', 'Supervised Treadmill Stress Test (TMT)', 'Dedicated Internal Medicine Review'] },
    ],
    comparisonFlags: {
      cbcMetabolic: true,
      thyroidVitamins: true,
      ultrasoundImaging: true,
      cardiacEcg: true,
      tmtOrExtendedCardiac: true,
      doctorReview: true,
    },
  },
];

export interface DepartmentItem {
  id: string;
  number: string;
  name: string;
  focus: string;
  description: string;
  services: { label: string; route: RoutePath }[];
  consultationNote: string;
  image: { src: string; alt: string };
}

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'pathology',
    number: '01',
    name: 'Pathology & Clinical Biochemistry',
    focus: 'Blood, urine, and hormonal analysis',
    description:
      'Handles routine haematology, metabolic markers, endocrine assays, and nutritional panels using structured specimen tracking and pathologist oversight.',
    services: [
      { label: 'Blood Labs', route: '/services/blood-labs' },
      { label: 'Health Packages', route: '/health-packages' },
    ],
    consultationNote: 'Pathology queries and test selection guidance coordinated with referring physicians.',
    image: SITE_IMAGES.labSpecialist,
  },
  {
    id: 'radiology',
    number: '02',
    name: 'Diagnostic Radiology & Imaging',
    focus: 'Ultrasound sonography & digital X-Ray',
    description:
      'Combines non-invasive acoustic ultrasound examinations and low-dose digital radiography in calm, patient-friendly imaging suites.',
    services: [
      { label: 'Ultrasound', route: '/services/ultrasound' },
      { label: 'X-Ray', route: '/services/xray' },
    ],
    consultationNote: 'Radiologist-authored reports structured clearly for specialist review.',
    image: SITE_IMAGES.ultrasoundSuite,
  },
  {
    id: 'cardiology',
    number: '03',
    name: 'Non-Invasive Cardiac Diagnostics',
    focus: 'Resting ECG & supervised TMT evaluation',
    description:
      'Dedicated cardiac assessment wing performing resting 12-lead electrocardiograms and graded treadmill exercise testing under clinical supervision.',
    services: [
      { label: 'ECG', route: '/services/ecg' },
      { label: 'TMT', route: '/services/tmt' },
    ],
    consultationNote: 'Cardiology consultation appointments available for report correlation and preventive cardiac advice.',
    image: SITE_IMAGES.cardiacSuite,
  },
  {
    id: 'preventive-medicine',
    number: '04',
    name: 'Internal Medicine & Preventive Consultation',
    focus: 'Holistic report review & ongoing health guidance',
    description:
      'Supports patients in translating laboratory numbers and imaging findings into sensible, personalised lifestyle and follow-up plans.',
    services: [
      { label: 'Doctor Consultation', route: '/doctors' },
      { label: 'Health Packages', route: '/health-packages' },
    ],
    consultationNote: 'In-person consultation slots arranged by appointment through our reception desk.',
    image: SITE_IMAGES.doctorConsultation,
  },
];

export const JOURNEY_STAGES = [
  {
    step: '01',
    title: 'Connect',
    subtitle: 'Explore & Enquire',
    description:
      'Browse available investigations or speak with our reception team by phone, WhatsApp, or enquiry form to choose the right diagnostic service.',
    image: SITE_IMAGES.heroInterior,
    accent: 'bg-[#EFC7C2]',
  },
  {
    step: '02',
    title: 'Prepare',
    subtitle: 'Test-Specific Guidance',
    description:
      'Receive clear instructions tailored to your exact test—whether fasting, hydration, comfortable footwear for TMT, or documents to carry.',
    image: SITE_IMAGES.wellnessLounge,
    accent: 'bg-[#A1DCE3]',
  },
  {
    step: '03',
    title: 'Complete Your Test',
    subtitle: 'Calm Clinical Visit',
    description:
      'Arrive at our Indiranagar centre where our technicians and clinical coordinators guide you smoothly through sample collection or imaging.',
    image: SITE_IMAGES.collectionSuite,
    accent: 'bg-[#DCE7E0]',
  },
  {
    step: '04',
    title: 'Receive Your Report',
    subtitle: 'Clear Findings & Next Steps',
    description:
      'Reports are shared according to our centre’s clinical verification and reporting schedule, ready for review with your physician.',
    image: SITE_IMAGES.doctorConsultation,
    accent: 'bg-[#F3F1CE]',
  },
];

export interface HealthArticle {
  slug: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  image: { src: string; alt: string };
  sections: { heading: string; body: string }[];
}

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    slug: 'preparing-for-blood-investigations',
    category: 'Laboratory Preparation',
    readTime: '4 min read',
    date: 'Patient Education',
    title: 'Why Some Blood Tests Require Fasting and Others Do Not',
    excerpt:
      'Understanding how recent meals affect glucose and triglycerides—and why hydrating with plain water helps make blood collection smoother.',
    image: SITE_IMAGES.collectionSuite,
    sections: [
      {
        heading: 'Fasting Is Test-Specific, Never One-Size-Fits-All',
        body: 'After a meal, nutrients such as glucose and lipids temporarily rise in the bloodstream. Tests like fasting blood sugar and lipid profiles rely on an overnight 8 to 12 hour fast so baseline levels can be assessed consistently. By contrast, tests such as Complete Blood Count (CBC), HbA1c, or blood grouping are generally unaffected by a recent meal.',
      },
      {
        heading: 'Hydration & Morning Routines',
        body: 'Drinking plain water during a fasting window is usually recommended unless your doctor specifically advises otherwise. Good hydration helps maintain vein visibility, making sample collection faster and more comfortable. Avoid tea, black coffee, juices, or chewing gum during a fasting period.',
      },
      {
        heading: 'Always Confirm With Your Prescribing Clinician',
        body: 'If you take daily medicines for blood pressure, thyroid, or diabetes, ask your physician whether to take them before or immediately after sample collection. Bring your prescription slip along so our laboratory staff can verify every parameter requested.',
      },
    ],
  },
  {
    slug: 'understanding-ultrasound-vs-xray',
    category: 'Diagnostic Imaging',
    readTime: '5 min read',
    date: 'Patient Education',
    title: 'Ultrasound vs. Digital X-Ray: How Clinicians Choose the Right Scan',
    excerpt:
      'Both modalities look beneath the surface, yet each reveals different tissues using distinct physical principles.',
    image: SITE_IMAGES.ultrasoundSuite,
    sections: [
      {
        heading: 'Sound Waves for Soft Tissue Detail',
        body: 'Ultrasound uses high-frequency acoustic waves rather than radiation. Because sound waves reflect clearly off fluid-filled and soft-tissue organs, ultrasound is widely chosen for abdominal, pelvic, thyroid, pregnancy, and vascular blood-flow assessments.',
      },
      {
        heading: 'Digital Radiography for Bone & Chest Clarity',
        body: 'Digital X-Ray passes a brief, controlled beam through the body to create crisp contrast between dense structures like bone and air-filled spaces like the lungs. This makes it a primary first-line tool for chest evaluations and orthopaedic joint or spine views.',
      },
      {
        heading: 'Complementary Perspectives',
        body: 'Neither test replaces the other; clinicians often pair laboratory markers with targeted imaging to build a clearer clinical picture without unnecessary procedures.',
      },
    ],
  },
  {
    slug: 'preparing-for-cardiac-ecg-and-tmt',
    category: 'Cardiac Diagnostics',
    readTime: '4 min read',
    date: 'Patient Education',
    title: 'What to Expect During a Resting ECG and a Treadmill Stress Test',
    excerpt:
      'A practical patient walkthrough of how resting rhythm recording differs from supervised exercise testing.',
    image: SITE_IMAGES.cardiacSuite,
    sections: [
      {
        heading: 'Resting ECG: A Calm Baseline Snapshot',
        body: 'A 12-lead ECG records the heart’s electrical rhythm while you rest comfortably on an examination couch. Adhesive leads simply listen to natural electrical signals—the test takes only minutes and involves no discomfort.',
      },
      {
        heading: 'TMT: Observing the Heart During Graded Effort',
        body: 'Some cardiac symptoms only appear when the heart works harder. During a Treadmill Test (TMT), a clinician monitors your ECG trace and blood pressure continuously as the treadmill gently increases in speed and slope. Comfortable walking shoes and light clothing make the walk easy and safe.',
      },
      {
        heading: 'Interpreting Cardiac Reports Responsibly',
        body: 'Both ECG and TMT provide focused pieces of clinical evidence. Neither test independently diagnoses every heart condition; always discuss your completed tracing with your doctor or cardiologist.',
      },
    ],
  },
];

export const HOME_FAQS = [
  {
    q: 'Do I need a prior appointment, or can I walk in for tests?',
    a: 'Walk-ins are welcome for routine blood labs, resting ECG, and basic X-Rays during working hours. For Ultrasound, TMT, Health Packages, and Doctor Consultations, we recommend booking an appointment in advance so we can share exact preparation instructions and minimise waiting time.',
  },
  {
    q: 'Are fasting instructions the same for every diagnostic test?',
    a: 'No. Preparation depends entirely on the specific investigation. Some blood panels and upper abdominal ultrasounds require fasting, while many other tests do not. Our coordinator confirms exact preparation steps for your booked test.',
  },
  {
    q: 'How will I receive my diagnostic reports?',
    a: 'Reports are made available according to our clinical verification schedule for each test category, in both printed format at reception and digital PDF delivery to your registered contact.',
  },
  {
    q: 'Can someone at the centre explain my test results?',
    a: 'Diagnostic reports contain reference ranges and specialist impressions, and you may book an appointment with our Internal Medicine consultation desk if you would like a doctor to interpret your findings and suggest next steps.',
  },
  {
    q: 'Are the package tariffs displayed on the website final?',
    a: 'All Indian Rupee (₹) figures shown serve as our current indicative tariff guide. Final charges depend on the exact tests prescribed or selected and are confirmed transparently before sample collection or imaging.',
  },
];

export const PATIENT_EXPERIENCES = {
  featured: {
    quote:
      'Visiting a diagnostic centre usually feels rushed and clinical, yet Svara felt calm from the moment we stepped inside. Every preparation detail for my mother’s ultrasound and blood tests was explained patiently beforehand.',
    context: 'Family preventive health visit · Indiranagar, Bengaluru',
    service: 'Senior Health Package & Ultrasound',
  },
  secondary: [
    {
      quote:
        'The phlebotomy suite was sunlit and quiet, and the technician walked me through each labelled vial before starting. Having digital reports ready for my physician consultation made the follow-up effortless.',
      context: 'Preventive laboratory visit · Bengaluru',
      service: 'Blood Labs',
    },
    {
      quote:
        'I was anxious ahead of my first treadmill test, but the cardiac team monitored every stage calmly and checked on my comfort throughout. Clear, respectful care without any confusion.',
      context: 'Cardiac diagnostic visit · Bengaluru',
      service: 'ECG & TMT',
    },
  ],
};
