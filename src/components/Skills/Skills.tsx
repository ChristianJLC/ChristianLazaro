import styles from './Skills.module.css';
import Reveal from '../Reveal';
import { skillGroups } from '../../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal as="div" className={`sectionHead ${styles.head}`}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>
            Skills
          </span>
          <h2 className="sectionTitle">
            Herramientas con las que <span className="gradientText">trabajo</span>
          </h2>
        </Reveal>

        <div className={styles.grid}>
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 80} className={styles.card}>
              <h3 className={styles.cardTitle}>{group.title}</h3>
              <p className={styles.cardDesc}>{group.description}</p>
              <div className={styles.tags}>
                {group.skills.map((skill) => (
                  <span className={styles.tag} key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
