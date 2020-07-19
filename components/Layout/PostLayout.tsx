import { Footer } from '../Footer';
import { Header } from '../Header';

import styles from './PostLayout.module.scss';

type Props = {
  children: React.ReactNode;
};

export const PostLayout = ({ children }: Props) => {
  const wideScreenSizes = '';
  const desktopSizes = 'is-6-desktop is-offset-3-desktop';
  const tabletSizes = 'is-10-tablet is-offset-1-tablet';
  const mobileSizes = 'is-12-mobile';

  return (
    <>
      <Header />
      <div className={`has-background-white`}>
        <main className={`column postColumn py-6 ${styles.postColumn} ${desktopSizes} ${tabletSizes} ${mobileSizes} ${wideScreenSizes}`}>
          {children}
        </main>
      </div>

      <Footer />
    </>
  );
};
