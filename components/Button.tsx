import styles from './Button.module.css';

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  external?: boolean;
};

export const Button = ({ href, children, variant = 'primary', external = false }: Props) => (
  <a className={`${styles.button} ${styles[variant]}`} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
    {children}
  </a>
);
