import { useEffect, useState } from 'react';

const GLYPHS = '#!<>-_\\/[]{}=+*^?01';

export function useScramble(text: string, intervalMs = 6000) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let cancelled = false;
    let timeoutId: number;

    function decode() {
      let step = 0;
      const steps = text.length * 3;

      function tick() {
        if (cancelled) return;

        setDisplay(
          text
            .split('')
            .map((char, i) => {
              if (char === ' ') return ' ';
              if (i < step / 3) return text[i];
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            })
            .join(''),
        );

        if (step < steps) {
          step += 1;
          timeoutId = window.setTimeout(tick, 28);
        } else {
          setDisplay(text);
        }
      }

      tick();
    }

    decode();
    const interval = window.setInterval(decode, intervalMs);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      window.clearInterval(interval);
    };
  }, [text, intervalMs]);

  return display;
}
