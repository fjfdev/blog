import { profile } from '@/content/profile';

import { Section } from './Section';

import styles from './Achievements.module.css';

export const Achievements = () => (
  <Section id='achievements' label='Achievements' title='Results I am proud of.'>
    <ol className={styles.list}>
      {profile.achievements.map((item) => (
        <li key={item.title} className={styles.item}>
          {item.metric && <p className={styles.metric}>{item.metric}</p>}
          <div>
            <h3>{item.title}</h3>
            {item.context && <p className={styles.context}>{item.context}</p>}
            <p className={styles.description}>{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  </Section>
);
