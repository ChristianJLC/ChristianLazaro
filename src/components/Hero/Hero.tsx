import styles from './Hero.module.css';
import { ArrowDownIcon, GithubIcon, LinkedinIcon, MailIcon } from '../icons';

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.scanlines} aria-hidden="true" />
      <div className={`${styles.glow} ${styles.glowA}`} aria-hidden="true" />
      <div className={`${styles.glow} ${styles.glowB}`} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <span className={`${styles.badge} mono`}>
            <span className={styles.badgeDot} />
            Buscando unirme a un equipo de desarrollo
          </span>

          <h1 className={styles.title}>
            <span className={styles.titleLine}>&gt;_ Hola, soy</span>
            <span className={`${styles.glitch} gradientText`} data-text="Christian">
              Christian
            </span>
          </h1>

          <p className={`${styles.role} mono`}>Desarrollador Full-Stack Junior // UX·UI Design</p>

          <p className={styles.lead}>
            Soy desarrollador full-stack en formación, con ganas de aprender y crecer dentro de
            un equipo. Busco una empresa donde pueda aportar y seguir formándome.
          </p>

          <div className={styles.actions}>
            <a href="#proyectos" className="btn btnPrimary">
              Ver proyectos
            </a>
            <a href="#contacto" className="btn btnGhost">
              Contáctame
            </a>
          </div>

          <div className={styles.socials}>
            <a href="https://github.com/ChristianJLC" className={styles.socialLink} aria-label="GitHub" target="_blank" rel="noreferrer">
              <GithubIcon />
            </a>
            <a href="https://www.linkedin.com/in/christianjlc10/" className={styles.socialLink} aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <LinkedinIcon />
            </a>
            <a href="#contacto" className={styles.socialLink} aria-label="Correo">
              <MailIcon />
            </a>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.ringOuter} aria-hidden="true" />
          <div className={styles.radar} aria-hidden="true" />
          <div className={`${styles.frame} hudCorners`}>
            <div className={styles.frameInner}>
              <img src="/perfil.jpg" alt="Christian" className={styles.avatarImage} />
            </div>
          </div>
        </div>
      </div>

      <a href="#sobre-mi" className={`${styles.scrollCue} mono`} aria-label="Ir a la siguiente sección">
        <ArrowDownIcon />
      </a>
    </section>
  );
}
