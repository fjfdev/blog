import { profile } from '@/content/profile';

import { LinkedInIcon, MailIcon } from './Icons';
import { Logo } from './Logo';

import styles from './Footer.module.css';

export const Footer = () => (
  <footer className={styles.footer}>
    <div className={`container ${styles.inner}`}>
      <Logo />
      <p className={styles.copy}>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <div className={styles.links}>
        <a href={`mailto:${profile.email}`} aria-label='Email'>
          <MailIcon />
        </a>
        <a href={profile.linkedin} target='_blank' rel='noopener noreferrer' aria-label='LinkedIn'>
          <LinkedInIcon />
        </a>
      </div>
    </div>
  </footer>
);
