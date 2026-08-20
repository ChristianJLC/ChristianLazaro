import { useLayoutEffect, useRef, useState } from 'react';
import styles from './About.module.css';
import Reveal from '../Reveal';
import Terminal from './Terminal';
import { useScramble } from '../../hooks/useScramble';

const STATS = [
  { number: '10°', label: 'Ciclo — Ing. de Sistemas, UTP', interval: 6000 },
  { number: 'Full-Stack', label: 'Frontend + Backend', interval: 7200 },
  { number: 'UX/UI', label: 'Figma & Design Systems', interval: 8400 },
];

function StatNumber({ text, interval }: { text: string; interval: number }) {
  const display = useScramble(text, interval);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState<number>();

  useLayoutEffect(() => {
    const measured = measureRef.current?.offsetWidth;
    setWidth(measured ? measured + 14 : measured);
  }, [text]);

  return (
    <div className={styles.statNumber} style={width ? { width } : undefined}>
      {display}
      <span ref={measureRef} className={styles.statMeasure} aria-hidden="true">
        {text}
      </span>
    </div>
  );
}

export default function About() {
  return (
    <section id="sobre-mi" className={`${styles.about} section`}>
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.visual}>
          <Terminal />
        </Reveal>

        <Reveal delay={100} className={styles.copy}>
          <span className="eyebrow">Sobre mí</span>
          <h2 className="sectionTitle">
            Construyendo <span className="gradientText">las bases de mi carrera</span>
          </h2>
          <p>
            Estudiante de Ingeniería de Sistemas (10° ciclo, UTP), formándome como desarrollador
            full-stack con foco en UX/UI. Busco unirme a un equipo de desarrollo donde aportar,
            aprender y crecer.
          </p>

          <div className={styles.stats}>
            {STATS.map((stat) => (
              <div className={styles.stat} key={stat.label}>
                <StatNumber text={stat.number} interval={stat.interval} />
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
