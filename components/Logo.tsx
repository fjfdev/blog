import styles from './Logo.module.css';

// The concentric-circles mark from the original fjfdev logo, redrawn as SVG.
export const Logo = () => (
  <span className={styles.logo}>
    <svg className={styles.mark} viewBox='0 0 40 40' aria-hidden='true'>
      <circle cx='20' cy='20' r='17.5' fill='none' stroke='currentColor' strokeWidth='3.2' />
      <circle cx='20' cy='20' r='10.5' fill='none' stroke='currentColor' strokeWidth='3.2' />
      <circle cx='20' cy='20' r='2.6' fill='currentColor' />
    </svg>
    <span className={styles.word}>fjfdev</span>
  </span>
);
