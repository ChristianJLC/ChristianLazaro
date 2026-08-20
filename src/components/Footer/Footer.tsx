import styles from './Footer.module.css';
import { ArrowUpIcon } from '../icons';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>© {year} Christian. Todos los derechos reservados.</p>
        <a href="#inicio" className={styles.toTop} aria-label="Volver arriba">
          <ArrowUpIcon />
        </a>
      </div>
    </footer>
  );
}
