import { useEffect, useRef } from 'react';

export default function ScrollProgress() {
  const bar = useRef(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        bar.current.style.transform = `scaleX(${progress / 100})`;
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <span
      ref={bar}
      className="fixed left-0 top-0 z-[100] h-1 w-full origin-left scale-x-0 bg-accent-gradient"
    />
  );
}
