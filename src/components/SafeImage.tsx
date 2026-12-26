import { useState } from 'react';
import { Compass } from 'lucide-react';

interface SafeImageProps {
  src: string;
  mobileSrc?: string;
  mobileAvifSrc?: string;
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
  if (url.includes('ar_16:9') && url.includes(',w_3840')) {
    const heroEntries = [
      { w: 1920, q: 'q_auto:best' },
      { w: 2560, q: 'q_auto:best' },
      { w: 3840, q: 'q_auto:best' },
    ];
    return heroEntries
      .map(
        ({ w, q }) =>
          `${url.replace(/q_auto:(?:eco|good|best)/, q).replace(/,w_\d+/, `,w_${w}`)} ${w}w`
      )
      .join(', ');
  }
  const entries = [
    { w: 640, q: 'q_auto:good' },
    { w: 960, q: 'q_auto:best' },
    { w: 1280, q: 'q_auto:best' },
    { w: 1920, q: 'q_auto:best' },
    { w: 2560, q: 'q_auto:best' },
    { w: 3840, q: 'q_auto:best' },
  ];
  return entries
    .map(
      ({ w, q }) =>
        `${url.replace(/q_auto:(?:eco|good|best)/, q).replace(/,w_\d+/, `,w_${w}`)} ${w}w`
    )
    .join(', ');
}

export function SafeImage({
  src,
  mobileSrc,
  mobileAvifSrc,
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

  const srcSet =
    mobileSrc || mobileAvifSrc
      ? src.includes(',w_3840')
        ? buildCloudinarySrcSet(src)
        : undefined
      : buildCloudinarySrcSet(src);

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

  if (mobileSrc || mobileAvifSrc) {
    return (
      <picture className="block w-full h-full">
        {mobileAvifSrc && (
          <source media="(max-width: 767px)" srcSet={mobileAvifSrc} type="image/avif" />
        )}
        {mobileSrc && (
          <source
            media="(max-width: 767px)"
            srcSet={mobileSrc}
            type={mobileSrc.endsWith('.webp') ? 'image/webp' : undefined}
          />
        )}
        {imgEl}
      </picture>
    );
  }

  return imgEl;
}
