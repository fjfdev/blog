import Head from 'next/document';

import { getAllPosts } from '../lib/api';

import { MainLayout } from '../components/Layout';
import { List } from '../components/Post/List';
import { IPost } from '../components/Post/Post.interface';

export default function Home({ allPosts }) {
  return (
    <>
      <Head>
        <title>&#x1F4BB; fjfdev - Software engineer | Tech blog</title>
      </Head>
      <MainLayout>
        <h1 className='title'>Posts</h1>
        <List posts={allPosts}></List>
      </MainLayout>
    </>
  );
}

export const getStaticProps = async () => {
  const allPosts: IPost[] = getAllPosts(['title', 'date', 'slug', 'coverImage', 'excerpt', 'content']);
  return {
    props: { allPosts },
  };
};
