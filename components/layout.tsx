// import Footer from './footer'
import Meta from './meta';
import Header from './header';

type Props = {
  children: React.ReactNode;
};

const Layout = ({ children }: Props) => {
  return (
    <>
      <Meta />

      <main>
        <Header />
        <div className='column is-8 is-offset-2 mt-5'>{children}</div>
      </main>

      {/* <Footer /> */}
    </>
  );
};

export default Layout;
