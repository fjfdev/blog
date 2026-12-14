import { profile } from '@/content/profile';

import { Section } from './Section';

import styles from './About.module.css';

export const About = () => (
  <Section id='about' label='About' title='Software engineer, focused on the web — in all of its layers.'>
    <div className={styles.text}>
      {profile.about.map((paragraph) => (
        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
      ))}
    </div>
  </Section>
);
