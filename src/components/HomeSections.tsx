import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Phone,
  MessageCircle,
  Check,
  MapPin,
} from 'lucide-react';
import {
  CENTRE_INFO,
  DEPARTMENTS,
  DIAGNOSTIC_SERVICES,
  HEALTH_PACKAGES,
  HOME_FAQS,
  JOURNEY_STAGES,
  PATIENT_EXPERIENCES,
  RoutePath,
  SITE_IMAGES,
} from '../data/diagnosticsData';
import {
  EcgWaveformSvg,
  MicroscopicCellsSvg,
  SafeImage,
  ServiceGraphicRenderer,
  TmtExerciseGraphSvg,
  UltrasoundWaveSvg,
  WellnessBotanicalDiagramSvg,
  XRayTechnicalSvg,
} from './MedicalGraphics';
import { AppointmentForm } from './AppointmentForm';
import { LocationMapPanel } from './LocationMapPanel';

interface HomeSectionsProps {
  onNavigate: (route: RoutePath, prefillService?: string) => void;
}

const PREP_TOPICS = [
  {
    id: 'blood',
    label: 'Blood Investigations',
    guidance:
      'Preparation depends on your exact assay. Fasting blood glucose and lipid profiles generally need 8–12 hours overnight fasting with plain water permitted, whereas tests like CBC or HbA1c require no fasting.',
    checklist: ['Carry your doctor’s test requisition if available', 'Stay hydrated with plain water before sample collection', 'Inform our phlebotomist about daily prescribed medicines'],
  },
  {
    id: 'ultrasound',
    label: 'Ultrasound Scans',
    guidance:
      'Upper abdominal scans usually require avoiding food for 6 hours beforehand; pelvic and early obstetric scans typically need a comfortably full bladder.',
    checklist: ['Bring prior ultrasound reports for comparison', 'For pregnancy scans, carry a valid government photo ID (PCPNDT requirement)', 'Wear comfortable two-piece attire'],
  },
  {
    id: 'cardiac',
    label: 'ECG & TMT',
    guidance:
      'Resting ECG needs no fasting—simply avoid oily skin creams on the chest. For TMT, eat a light meal 2–3 hours prior and wear supportive walking shoes.',
    checklist: ['Bring your cardiologist or physician referral for TMT', 'Wear breathable loose clothing and lace-up trainers for TMT', 'Check with your doctor about morning cardiac medications'],
  },
  {
    id: 'xray',
    label: 'Digital X-Ray',
    guidance:
      'Routine chest, spine, and joint X-Rays require no fasting. Removing metallic accessories over the imaged zone ensures crisp radiographs.',
    checklist: ['Inform our radiographer immediately if you are or might be pregnant', 'Avoid metallic zippers, necklaces, or heavy embroidery over the scan area', 'Bring earlier radiographs if follow-up comparison is needed'],
  },
];

export const HomeSections: React.FC<HomeSectionsProps> = ({ onNavigate }) => {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activePackageIdx, setActivePackageIdx] = useState(1); // Default to Comprehensive Health Check
  const [activePrepId, setActivePrepId] = useState('blood');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activeService = DIAGNOSTIC_SERVICES[activeServiceIdx];
  const activePackage = HEALTH_PACKAGES[activePackageIdx];
  const activePrep = PREP_TOPICS.find((t) => t.id === activePrepId) || PREP_TOPICS[0];

  const scrollToServices = () => {
    const el = document.getElementById('interactive-service-navigator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToBooking = () => {
    const el = document.getElementById('signature-appointment-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="overflow-x-clip">
      {/* =====================================================================
          SECTION 02: IMMERSIVE SPLIT-CANVAS HERO
      ===================================================================== */}
      <section className="relative pt-28 pb-16 lg:pt-32 lg:pb-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
        {/* Soft blush & aqua architectural colour blocks behind hero right */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 right-0 w-[44%] h-[92%] bg-[#EFC7C2]/38 rounded-bl-[72px] pointer-events-none"
        />

        <div className="relative mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Side: Editorial Brand Message */}
          <div className="lg:col-span-6 space-y-7 relative z-10">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-[#52796F]">
              <span>Precision Diagnostics</span>
              <span aria-hidden="true" className="text-[#BF9B9D]">·</span>
              <span>Patient-Focused Care</span>
              <span aria-hidden="true" className="text-[#BF9B9D]">·</span>
              <span>Indiranagar, Bengaluru</span>
            </div>

            <h1 className="font-display font-extrabold text-[#26332F] text-[clamp(2.4rem,4.3vw,3.9rem)] leading-[1.07] tracking-tight">
              A Clearer Picture of Your Health Begins Here.
            </h1>

            <p className="text-base sm:text-lg text-[#58635E] leading-relaxed max-w-xl">
              Explore diagnostic services designed to help you and your healthcare professional make informed decisions about your health—within a calm, welcoming clinical studio.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={scrollToBooking}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#52796F] hover:bg-[#3D5E55] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Book an Appointment</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={scrollToServices}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#52796F]/35 hover:border-[#52796F] hover:bg-[#DCE7E0]/45 text-[#26332F] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Diagnostic Services</span>
                <ArrowRight className="w-4 h-4 text-[#52796F]" />
              </button>
            </div>

            <div className="pt-5 border-t border-[#52796F]/15 max-w-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-[#58635E]">
                From routine blood investigations to advanced diagnostic imaging.
              </p>
              <a
                href={CENTRE_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#52796F] hover:text-[#26332F] whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{CENTRE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Side: Layered Architectural Medical Photography */}
          <div className="lg:col-span-6 relative">
            {/* Soft Aqua geometric backing shape */}
            <div
              aria-hidden="true"
              className="absolute -top-6 -left-4 sm:-left-8 w-44 h-44 rounded-full bg-[#A1DCE3]/45 blur-[1px] pointer-events-none"
            />
            {/* Warm Blush architectural offset rectangle */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 right-2 sm:right-6 w-56 h-48 rounded-3xl bg-[#EFC7C2]/75 pointer-events-none"
            />

            {/* Subtle ECG waveform running behind composition */}
            <div className="absolute -left-10 right-0 top-1/2 -translate-y-1/2 pointer-events-none opacity-80 z-0">
              <EcgWaveformSvg
                className="w-full h-24"
                strokeColor="#A1DCE3"
                accentColor="#BF9B9D"
              />
            </div>

            {/* Primary tall rounded architectural frame */}
            <div className="relative z-10 grid grid-cols-12 gap-4 items-end">
              <div className="col-span-9 sm:col-span-8">
                <SafeImage
                  src={SITE_IMAGES.heroInterior.src}
                  alt={SITE_IMAGES.heroInterior.alt}
                  loading="eager"
                  className="aspect-[3/4] rounded-t-[110px] rounded-b-3xl border-4 border-[#FAF8EC] shadow-[0_24px_60px_rgba(38,51,47,0.14)]"
                  imgClassName="w-full h-full object-cover object-top"
                  fallbackLabel="Svara Diagnostics Interior"
                />
              </div>

              {/* Secondary floating lab close-up overlapping */}
              <div className="col-span-7 col-start-6 sm:col-span-6 sm:col-start-7 -mt-28 sm:-mt-40 relative z-20">
                <SafeImage
                  src={SITE_IMAGES.labSpecialist.src}
                  alt={SITE_IMAGES.labSpecialist.alt}
                  loading="eager"
                  className="aspect-[4/3] rounded-2xl border-4 border-white shadow-[0_18px_42px_rgba(38,51,47,0.16)]"
                  imgClassName="w-full h-full object-cover"
                  fallbackLabel="Clinical Pathology Laboratory"
                />
              </div>
            </div>

            {/* Interactive floating discipline selectors positioned cleanly away from faces */}
            <div className="relative z-30 mt-6 flex flex-wrap items-center justify-start sm:justify-end gap-2.5">
              {[
                { label: 'Blood Investigations', route: '/services/blood-labs' as RoutePath },
                { label: 'Diagnostic Imaging', route: '/services/ultrasound' as RoutePath },
                { label: 'Cardiac Testing', route: '/services/ecg' as RoutePath },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/95 hover:bg-[#52796F] text-[#26332F] hover:text-white border border-[#52796F]/18 text-xs font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03: DIAGNOSTIC DISCOVERY – INTERACTIVE SERVICE NAVIGATOR
      ===================================================================== */}
      <section
        id="interactive-service-navigator"
        className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#52796F] text-[#FAF8EC]"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/15">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#A1DCE3]">
                Interactive Diagnostic Discovery
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
                Explore the Right Diagnostic Service
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#F3F1CE]/85 max-w-md leading-relaxed">
              Discover the diagnostic services available for different testing and consultation needs—select any modality below to inspect preparation, clinical focus, and Indian Rupee tariff guides.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Vertical 7-Service Navigator */}
            <div
              role="tablist"
              aria-label="Diagnostic Services Navigator"
              className="lg:col-span-5 divide-y divide-white/15 border-b border-white/15"
            >
              {DIAGNOSTIC_SERVICES.map((svc, idx) => {
                const isActive = idx === activeServiceIdx;
                const activeBg =
                  svc.accentTone === 'blush'
                    ? 'bg-[#EFC7C2] text-[#26332F]'
                    : 'bg-[#A1DCE3] text-[#26332F]';
                return (
                  <button
                    key={svc.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`w-full text-left py-4 px-5 transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer rounded-xl my-1 ${
                      isActive
                        ? `${activeBg} shadow-sm`
                        : 'text-[#FAF8EC] hover:bg-white/8'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`text-xs font-bold tabular-nums shrink-0 ${
                          isActive ? 'text-[#26332F]/75' : 'text-[#A1DCE3]'
                        }`}
                      >
                        {svc.index}
                      </span>
                      <span className="font-display text-lg sm:text-xl font-semibold truncate">
                        {svc.name}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isActive ? 'translate-x-1 text-[#26332F]' : 'text-white/50'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Dynamic Service Spotlight Panel */}
            <div
              role="tabpanel"
              key={activeService.id}
              className="lg:col-span-7 bg-[#26332F]/38 rounded-3xl border border-white/15 p-6 sm:p-8 lg:p-10 transition-opacity duration-300"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
                <div className="md:col-span-7">
                  <SafeImage
                    src={activeService.image.src}
                    alt={activeService.image.alt}
                    className="aspect-[4/3] rounded-2xl border border-white/15"
                    imgClassName="w-full h-full object-cover transition-transform duration-500 hover:scale-103"
                    fallbackLabel={activeService.name}
                  />
                </div>
                <div className="md:col-span-5 flex flex-col items-start md:items-center justify-center p-4 rounded-2xl bg-[#26332F]/55 border border-white/10">
                  <ServiceGraphicRenderer type={activeService.graphicType} dark />
                  <p className="text-xs text-[#F3F1CE]/75 mt-3 text-left md:text-center tabular-nums">
                    {activeService.indicativeTariff}
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#A1DCE3]">
                      {activeService.index} · {activeService.shortName}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                      {activeService.name}
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#F3F1CE]/90 leading-relaxed">
                  {activeService.summary}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-white/12 text-sm text-[#FAF8EC]/90">
                  {activeService.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#A1DCE3] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate(activeService.route)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#EFC7C2] hover:bg-[#F8E9E6] text-[#26332F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>View Service Details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        '/appointment',
                        activeService.id === 'consultation'
                          ? 'Doctor Consultation'
                          : activeService.name
                      )
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/30 hover:bg-white/10 text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Enquire for {activeService.name}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04: DIAGNOSTIC JOURNEY – VISUAL STORYTELLING EXPERIENCE
      ===================================================================== */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#F3F1CE]/55">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#52796F]">
              The Patient Journey
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#26332F] mt-3 leading-tight">
              From Your First Visit to Clearer Health Insights
            </h2>
          </div>

          {/* Flowing organic visual connector across staggered stages */}
          <div className="relative mt-14">
            <svg
              viewBox="0 0 1200 180"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="hidden lg:block absolute top-28 inset-x-0 w-full h-44 pointer-events-none"
            >
              <path
                d="M60 40 C220 40, 260 150, 420 140 C580 130, 620 35, 780 45 C940 55, 980 150, 1140 135"
                stroke="#52796F"
                strokeOpacity="0.35"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
            </svg>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
              {JOURNEY_STAGES.map((stage, idx) => (
                <div
                  key={stage.step}
                  className={`flex flex-col ${
                    idx % 2 === 1 ? 'lg:mt-16' : 'lg:mt-0'
                  }`}
                >
                  <div className="flex items-baseline justify-between pb-3 mb-4 border-b border-[#52796F]/20">
                    <span className="font-editorial text-4xl sm:text-5xl font-medium text-[#52796F] tabular-nums">
                      {stage.step}
                    </span>
                    <span className="text-xs font-medium text-[#58635E]">
                      {stage.subtitle}
                    </span>
                  </div>

                  <div className={`p-2 rounded-2xl ${stage.accent}/65 mb-5`}>
                    <SafeImage
                      src={stage.image.src}
                      alt={stage.image.alt}
                      className="aspect-[4/3] rounded-xl"
                      imgClassName="w-full h-full object-cover"
                      fallbackLabel={stage.title}
                    />
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#26332F]">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-[#58635E] leading-relaxed mt-2">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05: BLOOD LABORATORY – THE SCIENCE BEHIND EVERY SAMPLE
      ===================================================================== */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Editorial Copy & Ruled Blood Investigation Directory */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-wider text-[#52796F]">
              Clinical Pathology & Blood Labs
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-extrabold text-[#26332F] leading-[1.1]">
              Every Sample Holds Valuable Health Information.
            </h2>
            <p className="text-base text-[#58635E] leading-relaxed">
              Blood investigations are an important part of healthcare assessment. Explore the laboratory testing services available at our diagnostic centre, supported by private phlebotomy suites and structured specimen handling.
            </p>

            {/* Ruled Category List with Indian Rupee Indicative Tariffs */}
            <div className="divide-y divide-[#52796F]/15 border-y border-[#52796F]/15">
              {DIAGNOSTIC_SERVICES[0].categories.map((cat) => (
                <div
                  key={cat.name}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                >
                  <div>
                    <h3 className="text-base font-semibold text-[#26332F]">{cat.name}</h3>
                    <p className="text-xs text-[#58635E] mt-0.5 max-w-md">{cat.detail}</p>
                  </div>
                  <span className="text-sm font-semibold text-[#52796F] tabular-nums whitespace-nowrap shrink-0">
                    {cat.tariff}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/services/blood-labs')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#52796F] hover:bg-[#3D5E55] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>View Blood Lab Services</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <span className="text-xs text-[#58635E]">
                Indicative Indian Rupee tariff guide
              </span>
            </div>
          </div>

          {/* Right: Layered Blush & Pale Aqua Scientific Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[36px] bg-[#F8E9E6] p-6 sm:p-8 border border-[#BF9B9D]/30">
              {/* Pale Aqua technical corner plane */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-44 h-44 bg-[#A1DCE3]/35 rounded-tr-[36px] rounded-bl-[64px] pointer-events-none"
              />

              <div className="relative z-10 grid grid-cols-12 gap-5 items-center">
                <div className="col-span-12 sm:col-span-8">
                  <SafeImage
                    src={SITE_IMAGES.collectionSuite.src}
                    alt={SITE_IMAGES.collectionSuite.alt}
                    className="aspect-[3/4] rounded-2xl border-4 border-white shadow-md"
                    imgClassName="w-full h-full object-cover"
                    fallbackLabel="Private Blood Collection Suite"
                  />
                </div>
                <div className="col-span-12 sm:col-span-4 flex flex-row sm:flex-col items-center justify-between gap-4">
                  <div className="bg-white/90 rounded-2xl p-3 border border-[#52796F]/15">
                    <MicroscopicCellsSvg className="w-28 h-28 sm:w-36 sm:h-36" />
                  </div>
                  <div className="text-left sm:text-center space-y-1">
                    <p className="text-xs font-semibold text-[#52796F]">
                      Barcoded Chain of Custody
                    </p>
                    <p className="text-xs text-[#58635E] leading-relaxed">
                      Single-use sterile vacutainers & pathologist-verified reporting.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06: IMAGING GALLERY – ULTRASOUND & X-RAY (CONTRASTING EDITORIAL SPLIT)
      ===================================================================== */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#52796F]/10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#52796F]">
                Editorial Imaging Gallery
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#26332F] mt-3">
                See Beyond the Surface with Diagnostic Imaging
              </h2>
            </div>
            <p className="text-sm text-[#58635E] max-w-sm leading-relaxed">
              Two distinct imaging disciplines—acoustic sonography and digital radiography—each housed in purpose-built suites.
            </p>
          </div>

          <div className="space-y-10">
            {/* PART A: ULTRASOUND — Curved, Flowing Soft-Aqua Composition */}
            <div className="rounded-[40px] bg-[#A1DCE3]/28 border border-[#A1DCE3]/60 p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7">
                  <SafeImage
                    src={SITE_IMAGES.ultrasoundSuite.src}
                    alt={SITE_IMAGES.ultrasoundSuite.alt}
                    className="aspect-[4/3] rounded-tl-[84px] rounded-br-[84px] rounded-tr-2xl rounded-bl-2xl border-4 border-white shadow-[0_18px_45px_rgba(82,121,111,0.12)]"
                    imgClassName="w-full h-full object-cover transition-transform duration-500 hover:scale-103"
                    fallbackLabel="Diagnostic Ultrasound Suite"
                  />
                </div>
                <div className="lg:col-span-5 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#26332F] tracking-wide">
                      Imaging Modality A · Acoustic Sonography
                    </span>
                    <span className="text-xs font-semibold text-[#52796F] tabular-nums">
                      From ₹1,200
                    </span>
                  </div>

                  <h3 className="font-display text-3xl font-bold text-[#26332F]">
                    Ultrasound Imaging
                  </h3>

                  <p className="text-sm sm:text-base text-[#26332F]/80 leading-relaxed">
                    Radiation-free sound-wave imaging for abdominal, pelvic, thyroid, antenatal, and colour Doppler vascular assessments, conducted in calm, reassuring rooms.
                  </p>

                  <div className="py-2">
                    <UltrasoundWaveSvg className="w-48 h-24" />
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('/services/ultrasound')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#52796F] hover:bg-[#3D5E55] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Explore Ultrasound</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* PART B: X-RAY — Structured, Technical Warm-Blush & Botanical-Green Composition */}
            <div className="rounded-2xl bg-[#EFC7C2]/32 border border-[#BF9B9D]/45 p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1 space-y-5">
                  <div className="flex items-center justify-between border-b border-[#52796F]/20 pb-3">
                    <span className="text-xs font-semibold text-[#26332F] tracking-wide">
                      Imaging Modality B · Digital Radiography
                    </span>
                    <span className="text-xs font-semibold text-[#52796F] tabular-nums">
                      From ₹450
                    </span>
                  </div>

                  <h3 className="font-display text-3xl font-bold text-[#26332F]">
                    Digital X-Ray
                  </h3>

                  <p className="text-sm sm:text-base text-[#26332F]/80 leading-relaxed">
                    Crisp, structured skeletal, chest, and spine digital radiographs captured swiftly with protective shielding and ALARA low-dose clinical protocols.
                  </p>

                  <div className="bg-white/75 rounded-xl p-4 border border-[#52796F]/15 inline-block">
                    <XRayTechnicalSvg className="w-48 h-28" />
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('/services/xray')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#26332F] hover:bg-[#52796F] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>Explore X-Ray</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 order-1 lg:order-2">
                  <div className="relative p-3 bg-[#52796F] rounded-xl">
                    <SafeImage
                      src={SITE_IMAGES.xraySuite.src}
                      alt={SITE_IMAGES.xraySuite.alt}
                      className="aspect-[4/3] rounded-lg"
                      imgClassName="w-full h-full object-cover transition-transform duration-500 hover:scale-103"
                      fallbackLabel="Digital X-Ray Suite"
                    />
                    <div className="mt-3 flex items-center justify-between text-xs text-[#F3F1CE]/90 px-1">
                      <span>Collimated Digital Workstation · Chest & Orthopaedic Views</span>
                      <span className="tabular-nums text-[#A1DCE3]">ALARA Guided</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07: CARDIAC DIAGNOSTICS – ECG & TMT EXPERIENCE
      ===================================================================== */}
      <section className="relative py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#26332F] text-[#FAF8EC] overflow-hidden">
        {/* Continuous ECG waveform accent sweeping across background */}
        <div className="absolute top-12 inset-x-0 opacity-45 pointer-events-none">
          <EcgWaveformSvg
            className="w-full h-28"
            strokeColor="#A1DCE3"
            accentColor="#EFC7C2"
            showGrid
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#A1DCE3]">
                Non-Invasive Cardiac Diagnostics
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Understanding Your Heart Through Diagnostic Testing
              </h2>
              <p className="text-base text-[#F3F1CE]/85 leading-relaxed max-w-lg">
                Explore cardiac testing services available at our centre, including resting 12-lead ECG and supervised treadmill stress testing (TMT).
              </p>
            </div>
            <div className="lg:col-span-6">
              <SafeImage
                src={SITE_IMAGES.cardiacSuite.src}
                alt={SITE_IMAGES.cardiacSuite.alt}
                className="aspect-[16/9] rounded-2xl border border-[#A1DCE3]/25"
                imgClassName="w-full h-full object-cover"
                fallbackLabel="Cardiac ECG and TMT Diagnostics Suite"
              />
            </div>
          </div>

          {/* Distinct editorial visual treatments for ECG and TMT */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* ECG Panel */}
            <div className="rounded-3xl bg-[#35524B]/65 border border-[#A1DCE3]/25 p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-[#A1DCE3] font-semibold">
                  <span>Resting Cardiac Rhythm</span>
                  <span className="tabular-nums">Resting ECG · ₹350</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Electrocardiogram (ECG)
                </h3>
                <p className="text-sm sm:text-base text-[#F3F1CE]/85 leading-relaxed">
                  An electrocardiogram records the electrical activity of the heart at rest using gentle surface leads—providing a clear baseline trace of heart rate and rhythm within minutes.
                </p>
                <div className="pt-2">
                  <EcgWaveformSvg className="w-full h-16" strokeColor="#A1DCE3" accentColor="#EFC7C2" />
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/services/ecg')}
                className="self-start inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#A1DCE3] hover:bg-white text-[#26332F] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Learn About ECG</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* TMT Panel */}
            <div className="rounded-3xl bg-[#2E3D39] border border-[#EFC7C2]/30 p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-[#EFC7C2] font-semibold">
                  <span>Exercise Cardiac Monitoring</span>
                  <span className="tabular-nums">Supervised TMT · ₹1,850</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Treadmill Test (TMT)
                </h3>
                <p className="text-sm sm:text-base text-[#F3F1CE]/85 leading-relaxed">
                  A treadmill test evaluates the heart’s electrical and blood-pressure response to graded walking exercise under continuous clinical supervision and recovery monitoring.
                </p>
                <div className="pt-1">
                  <TmtExerciseGraphSvg className="w-full h-24" />
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/services/tmt')}
                className="self-start inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EFC7C2] hover:bg-[#F8E9E6] text-[#26332F] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Learn About TMT</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="mt-8 text-xs text-[#F3F1CE]/65 max-w-3xl">
            Clinical note: Resting ECG and TMT provide focused physiological recordings and do not independently diagnose every cardiac condition. Always review findings with your physician.
          </p>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08: HEALTH PACKAGES – CURATED PREVENTIVE CARE DISCOVERY
      ===================================================================== */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#52796F]">
                Curated Preventive Care
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#26332F] mt-3">
                Make Preventive Health a Part of Your Routine
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#58635E] max-w-md leading-relaxed">
              Explore structured health packages tailored to different preventive screening needs, with transparent Indian Rupee tariff guides.
            </p>
          </div>

          {/* Magazine-style horizontal composition: Left highlighted package + Right vertical selector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Spotlight Package */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#BF9B9D]/35 p-7 sm:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#BF9B9D]/30">
                <div>
                  <p className="text-xs font-medium text-[#52796F]">
                    {activePackage.parameterSummary}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#26332F] mt-1.5">
                    {activePackage.name}
                  </h3>
                  <p className="text-sm text-[#58635E] mt-1">
                    {activePackage.subtitle}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-[#58635E]">Indicative Tariff</p>
                  <p className="font-display text-3xl font-extrabold text-[#52796F] tabular-nums mt-0.5">
                    {activePackage.tariffFormatted}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-8 space-y-5">
                  {activePackage.inclusions.map((group) => (
                    <div key={group.group}>
                      <h4 className="text-xs font-bold tracking-wide text-[#52796F] mb-2">
                        {group.group}
                      </h4>
                      <ul className="space-y-1.5 text-sm text-[#26332F]">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#52796F] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="md:col-span-4 flex flex-col items-center justify-center bg-[#FAF8EC] rounded-2xl p-5 border border-[#52796F]/10 text-center">
                  <WellnessBotanicalDiagramSvg className="w-32 h-32" />
                  <p className="text-xs font-semibold text-[#26332F] mt-3">
                    Ideal For
                  </p>
                  <p className="text-xs text-[#58635E] mt-1 leading-relaxed">
                    {activePackage.recommendedFor}
                  </p>
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-[#52796F]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#58635E] max-w-sm leading-relaxed">
                  <span className="font-semibold text-[#26332F]">Preparation:</span>{' '}
                  {activePackage.fastingNote}
                </p>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onNavigate('/appointment', 'Health Packages')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#52796F] hover:bg-[#3D5E55] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Enquire Now</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/health-packages')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#52796F]/30 hover:border-[#52796F] text-[#26332F] text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Compare Packages</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Vertical Package Selector */}
            <div className="lg:col-span-5 space-y-3">
              {HEALTH_PACKAGES.map((pkg, idx) => {
                const selected = idx === activePackageIdx;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setActivePackageIdx(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      selected
                        ? 'bg-[#EFC7C2]/45 border-[#52796F] text-[#26332F]'
                        : 'bg-white/75 border-[#52796F]/15 hover:bg-white text-[#26332F]'
                    }`}
                  >
                    <div>
                      <p className="font-display text-lg font-bold text-[#26332F]">
                        {pkg.name}
                      </p>
                      <p className="text-xs text-[#58635E] mt-0.5">
                        {pkg.parameterSummary}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-display text-lg font-bold text-[#52796F] tabular-nums">
                        {pkg.tariffFormatted}
                      </span>
                    </div>
                  </button>
                );
              })}

              <div className="pt-3 flex items-center justify-between px-2">
                <p className="text-xs text-[#58635E]">
                  Final test inclusions and tariffs are confirmed upon enquiry.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/health-packages')}
                  className="text-sm font-semibold text-[#52796F] hover:text-[#26332F] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Health Packages</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09: DEPARTMENTS & DOCTOR CONSULTATION
      ===================================================================== */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#F8E9E6]/65 border-y border-[#BF9B9D]/25">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Editorial Portrait Composition */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 bg-[#EFC7C2]/75 rounded-[36px] -rotate-2 pointer-events-none"
              />
              <SafeImage
                src={SITE_IMAGES.doctorConsultation.src}
                alt={SITE_IMAGES.doctorConsultation.alt}
                className="relative z-10 aspect-[3/4] rounded-[28px] border-4 border-white shadow-md"
                imgClassName="w-full h-full object-cover"
                fallbackLabel="Doctor Consultation"
              />
            </div>
            <p className="text-xs font-editorial italic text-[#58635E]">
              Thoughtful medical review helps bridge diagnostic reports and everyday health decisions.
            </p>
          </div>

          {/* Right: Editorial Heading + Vertical Department Directory */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wider text-[#52796F]">
                Departments & Doctor Consultation
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-extrabold text-[#26332F] leading-[1.1]">
                Expert Guidance. More Informed Healthcare Decisions.
              </h2>
              <p className="text-base text-[#58635E] leading-relaxed max-w-xl">
                Our clinical departments work in close coordination so you can complete blood panels, imaging, cardiac testing, and physician report discussions without navigating multiple facilities.
              </p>
            </div>

            <div className="divide-y divide-[#52796F]/18 border-y border-[#52796F]/18">
              {DEPARTMENTS.map((dept) => (
                <div
                  key={dept.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-bold text-[#52796F] tabular-nums">
                      {dept.number}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#26332F]">
                        {dept.name}
                      </h3>
                      <p className="text-sm text-[#58635E] mt-0.5">{dept.focus}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/departments')}
                    className="self-start sm:self-center inline-flex items-center gap-1.5 text-sm font-semibold text-[#52796F] hover:text-[#26332F] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/doctors')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#52796F] hover:bg-[#3D5E55] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Explore Departments & Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/appointment', 'Doctor Consultation')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#52796F]/35 hover:border-[#52796F] text-[#26332F] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Enquire for Consultation</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10: INSIDE OUR DIAGNOSTIC CENTRE – ARCHITECTURAL PHOTO STORY
      ===================================================================== */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#52796F]">
                Architectural Environment
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#26332F] mt-3">
                A Closer Look at Our Diagnostic Environment
              </h2>
            </div>
            <p className="text-xs text-[#58635E] max-w-xs leading-relaxed">
              Daylit interiors, warm botanical tones, and private clinical rooms designed to reduce patient anxiety.
            </p>
          </div>

          {/* Asymmetric 4-frame architectural gallery */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Oversized main interior */}
            <figure className="lg:col-span-7 space-y-2.5">
              <SafeImage
                src={SITE_IMAGES.wellnessLounge.src}
                alt={SITE_IMAGES.wellnessLounge.alt}
                className="aspect-[4/3] rounded-3xl border border-[#52796F]/20"
                imgClassName="w-full h-full object-cover transition-transform duration-700 hover:scale-104"
                fallbackLabel="Patient Waiting Lounge"
              />
              <figcaption className="text-xs font-editorial italic text-[#58635E]">
                Fig. 01 — Botanical waiting lounge with sunlit courtyard views for families and senior visitors.
              </figcaption>
            </figure>

            {/* Two overlapping mid-size frames */}
            <div className="lg:col-span-3 space-y-6">
              <figure className="space-y-2">
                <SafeImage
                  src={SITE_IMAGES.labSpecialist.src}
                  alt={SITE_IMAGES.labSpecialist.alt}
                  className="aspect-[4/3] rounded-2xl border border-[#52796F]/20"
                  imgClassName="w-full h-full object-cover transition-transform duration-700 hover:scale-104"
                  fallbackLabel="Automated Pathology Bench"
                />
                <figcaption className="text-xs font-editorial italic text-[#58635E]">
                  Fig. 02 — Automated clinical pathology bench.
                </figcaption>
              </figure>

              <figure className="space-y-2 lg:-ml-8 relative z-10 bg-[#FAF8EC] p-2 rounded-2xl">
                <SafeImage
                  src={SITE_IMAGES.xraySuite.src}
                  alt={SITE_IMAGES.xraySuite.alt}
                  className="aspect-[4/3] rounded-xl border border-[#52796F]/20"
                  imgClassName="w-full h-full object-cover transition-transform duration-700 hover:scale-104"
                  fallbackLabel="Radiology Imaging Suite"
                />
                <figcaption className="text-xs font-editorial italic text-[#58635E]">
                  Fig. 03 — Digital radiography workstation.
                </figcaption>
              </figure>
            </div>

            {/* Narrow vertical architectural strip */}
            <figure className="lg:col-span-2 space-y-2.5">
              <SafeImage
                src={SITE_IMAGES.collectionSuite.src}
                alt={SITE_IMAGES.collectionSuite.alt}
                className="aspect-[3/4] lg:aspect-[1/2] rounded-2xl border border-[#52796F]/20"
                imgClassName="w-full h-full object-cover transition-transform duration-700 hover:scale-104"
                fallbackLabel="Private Sample Collection Suite"
              />
              <figcaption className="text-xs font-editorial italic text-[#58635E]">
                Fig. 04 — Private phlebotomy room.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11: WHY PATIENTS CHOOSE OUR CENTRE – TRUST WITHOUT CLUTTER
      ===================================================================== */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white border-t border-[#52796F]/10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold tracking-wider text-[#52796F]">
              Our Approach to Care
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#26332F] mt-3">
              Carefully Designed Around Your Diagnostic Needs
            </h2>
          </div>

          {/* 4 Distinct Asymmetric Editorial Bands — zero identical icon cards */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Band 1: Botanical Green feature block */}
              <div className="lg:col-span-7 rounded-3xl bg-[#52796F] text-white p-8 sm:p-10 flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#A1DCE3] tabular-nums">01</span>
                <div className="mt-8 space-y-3">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold">
                    Patient-Friendly Experience
                  </h3>
                  <p className="text-sm sm:text-base text-[#F3F1CE]/90 leading-relaxed max-w-xl">
                    From welcoming ground-floor access and quiet phlebotomy rooms to clear signage and unhurried check-in, every touchpoint is arranged to help patients feel comfortable rather than overwhelmed.
                  </p>
                </div>
              </div>

              {/* Band 2: Soft Aqua information block */}
              <div className="lg:col-span-5 rounded-3xl bg-[#A1DCE3]/30 border border-[#A1DCE3]/60 p-8 sm:p-10 flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#52796F] tabular-nums">02</span>
                <div className="mt-8 space-y-3">
                  <h3 className="font-display text-2xl font-bold text-[#26332F]">
                    Diagnostic Services in One Place
                  </h3>
                  <p className="text-sm text-[#26332F]/80 leading-relaxed">
                    Complete blood labs, ultrasound, digital X-Ray, ECG, TMT, preventive health packages, and physician consultations under one Indiranagar roof.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Band 3: Warm Ivory typographic panel */}
              <div className="lg:col-span-5 rounded-3xl bg-[#F3F1CE]/65 border border-[#52796F]/15 p-8 sm:p-10 flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#52796F] tabular-nums">03</span>
                <div className="mt-8 space-y-3">
                  <h3 className="font-display text-2xl font-bold text-[#26332F]">
                    Clear Patient Information
                  </h3>
                  <p className="text-sm text-[#58635E] leading-relaxed">
                    Transparent Indian Rupee tariff guidance, test-specific preparation checklists shared before you arrive, and readable reports formatted for physician discussion.
                  </p>
                </div>
              </div>

              {/* Band 4: Warm Blush human-support band */}
              <div className="lg:col-span-7 rounded-3xl bg-[#EFC7C2]/45 border border-[#BF9B9D]/40 p-8 sm:p-10 flex flex-col justify-between">
                <span className="text-xs font-semibold text-[#26332F] tabular-nums">04</span>
                <div className="mt-8 space-y-3">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#26332F]">
                    Attentive Professional Support
                  </h3>
                  <p className="text-sm sm:text-base text-[#26332F]/80 leading-relaxed max-w-xl">
                    Whether coordinating senior family appointments, clarifying fasting windows on WhatsApp, or walking a first-time patient through an ultrasound or TMT, our care team stays responsive at every step.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 12: PATIENT EDUCATION – YOUR DIAGNOSTIC PREPARATION GUIDE
      ===================================================================== */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#52796F]">
                Patient Education
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#26332F] mt-3">
                Know Before You Visit
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/patient-guide')}
              className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-semibold text-[#52796F] hover:text-[#26332F] cursor-pointer"
            >
              <span>Open Full Patient Guide & Articles</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* 3 Large Editorial Content Blocks */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Block 1: Before Your Test (Interactive Test-Specific Selector) */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#52796F]/15 p-7 sm:p-9 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#52796F]">01 · Before Your Test</p>
                <h3 className="font-display text-2xl font-bold text-[#26332F] mt-1">
                  Test-Specific Preparation Guidance
                </h3>
                <p className="text-sm text-[#58635E] mt-1">
                  Preparation varies by investigation—select your test category below. Never assume universal fasting without verifying your specific test.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 bg-[#FAF8EC] p-1.5 rounded-xl border border-[#52796F]/10">
                {PREP_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setActivePrepId(topic.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      activePrepId === topic.id
                        ? 'bg-[#52796F] text-white'
                        : 'text-[#26332F] hover:bg-[#DCE7E0]/60'
                    }`}
                  >
                    {topic.label}
                  </button>
                ))}
              </div>

              <div className="p-5 rounded-2xl bg-[#A1DCE3]/20 border border-[#A1DCE3]/50 space-y-4">
                <p className="text-sm text-[#26332F] leading-relaxed font-medium">
                  {activePrep.guidance}
                </p>
                <ul className="space-y-2 text-sm text-[#26332F]/85">
                  {activePrep.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#52796F] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Block 2 embedded seamlessly beneath: Understanding Your Report */}
              <div className="pt-6 border-t border-[#52796F]/15 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-8 space-y-2">
                  <p className="text-xs font-semibold text-[#52796F]">
                    02 · Understanding Your Report
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#26332F]">
                    Why Medical Context Matters
                  </h3>
                  <p className="text-sm text-[#58635E] leading-relaxed">
                    Diagnostic reports show laboratory reference intervals and specialist impressions. Because normal ranges depend on age, medical history, and medications, always review your report with a qualified doctor.
                  </p>
                </div>
                <div className="sm:col-span-4">
                  <SafeImage
                    src={SITE_IMAGES.doctorConsultation.src}
                    alt="Doctor discussing a diagnostic report"
                    className="aspect-[4/3] rounded-2xl"
                    imgClassName="w-full h-full object-cover object-top"
                    fallbackLabel="Report Guidance"
                  />
                </div>
              </div>
            </div>

            {/* Block 3: Frequently Asked Questions */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-[#52796F]/15 p-7 sm:p-9">
              <p className="text-xs font-semibold text-[#52796F]">
                03 · Frequently Asked Questions
              </p>
              <h3 className="font-display text-2xl font-bold text-[#26332F] mt-1 mb-6">
                Common Patient Questions
              </h3>

              <div className="divide-y divide-[#52796F]/15">
                {HOME_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.q} className="py-4 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full text-left flex items-start justify-between gap-4 cursor-pointer"
                      >
                        <span className="text-sm font-semibold text-[#26332F] leading-snug">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#52796F] shrink-0 mt-0.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-sm text-[#58635E] leading-relaxed pr-6">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 13: PATIENT FEEDBACK – EDITORIAL QUOTATION SPREAD
      ===================================================================== */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-[#52796F]/10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#52796F]">
              Patient Voices
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#26332F] mt-2">
              Experiences That Matter
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Featured Editorial Pull-Quote */}
            <div className="lg:col-span-7 py-6 border-y border-[#BF9B9D]/45 space-y-6">
              <span
                aria-hidden="true"
                className="font-editorial text-6xl leading-none text-[#EFC7C2] block select-none"
              >
                “
              </span>
              <blockquote className="font-editorial italic text-2xl sm:text-3xl text-[#26332F] leading-relaxed -mt-4">
                {PATIENT_EXPERIENCES.featured.quote}
              </blockquote>
              <div className="text-xs text-[#58635E] flex flex-wrap items-center gap-2 pt-2">
                <span className="font-semibold text-[#52796F]">
                  {PATIENT_EXPERIENCES.featured.service}
                </span>
                <span aria-hidden="true">·</span>
                <span>{PATIENT_EXPERIENCES.featured.context}</span>
              </div>
            </div>

            {/* Two quieter side review excerpts */}
            <div className="lg:col-span-5 space-y-8">
              {PATIENT_EXPERIENCES.secondary.map((item) => (
                <div
                  key={item.service}
                  className="pb-7 border-b border-[#52796F]/15 last:border-b-0 last:pb-0 space-y-3"
                >
                  <blockquote className="text-sm sm:text-base text-[#26332F]/85 leading-relaxed">
                    “{item.quote}”
                  </blockquote>
                  <div className="text-xs text-[#58635E] flex items-center gap-2">
                    <span className="font-semibold text-[#52796F]">{item.service}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.context}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 14: APPOINTMENT CONVERSION – SIGNATURE BLUSH CONTACT EXPERIENCE
      ===================================================================== */}
      <section
        id="signature-appointment-section"
        className="relative py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#EFC7C2] overflow-hidden"
      >
        {/* Soft Aqua subtle architectural line accent */}
        <svg
          viewBox="0 0 420 420"
          fill="none"
          aria-hidden="true"
          className="hidden lg:block absolute -left-16 -bottom-16 w-96 h-96 opacity-45 pointer-events-none"
        >
          <circle cx="210" cy="210" r="190" stroke="#A1DCE3" strokeWidth="1.5" />
          <circle cx="210" cy="210" r="135" stroke="#52796F" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="5 5" />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Editorial Invitation & Direct Channels */}
          <div className="lg:col-span-5 space-y-7 pt-2">
            <p className="text-xs font-semibold tracking-wider text-[#26332F]">
              Book or Enquire
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-extrabold text-[#26332F] leading-[1.1]">
              Your Next Step Towards Better-Informed Health Decisions
            </h2>
            <p className="text-base text-[#26332F]/80 leading-relaxed">
              Connect with our team to enquire about diagnostic services, appointments, test preparation, and available Indian Rupee health packages.
            </p>

            <div className="space-y-4 pt-4 border-t border-[#26332F]/15">
              <a
                href={CENTRE_INFO.phoneHref}
                className="flex items-center justify-between p-4 rounded-2xl bg-white/75 hover:bg-white border border-[#52796F]/15 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#52796F] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#58635E]">Direct Reception Desk</p>
                    <p className="text-base font-bold text-[#26332F] tabular-nums">
                      {CENTRE_INFO.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#52796F]" />
              </a>

              <a
                href={CENTRE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-white/75 hover:bg-white border border-[#52796F]/15 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#A1DCE3] text-[#26332F] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#58635E]">WhatsApp Enquiry</p>
                    <p className="text-base font-bold text-[#26332F] tabular-nums">
                      {CENTRE_INFO.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#52796F]" />
              </a>

              <div className="flex items-start gap-3 px-2 pt-2 text-xs text-[#26332F]/80">
                <MapPin className="w-4 h-4 text-[#52796F] shrink-0 mt-0.5" />
                <span>
                  {CENTRE_INFO.addressLine1}, {CENTRE_INFO.addressLine2} · {CENTRE_INFO.hoursWeekday}
                </span>
              </div>
            </div>
          </div>

          {/* Right Side: Appointment Enquiry Form */}
          <div className="lg:col-span-7">
            <AppointmentForm />
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 15: LOCATION & VISIT INFORMATION
      ===================================================================== */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#52796F]">
              Location & Visit Information
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#26332F] mt-2">
              Find Your Way to Better-Informed Care
            </h2>
          </div>

          <LocationMapPanel />
        </div>
      </section>
    </div>
  );
};
