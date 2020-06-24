import { Footer } from '../Footer';
import { Header } from '../Header';

import styles from './MainLayout.module.scss';

type Props = {
  children: React.ReactNode;
  hasPost?: boolean;
};

export const MainLayout = ({ children, hasPost }: Props) => {
  const desktopSizes = 'is-8-desktop is-offset-2-desktop';
  const tabletSizes = 'is-10-tablet is-offset-1-tablet';
  const mobileSizes = 'is-10-mobile is-offset-1-mobile';
  const postBackground = hasPost ? 'has-background-white' : '';

  return (
    <>
      <Header />
      <div className={`${postBackground}`}>
        <main className={`column mainColumn py-6 ${styles.mainColumn} ${desktopSizes} ${tabletSizes} ${mobileSizes}`}>{children}</main>
      </div>

      <Footer />
    </>
  );
};
