interface BrandMarkProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandMark({ className = 'w-11 h-11' }: BrandMarkProps) {
  return (
    <img
      src="https://res.cloudinary.com/i8j3uh9x/image/upload/f_auto,q_auto:best,c_fill,w_256,h_256/awili/awili-logo"
      alt="Awili Untamed Safaris"
      width={56}
      height={56}
      decoding="async"
      className={`${className} rounded-full object-cover shrink-0 bg-transparent`}
    />
  );
}
