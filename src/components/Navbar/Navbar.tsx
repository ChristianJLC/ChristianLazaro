import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';
import { CloseIcon, MailIcon, MenuIcon, MoonIcon, SunIcon } from '../icons';
import type { Theme } from '../../hooks/useTheme';

const NAV_LINKS = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'skills', label: 'Skills' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
];

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className={styles.nav}>
      <div className={`${styles.navBar} ${scrolled ? styles.navScrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          <a href="#inicio" className={styles.logo} onClick={() => setMenuOpen(false)}>
            <img src="/logo-mark.png" alt="" className={styles.logoMark} width={34} height={34} />
            Christian
          </a>

          <nav className={styles.links} aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`${styles.link} ${active === link.id ? styles.linkActive : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.iconBtn}
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
            <a href="#contacto" className={`btn btnPrimary ${styles.cta}`}>
              <MailIcon width={16} height={16} />
              Contáctame
            </a>
            <button
              type="button"
              className={styles.menuBtn}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className={styles.mobilePanel}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            className={`btn btnPrimary ${styles.mobileCta}`}
            onClick={() => setMenuOpen(false)}
          >
            <MailIcon width={16} height={16} />
            Contáctame
          </a>
        </div>
      )}
    </header>
  );
}
