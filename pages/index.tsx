import Layout from '../components/Layout';
import { getAllPosts } from '../lib/api';
import PostList from '../components/Post/List';
import { IPost } from '../components/Post/Post.interface';

export default function Home({ allPosts }) {
  return (
    <Layout>
      <h1 className='title'>Posts</h1>
      <PostList posts={allPosts}></PostList>
    </Layout>
  );
}

export const getStaticProps = async () => {
  const allPosts: IPost[] = getAllPosts(['title', 'date', 'slug', 'coverImage', 'excerpt', 'content']);
  return {
    props: { allPosts },
  };
};
