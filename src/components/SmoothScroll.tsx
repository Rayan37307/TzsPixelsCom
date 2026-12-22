import Lenis from 'lenis';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type MutableRefObject,
  type ReactNode,
} from 'react';

interface SmoothScrollContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; duration?: number; immediate?: boolean }
  ) => void;
  scrollProgressRef: MutableRefObject<number>;
  scrollYRef: MutableRefObject<number>;
  velocityRef: MutableRefObject<number>;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const scrollProgressRef = useRef(0);
  const scrollYRef = useRef(0);
  const velocityRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const onScroll = () => {
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        scrollYRef.current = window.scrollY;
        scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        velocityRef.current = 0;
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      syncTouch: false,
      anchors: false,
    });

    lenisRef.current = lenis;

    const handleScroll = (instance: Lenis) => {
      scrollYRef.current = instance.scroll;
      scrollProgressRef.current = Number.isFinite(instance.progress)
        ? instance.progress
        : 0;
      velocityRef.current = Number.isFinite(instance.velocity)
        ? instance.velocity
        : 0;
    };

    lenis.on('scroll', handleScroll);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { offset?: number; duration?: number; immediate?: boolean }
    ) => {
      const offset = options?.offset ?? -72;
      const lenis = lenisRef.current;

      if (lenis) {
        lenis.scrollTo(target, {
          offset,
          duration: options?.duration ?? 1.0,
          immediate: options?.immediate ?? false,
          easing: (t) => 1 - Math.pow(1 - t, 3),
        });
        return;
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: options?.immediate ? 'auto' : 'smooth' });
        return;
      }

      const el =
        typeof target === 'string'
          ? target === '#top'
            ? null
            : document.querySelector(target)
          : target;

      if (target === '#top') {
        window.scrollTo({ top: 0, behavior: options?.immediate ? 'auto' : 'smooth' });
        return;
      }

      if (el instanceof HTMLElement) {
        const y = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, y), behavior: options?.immediate ? 'auto' : 'smooth' });
      }
    },
    []
  );

  return (
    <SmoothScrollContext.Provider
      value={{ scrollTo, scrollProgressRef, scrollYRef, velocityRef }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error('useSmoothScroll must be used within a SmoothScrollProvider');
  }
  return ctx;
}
