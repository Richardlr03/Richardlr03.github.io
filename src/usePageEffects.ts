import { useEffect, useState } from 'react';

/** Page-wide effects: reveal sections on scroll and feed the card spotlight. */
export function usePageEffects() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.visible = '';
          observer.unobserve(entry.target);
        }),
      { rootMargin: '0px 0px -10% 0px' },
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
    // Number each item in a staggered list so the CSS can delay it.
    document
      .querySelectorAll('[data-stagger]')
      .forEach((list) =>
        [...list.children].forEach((item, i) =>
          (item as HTMLElement).style.setProperty('--i', String(i)),
        ),
      );

    // Page-wide glow: only for a real mouse or trackpad, batched to one update per frame.
    const root = document.documentElement;
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
    let glowFrame = 0;
    const onGlow = (e: PointerEvent) => {
      if (!finePointer || glowFrame) return;
      glowFrame = requestAnimationFrame(() => {
        glowFrame = 0;
        root.style.setProperty('--gx', `${e.clientX}px`);
        root.style.setProperty('--gy', `${e.clientY}px`);
        root.dataset.pointer = '';
      });
    };
    const onLeave = () => delete root.dataset.pointer;
    document.addEventListener('pointermove', onGlow, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>('.card-interactive');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      observer.disconnect();
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointermove', onGlow);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(glowFrame);
    };
  }, []);
}

/** Id of the section currently in the middle of the screen, for the header. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids, setActive]);
  return active;
}
