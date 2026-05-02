import { useEffect, useMemo, useState } from 'react';

export function useTypewriter(words, speed = 70, pause = 1000) {
  const safeWords = useMemo(() => words.filter(Boolean), [words]);
  const [wordIndex, setWordIndex] = useState(0);
  const [letterIndex, setLetterIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!safeWords.length) return undefined;

    const activeWord = safeWords[wordIndex];
    const atEnd = letterIndex === activeWord.length;
    const atStart = letterIndex === 0;
    const delay = atEnd && !deleting ? pause : deleting ? speed * 0.55 : speed;

    const timeout = window.setTimeout(() => {
      if (atEnd && !deleting) {
        setDeleting(true);
        return;
      }

      if (atStart && deleting) {
        setDeleting(false);
        setWordIndex((current) => (current + 1) % safeWords.length);
        return;
      }

      setLetterIndex((current) => current + (deleting ? -1 : 1));
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [deleting, letterIndex, pause, safeWords, speed, wordIndex]);

  return safeWords[wordIndex]?.slice(0, letterIndex) ?? '';
}
