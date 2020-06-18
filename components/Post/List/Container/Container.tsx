import { ReactNode } from 'react';

import styles from './Container.module.scss';

type Props = {
  children: ReactNode;
};

export const Container: React.FC<Props> = ({ children }) => {
  return <div className={`container ${styles.container}`}>{children}</div>;
};
