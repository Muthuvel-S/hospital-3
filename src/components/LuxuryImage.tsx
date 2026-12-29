import { useState } from 'react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function LuxuryImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
}: LuxuryImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-emerald-100/50 ${className}`}>
      {!loaded && !errored && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-ivory-warm via-emerald-50 to-ivory-cream" />
      )}
      {errored ? (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-900 to-emerald-800 p-6 text-center text-ivory/80">
          <div className="mb-2 h-8 w-8 rounded-full border border-gold-light/50" />
          <span className="font-serif text-sm tracking-wide">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`h-full w-full object-cover transition-opacity duration-700 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}
