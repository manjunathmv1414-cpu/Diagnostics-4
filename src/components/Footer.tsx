import React from 'react';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { CENTRE_INFO, RoutePath } from '../data/diagnosticsData';

interface FooterProps {
  onNavigate: (route: RoutePath) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#26332F] text-[#F3F1CE] pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Top brand statement & contact ribbon */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#BF9B9D]/25">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="flex items-center gap-3 text-left cursor-pointer group"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect x="1.5" y="1.5" width="25" height="25" rx="8" stroke="#A1DCE3" strokeWidth="1.6" />
                <path
                  d="M7 15.5 H10.5 L12.5 9.5 L15.5 18.5 L17.5 13.5 H21"
                  stroke="#EFC7C2"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                Svara Diagnostics
              </span>
            </button>
            <p className="text-sm text-[#F3F1CE]/80 leading-relaxed max-w-sm">
              A Clearer Picture of Your Health. Contemporary preventive and clinical diagnostics in Indiranagar, Bengaluru, built around calm spaces and clear medical information.
            </p>
            <div className="space-y-2.5 pt-2 text-sm text-[#F3F1CE]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A1DCE3] shrink-0 mt-0.5" />
                <span>
                  {CENTRE_INFO.addressLine1}, {CENTRE_INFO.addressLine2}
                </span>
              </div>
              <a
                href={CENTRE_INFO.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#A1DCE3] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#A1DCE3] shrink-0" />
                <span>{CENTRE_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${CENTRE_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-[#A1DCE3] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#A1DCE3] shrink-0" />
                <span>{CENTRE_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 sm:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-[#EFC7C2] tracking-wide">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F3F1CE]/80">
              {[
                { label: 'Home', route: '/' },
                { label: 'About Us', route: '/about' },
                { label: 'Health Packages', route: '/health-packages' },
                { label: 'Departments', route: '/departments' },
                { label: 'Doctors', route: '/doctors' },
                { label: 'Contact', route: '/contact' },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="hover:text-[#A1DCE3] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Diagnostic Services */}
          <div className="lg:col-span-3 sm:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-[#EFC7C2] tracking-wide">
              Diagnostic Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F3F1CE]/80">
              {[
                { label: 'Blood Labs', route: '/services/blood-labs' },
                { label: 'Ultrasound', route: '/services/ultrasound' },
                { label: 'Digital X-Ray', route: '/services/xray' },
                { label: 'Resting ECG', route: '/services/ecg' },
                { label: 'Treadmill Test (TMT)', route: '/services/tmt' },
                { label: 'Health Packages', route: '/health-packages' },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="hover:text-[#A1DCE3] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Patient Support */}
          <div className="lg:col-span-3 sm:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-[#EFC7C2] tracking-wide">
              Patient Support
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F3F1CE]/80">
              {[
                { label: 'Book an Appointment', route: '/appointment' },
                { label: 'Patient Guide & Prep', route: '/patient-guide' },
                { label: 'Health Articles', route: '/articles' },
                { label: 'Privacy Policy', route: '/privacy-policy' },
                { label: 'Terms & Conditions', route: '/terms-and-conditions' },
                { label: 'Medical Disclaimer', route: '/medical-disclaimer' },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="hover:text-[#A1DCE3] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="pt-3">
              <a
                href={CENTRE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#A1DCE3] hover:text-white transition-colors"
              >
                <span>WhatsApp Care Desk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom area */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#F3F1CE]/65">
          <p>
            © {new Date().getFullYear()} Svara Diagnostics, Bengaluru. Educational content on this website does not substitute for medical advice or clinical diagnosis.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/privacy-policy')}
              className="hover:text-[#A1DCE3] transition-colors cursor-pointer"
            >
              Privacy
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('/terms-and-conditions')}
              className="hover:text-[#A1DCE3] transition-colors cursor-pointer"
            >
              Terms
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('/medical-disclaimer')}
              className="hover:text-[#A1DCE3] transition-colors cursor-pointer"
            >
              Medical Disclaimer
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
