import { profile } from '@/content/profile';

import { Section } from './Section';

import styles from './Process.module.css';

export const Process = () => (
  <Section id='process' label='How I work' title='A simple, transparent way of working.'>
    <ol className={styles.steps}>
      {profile.process.map((item) => (
        <li key={item.step} className={styles.step}>
          <span className={styles.number}>{item.step}</span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </li>
      ))}
    </ol>
  </Section>
);
