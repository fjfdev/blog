import { profile } from '@/content/profile';

import { CheckIcon } from './Icons';
import { Section } from './Section';

import styles from './Value.module.css';

export const Value = () => (
  <Section
    id='value'
    label='What I bring'
    title='More than code: someone you can rely on.'
    intro='Good software is the result of good habits. These are the ones I bring to every team and every project.'
  >
    <ul className={styles.grid}>
      {profile.value.map((item) => (
        <li key={item.title} className={styles.card}>
          <span className={styles.icon}>
            <CheckIcon />
          </span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </li>
      ))}
    </ul>
  </Section>
);
