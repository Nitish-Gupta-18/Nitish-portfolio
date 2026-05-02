import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const sequence = 'nitish';

export default function EasterEgg() {
  const [buffer, setBuffer] = useState('');
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && ['INPUT', 'TEXTAREA'].includes(target.tagName)) return;

      const next = `${buffer}${event.key.toLowerCase()}`.slice(-sequence.length);
      setBuffer(next);

      if (next === sequence) {
        setUnlocked(true);
        document.documentElement.classList.add('easter-mode');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [buffer]);

  useEffect(() => {
    if (!unlocked) return undefined;

    const timeout = window.setTimeout(() => {
      setUnlocked(false);
      document.documentElement.classList.remove('easter-mode');
    }, 4200);

    return () => window.clearTimeout(timeout);
  }, [unlocked]);

  return (
    <AnimatePresence>
      {unlocked ? (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          className="fixed bottom-5 right-5 z-[110] max-w-[17rem] rounded-lg border border-cyan/30 bg-night/85 p-4 text-sm font-black text-cyan shadow-glow backdrop-blur-md"
        >
          Recruiter mode unlocked
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
