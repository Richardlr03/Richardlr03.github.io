import { useEffect, useRef } from 'react';

/** Thin bar along the bottom of the header showing how far down the page you are. */
export function ScrollProgress() {
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const progress = max > 0 ? Math.min(1, scrollY / max) : 0;
      bar.current?.style.setProperty('transform', `scaleX(${progress})`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <span
      ref={bar}
      aria-hidden="true"
      className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-linear-to-r from-primary/60 to-primary shadow-[0_0_8px] shadow-primary/60"
    />
  );
}
