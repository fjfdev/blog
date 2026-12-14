import { profile } from '@/content/profile';

import { Button } from './Button';
import { LinkedInIcon, MailIcon } from './Icons';

import styles from './Contact.module.css';

export const Contact = () => (
  <section id='contact' className={styles.contact} aria-labelledby='contact-title'>
    <div className='container'>
      <div className={styles.card}>
        <h2 id='contact-title' className={styles.title}>
          {profile.contact.title}
        </h2>
        <p className={styles.text}>{profile.contact.description}</p>
        <div className={styles.actions}>
          <Button href={`mailto:${profile.email}`}>
            <MailIcon /> {profile.email}
          </Button>
          <Button href={profile.linkedin} variant='secondary' external>
            <LinkedInIcon size={16} /> Connect on LinkedIn
          </Button>
        </div>
      </div>
    </div>
  </section>
);
