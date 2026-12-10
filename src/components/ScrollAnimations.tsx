import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollAnimations() {
  const { pathname } = useLocation();

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) return;

    const selectors = [
      'main img',
      'main video',
      'main section h2',
      'main section h3',
      'main section .rz-scroll-item',
    ];

    const elements = document.querySelectorAll<HTMLElement>(
      selectors.join(',')
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;

          if (entry.isIntersecting) {
            element.classList.add('rz-scroll-visible');
            observer.unobserve(element);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    elements.forEach((element, index) => {
      // Avoid hiding already-loaded or above-the-fold hero images.
      const rect = element.getBoundingClientRect();
      const isInitiallyVisible =
        rect.top < window.innerHeight * 0.85;

      if (isInitiallyVisible) {
        element.classList.add('rz-scroll-visible');
        return;
      }

      element.classList.add('rz-scroll-target');
      element.style.setProperty(
        '--rz-scroll-delay',
        `${Math.min((index % 4) * 80, 240)}ms`
      );

      observer.observe(element);
    });

    // Safety fallback: content must never remain hidden.
    const fallback = window.setTimeout(() => {
      elements.forEach((element) => {
        element.classList.add('rz-scroll-visible');
      });
      observer.disconnect();
    }, 5000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, [pathname]);

  return null;
}