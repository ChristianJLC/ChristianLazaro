import { useState } from 'react';
import type { FormEvent } from 'react';
import styles from './Contact.module.css';
import Reveal from '../Reveal';
import { CheckIcon, GithubIcon, LinkedinIcon, MailIcon, MapPinIcon } from '../icons';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const CONTACT_EMAIL = 'christianjlc10@gmail.com';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
        }),
      });
      if (!res.ok) throw new Error('request failed');
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contacto" className={`${styles.contact} section`}>
      <div className={`container ${styles.grid}`}>
        <Reveal>
          <span className={`eyebrow ${styles.eyebrow}`}>Contacto</span>
          <h2 className={`sectionTitle ${styles.title}`}>¿Hablamos de tu próximo proyecto?</h2>
          <p className={styles.lead}>
            Estoy abierto a nuevas oportunidades laborales y colaboraciones. Escríbeme
            y te responderé lo antes posible.
          </p>

          <div className={styles.infoList}>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>
                <MailIcon width={18} height={18} />
              </span>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>
                <MapPinIcon width={18} height={18} />
              </span>
              Disponible para trabajo remoto
            </div>
          </div>

          <div className={styles.socials}>
            <a href="https://github.com/ChristianJLC" className={styles.socialLink} aria-label="GitHub" target="_blank" rel="noreferrer">
              <GithubIcon width={18} height={18} />
            </a>
            <a href="https://www.linkedin.com/in/christianjlc10/" className={styles.socialLink} aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <LinkedinIcon width={18} height={18} />
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form className={styles.formCard} onSubmit={handleSubmit}>
            <div className={styles.formHead}>
              <span className={styles.formDot} />
              root@christian:~$ new-message --secure
            </div>
            <div className={styles.field}>
              <label htmlFor="name">Nombre</label>
              <input id="name" name="name" type="text" placeholder="Tu nombre" required />
            </div>
            <div className={styles.field}>
              <label htmlFor="email">Correo</label>
              <input id="email" name="email" type="email" placeholder="tu@correo.com" required />
            </div>
            <div className={styles.field}>
              <label htmlFor="message">Mensaje</label>
              <textarea id="message" name="message" placeholder="Cuéntame sobre tu proyecto..." required />
            </div>
            <button type="submit" className={`btn btnPrimary ${styles.submit}`} disabled={status === 'sending'}>
              {status === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
            </button>

            {status === 'sent' && (
              <div className={styles.success} role="status">
                <CheckIcon />
                ¡Gracias! Tu mensaje fue enviado, te responderé pronto.
              </div>
            )}

            {status === 'error' && (
              <div className={styles.success} role="alert">
                No se pudo enviar tu mensaje. Escríbeme directo a {CONTACT_EMAIL}.
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
