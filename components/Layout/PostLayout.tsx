import { Footer } from '../Footer';
import { Header } from '../Header';

import styles from './PostLayout.module.scss';

type Props = {
  children: React.ReactNode;
};

export const PostLayout = ({ children }: Props) => {
  const desktopSizes = 'is-6-desktop is-offset-3-desktop';
  const tabletSizes = 'is-8-tablet is-offset-2-tablet';
  const mobileSizes = 'is-10-mobile is-offset-1-mobile';

  return (
    <>
      <Header />
      <div className={`has-background-white`}>
        <main className={`column postColumn py-6 ${styles.postColumn} ${desktopSizes} ${tabletSizes} ${mobileSizes}`}>{children}</main>
      </div>

      <Footer />
    </>
  );
};
