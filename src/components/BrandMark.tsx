interface BrandMarkProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandMark({ className = 'w-11 h-11' }: BrandMarkProps) {
  return (
    <img
      src="/assets/awili-logo.webp"
      alt="Awili Untamed Safaris"
      width={56}
      height={56}
      decoding="async"
      className={`${className} rounded-full object-cover shrink-0 bg-transparent`}
    />
  );
}
