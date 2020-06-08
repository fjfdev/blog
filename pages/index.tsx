import Layout from '../components/layout';

export default function Home() {
  return (
    <Layout>
      <h1 className='title'>Posts</h1>
    </Layout>
  );
}

// export async function getStaticProps() {
//   const allPostsData = getSortedPostsData();
//   return {
//     props: {
//       allPostsData,
//     },
//   };
// }
