import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return undefined;

    const dotElement = dot.current;
    const ringElement = ring.current;
    const moveEventName = 'onpointerrawupdate' in window ? 'pointerrawupdate' : 'pointermove';

    const move = (event) => {
      const transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      if (dotElement) dotElement.style.transform = transform;
      if (ringElement) ringElement.style.transform = transform;
    };

    const isTarget = (target) =>
      target instanceof Element && target.closest('a, button, input, textarea, [data-cursor]');
    const enter = (event) => {
      if (isTarget(event.target)) ringElement?.classList.add('cursor-ring--active');
    };
    const leave = (event) => {
      if (isTarget(event.target)) ringElement?.classList.remove('cursor-ring--active');
    };

    window.addEventListener(moveEventName, move, { passive: true });
    window.addEventListener('mouseover', enter, { passive: true });
    window.addEventListener('mouseout', leave, { passive: true });

    return () => {
      window.removeEventListener(moveEventName, move);
      window.removeEventListener('mouseover', enter);
      window.removeEventListener('mouseout', leave);
    };
  }, []);

  return (
    <>
      <span ref={dot} className="custom-cursor-dot" />
      <span ref={ring} className="custom-cursor-ring" />
    </>
  );
}
