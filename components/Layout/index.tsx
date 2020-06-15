import Footer from '../Footer';
import Meta from '../Meta';
import Header from '../Header';

import './style.scss';

type Props = {
  children: React.ReactNode;
};

const Layout = ({ children }: Props) => {
  const desktopSizes = 'is-8-desktop is-offset-2-desktop';
  const tabletSizes = 'is-10-tablet is-offset-1-tablet';
  const mobileSizes = 'is-10-mobile is-offset-1-mobile';

  return (
    <>
      <Meta />
      <Header />
      <main>
        <div className={`column main-column mt-5 ${desktopSizes} ${tabletSizes} ${mobileSizes}`}>{children}</div>
      </main>
      <Footer />
    </>
  );
};

export default Layout;
