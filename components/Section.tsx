import styles from './Section.module.css';

type Props = {
  id: string;
  label: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
};

// Two-column section: a small label on the left, the content on the right.
export const Section = ({ id, label, title, intro, children }: Props) => (
  <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
    <div className={`container ${styles.grid}`}>
      <p className={styles.label}>{label}</p>
      <div>
        <h2 id={`${id}-title`} className={styles.title}>
          {title}
        </h2>
        {intro && <p className={styles.intro}>{intro}</p>}
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  </section>
);
