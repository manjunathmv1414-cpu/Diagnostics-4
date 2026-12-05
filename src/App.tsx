/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { Phone, Calendar } from 'lucide-react';
import { CENTRE_INFO, RoutePath } from './data/diagnosticsData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeSections } from './components/HomeSections';
import { ServiceDetailPage } from './components/ServicePages';
import {
  AboutPage,
  ArticleDetailPage,
  ContactPage,
  DepartmentsPage,
  DoctorsPage,
  HealthPackagesPage,
  LegalPage,
  NotFoundPage,
  PatientGuidePage,
} from './components/InnerPages';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Svara Diagnostics — A Clearer Picture of Your Health',
  '/about': 'About Us — Svara Diagnostics Bengaluru',
  '/services/blood-labs': 'Blood Labs & Clinical Pathology — Svara Diagnostics',
  '/services/ultrasound': 'Diagnostic Ultrasound Imaging — Svara Diagnostics',
  '/services/xray': 'Digital X-Ray Radiography — Svara Diagnostics',
  '/services/ecg': '12-Lead Resting ECG — Svara Diagnostics',
  '/services/tmt': 'Supervised Treadmill Test (TMT) — Svara Diagnostics',
  '/health-packages': 'Preventive Health Packages (₹) — Svara Diagnostics',
  '/departments': 'Diagnostic Departments — Svara Diagnostics',
  '/doctors': 'Doctor Consultation — Svara Diagnostics',
  '/patient-guide': 'Patient Preparation Guide & FAQs — Svara Diagnostics',
  '/articles': 'Health Education Articles — Svara Diagnostics',
  '/contact': 'Contact & Location — Svara Diagnostics Indiranagar',
  '/appointment': 'Book an Appointment — Svara Diagnostics',
  '/privacy-policy': 'Privacy Policy — Svara Diagnostics',
  '/terms-and-conditions': 'Terms & Conditions — Svara Diagnostics',
  '/medical-disclaimer': 'Medical Disclaimer — Svara Diagnostics',
};

function getInitialRoute(): RoutePath {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash && hash.startsWith('/')) {
    return hash;
  }
  return '/';
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(getInitialRoute);
  const [prefillService, setPrefillService] = useState<string>('Blood Labs');

  const navigate = useCallback((nextRoute: RoutePath, nextPrefill?: string) => {
    if (nextPrefill) {
      setPrefillService(nextPrefill);
    }
    setRoute(nextRoute);
    const targetHash = nextRoute === '/' ? '' : `#${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getInitialRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  useEffect(() => {
    document.title =
      PAGE_TITLES[route] ||
      (route.startsWith('/articles/')
        ? 'Health Article — Svara Diagnostics'
        : 'Svara Diagnostics — A Clearer Picture of Your Health');
  }, [route]);

  const renderPage = () => {
    if (route === '/') {
      return <HomeSections onNavigate={navigate} />;
    }
    if (route === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (route === '/services/blood-labs') {
      return <ServiceDetailPage serviceId="blood-labs" onNavigate={navigate} />;
    }
    if (route === '/services/ultrasound') {
      return <ServiceDetailPage serviceId="ultrasound" onNavigate={navigate} />;
    }
    if (route === '/services/xray') {
      return <ServiceDetailPage serviceId="xray" onNavigate={navigate} />;
    }
    if (route === '/services/ecg') {
      return <ServiceDetailPage serviceId="ecg" onNavigate={navigate} />;
    }
    if (route === '/services/tmt') {
      return <ServiceDetailPage serviceId="tmt" onNavigate={navigate} />;
    }
    if (route === '/health-packages') {
      return <HealthPackagesPage onNavigate={navigate} />;
    }
    if (route === '/departments') {
      return <DepartmentsPage onNavigate={navigate} />;
    }
    if (route === '/doctors') {
      return <DoctorsPage onNavigate={navigate} />;
    }
    if (route === '/patient-guide' || route === '/articles') {
      return <PatientGuidePage onNavigate={navigate} />;
    }
    if (route.startsWith('/articles/')) {
      const slug = route.replace('/articles/', '');
      return <ArticleDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (route === '/contact') {
      return <ContactPage onNavigate={navigate} prefillService={prefillService} mode="contact" />;
    }
    if (route === '/appointment') {
      return (
        <ContactPage onNavigate={navigate} prefillService={prefillService} mode="appointment" />
      );
    }
    if (route === '/privacy-policy') {
      return <LegalPage type="privacy" onNavigate={navigate} />;
    }
    if (route === '/terms-and-conditions') {
      return <LegalPage type="terms" onNavigate={navigate} />;
    }
    if (route === '/medical-disclaimer') {
      return <LegalPage type="disclaimer" onNavigate={navigate} />;
    }
    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8EC] text-[#26332F] pb-14 md:pb-0">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />

      {/* Compact mobile sticky action bar (< 7% viewport height) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF8EC]/96 backdrop-blur-md border-t border-[#52796F]/20 px-4 py-2 flex items-center gap-2.5">
        <a
          href={CENTRE_INFO.phoneHref}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-[#52796F]/35 text-[#26332F] text-xs font-semibold whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#52796F]" />
          <span>Call Now</span>
        </a>
        <button
          type="button"
          onClick={() => navigate('/appointment')}
          className="flex-[1.4] inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#52796F] text-white text-xs font-semibold whitespace-nowrap"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Book Appointment</span>
        </button>
      </div>
    </div>
  );
}
