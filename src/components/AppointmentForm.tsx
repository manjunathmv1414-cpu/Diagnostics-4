import React, { useState, useEffect } from 'react';
import { CheckCircle2, Calendar, Clock, AlertCircle } from 'lucide-react';
import { CENTRE_INFO } from '../data/diagnosticsData';

interface AppointmentFormProps {
  defaultService?: string;
  compact?: boolean;
  onSuccessNote?: string;
}

const SERVICE_OPTIONS = [
  'Blood Labs',
  'Ultrasound',
  'X-Ray',
  'ECG',
  'TMT',
  'Health Packages',
  'Doctor Consultation',
  'General Enquiry',
];

const TIME_SLOTS = [
  'Morning (7:30 AM – 10:00 AM)',
  'Mid-Morning (10:00 AM – 12:30 PM)',
  'Afternoon (1:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 7:30 PM)',
];

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  defaultService = 'Blood Labs',
  compact = false,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(
    SERVICE_OPTIONS.includes(defaultService) ? defaultService : 'Blood Labs'
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (defaultService && SERVICE_OPTIONS.includes(defaultService)) {
      setService(defaultService);
    }
  }, [defaultService]);

  const todayIso = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanedPhone = phone.replace(/[\s\-()]/g, '');
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^(\+91)?[6-9]\d{9}$/.test(cleanedPhone) && cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit Indian mobile or phone number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!preferredDate) {
      setError('Please choose your preferred visit date.');
      return;
    }
    if (!consent) {
      setError('Please confirm your consent so our care team can contact you regarding this enquiry.');
      return;
    }

    const refCode = `SVR-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
  };

  if (submittedRef) {
    return (
      <div className="bg-white rounded-2xl p-7 sm:p-9 border border-[#52796F]/15">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-full bg-[#DCE7E0] text-[#52796F] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#52796F] tabular-nums">
              Enquiry Reference · {submittedRef}
            </p>
            <h3 className="font-display text-2xl font-bold text-[#26332F]">
              Your Appointment Request Has Been Received
            </h3>
            <p className="text-sm text-[#58635E] leading-relaxed">
              Thank you, <span className="font-medium text-[#26332F]">{fullName}</span>. Our Indiranagar care coordinator will review your enquiry for{' '}
              <span className="font-medium text-[#26332F]">{service}</span> ({preferredDate}, {preferredTime}) and contact you on{' '}
              <span className="font-medium text-[#26332F] tabular-nums">{phone}</span> with slot confirmation and any test-specific preparation instructions.
            </p>
            <div className="p-4 rounded-xl bg-[#FAF8EC] border border-[#52796F]/15 text-xs text-[#58635E] leading-relaxed">
              Please note: Submitting this form registers an appointment request. Your slot is confirmed only once our reception team contacts you directly. For urgent queries, call{' '}
              <a href={CENTRE_INFO.phoneHref} className="font-semibold text-[#52796F] underline tabular-nums">
                {CENTRE_INFO.phoneDisplay}
              </a>
              .
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmittedRef(null);
                setFullName('');
                setPhone('');
                setEmail('');
                setPreferredDate('');
                setMessage('');
                setConsent(false);
              }}
              className="mt-2 inline-flex items-center px-5 py-2.5 rounded-xl border border-[#52796F] text-sm font-medium text-[#26332F] hover:bg-[#DCE7E0]/50 transition-colors cursor-pointer"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white rounded-2xl border border-[#52796F]/15 ${
        compact ? 'p-6 sm:p-7' : 'p-7 sm:p-9'
      }`}
    >
      <div className="mb-6">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#26332F]">
          Appointment Enquiry Form
        </h3>
        <p className="text-sm text-[#58635E] mt-1">
          Share your preferred service and timing. Our coordinator will call to confirm availability and test preparation.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 p-3.5 rounded-xl bg-[#F8E9E6] border border-[#BF9B9D] text-sm text-[#26332F] flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-[#8B3A3A] shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="appt-name" className="block text-xs font-semibold text-[#26332F] mb-1.5">
            Full Name *
          </label>
          <input
            id="appt-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Ananya Krishnan"
            className="w-full px-4 py-3 rounded-xl bg-[#FAF8EC]/60 border border-[#52796F]/20 text-sm text-[#26332F] placeholder:text-[#747D79] focus:border-[#52796F] focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label htmlFor="appt-phone" className="block text-xs font-semibold text-[#26332F] mb-1.5">
            Phone Number (India) *
          </label>
          <input
            id="appt-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98450 00000"
            className="w-full px-4 py-3 rounded-xl bg-[#FAF8EC]/60 border border-[#52796F]/20 text-sm text-[#26332F] placeholder:text-[#747D79] tabular-nums focus:border-[#52796F] focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label htmlFor="appt-email" className="block text-xs font-semibold text-[#26332F] mb-1.5">
            Email Address
          </label>
          <input
            id="appt-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.in"
            className="w-full px-4 py-3 rounded-xl bg-[#FAF8EC]/60 border border-[#52796F]/20 text-sm text-[#26332F] placeholder:text-[#747D79] focus:border-[#52796F] focus:bg-white transition-colors"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="appt-service" className="block text-xs font-semibold text-[#26332F] mb-1.5">
            Select Diagnostic Service *
          </label>
          <select
            id="appt-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#FAF8EC]/60 border border-[#52796F]/20 text-sm text-[#26332F] focus:border-[#52796F] focus:bg-white transition-colors"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="appt-date" className="block text-xs font-semibold text-[#26332F] mb-1.5">
            Preferred Date *
          </label>
          <div className="relative">
            <input
              id="appt-date"
              type="date"
              min={todayIso}
              required
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8EC]/60 border border-[#52796F]/20 text-sm text-[#26332F] tabular-nums focus:border-[#52796F] focus:bg-white transition-colors"
            />
            <Calendar className="w-4 h-4 text-[#52796F] pointer-events-none hidden" />
          </div>
        </div>

        <div>
          <label htmlFor="appt-time" className="block text-xs font-semibold text-[#26332F] mb-1.5">
            Preferred Time Window *
          </label>
          <div className="relative">
            <select
              id="appt-time"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8EC]/60 border border-[#52796F]/20 text-sm text-[#26332F] focus:border-[#52796F] focus:bg-white transition-colors"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            <Clock className="w-4 h-4 text-[#52796F] pointer-events-none hidden" />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="appt-message" className="block text-xs font-semibold text-[#26332F] mb-1.5">
            Additional Message or Prescribed Tests (Optional)
          </label>
          <textarea
            id="appt-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share specific test names, health package preference, or questions about test preparation..."
            className="w-full px-4 py-3 rounded-xl bg-[#FAF8EC]/60 border border-[#52796F]/20 text-sm text-[#26332F] placeholder:text-[#747D79] focus:border-[#52796F] focus:bg-white transition-colors resize-none"
          />
        </div>

        <div className="sm:col-span-2 pt-1">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 w-4 h-4 rounded border-[#52796F]/40 accent-[#52796F]"
            />
            <span className="text-xs text-[#58635E] leading-relaxed">
              I consent to Svara Diagnostics contacting me by phone, WhatsApp, or email regarding this enquiry. I understand that appointments are confirmed only after coordinator verification.
            </span>
          </label>
        </div>
      </div>

      <div className="mt-6">
        <button
          type="submit"
          className="w-full py-3.5 px-6 rounded-xl bg-[#52796F] hover:bg-[#3D5E55] text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          Request an Appointment
        </button>
      </div>
    </form>
  );
};
