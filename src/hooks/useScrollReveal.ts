import { useEffect } from 'react';

/**
 * Lightweight, SEO-safe Animate On Scroll (AOS) engine.
 * - Elements default to visible before hydration and under prefers-reduced-motion.
 * - Uses IntersectionObserver + MutationObserver so lazy-loaded pages and filtered
 *   grids animate smoothly once without external library overhead.
 */
export function useScrollReveal(routeKey: string) {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;

    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) {
      document.documentElement.classList.remove('aos-ready');
      return;
    }

    document.documentElement.classList.add('aos-ready');

    const observed = new WeakSet<Element>();

    const revealElement = (el: Element) => {
      const htmlEl = el as HTMLElement;
      const delay = htmlEl.getAttribute('data-aos-delay');
      if (delay) {
        htmlEl.style.transitionDelay = `${delay}ms`;
      }
      htmlEl.setAttribute('data-aos-visible', 'true');
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            io.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -32px 0px',
      }
    );

    const scan = () => {
      const nodes = document.querySelectorAll('[data-aos]:not([data-aos-visible="true"])');
      const vh = window.innerHeight || 800;

      nodes.forEach((node) => {
        if (observed.has(node)) return;
        observed.add(node);

        const rect = node.getBoundingClientRect();
        // If already in or above the viewport on render, reveal immediately
        if (rect.top < vh * 0.94 && rect.bottom > 0) {
          requestAnimationFrame(() => revealElement(node));
        } else {
          io.observe(node);
        }
      });
    };

    scan();

    const mo = new MutationObserver(() => {
      scan();
    });

    mo.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [routeKey]);
}
