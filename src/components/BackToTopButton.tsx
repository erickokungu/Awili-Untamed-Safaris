import { useEffect, useRef, useState } from 'react';
import { ChevronUp } from 'lucide-react';

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const hideTimerRef = useRef<number | null>(null);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    const clearTimer = () => {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    };

    const scheduleHide = () => {
      clearTimer();
      hideTimerRef.current = window.setTimeout(() => {
        if (!isHoveredRef.current) {
          setVisible(false);
        }
      }, 2000);
    };

    const handleActivity = () => {
      if (window.scrollY > 300) {
        setVisible(true);
        scheduleHide();
      } else {
        clearTimer();
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleActivity, { passive: true });
    window.addEventListener('pointermove', handleActivity, { passive: true });
    window.addEventListener('touchstart', handleActivity, { passive: true });

    return () => {
      clearTimer();
      window.removeEventListener('scroll', handleActivity);
      window.removeEventListener('pointermove', handleActivity);
      window.removeEventListener('touchstart', handleActivity);
    };
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        if (hideTimerRef.current !== null) {
          window.clearTimeout(hideTimerRef.current);
        }
        hideTimerRef.current = window.setTimeout(() => setVisible(false), 2000);
      }}
      aria-label="Back to top"
      className={`fixed bottom-[86px] right-6 z-40 w-12 h-12 rounded-full bg-[#1C2418]/90 hover:bg-[#2C3B1F] text-white border border-white/15 shadow-[0_6px_22px_rgba(0,0,0,0.35)] backdrop-blur-xs flex items-center justify-center transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ChevronUp className="w-5 h-5" />
    </button>
  );
}
