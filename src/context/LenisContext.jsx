import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { setLenisInstance } from '../hooks/useLenis';

export function LenisProvider({ children }) {
  const lenisRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Initialize Lenis with autoRaf: true so smooth scrolling and anchor jumps work reliably across all tiers & states
    const instance = new Lenis({
      autoRaf: true,
      smoothWheel: !prefersReducedMotion,
      syncTouch: false,
      duration: prefersReducedMotion ? 0 : 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      touchMultiplier: 1.5,
    });

    lenisRef.current = instance;
    setLenisInstance(instance);

    // Sync Lenis scroll with GSAP ScrollTrigger
    instance.on('scroll', ScrollTrigger.update);

    // Global reference for debugging and external controls
    if (typeof window !== 'undefined') {
      window.lenis = instance;
    }

    // Handle initial hash in URL if opened directly (e.g. #contact, #projects)
    if (typeof window !== 'undefined' && window.location.hash) {
      const initialHash = window.location.hash;
      if (initialHash.length > 1) {
        setTimeout(() => {
          const target = document.querySelector(initialHash);
          if (target) {
            try {
              instance.scrollTo(target, {
                offset: 0,
                immediate: true,
              });
            } catch {
              target.scrollIntoView();
            }
          }
        }, 150);
      }
    }

    // Intercept in-page anchor links to scroll smoothly via Lenis
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (href && href.length > 1) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            try {
              instance.scrollTo(target, {
                offset: 0,
                immediate: prefersReducedMotion,
                duration: prefersReducedMotion ? 0 : 1.2,
              });
            } catch {
              target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            }
            // Update URL hash cleanly without instant native jump
            if (window.history.pushState) {
              window.history.pushState(null, '', href);
            }
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      instance.destroy();
      lenisRef.current = null;
      setLenisInstance(null);
      if (typeof window !== 'undefined') {
        delete window.lenis;
      }
    };
  }, [prefersReducedMotion]);

  return children;
}

export default LenisProvider;
