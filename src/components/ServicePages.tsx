import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, ChevronDown, ShieldAlert, Info } from 'lucide-react';
import { DIAGNOSTIC_SERVICES, DiagnosticService, RoutePath } from '../data/diagnosticsData';
import {
  EcgWaveformSvg,
  MicroscopicCellsSvg,
  SafeImage,
  TmtExerciseGraphSvg,
  UltrasoundWaveSvg,
  XRayTechnicalSvg,
} from './MedicalGraphics';
import { AppointmentForm } from './AppointmentForm';

interface ServicePageProps {
  serviceId: 'blood-labs' | 'ultrasound' | 'xray' | 'ecg' | 'tmt';
  onNavigate: (route: RoutePath, prefillService?: string) => void;
}

const ServiceFaqAccordion: React.FC<{ faqs: { q: string; a: string }[] }> = ({ faqs }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div className="divide-y divide-[#52796F]/15 border-y border-[#52796F]/15">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={faq.q} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full text-left flex items-center justify-between gap-4 cursor-pointer"
            >
              <span className="text-base font-semibold text-[#26332F]">{faq.q}</span>
              <ChevronDown
                className={`w-5 h-5 text-[#52796F] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm sm:text-base text-[#58635E] leading-relaxed max-w-3xl">
                {faq.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const ServiceDetailPage: React.FC<ServicePageProps> = ({ serviceId, onNavigate }) => {
  const service = DIAGNOSTIC_SERVICES.find((s) => s.id === serviceId) as DiagnosticService;

  const isCardiac = serviceId === 'ecg' || serviceId === 'tmt';
  const isUltrasound = serviceId === 'ultrasound';
  const isXray = serviceId === 'xray';

  // Unique Hero Theme per clinical modality
  const heroBg = isCardiac
    ? 'bg-[#26332F] text-[#FAF8EC]'
    : isUltrasound
      ? 'bg-[#A1DCE3]/30 text-[#26332F]'
      : isXray
        ? 'bg-[#F8E9E6] text-[#26332F]'
        : 'bg-[#F3F1CE]/65 text-[#26332F]';

  return (
    <article className="pt-20">
      {/* Modality-Specific Editorial Hero */}
      <section className={`py-16 lg:py-24 px-4 sm:px-6 lg:px-8 ${heroBg} relative overflow-hidden`}>
        {isCardiac && (
          <div className="absolute top-10 inset-x-0 opacity-35 pointer-events-none">
            <EcgWaveformSvg className="w-full h-24" strokeColor="#A1DCE3" accentColor="#EFC7C2" showGrid />
          </div>
        )}

        <div className="relative z-10 mx-auto max-w-7xl">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className={`inline-flex items-center gap-2 text-xs font-semibold mb-8 cursor-pointer ${
              isCardiac ? 'text-[#A1DCE3] hover:text-white' : 'text-[#52796F] hover:text-[#26332F]'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div
                className={`text-xs font-semibold tracking-wider flex items-center gap-2 ${
                  isCardiac ? 'text-[#A1DCE3]' : 'text-[#52796F]'
                }`}
              >
                <span className="tabular-nums">Service {service.index}</span>
                <span aria-hidden="true">·</span>
                <span>{service.shortName}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{service.indicativeTariff}</span>
              </div>

              <h1
                className={`font-display text-4xl sm:text-5xl font-extrabold leading-[1.08] ${
                  isCardiac ? 'text-white' : 'text-[#26332F]'
                }`}
              >
                {service.name}
              </h1>

              <p
                className={`text-lg font-editorial italic ${
                  isCardiac ? 'text-[#EFC7C2]' : 'text-[#52796F]'
                }`}
              >
                {service.tagline}
              </p>

              <p
                className={`text-base leading-relaxed max-w-xl ${
                  isCardiac ? 'text-[#F3F1CE]/85' : 'text-[#58635E]'
                }`}
              >
                {service.summary}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#service-enquiry-form"
                  className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold transition-colors ${
                    isCardiac
                      ? 'bg-[#EFC7C2] hover:bg-white text-[#26332F]'
                      : 'bg-[#52796F] hover:bg-[#3D5E55] text-white'
                  }`}
                >
                  <span>Book {service.name}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/patient-guide')}
                  className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                    isCardiac
                      ? 'border-white/30 text-white hover:bg-white/10'
                      : 'border-[#52796F]/30 text-[#26332F] hover:bg-white/60'
                  }`}
                >
                  <span>Preparation Checklist</span>
                </button>
              </div>
            </div>

            {/* Distinct visual framing per service */}
            <div className="lg:col-span-6 relative">
              <div className="relative">
                <SafeImage
                  src={service.image.src}
                  alt={service.image.alt}
                  loading="eager"
                  className={
                    isUltrasound
                      ? 'aspect-[4/3] rounded-tl-[88px] rounded-br-[88px] rounded-tr-2xl rounded-bl-2xl border-4 border-white shadow-lg'
                      : isXray
                        ? 'aspect-[4/3] rounded-xl border-4 border-[#52796F] shadow-lg'
                        : isCardiac
                          ? 'aspect-[16/9] rounded-2xl border border-[#A1DCE3]/35 shadow-xl'
                          : 'aspect-[4/3] rounded-3xl border-4 border-white shadow-lg'
                  }
                  imgClassName="w-full h-full object-cover"
                  fallbackLabel={service.name}
                />

                {/* Purposeful clinical SVG panel */}
                <div
                  className={`mt-5 p-4 rounded-2xl border flex items-center justify-between gap-4 ${
                    isCardiac
                      ? 'bg-[#35524B]/80 border-[#A1DCE3]/25'
                      : 'bg-white/90 border-[#52796F]/15'
                  }`}
                >
                  <div className="shrink-0">
                    {serviceId === 'blood-labs' && <MicroscopicCellsSvg className="w-20 h-20" />}
                    {serviceId === 'ultrasound' && <UltrasoundWaveSvg className="w-28 h-16" />}
                    {serviceId === 'xray' && <XRayTechnicalSvg className="w-28 h-16" />}
                    {serviceId === 'ecg' && (
                      <EcgWaveformSvg className="w-36 h-12" strokeColor="#A1DCE3" accentColor="#EFC7C2" />
                    )}
                    {serviceId === 'tmt' && <TmtExerciseGraphSvg className="w-36 h-16" />}
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-xs font-semibold ${
                        isCardiac ? 'text-[#A1DCE3]' : 'text-[#52796F]'
                      }`}
                    >
                      Indicative Tariff Guide
                    </p>
                    <p
                      className={`text-base font-bold tabular-nums mt-0.5 ${
                        isCardiac ? 'text-white' : 'text-[#26332F]'
                      }`}
                    >
                      {service.indicativeTariff}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Available Categories & Indian Rupee Tariffs */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-semibold tracking-wider text-[#52796F]">
              Available Investigations
            </p>
            <h2 className="font-display text-3xl font-bold text-[#26332F]">
              {service.name} Categories & Indicative Tariffs
            </h2>
            <p className="text-sm text-[#58635E] leading-relaxed">
              Every examination is performed based on your clinician’s referral or preventive screening preference. Indian Rupee ranges below reflect standard tariff guides.
            </p>
            <ul className="space-y-2.5 pt-3 text-sm text-[#26332F]">
              {service.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#52796F] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#52796F]/15 border-y border-[#52796F]/15 bg-white rounded-3xl px-6 sm:px-8">
            {service.categories.map((cat) => (
              <div
                key={cat.name}
                className="py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-xl">
                  <h3 className="font-display text-lg font-bold text-[#26332F]">{cat.name}</h3>
                  <p className="text-sm text-[#58635E] leading-relaxed">{cat.detail}</p>
                </div>
                <div className="text-left sm:text-right shrink-0">
                  <span className="text-base font-bold text-[#52796F] tabular-nums">
                    {cat.tariff}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Examination Process + Preparation & Safety */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#52796F]/10">
        <div className="mx-auto max-w-7xl space-y-16">
          {/* Step-by-step walkthrough */}
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#52796F]">
              What to Expect
            </p>
            <h2 className="font-display text-3xl font-bold text-[#26332F] mt-2 mb-10">
              How Your {service.name} Visit Unfolds
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {service.processSteps.map((step, idx) => (
                <div
                  key={step.title}
                  className="pt-5 border-t border-[#52796F]/25 space-y-2.5"
                >
                  <span className="font-editorial text-3xl text-[#52796F] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#26332F]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#58635E] leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Preparation & Clinical Safety Split */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-3xl bg-[#A1DCE3]/22 border border-[#A1DCE3]/55 p-7 sm:p-9 space-y-3">
              <div className="flex items-center gap-2.5 text-[#26332F]">
                <Info className="w-5 h-5 text-[#52796F]" />
                <h3 className="font-display text-xl font-bold">Patient Preparation</h3>
              </div>
              <p className="text-sm sm:text-base text-[#26332F]/85 leading-relaxed">
                {service.preparationNote}
              </p>
            </div>

            <div className="rounded-3xl bg-[#F8E9E6] border border-[#BF9B9D]/45 p-7 sm:p-9 space-y-3">
              <div className="flex items-center gap-2.5 text-[#26332F]">
                <ShieldAlert className="w-5 h-5 text-[#52796F]" />
                <h3 className="font-display text-xl font-bold">
                  {isXray ? 'Radiation Safety Information' : 'Clinical & Reporting Guidance'}
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#26332F]/85 leading-relaxed">
                {service.safetyOrReportNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQs & Appointment Enquiry */}
      <section
        id="service-enquiry-form"
        className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8EC]"
      >
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-wider text-[#52796F]">
              {service.name} FAQs
            </p>
            <h2 className="font-display text-3xl font-bold text-[#26332F]">
              Questions Patients Often Ask
            </h2>
            <ServiceFaqAccordion faqs={service.faqs} />
          </div>
          <div className="lg:col-span-6">
            <AppointmentForm defaultService={service.name} compact />
          </div>
        </div>
      </section>
    </article>
  );
};
