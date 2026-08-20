import styles from './Projects.module.css';
import Reveal from '../Reveal';
import { projects } from '../../data/projects';
import { ArrowUpRightIcon, GithubIcon } from '../icons';

export default function Projects() {
  return (
    <section id="proyectos" className="section">
      <div className="container">
        <Reveal as="div" className={`sectionHead ${styles.head}`}>
          <div>
            <span className="eyebrow">Proyectos</span>
            <h2 className="sectionTitle">
              Trabajo <span className="gradientText">reciente</span>
            </h2>
            <p className="sectionSubtitle">
              Una selección de proyectos donde combino desarrollo y diseño de experiencia.
            </p>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 90} className={styles.card}>
              <div className={`${styles.thumb} ${project.image ? styles.thumbHasImage : ''}`}>
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className={styles.thumbImage}
                    loading="lazy"
                  />
                ) : (
                  <span className={styles.thumbGlyph}>{project.glyph}</span>
                )}
                <div className={styles.thumbLinks}>
                  {project.demoUrl !== '#' && (
                    <a
                      href={project.demoUrl}
                      className={styles.thumbLink}
                      aria-label={`Ver demo de ${project.title}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ArrowUpRightIcon />
                    </a>
                  )}
                  {project.codeUrl !== '#' && (
                    <a
                      href={project.codeUrl}
                      className={styles.thumbLink}
                      aria-label={`Ver código de ${project.title}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <GithubIcon />
                    </a>
                  )}
                </div>
              </div>
              <div className={styles.body}>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.desc}>{project.description}</p>
                <div className={styles.tags}>
                  {project.tags.map((tag) => (
                    <span className={styles.tag} key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className={styles.more}>
          <a href="https://github.com/ChristianJLC" className="btn btnGhost" target="_blank" rel="noreferrer">
            <GithubIcon width={16} height={16} />
            Ver más en GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
