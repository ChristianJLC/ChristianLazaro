import { useEffect, useState } from 'react';
import styles from './Terminal.module.css';
import { useReveal } from '../../hooks/useReveal';

interface Line {
  type: 'command' | 'output';
  text: string;
}

const PROMPT = 'christian:~$';

const SCRIPT: Line[] = [
  { type: 'command', text: 'whoami' },
  { type: 'output', text: 'christian' },
  { type: 'command', text: 'cat perfil.txt' },
  { type: 'output', text: 'Full-Stack Junior // UX·UI Design' },
  { type: 'output', text: '10° ciclo — Ingeniería de Sistemas (UTP)' },
  { type: 'command', text: 'cat estado.txt' },
  { type: 'output', text: 'Buscando unirme a un equipo de desarrollo' },
];

export default function Terminal() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView || done) return;

    const current = SCRIPT[lineIndex];
    if (!current) {
      setDone(true);
      return;
    }

    if (current.type === 'output') {
      const timer = setTimeout(() => {
        setLineIndex((i) => i + 1);
        setCharIndex(0);
      }, 260);
      return () => clearTimeout(timer);
    }

    if (charIndex < current.text.length) {
      const timer = setTimeout(() => setCharIndex((c) => c + 1), 45);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setLineIndex((i) => i + 1);
      setCharIndex(0);
    }, 450);
    return () => clearTimeout(timer);
  }, [inView, lineIndex, charIndex, done]);

  const typingCommand = !done && SCRIPT[lineIndex]?.type === 'command' ? SCRIPT[lineIndex] : null;

  return (
    <div ref={ref} className={styles.terminal}>
      <div className={styles.titlebar}>
        <span className={`${styles.dot} ${styles.dotRed}`} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.titleText}>{PROMPT.replace(':~$', '')}: ~</span>
      </div>

      <div className={styles.body}>
        {SCRIPT.slice(0, lineIndex).map((line, i) =>
          line.type === 'command' ? (
            <div key={i} className={styles.line}>
              <span className={styles.prompt}>{PROMPT}</span> <span className={styles.cmd}>{line.text}</span>
            </div>
          ) : (
            <div key={i} className={styles.output}>
              {line.text}
            </div>
          ),
        )}

        {typingCommand && (
          <div className={styles.line}>
            <span className={styles.prompt}>{PROMPT}</span>{' '}
            <span className={styles.cmd}>{typingCommand.text.slice(0, charIndex)}</span>
            <span className={styles.cursor} />
          </div>
        )}

        {done && (
          <div className={styles.line}>
            <span className={styles.prompt}>{PROMPT}</span> <span className={styles.cursor} />
          </div>
        )}
      </div>
    </div>
  );
}
