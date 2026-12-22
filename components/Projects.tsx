import Image from 'next/image';

import { profile } from '@/content/profile';

import { Button } from './Button';
import { ArrowIcon, CheckIcon } from './Icons';
import { Section } from './Section';

import styles from './Projects.module.css';

export const Projects = () => (
  <Section id='projects' label='Projects' title='Products I have built.'>
    <ul className={styles.list}>
      {profile.projects.map((project) => (
        <li key={project.name} className={styles.project}>
          <Image className={styles.image} src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} />
          <div className={styles.content}>
            <h3 className={styles.name}>{project.name}</h3>
            <p className={styles.tagline}>{project.tagline}</p>
            <p className={styles.description}>{project.description}</p>
            <ul className={styles.highlights}>
              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  <CheckIcon size={16} />
                  {highlight}
                </li>
              ))}
            </ul>
            <div className={styles.action}>
              <Button href={project.url} variant='secondary' external>
                Visit {project.name} <ArrowIcon />
              </Button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  </Section>
);
