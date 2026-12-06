interface BrandMarkProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandMark({ className = 'w-11 h-11' }: BrandMarkProps) {
  return (
    <img
      src="/assets/awili-logo.png"
      alt="Awili Untamed Safaris"
      className={`${className} rounded-full object-cover shrink-0 bg-transparent`}
    />
  );
}
