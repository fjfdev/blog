// import Footer from './footer'
import Meta from './meta';
import Header from './Header';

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

      <main>
        <Header />
        <div className={`column mt-5 ${desktopSizes} ${tabletSizes} ${mobileSizes}`}>{children}</div>
      </main>

      {/* <Footer /> */}
    </>
  );
};

export default Layout;
