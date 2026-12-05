import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Navigation, Plus, Minus } from 'lucide-react';
import { CENTRE_INFO } from '../data/diagnosticsData';

export const LocationMapPanel: React.FC = () => {
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive architectural neighborhood map */}
      <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-[#52796F]/20 bg-[#DCE7E0]/45 min-h-[380px] flex flex-col justify-between">
        <div
          className={`w-full h-full absolute inset-0 transition-transform duration-500 ease-out ${
            zoomed ? 'scale-125' : 'scale-100'
          }`}
        >
          <svg
            viewBox="0 0 720 460"
            className="w-full h-full object-cover"
            role="img"
            aria-label="Stylised neighbourhood map of Svara Diagnostics on 100 Feet Road, Indiranagar, Bengaluru"
          >
            {/* Base park & urban blocks */}
            <rect width="720" height="460" fill="#EAECE1" />
            <rect x="42" y="34" width="146" height="104" rx="14" fill="#DCE7E0" />
            <rect x="228" y="36" width="176" height="96" rx="14" fill="#F3F1CE" fillOpacity="0.65" />
            <rect x="454" y="40" width="218" height="114" rx="14" fill="#DCE7E0" fillOpacity="0.85" />
            <rect x="50" y="190" width="138" height="130" rx="14" fill="#F8E9E6" fillOpacity="0.7" />
            <rect x="234" y="196" width="166" height="116" rx="14" fill="#EFC7C2" fillOpacity="0.42" />
            <rect x="458" y="206" width="210" height="114" rx="14" fill="#F3F1CE" fillOpacity="0.55" />
            <rect x="234" y="352" width="190" height="78" rx="14" fill="#DCE7E0" fillOpacity="0.7" />

            {/* Major roads */}
            {/* 100 Feet Road vertical */}
            <path d="M424 0 V460" stroke="#FFFFFF" strokeWidth="26" />
            <path d="M424 0 V460" stroke="#52796F" strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="6 6" />
            {/* 12th Main Road vertical */}
            <path d="M206 0 V460" stroke="#FFFFFF" strokeWidth="16" />
            {/* CMH Road horizontal */}
            <path d="M0 166 H720" stroke="#FFFFFF" strokeWidth="22" />
            <path d="M0 166 H720" stroke="#A1DCE3" strokeOpacity="0.45" strokeWidth="3" />
            {/* 6th Main horizontal */}
            <path d="M0 334 H720" stroke="#FFFFFF" strokeWidth="14" />

            {/* Road labels */}
            <text
              x="432"
              y="98"
              fill="#26332F"
              fontSize="11"
              fontWeight="600"
              fontFamily="DM Sans, sans-serif"
              transform="rotate(90 432 98)"
            >
              100 FEET ROAD
            </text>
            <text x="58" y="162" fill="#26332F" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif">
              CMH ROAD (METRO CORRIDOR)
            </text>
            <text x="488" y="330" fill="#58635E" fontSize="10" fontWeight="500" fontFamily="DM Sans, sans-serif">
              HAL 2ND STAGE
            </text>
            <text x="64" y="88" fill="#52796F" fontSize="10" fontWeight="600" fontFamily="DM Sans, sans-serif">
              INDIRANAGAR PARK
            </text>

            {/* Metro landmark */}
            <g transform="translate(566, 166)">
              <circle r="8" fill="#52796F" />
              <circle r="3.5" fill="#A1DCE3" />
              <text x="-52" y="-16" fill="#26332F" fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
                Indiranagar Metro (450m)
              </text>
            </g>

            {/* Svara Diagnostics pin */}
            <g transform="translate(384, 244)">
              <circle r="36" fill="#A1DCE3" fillOpacity="0.32" />
              <circle r="22" fill="#52796F" fillOpacity="0.22" />
              <circle r="11" fill="#52796F" stroke="#FFFFFF" strokeWidth="3" />
              <rect x="18" y="-22" width="166" height="44" rx="10" fill="#26332F" />
              <text x="30" y="-3" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                Svara Diagnostics
              </text>
              <text x="30" y="13" fill="#A1DCE3" fontSize="10" fontFamily="DM Sans, sans-serif">
                No. 418 · 100 Feet Road
              </text>
            </g>
          </svg>
        </div>

        {/* Map Controls */}
        <div className="relative z-10 p-4 flex items-center justify-between pointer-events-none">
          <div className="bg-white/95 backdrop-blur-xs px-3.5 py-2 rounded-xl border border-[#52796F]/15 text-xs font-medium text-[#26332F] pointer-events-auto">
            Indiranagar · Bengaluru 560038
          </div>
          <div className="flex flex-col gap-1.5 pointer-events-auto">
            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label="Zoom in map"
              className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                zoomed
                  ? 'bg-[#52796F] text-white border-[#52796F]'
                  : 'bg-white text-[#26332F] border-[#52796F]/20 hover:bg-[#FAF8EC]'
              }`}
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label="Zoom out map"
              className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                !zoomed
                  ? 'bg-[#52796F] text-white border-[#52796F]'
                  : 'bg-white text-[#26332F] border-[#52796F]/20 hover:bg-[#FAF8EC]'
              }`}
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative z-10 p-4 mt-auto flex items-center justify-between gap-4">
          <p className="text-xs text-[#26332F] bg-white/92 backdrop-blur-xs px-3.5 py-2 rounded-xl border border-[#52796F]/15">
            Dedicated ground-floor patient parking & wheelchair-accessible entrance
          </p>
        </div>
      </div>

      {/* Soft Botanical Green Information Panel */}
      <div className="lg:col-span-5 rounded-3xl bg-[#52796F] text-[#FAF8EC] p-7 sm:p-9 flex flex-col justify-between">
        <div className="space-y-6">
          <div>
            <p className="text-xs font-medium text-[#A1DCE3] tracking-wide">
              Visit Our Centre
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
              Indiranagar Diagnostic Studio
            </h3>
          </div>

          <div className="space-y-5 pt-2 border-t border-white/15 text-sm">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#EFC7C2] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Centre Address</p>
                <p className="text-[#F3F1CE]/85 mt-0.5 leading-relaxed">
                  {CENTRE_INFO.addressLine1}
                  <br />
                  {CENTRE_INFO.addressLine2}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-[#A1DCE3] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Working Hours</p>
                <p className="text-[#F3F1CE]/85 mt-0.5 tabular-nums">
                  {CENTRE_INFO.hoursWeekday}
                  <br />
                  {CENTRE_INFO.hoursSunday}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="w-5 h-5 text-[#EFC7C2] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Phone & WhatsApp</p>
                <p className="text-[#F3F1CE]/85 mt-0.5 tabular-nums">
                  <a href={CENTRE_INFO.phoneHref} className="hover:text-[#A1DCE3] underline underline-offset-2">
                    {CENTRE_INFO.phoneDisplay}
                  </a>
                  <span className="mx-2 text-white/40">·</span>
                  <a
                    href={CENTRE_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A1DCE3] underline underline-offset-2"
                  >
                    WhatsApp {CENTRE_INFO.whatsappDisplay}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Mail className="w-5 h-5 text-[#A1DCE3] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Email</p>
                <a
                  href={`mailto:${CENTRE_INFO.email}`}
                  className="text-[#F3F1CE]/85 hover:text-[#A1DCE3] mt-0.5 block"
                >
                  {CENTRE_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-white/15 flex flex-wrap gap-3">
          <a
            href={CENTRE_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EFC7C2] hover:bg-[#F8E9E6] text-[#26332F] text-sm font-semibold transition-colors"
          >
            <Navigation className="w-4 h-4" />
            <span>Get Directions</span>
          </a>
          <a
            href={CENTRE_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/30 hover:bg-white/10 text-white text-sm font-medium transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call Reception</span>
          </a>
        </div>
      </div>
    </div>
  );
};
