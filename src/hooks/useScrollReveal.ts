import { useEffect } from 'react';

const revealSelector = 'main section:not(.hero) > .container';

function useScrollReveal() {
  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return;
    }

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(revealSelector),
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -64px 0px', threshold: 0.05 },
    );

    for (const element of elements) {
      element.classList.add('scroll-reveal');
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
      for (const element of elements) {
        element.classList.remove('scroll-reveal', 'is-visible');
      }
    };
  }, []);
}

export default useScrollReveal;
