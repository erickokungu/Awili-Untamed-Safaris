import { useState } from 'react';
import { Compass } from 'lucide-react';

interface SafeImageProps {
  src: string;
  mobileSrc?: string;
  alt: string;
  className?: string;
  sizes?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'sync' | 'async' | 'auto';
  fallbackTitle?: string;
}

function buildCloudinarySrcSet(url: string): string | undefined {
  if (!url.includes('res.cloudinary.com') || !url.includes(',w_')) return undefined;
  const widths = [320, 480, 720, 1080];
  return widths
    .map((w) =>
      `${url
        .replace(/q_auto:good/, 'q_auto:eco')
        .replace(/,w_\d+/, `,w_${w}`)} ${w}w`
    )
    .join(', ');
}

export function SafeImage({
  src,
  mobileSrc,
  alt,
  className = '',
  sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 32vw',
  loading = 'lazy',
  fetchPriority,
  decoding = 'async',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#3A4A2A] via-[#2C3B1F] to-[#182016] text-[#F0E6D2] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-8 h-8 text-[#D4AF37] mb-2 opacity-80" />
        <span className="text-xs font-medium tracking-wide uppercase opacity-80">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  const srcSet = mobileSrc ? undefined : buildCloudinarySrcSet(src);

  const imgEl = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );

  if (mobileSrc) {
    return (
      <picture className="block w-full h-full">
        <source media="(max-width: 767px)" srcSet={mobileSrc} />
        {imgEl}
      </picture>
    );
  }

  return imgEl;
}
