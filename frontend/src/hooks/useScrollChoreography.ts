import { useEffect, useState } from 'react';

/**
 * Activa clases `.is-visible` sobre cualquier nodo con `[data-reveal]` al entrar en el viewport.
 * Respeta automáticamente `prefers-reduced-motion`.
 */
export function useScrollReveal(dependencyKey?: string | number) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (prefersReduced) {
      nodes.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -6% 0px',
      }
    );

    nodes.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [dependencyKey]);
}

/**
 * Entrega métricas de scroll suavizadas por `requestAnimationFrame` para el header reactivo,
 * la barra de lectura y las capas parallax del Hero sin causar reflows.
 */
export function useWindowScrollMetrics() {
  const [metrics, setMetrics] = useState({
    scrollY: 0,
    isScrolled: false,
    docProgress: 0,
  });

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const y = window.scrollY || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, y / maxScroll));
      setMetrics((prev) => {
        const nextScrolled = y > 44;
        if (
          Math.abs(prev.scrollY - y) < 2 &&
          prev.isScrolled === nextScrolled &&
          Math.abs(prev.docProgress - progress) < 0.005
        ) {
          return prev;
        }
        return {
          scrollY: y,
          isScrolled: nextScrolled,
          docProgress: progress,
        };
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return metrics;
}
