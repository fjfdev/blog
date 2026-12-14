import { profile } from '@/content/profile';

import { Section } from './Section';

import styles from './Stack.module.css';

export const Stack = () => (
  <Section
    id='stack'
    label='Stack'
    title='The tools I work with — and why.'
    intro='Technology is a means, not an end. Here is what I use most, and what each tool means to me in day-to-day work.'
  >
    <div className={styles.groups}>
      {profile.stack.map((group) => (
        <div key={group.title} className={styles.group}>
          <h3 className={styles.groupTitle}>{group.title}</h3>
          <dl className={styles.list}>
            {group.items.map((item) => (
              <div key={item.name} className={styles.item}>
                <dt>{item.name}</dt>
                <dd>{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  </Section>
);
