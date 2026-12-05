import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  MapPin,
  ChevronDown,
} from 'lucide-react';
import {
  CENTRE_INFO,
  DEPARTMENTS,
  DIAGNOSTIC_SERVICES,
  HEALTH_ARTICLES,
  HEALTH_PACKAGES,
  HOME_FAQS,
  RoutePath,
  SITE_IMAGES,
} from '../data/diagnosticsData';
import { SafeImage, WellnessBotanicalDiagramSvg } from './MedicalGraphics';
import { AppointmentForm } from './AppointmentForm';
import { LocationMapPanel } from './LocationMapPanel';

interface InnerPageProps {
  onNavigate: (route: RoutePath, prefillService?: string) => void;
  prefillService?: string;
}

/* ============================================================================
   PAGE 01: ABOUT US
============================================================================ */
export const AboutPage: React.FC<InnerPageProps> = ({ onNavigate }) => (
  <article className="pt-24">
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-semibold tracking-wider text-[#52796F]">
            About Svara Diagnostics
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#26332F] leading-[1.08]">
            Clarity in Medicine Begins With How You Are Welcomed.
          </h1>
          <p className="text-base sm:text-lg text-[#58635E] leading-relaxed">
            Svara Diagnostics was envisioned in Indiranagar, Bengaluru to bridge two worlds that rarely meet in healthcare: rigorous diagnostic accuracy and the calm, unhurried hospitality of a contemporary wellness studio.
          </p>
          <p className="text-base text-[#58635E] leading-relaxed">
            Whether visiting for an early-morning fasting blood panel, an antenatal ultrasound, digital radiography, or a comprehensive cardiac check, our goal is simple—help every patient and their physician gain a clearer picture of health without unnecessary stress.
          </p>
        </div>
        <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-end">
          <div className="col-span-7">
            <SafeImage
              src={SITE_IMAGES.heroInterior.src}
              alt={SITE_IMAGES.heroInterior.alt}
              loading="eager"
              className="aspect-[3/4] rounded-t-[90px] rounded-b-3xl border-4 border-white shadow-md"
              fallbackLabel="Svara Reception"
            />
          </div>
          <div className="col-span-5 space-y-4">
            <SafeImage
              src={SITE_IMAGES.wellnessLounge.src}
              alt={SITE_IMAGES.wellnessLounge.alt}
              className="aspect-[4/3] rounded-2xl border-4 border-white shadow-sm"
              fallbackLabel="Waiting Lounge"
            />
            <div className="rounded-2xl bg-[#52796F] text-white p-5">
              <p className="font-editorial italic text-base text-[#F3F1CE]">
                “A Clearer Picture of Your Health.”
              </p>
              <p className="text-xs text-[#A1DCE3] mt-2">
                Indiranagar, Bengaluru
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Philosophy & Diagnostic Scope */}
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#52796F]/10">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-semibold tracking-wider text-[#52796F]">
            Patient-Focused Philosophy
          </p>
          <h2 className="font-display text-3xl font-bold text-[#26332F]">
            Designed Around Transparency, Calm & Clinical Diligence
          </h2>
        </div>
        <div className="lg:col-span-7 divide-y divide-[#52796F]/15 border-y border-[#52796F]/15">
          {[
            {
              num: '01',
              title: 'Unhurried Preparation & Communication',
              desc: 'Patients receive clear test-specific preparation notes and upfront Indian Rupee tariff guides before every visit.',
            },
            {
              num: '02',
              title: 'Integrated Multi-Modality Wing',
              desc: 'Pathology blood labs, acoustic ultrasound, digital X-Ray, 12-lead ECG, TMT, and internal medicine consultation are coordinated in one sunlit space.',
            },
            {
              num: '03',
              title: 'Responsible Clinical Reporting',
              desc: 'We encourage doctor-guided interpretation for every report and strictly avoid exaggerated claims or unnecessary testing.',
            },
          ].map((item) => (
            <div key={item.num} className="py-6 flex items-start gap-6">
              <span className="font-editorial text-2xl text-[#52796F] tabular-nums shrink-0">
                {item.num}
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-[#26332F]">{item.title}</h3>
                <p className="text-sm sm:text-base text-[#58635E] mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA Band */}
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#EFC7C2]/55">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#26332F]">
            Plan Your Visit to Svara Diagnostics
          </h2>
          <p className="text-sm sm:text-base text-[#26332F]/80 mt-1">
            Speak with our Indiranagar coordinator for test enquiries or package recommendations.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/appointment')}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#52796F] hover:bg-[#3D5E55] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>Book an Appointment</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  </article>
);

/* ============================================================================
   PAGE 07: HEALTH PACKAGES (WITH INTERACTIVE COMPARISON MATRIX & ₹ TARIFFS)
============================================================================ */
export const HealthPackagesPage: React.FC<InnerPageProps> = ({ onNavigate }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'basic-health',
    'comprehensive-health',
    'executive-health',
  ]);
  const [expandedPkg, setExpandedPkg] = useState<string>('comprehensive-health');

  const toggleCompare = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((x) => x !== id) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const comparedPackages = HEALTH_PACKAGES.filter((p) => selectedIds.includes(p.id));

  return (
    <article className="pt-24">
      {/* Editorial Hero */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#F3F1CE]/60">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#52796F]">
              Preventive Care · Indian Rupee Tariff Guide
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#26332F] leading-[1.08]">
              Structured Health Packages for Every Stage of Life
            </h1>
            <p className="text-base sm:text-lg text-[#58635E] leading-relaxed max-w-2xl">
              Compare preventive screening panels transparently across laboratory markers, imaging, cardiac testing, and physician report discussions. All Indian Rupee figures are indicative tariff guides confirmed upon enquiry.
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="bg-white rounded-3xl p-6 border border-[#BF9B9D]/35 flex items-center gap-5">
              <WellnessBotanicalDiagramSvg className="w-28 h-28 shrink-0" />
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#52796F]">Packages Starting From</p>
                <p className="font-display text-3xl font-extrabold text-[#26332F] tabular-nums">
                  ₹1,450
                </p>
                <p className="text-xs text-[#58635E]">
                  Up to 82 laboratory, imaging & cardiac parameters
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Package Comparison Matrix */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#52796F]/10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#52796F]">
                Interactive Comparison
              </p>
              <h2 className="font-display text-3xl font-bold text-[#26332F] mt-1">
                Compare Up to Three Health Packages
              </h2>
            </div>
            <p className="text-xs text-[#58635E]">
              Toggle packages below to update the comparison table
            </p>
          </div>

          {/* Interactive toggle bar */}
          <div className="flex flex-wrap gap-2 mb-8">
            {HEALTH_PACKAGES.map((pkg) => {
              const active = selectedIds.includes(pkg.id);
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => toggleCompare(pkg.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#52796F] text-white border-[#52796F]'
                      : 'bg-[#FAF8EC] text-[#26332F] border-[#52796F]/20 hover:border-[#52796F]'
                  }`}
                >
                  {pkg.name} · <span className="tabular-nums">{pkg.tariffFormatted}</span>
                </button>
              );
            })}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#52796F]/18">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[#FAF8EC] border-b border-[#52796F]/15">
                  <th className="p-4 sm:p-5 text-xs font-semibold text-[#58635E] w-1/4">
                    Assessment Area
                  </th>
                  {comparedPackages.map((pkg) => (
                    <th key={pkg.id} className="p-4 sm:p-5 align-top">
                      <div className="font-display text-base font-bold text-[#26332F]">
                        {pkg.name}
                      </div>
                      <div className="text-lg font-extrabold text-[#52796F] tabular-nums mt-1">
                        {pkg.tariffFormatted}
                      </div>
                      <div className="text-xs font-normal text-[#58635E] mt-0.5">
                        {pkg.parameterSummary}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#52796F]/12 text-sm">
                {[
                  { key: 'cbcMetabolic', label: 'CBC, Glucose, Lipid, Liver & Kidney Panels' },
                  { key: 'thyroidVitamins', label: 'Full Thyroid Profile, Vitamin D & B12' },
                  { key: 'ultrasoundImaging', label: 'Ultrasound Abdomen / Pelvis' },
                  { key: 'cardiacEcg', label: 'Resting 12-Lead ECG' },
                  { key: 'tmtOrExtendedCardiac', label: 'Supervised Treadmill Test (TMT)' },
                  { key: 'doctorReview', label: 'Physician Report Review Consultation' },
                ].map((row) => (
                  <tr key={row.key} className="hover:bg-[#FAF8EC]/40">
                    <td className="p-4 sm:p-5 font-medium text-[#26332F]">{row.label}</td>
                    {comparedPackages.map((pkg) => {
                      const included =
                        pkg.comparisonFlags[row.key as keyof typeof pkg.comparisonFlags];
                      return (
                        <td key={pkg.id} className="p-4 sm:p-5">
                          {included ? (
                            <span className="inline-flex items-center gap-1.5 text-[#52796F] font-semibold">
                              <Check className="w-4 h-4" />
                              <span>Included</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-[#747D79]">
                              <Minus className="w-4 h-4" />
                              <span>Optional add-on</span>
                            </span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Individual Package Details */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
        <div className="mx-auto max-w-7xl space-y-6">
          <h2 className="font-display text-3xl font-bold text-[#26332F] mb-8">
            Detailed Inclusions & Preparation
          </h2>

          {HEALTH_PACKAGES.map((pkg) => {
            const isOpen = expandedPkg === pkg.id;
            return (
              <div
                key={pkg.id}
                className="bg-white rounded-3xl border border-[#52796F]/15 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedPkg(isOpen ? '' : pkg.id)}
                  className="w-full p-6 sm:p-8 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF8EC]/50 transition-colors"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#52796F]">{pkg.parameterSummary}</p>
                    <h3 className="font-display text-2xl font-bold text-[#26332F] mt-1">
                      {pkg.name}
                    </h3>
                    <p className="text-sm text-[#58635E] mt-0.5">{pkg.recommendedFor}</p>
                  </div>
                  <div className="flex items-center gap-5 shrink-0">
                    <span className="font-display text-2xl font-extrabold text-[#52796F] tabular-nums">
                      {pkg.tariffFormatted}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#52796F] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-[#52796F]/12 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                      {pkg.inclusions.map((grp) => (
                        <div key={grp.group} className="space-y-2">
                          <h4 className="text-xs font-bold text-[#52796F] tracking-wide">
                            {grp.group}
                          </h4>
                          <ul className="space-y-1.5 text-sm text-[#26332F]">
                            {grp.items.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-[#52796F] shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#A1DCE3]/20 text-xs sm:text-sm text-[#26332F] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <span>
                        <strong>Preparation:</strong> {pkg.fastingNote}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate('/appointment', 'Health Packages')}
                        className="px-5 py-2.5 rounded-xl bg-[#52796F] text-white text-xs font-semibold hover:bg-[#3D5E55] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Enquire for {pkg.name}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Enquiry Form */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#EFC7C2]/55">
        <div className="mx-auto max-w-4xl">
          <AppointmentForm defaultService="Health Packages" />
        </div>
      </section>
    </article>
  );
};

/* ============================================================================
   PAGE 08: DEPARTMENTS
============================================================================ */
export const DepartmentsPage: React.FC<InnerPageProps> = ({ onNavigate }) => (
  <article className="pt-24">
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-semibold tracking-wider text-[#52796F]">
            Clinical Wings & Units
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#26332F] mt-3 leading-[1.08]">
            Integrated Diagnostic Departments
          </h1>
          <p className="text-base sm:text-lg text-[#58635E] mt-4 leading-relaxed">
            Each department at Svara Diagnostics is built around focused clinical workflows—pairing modern equipment with calm patient guidance.
          </p>
        </div>

        <div className="space-y-14">
          {DEPARTMENTS.map((dept, idx) => (
            <div
              key={dept.id}
              className={`rounded-3xl p-6 sm:p-10 border grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                idx % 2 === 0
                  ? 'bg-white border-[#52796F]/15'
                  : 'bg-[#F8E9E6]/75 border-[#BF9B9D]/35'
              }`}
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <SafeImage
                  src={dept.image.src}
                  alt={dept.image.alt}
                  className="aspect-[4/3] rounded-2xl"
                  fallbackLabel={dept.name}
                />
              </div>
              <div className={`lg:col-span-7 space-y-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="text-xs font-semibold text-[#52796F] tabular-nums">
                  Department {dept.number} · {dept.focus}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#26332F]">
                  {dept.name}
                </h2>
                <p className="text-base text-[#58635E] leading-relaxed">{dept.description}</p>
                <p className="text-sm text-[#26332F]/80 bg-[#FAF8EC] p-4 rounded-xl border border-[#52796F]/12">
                  {dept.consultationNote}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  {dept.services.map((svc) => (
                    <button
                      key={svc.label}
                      type="button"
                      onClick={() => onNavigate(svc.route)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#52796F] hover:bg-[#3D5E55] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>{svc.label}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </article>
);

/* ============================================================================
   PAGE 09: DOCTOR CONSULTATION
============================================================================ */
export const DoctorsPage: React.FC<InnerPageProps> = ({ onNavigate }) => (
  <article className="pt-24">
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#F8E9E6]/70">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-semibold tracking-wider text-[#52796F]">
            Clinical Consultation Desk
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#26332F] leading-[1.08]">
            Thoughtful Medical Guidance Alongside Your Reports
          </h1>
          <p className="text-base sm:text-lg text-[#58635E] leading-relaxed">
            Laboratory values and imaging impressions are most useful when discussed in the context of your health history. Our consultation desk connects you with available physicians for preventive review and specialist referrals.
          </p>
          <p className="text-sm font-semibold text-[#52796F] tabular-nums">
            Indicative consultation tariff: From ₹700 · Confirmed by appointment desk
          </p>
        </div>
        <div className="lg:col-span-6">
          <SafeImage
            src={SITE_IMAGES.doctorConsultation.src}
            alt={SITE_IMAGES.doctorConsultation.alt}
            loading="eager"
            className="aspect-[4/3] rounded-3xl border-4 border-white shadow-md"
            fallbackLabel="Physician Consultation"
          />
        </div>
      </div>
    </section>

    {/* Available Consultation Specialties & Process */}
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-display text-3xl font-bold text-[#26332F]">
            Available Consultation Areas
          </h2>
          <p className="text-sm text-[#58635E] leading-relaxed">
            Individual clinician schedules rotate by day and morning/evening sessions. Please contact our Indiranagar desk to confirm current availability for your preferred specialty.
          </p>

          <div className="divide-y divide-[#52796F]/15 border-y border-[#52796F]/15">
            {[
              {
                area: 'Internal Medicine & Preventive Care',
                desc: 'Comprehensive review of annual blood packages, metabolic health, thyroid, and routine adult wellness.',
              },
              {
                area: 'Non-Invasive Cardiology Review',
                desc: 'Clinical interpretation of resting 12-lead ECGs, treadmill tests (TMT), and preventive cardiovascular risk factors.',
              },
              {
                area: 'Women’s Health & Nutritional Review',
                desc: 'Guidance across iron, vitamin, thyroid, and pelvic ultrasound findings tailored to life stage.',
              },
              {
                area: 'Radiology Report Clarification',
                desc: 'Coordinated imaging explanation so your primary treating specialist receives complete context.',
              },
            ].map((item) => (
              <div key={item.area} className="py-5">
                <h3 className="font-display text-lg font-bold text-[#26332F]">{item.area}</h3>
                <p className="text-sm text-[#58635E] mt-1 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/departments')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#52796F] hover:text-[#26332F] cursor-pointer"
            >
              <span>View All Diagnostic Departments</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <AppointmentForm defaultService="Doctor Consultation" compact />
        </div>
      </div>
    </section>
  </article>
);

/* ============================================================================
   PATIENT GUIDE, PREPARATION, FAQS & HEALTH ARTICLES
============================================================================ */
export const PatientGuidePage: React.FC<InnerPageProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <article className="pt-24">
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#A1DCE3]/25">
        <div className="mx-auto max-w-7xl max-w-3xl space-y-5">
          <p className="text-xs font-semibold tracking-wider text-[#52796F]">
            Patient Information & Education
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#26332F] leading-[1.08]">
            Know Before You Visit
          </h1>
          <p className="text-base sm:text-lg text-[#26332F]/80 leading-relaxed max-w-2xl">
            Clear test preparation guidance, what to expect when receiving your report, answers to common questions, and medically reviewed educational reads.
          </p>
        </div>
      </section>

      {/* Test-by-Test Preparation Directory */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-bold text-[#26332F] mb-3">
            Test-Specific Preparation Guide
          </h2>
          <p className="text-sm text-[#58635E] mb-10 max-w-2xl">
            There is no single fasting rule for every diagnostic test. Review the modality below and always follow the specific instructions provided by your physician or our desk.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DIAGNOSTIC_SERVICES.slice(0, 5).map((svc) => (
              <div
                key={svc.id}
                className="bg-white rounded-3xl border border-[#52796F]/15 p-7 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#52796F] tabular-nums">
                    {svc.index} · {svc.shortName}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#26332F]">{svc.name}</h3>
                  <p className="text-sm text-[#58635E] leading-relaxed">{svc.preparationNote}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(svc.route)}
                  className="self-start inline-flex items-center gap-1.5 text-sm font-semibold text-[#52796F] hover:text-[#26332F] cursor-pointer"
                >
                  <span>Full {svc.name} Information</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Health Articles Editorial Section */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#52796F]/10">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#52796F]">
                Health Reading
              </p>
              <h2 className="font-display text-3xl font-bold text-[#26332F] mt-2">
                Diagnostic Education Articles
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HEALTH_ARTICLES.map((art) => (
              <div key={art.slug} className="flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <SafeImage
                    src={art.image.src}
                    alt={art.image.alt}
                    className="aspect-[4/3] rounded-2xl"
                    imgClassName="w-full h-full object-cover transition-transform duration-500 hover:scale-103"
                    fallbackLabel={art.title}
                  />
                  <div className="text-xs text-[#58635E] flex items-center gap-2">
                    <span className="font-semibold text-[#52796F]">{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#26332F] leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-sm text-[#58635E] leading-relaxed">{art.excerpt}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/articles/${art.slug}`)}
                  className="self-start inline-flex items-center gap-1.5 text-sm font-semibold text-[#52796F] hover:text-[#26332F] cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl font-bold text-[#26332F] mb-8">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-[#52796F]/15 border-y border-[#52796F]/15 bg-white rounded-3xl px-6 sm:px-8">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-base font-semibold text-[#26332F]">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#52796F] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm sm:text-base text-[#58635E] leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </article>
  );
};

/* ============================================================================
   INDIVIDUAL HEALTH ARTICLE READER
============================================================================ */
export const ArticleDetailPage: React.FC<{
  slug: string;
  onNavigate: (route: RoutePath) => void;
}> = ({ slug, onNavigate }) => {
  const article = HEALTH_ARTICLES.find((a) => a.slug === slug) || HEALTH_ARTICLES[0];

  return (
    <article className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
      <div className="mx-auto max-w-3xl space-y-8">
        <button
          type="button"
          onClick={() => onNavigate('/patient-guide')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#52796F] hover:text-[#26332F] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Patient Guide</span>
        </button>

        <div className="space-y-4">
          <div className="text-xs text-[#58635E] flex items-center gap-2">
            <span className="font-semibold text-[#52796F]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#26332F] leading-[1.12]">
            {article.title}
          </h1>
          <p className="font-editorial italic text-lg text-[#58635E] leading-relaxed">
            {article.excerpt}
          </p>
        </div>

        <SafeImage
          src={article.image.src}
          alt={article.image.alt}
          loading="eager"
          className="aspect-[16/10] rounded-3xl border border-[#52796F]/15"
          fallbackLabel={article.title}
        />

        <div className="space-y-8 pt-2">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#26332F]">{sec.heading}</h2>
              <p className="text-base text-[#26332F]/85 leading-[1.8]">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-[#F3F1CE]/65 border border-[#52796F]/15 text-xs text-[#58635E] leading-relaxed">
          Medical Education Notice: This article is intended for general patient understanding and does not replace personalised medical consultation. Always follow instructions from your prescribing physician.
        </div>
      </div>
    </article>
  );
};

/* ============================================================================
   PAGE 10: CONTACT & DEDICATED APPOINTMENT PAGE
============================================================================ */
export const ContactPage: React.FC<InnerPageProps & { mode?: 'contact' | 'appointment' }> = ({
  prefillService,
  mode = 'contact',
}) => (
  <article className="pt-24">
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#EFC7C2]/75">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6 pt-2">
          <p className="text-xs font-semibold tracking-wider text-[#26332F]">
            {mode === 'appointment' ? 'Appointment Request' : 'Contact Our Centre'}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#26332F] leading-[1.08]">
            {mode === 'appointment'
              ? 'Request Your Diagnostic Appointment'
              : 'We Are Here to Help You Plan Your Visit'}
          </h1>
          <p className="text-base text-[#26332F]/80 leading-relaxed">
            Reach our Indiranagar reception team by phone, WhatsApp, or enquiry form for test guidance, preparation instructions, and Indian Rupee tariff confirmations.
          </p>

          <div className="space-y-4 pt-4 border-t border-[#26332F]/15 text-sm text-[#26332F]">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#52796F] shrink-0 mt-0.5" />
              <span>
                {CENTRE_INFO.addressLine1}, {CENTRE_INFO.addressLine2}
              </span>
            </div>
            <div className="flex items-center gap-3 tabular-nums">
              <Phone className="w-5 h-5 text-[#52796F] shrink-0" />
              <a href={CENTRE_INFO.phoneHref} className="font-semibold hover:underline">
                {CENTRE_INFO.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3 tabular-nums">
              <MessageCircle className="w-5 h-5 text-[#52796F] shrink-0" />
              <a
                href={CENTRE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:underline"
              >
                WhatsApp {CENTRE_INFO.whatsappDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#52796F] shrink-0" />
              <a href={`mailto:${CENTRE_INFO.email}`} className="hover:underline">
                {CENTRE_INFO.email}
              </a>
            </div>
            <div className="flex items-start gap-3 tabular-nums">
              <Clock className="w-5 h-5 text-[#52796F] shrink-0 mt-0.5" />
              <span>
                {CENTRE_INFO.hoursWeekday}
                <br />
                {CENTRE_INFO.hoursSunday}
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AppointmentForm defaultService={prefillService || 'Blood Labs'} />
        </div>
      </div>
    </section>

    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
      <div className="mx-auto max-w-7xl">
        <LocationMapPanel />
      </div>
    </section>
  </article>
);

/* ============================================================================
   LEGAL PAGES & 404 PAGE
============================================================================ */
export const LegalPage: React.FC<{
  type: 'privacy' | 'terms' | 'disclaimer';
  onNavigate: (route: RoutePath) => void;
}> = ({ type, onNavigate }) => {
  const titles = {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    disclaimer: 'Medical Disclaimer',
  };

  return (
    <article className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
      <div className="mx-auto max-w-3xl space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#52796F] hover:text-[#26332F] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <h1 className="font-display text-4xl font-extrabold text-[#26332F]">{titles[type]}</h1>

        <div className="bg-white rounded-3xl border border-[#52796F]/15 p-7 sm:p-10 space-y-5 text-sm sm:text-base text-[#58635E] leading-relaxed">
          {type === 'privacy' && (
            <>
              <p>
                Svara Diagnostics respects patient confidentiality and handles enquiry information solely for coordinating appointments, clarifying diagnostic preparation, and delivering healthcare communication requested by you.
              </p>
              <p>
                Contact details submitted through our appointment enquiry form (name, phone number, email address, and test preferences) are never sold or shared with third-party advertisers. Clinical records and diagnostic reports are released only to the patient or authorised representatives following verification.
              </p>
            </>
          )}
          {type === 'terms' && (
            <>
              <p>
                Submitting an online enquiry registers a request for appointment coordination and does not represent an automatically confirmed clinical slot until verified by our Indiranagar reception team.
              </p>
              <p>
                Indian Rupee (₹) tariffs displayed across this website serve as transparent indicative guides and may vary depending on specialist add-on views, specific laboratory assays prescribed, or applicable clinical requirements confirmed prior to billing.
              </p>
            </>
          )}
          {type === 'disclaimer' && (
            <>
              <p>
                All diagnostic descriptions, test preparation notes, and health articles published on Svara Diagnostics are provided for general educational awareness and patient convenience.
              </p>
              <p>
                Nothing on this website constitutes a medical diagnosis, treatment plan, or emergency advice. Individual diagnostic tests such as blood panels, ultrasound, X-Ray, ECG, or TMT provide focused clinical findings that must always be interpreted by a qualified physician alongside your medical history. In a medical emergency, contact emergency hospital services immediately.
              </p>
            </>
          )}
        </div>
      </div>
    </article>
  );
};

export const NotFoundPage: React.FC<{ onNavigate: (route: RoutePath) => void }> = ({
  onNavigate,
}) => (
  <section className="pt-36 pb-28 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC] text-center">
    <div className="mx-auto max-w-lg space-y-5">
      <p className="font-editorial text-6xl text-[#52796F] tabular-nums">404</p>
      <h1 className="font-display text-3xl font-extrabold text-[#26332F]">
        This Page Could Not Be Found
      </h1>
      <p className="text-sm sm:text-base text-[#58635E]">
        The diagnostic page or article you are looking for may have moved. Return to our homepage to explore all services and preventive health packages.
      </p>
      <div className="pt-2">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#52796F] hover:bg-[#3D5E55] text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <span>Return to Homepage</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  </section>
);
