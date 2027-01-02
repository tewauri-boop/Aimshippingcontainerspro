import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  sizes?: string;
  priority?: boolean;
}

const WIDTHS = [384, 640, 828, 1200, 1920];

/** Local images go through the Next.js optimiser, which serves AVIF or WebP at the right size. */
const optimised = (src: string, width: number) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;

export function SafeImage({ src, alt, className = '', fallbackLabel, sizes = '(max-width: 768px) 100vw, 50vw', priority = false }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#101723] text-[#F0D78C] border border-[#D4AF37]/25 p-6 text-center corrugated-surface ${className}`}
      >
        <svg
          width="48"
          height="32"
          viewBox="0 0 48 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-2.5 text-[#D4AF37]"
          aria-hidden="true"
        >
          <rect x="2" y="4" width="44" height="24" rx="2" stroke="currentColor" strokeWidth="1.75" />
          <path d="M10 4v24M18 4v24M26 4v24M34 4v24M42 4v24" stroke="#F0D78C" strokeWidth="1.4" />
        </svg>
        <span className="text-xs font-bold text-slate-200">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      {...(src.startsWith('/')
        ? { src: optimised(src, 828), srcSet: WIDTHS.map((w) => `${optimised(src, w)} ${w}w`).join(', '), sizes }
        : { src })}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
