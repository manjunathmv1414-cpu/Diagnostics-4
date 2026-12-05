import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, Phone, ArrowUpRight } from 'lucide-react';
import { CENTRE_INFO, RoutePath } from '../data/diagnosticsData';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath, prefillService?: string) => void;
}

const DIAGNOSTIC_SUBLINKS: { label: string; desc: string; route: RoutePath }[] = [
  { label: 'Blood Labs', desc: 'Haematology, biochemistry & hormones', route: '/services/blood-labs' },
  { label: 'Ultrasound', desc: 'Abdominal, pelvic & Doppler imaging', route: '/services/ultrasound' },
  { label: 'Digital X-Ray', desc: 'Chest, spine & orthopaedic views', route: '/services/xray' },
  { label: 'Resting ECG', desc: '12-lead cardiac rhythm recording', route: '/services/ecg' },
  { label: 'Treadmill Test (TMT)', desc: 'Supervised cardiac stress evaluation', route: '/services/tmt' },
  { label: 'Departments', desc: 'All clinical wings & units', route: '/departments' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleLinkClick = (route: RoutePath, prefillService?: string) => {
    setMobileOpen(false);
    setDropdownOpen(false);
    onNavigate(route, prefillService);
  };

  const isDiagnosticsActive =
    currentRoute === '/diagnostics' ||
    currentRoute.startsWith('/services/') ||
    currentRoute === '/departments';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'pt-2.5 px-3 sm:px-6' : 'pt-4 px-3 sm:px-6'
        }`}
      >
        <div
          className={`mx-auto max-w-7xl rounded-2xl transition-all duration-300 border ${
            scrolled
              ? 'bg-[#FAF8EC]/95 backdrop-blur-md border-[#52796F]/20 shadow-[0_8px_30px_rgba(38,51,47,0.08)] py-2.5 px-4 sm:px-6'
              : 'bg-[#FAF8EC]/88 backdrop-blur-sm border-[#52796F]/15 py-3.5 px-4 sm:px-7'
          }`}
        >
          <div className="flex items-center justify-between gap-6 lg:gap-8">
            {/* Zone 1: Clean single-line brand wordmark */}
            <button
              type="button"
              onClick={() => handleLinkClick('/')}
              className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 group cursor-pointer"
              aria-label="Svara Diagnostics Home"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect x="1.5" y="1.5" width="25" height="25" rx="8" stroke="#52796F" strokeWidth="1.75" />
                <path
                  d="M7 15.5 H10.5 L12.5 9.5 L15.5 18.5 L17.5 13.5 H21"
                  stroke="#52796F"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-display text-lg font-extrabold tracking-tight text-[#26332F] group-hover:text-[#52796F] transition-colors">
                Svara Diagnostics
              </span>
            </button>

            {/* Zone 2: Clean single-line editorial nav links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#26332F]/85"
            >
              <button
                type="button"
                onClick={() => handleLinkClick('/')}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  currentRoute === '/'
                    ? 'border-[#52796F] text-[#26332F] font-semibold'
                    : 'border-transparent hover:text-[#52796F] hover:border-[#BF9B9D]'
                }`}
              >
                Home
              </button>

              <button
                type="button"
                onClick={() => handleLinkClick('/about')}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  currentRoute === '/about'
                    ? 'border-[#52796F] text-[#26332F] font-semibold'
                    : 'border-transparent hover:text-[#52796F] hover:border-[#BF9B9D]'
                }`}
              >
                About Us
              </button>

              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  aria-expanded={dropdownOpen}
                  className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                    isDiagnosticsActive
                      ? 'border-[#52796F] text-[#26332F] font-semibold'
                      : 'border-transparent hover:text-[#52796F] hover:border-[#BF9B9D]'
                  }`}
                >
                  <span>Diagnostics</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      dropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[440px] rounded-2xl bg-[#FFFFFF] border border-[#52796F]/15 shadow-[0_18px_45px_rgba(38,51,47,0.12)] p-4 z-50">
                    <div className="grid grid-cols-2 gap-2">
                      {DIAGNOSTIC_SUBLINKS.map((item) => (
                        <button
                          key={item.route}
                          type="button"
                          onClick={() => handleLinkClick(item.route)}
                          className={`text-left p-3 rounded-xl transition-colors cursor-pointer ${
                            currentRoute === item.route
                              ? 'bg-[#DCE7E0]/70 text-[#26332F]'
                              : 'hover:bg-[#FAF8EC] text-[#26332F]'
                          }`}
                        >
                          <div className="text-sm font-semibold text-[#26332F]">{item.label}</div>
                          <div className="text-xs text-[#58635E] mt-0.5 leading-snug">{item.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleLinkClick('/health-packages')}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  currentRoute === '/health-packages'
                    ? 'border-[#52796F] text-[#26332F] font-semibold'
                    : 'border-transparent hover:text-[#52796F] hover:border-[#BF9B9D]'
                }`}
              >
                Health Packages
              </button>

              <button
                type="button"
                onClick={() => handleLinkClick('/doctors')}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  currentRoute === '/doctors'
                    ? 'border-[#52796F] text-[#26332F] font-semibold'
                    : 'border-transparent hover:text-[#52796F] hover:border-[#BF9B9D]'
                }`}
              >
                Doctors
              </button>

              <button
                type="button"
                onClick={() => handleLinkClick('/patient-guide')}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  currentRoute === '/patient-guide' || currentRoute.startsWith('/articles')
                    ? 'border-[#52796F] text-[#26332F] font-semibold'
                    : 'border-transparent hover:text-[#52796F] hover:border-[#BF9B9D]'
                }`}
              >
                Patient Guide
              </button>

              <button
                type="button"
                onClick={() => handleLinkClick('/contact')}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  currentRoute === '/contact'
                    ? 'border-[#52796F] text-[#26332F] font-semibold'
                    : 'border-transparent hover:text-[#52796F] hover:border-[#BF9B9D]'
                }`}
              >
                Contact
              </button>
            </nav>

            {/* Zone 3: Single primary CTA on desktop + Menu trigger on mobile */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleLinkClick('/appointment')}
                className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#52796F] hover:bg-[#3D5E55] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Book an Appointment</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#52796F]/25 text-[#26332F] hover:bg-[#DCE7E0]/60 transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile slide-out drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[#26332F]/45 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside
            aria-label="Mobile Navigation"
            className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-[#FAF8EC] shadow-2xl flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#52796F]/15">
                <span className="font-display text-lg font-extrabold text-[#26332F]">
                  Svara Diagnostics
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-11 h-11 rounded-xl border border-[#52796F]/20 flex items-center justify-center text-[#26332F]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 space-y-1">
                {[
                  { label: 'Home', route: '/' },
                  { label: 'About Us', route: '/about' },
                  { label: 'Health Packages', route: '/health-packages' },
                  { label: 'Departments', route: '/departments' },
                  { label: 'Doctors & Consultation', route: '/doctors' },
                  { label: 'Patient Guide & FAQs', route: '/patient-guide' },
                  { label: 'Contact', route: '/contact' },
                ].map((item) => (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleLinkClick(item.route)}
                    className={`w-full text-left px-3 py-3 rounded-xl text-base font-medium transition-colors ${
                      currentRoute === item.route
                        ? 'bg-[#DCE7E0] text-[#26332F] font-semibold'
                        : 'text-[#26332F] hover:bg-[#F3F1CE]/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#52796F]/15">
                <p className="text-xs font-medium text-[#58635E] px-3 mb-2">
                  Diagnostic Services
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {DIAGNOSTIC_SUBLINKS.slice(0, 5).map((svc) => (
                    <button
                      key={svc.route}
                      type="button"
                      onClick={() => handleLinkClick(svc.route)}
                      className="text-left px-3 py-2.5 rounded-xl bg-white border border-[#52796F]/12 text-sm font-medium text-[#26332F] hover:border-[#52796F]"
                    >
                      {svc.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#52796F]/15 space-y-3">
              <a
                href={CENTRE_INFO.phoneHref}
                className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl border border-[#52796F] text-[#26332F] text-sm font-medium"
              >
                <Phone className="w-4 h-4 text-[#52796F]" />
                <span className="tabular-nums">Call {CENTRE_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => handleLinkClick('/appointment')}
                className="w-full py-3.5 px-4 rounded-xl bg-[#52796F] text-white text-sm font-semibold"
              >
                Book an Appointment
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
