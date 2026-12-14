import { profile } from '@/content/profile';

import { CheckIcon } from './Icons';
import { Section } from './Section';

import styles from './Expertise.module.css';

export const Expertise = () => (
  <Section
    id='expertise'
    label='Expertise'
    title='Comfortable in every layer of the product.'
    intro="Tools change; the fundamentals don't. I choose the right technology for each problem and become productive quickly in whatever a team already uses. These are the areas where I can contribute from day one."
  >
    <ol className={styles.grid}>
      {profile.expertise.map((area, index) => (
        <li key={area.title} className={styles.area}>
          <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
          <h3 className={styles.title}>{area.title}</h3>
          <p className={styles.summary}>{area.summary}</p>
          <ul className={styles.skills}>
            {area.skills.map((skill) => (
              <li key={skill}>
                <CheckIcon size={16} />
                {skill}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  </Section>
);
