import styles from './Footer.module.scss';

const iconSize = 16;

const linkedInIcon = (
  <svg xmlns='http://www.w3.org/2000/svg' width={iconSize} height={iconSize} viewBox='0 0 24 24'>
    <path d='M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z' />
  </svg>
);

const emailIcon = (
  <svg xmlns='http://www.w3.org/2000/svg' width={iconSize} height={iconSize} viewBox='0 0 24 24' style={{ top: '2px' }}>
    <path d='M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l10 8.104 10-8.104v11.817h-20z' />
  </svg>
);

export const Footer = () => {
  return (
    <footer className={`footer ${styles.footer}`}>
      <p className='content'>
        &#x00a9; 2020 — fjfdev
        <a className='ml-2' href='https://www.linkedin.com/in/fcojavierfernandezr' target='_blank' rel='noopener noreferrer'>
          {linkedInIcon}
        </a>
        <a className='ml-2' href='mailto:hi@fjfdev.com' target='_blank' rel='noopener noreferrer'>
          {emailIcon}
        </a>
      </p>
    </footer>
  );
};
