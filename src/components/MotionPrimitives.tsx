import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** Snappy, lightweight GPU-composited reveal animation */
export function Reveal({ children, className = '', delay = 0, y = 18 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.48, delay: Math.min(delay, 0.2), ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function GoldLineDraw({ className = '', delay = 0.08 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0.3 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
      style={{ transformOrigin: 'left center' }}
      className={`h-px bg-gradient-to-r from-emerald-600 via-gold to-transparent ${className}`}
    />
  );
}

export function GoldLineCenter({ className = '', delay = 0.08 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
      style={{ transformOrigin: 'center' }}
      className={`mx-auto h-px bg-gradient-to-r from-transparent via-gold to-transparent ${className}`}
    />
  );
}

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  parallax?: boolean;
  priority?: boolean;
}

/** Fast, zero-jank image container without scroll-listener layout thrashing */
export function ImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
}: ImageRevealProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-emerald-50 ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-ivory-warm to-white" />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}

export function EditorialCounter({
  value,
  suffix = '',
  className = '',
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [count, setCount] = useState(value);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const duration = 850;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    setCount(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export function BotanicalSprig({
  className = 'w-44 h-44 text-emerald-600/15',
  reverse = false,
}: {
  className?: string;
  reverse?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${reverse ? 'animate-float-slower' : 'animate-float-slow'} ${className}`}
    >
      <path d="M110 205C110 145 104 95 110 22" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M108 158C78 152 54 134 40 112C68 110 92 124 108 150" stroke="currentColor" strokeWidth="1.15" fill="currentColor" fillOpacity="0.06" />
      <path d="M110 132C144 126 170 108 186 84C156 84 128 98 110 124" stroke="currentColor" strokeWidth="1.15" fill="currentColor" fillOpacity="0.06" />
      <path d="M107 96C80 90 60 72 48 52C74 52 94 64 107 88" stroke="currentColor" strokeWidth="1.15" fill="currentColor" fillOpacity="0.06" />
      <path d="M110 72C136 66 154 50 166 32C142 32 124 44 110 64" stroke="currentColor" strokeWidth="1.15" fill="currentColor" fillOpacity="0.06" />
      <ellipse cx="110" cy="18" rx="7" ry="12" stroke="currentColor" strokeWidth="1.15" fill="currentColor" fillOpacity="0.08" />
    </svg>
  );
}

export function OrganicWaveDivider({
  topColor = '#FAFCFF',
  bottomColor = '#F2F7FD',
  flip = false,
}: {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
}) {
  return (
    <div
      className="relative -my-px w-full overflow-hidden leading-none"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block h-10 w-full sm:h-14 ${flip ? 'scale-x-[-1]' : ''}`}
      >
        <path
          d="M0,40 C240,78 480,6 720,36 C960,66 1200,10 1440,44 L1440,72 L0,72 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}

/** Instantaneous mount with crisp subtle fade — zero sluggish route blocking */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}
