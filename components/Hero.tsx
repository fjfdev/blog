import { profile } from '@/content/profile';

import { Button } from './Button';
import { ArrowIcon, LinkedInIcon } from './Icons';

import styles from './Hero.module.css';

export const Hero = () => (
  <section id='top' className={styles.hero}>
    <div className='container'>
      <p className={styles.eyebrow}>
        <span className={styles.pulse} aria-hidden='true' />
        {profile.role}
      </p>
      <h1 className={styles.headline}>{profile.hero.headline}</h1>
      <p className={styles.intro}>{profile.hero.intro}</p>
      <div className={styles.actions}>
        <Button href='#contact'>
          Let&apos;s work together <ArrowIcon />
        </Button>
        <Button href={profile.linkedin} variant='secondary' external>
          <LinkedInIcon size={16} /> LinkedIn
        </Button>
      </div>

      <dl className={styles.highlights}>
        {profile.highlights.map((item) => (
          <div key={item.label} className={styles.highlight}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
