import { motion } from 'framer-motion';
import { useRef } from 'react';

export default function MagneticButton({ as = 'a', children, className = '', ...props }) {
  const ref = useRef(null);
  const Component = motion[as] || motion.a;

  const handleMove = (event) => {
    const element = ref.current;
    if (!element || window.matchMedia('(pointer: coarse)').matches) return;
    const box = element.getBoundingClientRect();
    const x = (event.clientX - box.left - box.width / 2) * 0.18;
    const y = (event.clientY - box.top - box.height / 2) * 0.18;
    element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileTap={{ scale: 0.96 }}
      className={`magnetic-button ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
