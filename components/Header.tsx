import { profile } from '@/content/profile';

import { Logo } from './Logo';

import styles from './Header.module.css';

type Props = { showAchievements: boolean };

export const Header = ({ showAchievements }: Props) => {
  const links = [
    { href: '#about', label: 'About' },
    { href: '#value', label: 'What I bring' },
    { href: '#expertise', label: 'Expertise' },
    { href: '#projects', label: 'Projects' },
    ...(showAchievements ? [{ href: '#achievements', label: 'Achievements' }] : []),
    { href: '#process', label: 'How I work' },
  ];

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href='#top' className={styles.brand} aria-label={`${profile.shortName} — back to top`}>
          <Logo />
        </a>
        <nav aria-label='Sections' className={styles.nav}>
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className={styles.cta} href='#contact'>
          Contact
        </a>
      </div>
    </header>
  );
};
