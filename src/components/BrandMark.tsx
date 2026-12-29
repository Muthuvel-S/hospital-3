interface BrandMarkProps {
  className?: string;
  light?: boolean;
}

export function BrandMark({ className = 'h-10 w-10', light = false }: BrandMarkProps) {
  const stroke = light ? '#E2C996' : '#C29D5C';
  const fillBg = light ? 'rgba(255,255,255,0.14)' : '#103468';
  const cross = '#FFFFFF';

  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="18" fill={fillBg} stroke={stroke} strokeWidth="1.25" strokeOpacity="0.7" />
      <path
        d="M32 13C36.8 20.5 44.5 24.8 44.5 34.5C44.5 41.4036 38.9036 47 32 47C25.0964 47 19.5 41.4036 19.5 34.5C19.5 24.8 27.2 20.5 32 13Z"
        stroke={stroke}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M22.5 47.5C27 44.5 37 44.5 41.5 47.5" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" opacity="0.75" />
      <path d="M32 27.5V40.5M25.5 34H38.5" stroke={cross} strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}
