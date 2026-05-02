import { useEffect, useRef, useState } from 'react';

export default function StatCounter({ value, suffix = '', label, accent }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const start = performance.now();
        const animate = (time) => {
          const progress = Math.min(1, (time - start) / 700);
          setCount(Math.round(value * (1 - (1 - progress) ** 3)));
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.5 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="glass-panel relative overflow-hidden p-5 text-center sm:p-6"
      data-reveal
    >
      <span className={`absolute inset-x-6 top-0 h-px bg-gradient-to-r ${accent}`} />
      <div
        className={`bg-gradient-to-r ${accent} bg-clip-text font-display text-5xl font-black text-transparent`}
      >
        {count}
        {suffix}
      </div>
      <p className="mt-2 text-xs font-black uppercase tracking-[0.22em] text-slate-400">{label}</p>
    </div>
  );
}
