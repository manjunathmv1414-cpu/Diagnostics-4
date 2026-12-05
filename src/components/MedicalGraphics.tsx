import React, { useState } from 'react';
import { Activity, Microscope, Scan, HeartPulse, ShieldCheck } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackLabel = 'Svara Diagnostics',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#DCE7E0] text-[#26332F] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShieldCheck className="w-8 h-8 text-[#52796F] mb-2" strokeWidth={1.5} />
        <span className="text-sm font-medium">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#DCE7E0]/50 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
};

export const EcgWaveformSvg: React.FC<{
  className?: string;
  strokeColor?: string;
  accentColor?: string;
  showGrid?: boolean;
}> = ({
  className = 'w-full h-24',
  strokeColor = '#A1DCE3',
  accentColor = '#EFC7C2',
  showGrid = false,
}) => (
  <svg
    viewBox="0 0 900 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {showGrid && (
      <g stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.75">
        {Array.from({ length: 19 }).map((_, idx) => (
          <line key={`v-${idx}`} x1={idx * 50} y1="0" x2={idx * 50} y2="120" />
        ))}
        {Array.from({ length: 5 }).map((_, idx) => (
          <line key={`h-${idx}`} x1="0" y1={idx * 30} x2="900" y2={idx * 30} />
        ))}
      </g>
    )}
    <path
      d="M0 70 H110 L124 62 L136 70 H164 L172 78 L184 18 L196 102 L208 66 L220 70 H252 Q268 50 284 70 H410 L424 62 L436 70 H464 L472 78 L484 18 L496 102 L508 66 L520 70 H552 Q568 50 584 70 H710 L724 62 L736 70 H764 L772 78 L784 18 L796 102 L808 66 L820 70 H852 Q868 50 884 70 H900"
      stroke={accentColor}
      strokeWidth="1.25"
      strokeOpacity="0.35"
      transform="translate(0 5)"
    />
    <path
      d="M0 70 H110 L124 62 L136 70 H164 L172 78 L184 18 L196 102 L208 66 L220 70 H252 Q268 50 284 70 H410 L424 62 L436 70 H464 L472 78 L484 18 L496 102 L508 66 L520 70 H552 Q568 50 584 70 H710 L724 62 L736 70 H764 L772 78 L784 18 L796 102 L808 66 L820 70 H852 Q868 50 884 70 H900"
      stroke={strokeColor}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="animate-ecg-trace"
    />
  </svg>
);

export const MicroscopicCellsSvg: React.FC<{ className?: string }> = ({
  className = 'w-52 h-52',
}) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Hemocytometer precision optical reticle */}
    <circle cx="120" cy="120" r="108" stroke="#52796F" strokeOpacity="0.22" strokeWidth="1" />
    <circle cx="120" cy="120" r="82" stroke="#52796F" strokeOpacity="0.18" strokeDasharray="3 4" strokeWidth="1" />
    <line x1="120" y1="8" x2="120" y2="232" stroke="#52796F" strokeOpacity="0.15" strokeWidth="0.8" />
    <line x1="8" y1="120" x2="232" y2="120" stroke="#52796F" strokeOpacity="0.15" strokeWidth="0.8" />
    {/* Tick marks */}
    {[48, 72, 96, 144, 168, 192].map((pos) => (
      <g key={pos} stroke="#52796F" strokeOpacity="0.3" strokeWidth="1">
        <line x1={pos} y1="116" x2={pos} y2="124" />
        <line x1="116" y1={pos} x2="124" y2={pos} />
      </g>
    ))}
    {/* Stylized biconcave erythrocytes & cellular rings */}
    <g>
      <circle cx="92" cy="88" r="22" fill="#EFC7C2" fillOpacity="0.65" stroke="#BF9B9D" strokeWidth="1.2" />
      <circle cx="92" cy="88" r="9" fill="#F8E9E6" stroke="#BF9B9D" strokeOpacity="0.5" strokeWidth="1" />
    </g>
    <g>
      <circle cx="152" cy="96" r="17" fill="#A1DCE3" fillOpacity="0.5" stroke="#52796F" strokeOpacity="0.5" strokeWidth="1.2" />
      <circle cx="152" cy="96" r="6" fill="#FFFFFF" fillOpacity="0.7" />
    </g>
    <g>
      <circle cx="132" cy="150" r="26" fill="#EFC7C2" fillOpacity="0.5" stroke="#BF9B9D" strokeWidth="1.2" />
      <circle cx="132" cy="150" r="11" fill="#FAF8EC" stroke="#BF9B9D" strokeOpacity="0.6" strokeWidth="1" />
    </g>
    <g>
      <circle cx="78" cy="148" r="13" fill="#A1DCE3" fillOpacity="0.6" stroke="#52796F" strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="78" cy="148" r="4" fill="#52796F" fillOpacity="0.3" />
    </g>
    <circle cx="174" cy="146" r="7" fill="#BF9B9D" fillOpacity="0.45" />
    <circle cx="116" cy="54" r="5" fill="#52796F" fillOpacity="0.35" />
  </svg>
);

export const UltrasoundWaveSvg: React.FC<{ className?: string }> = ({
  className = 'w-56 h-36',
}) => (
  <svg
    viewBox="0 0 260 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Transducer apex */}
    <rect x="114" y="8" width="32" height="10" rx="5" fill="#52796F" />
    <path d="M98 32 Q130 48 162 32" stroke="#52796F" strokeWidth="1.5" strokeOpacity="0.7" strokeLinecap="round" />
    <path d="M78 52 Q130 78 182 52" stroke="#52796F" strokeWidth="1.4" strokeOpacity="0.55" strokeLinecap="round" />
    <path d="M56 76 Q130 112 204 76" stroke="#A1DCE3" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M36 102 Q130 148 224 102" stroke="#52796F" strokeWidth="1.2" strokeOpacity="0.38" strokeDasharray="4 4" strokeLinecap="round" />
    <path d="M18 126 Q130 176 242 126" stroke="#A1DCE3" strokeWidth="1.4" strokeOpacity="0.6" strokeLinecap="round" />
    {/* Acoustic fan guides */}
    <line x1="118" y1="18" x2="26" y2="132" stroke="#52796F" strokeOpacity="0.2" strokeWidth="0.9" />
    <line x1="142" y1="18" x2="234" y2="132" stroke="#52796F" strokeOpacity="0.2" strokeWidth="0.9" />
  </svg>
);

export const XRayTechnicalSvg: React.FC<{ className?: string }> = ({
  className = 'w-56 h-40',
}) => (
  <svg
    viewBox="0 0 240 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Collimation corner brackets */}
    <path d="M16 36 V16 H36" stroke="#52796F" strokeWidth="1.6" />
    <path d="M224 36 V16 H204" stroke="#52796F" strokeWidth="1.6" />
    <path d="M16 124 V144 H36" stroke="#52796F" strokeWidth="1.6" />
    <path d="M224 124 V144 H204" stroke="#52796F" strokeWidth="1.6" />
    {/* Central thoracic / spine technical abstraction */}
    <line x1="120" y1="24" x2="120" y2="136" stroke="#52796F" strokeOpacity="0.55" strokeWidth="1.4" />
    {[42, 58, 74, 90, 106, 120].map((y, i) => {
      const span = i === 0 ? 44 : i === 5 ? 36 : 58 - Math.abs(i - 2.5) * 6;
      return (
        <g key={y}>
          <path
            d={`M120 ${y} C${120 - span * 0.6} ${y - 4}, ${120 - span} ${y + 5}, ${120 - span + 8} ${y + 10}`}
            stroke="#52796F"
            strokeOpacity="0.45"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d={`M120 ${y} C${120 + span * 0.6} ${y - 4}, ${120 + span} ${y + 5}, ${120 + span - 8} ${y + 10}`}
            stroke="#52796F"
            strokeOpacity="0.45"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <rect x="116" y={y - 2} width="8" height="4" rx="1" fill="#BF9B9D" fillOpacity="0.7" />
        </g>
      );
    })}
    {/* Crosshair */}
    <circle cx="120" cy="80" r="24" stroke="#A1DCE3" strokeWidth="1.2" strokeDasharray="3 3" />
    <line x1="34" y1="80" x2="206" y2="80" stroke="#52796F" strokeOpacity="0.2" strokeWidth="0.9" />
  </svg>
);

export const TmtExerciseGraphSvg: React.FC<{ className?: string }> = ({
  className = 'w-full h-36',
}) => (
  <svg
    viewBox="0 0 320 130"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Horizontal reference grid */}
    {[24, 52, 80, 108].map((y) => (
      <line key={y} x1="16" y1={y} x2="304" y2={y} stroke="#F3F1CE" strokeOpacity="0.16" strokeWidth="0.8" />
    ))}
    {/* Graded treadmill incline steps */}
    <path
      d="M20 108 H76 V92 H132 V72 H188 V50 H244 V92 H300"
      stroke="#EFC7C2"
      strokeWidth="1.6"
      strokeDasharray="4 3"
      strokeLinejoin="round"
    />
    {/* Smooth heart-rate adaptation & recovery curve */}
    <path
      d="M20 98 C65 96, 90 84, 132 68 C170 54, 200 32, 240 28 C262 26, 275 66, 300 88"
      stroke="#A1DCE3"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Stage nodes */}
    {[
      { cx: 76, cy: 90 },
      { cx: 132, cy: 68 },
      { cx: 188, cy: 47 },
      { cx: 240, cy: 28 },
      { cx: 296, cy: 86 },
    ].map((pt, idx) => (
      <circle key={idx} cx={pt.cx} cy={pt.cy} r="3.5" fill="#F3F1CE" stroke="#52796F" strokeWidth="1.5" />
    ))}
  </svg>
);

export const WellnessBotanicalDiagramSvg: React.FC<{ className?: string }> = ({
  className = 'w-48 h-48',
}) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="100" cy="100" r="88" stroke="#52796F" strokeOpacity="0.2" strokeWidth="1" />
    <circle cx="100" cy="100" r="64" stroke="#BF9B9D" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 4" />
    <circle cx="100" cy="100" r="38" fill="#A1DCE3" fillOpacity="0.24" stroke="#52796F" strokeOpacity="0.45" strokeWidth="1" />
    <path d="M100 12 V188" stroke="#52796F" strokeOpacity="0.14" strokeWidth="1" />
    <path d="M12 100 H188" stroke="#52796F" strokeOpacity="0.14" strokeWidth="1" />
    <path d="M100 36 C122 58, 122 86, 100 100 C78 86, 78 58, 100 36 Z" fill="#52796F" fillOpacity="0.22" />
    <path d="M100 164 C122 142, 122 114, 100 100 C78 114, 78 142, 100 164 Z" fill="#EFC7C2" fillOpacity="0.5" />
    <circle cx="100" cy="100" r="7" fill="#52796F" />
  </svg>
);

export const ServiceGraphicRenderer: React.FC<{
  type: 'cells' | 'ultrasound' | 'xray' | 'ecg' | 'tmt' | 'wellness' | 'consultation';
  dark?: boolean;
}> = ({ type, dark = false }) => {
  switch (type) {
    case 'cells':
      return <MicroscopicCellsSvg className="w-28 h-28" />;
    case 'ultrasound':
      return <UltrasoundWaveSvg className="w-36 h-24" />;
    case 'xray':
      return <XRayTechnicalSvg className="w-36 h-24" />;
    case 'ecg':
      return (
        <EcgWaveformSvg
          className="w-44 h-16"
          strokeColor={dark ? '#A1DCE3' : '#52796F'}
          accentColor="#EFC7C2"
        />
      );
    case 'tmt':
      return <TmtExerciseGraphSvg className="w-44 h-20" />;
    case 'wellness':
      return <WellnessBotanicalDiagramSvg className="w-28 h-28" />;
    case 'consultation':
    default:
      return (
        <div className="flex items-center gap-3 text-[#A1DCE3]">
          <HeartPulse className="w-7 h-7" strokeWidth={1.5} />
          <Activity className="w-7 h-7 text-[#EFC7C2]" strokeWidth={1.5} />
          <Microscope className="w-6 h-6 text-[#F3F1CE]" strokeWidth={1.5} />
          <Scan className="w-6 h-6 text-[#A1DCE3]" strokeWidth={1.5} />
        </div>
      );
  }
};
