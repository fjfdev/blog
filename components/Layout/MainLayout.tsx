import { Footer } from '../Footer';
import { Header } from '../Header';

import styles from './MainLayout.module.scss';

type Props = {
  children: React.ReactNode;
};

export const MainLayout = ({ children }: Props) => {
  const desktopSizes = 'is-8-desktop is-offset-2-desktop';
  const tabletSizes = 'is-10-tablet is-offset-1-tablet';
  const mobileSizes = 'is-10-mobile is-offset-1-mobile';

  return (
    <>
      <Header />
      <main>
        <div className={`column mainColumn mt-5 ${styles.mainColumn} ${desktopSizes} ${tabletSizes} ${mobileSizes}`}>{children}</div>
      </main>
      <Footer />
    </>
  );
};
