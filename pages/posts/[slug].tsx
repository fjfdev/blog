import Head from 'next/head';
import { GetStaticPaths, GetStaticProps } from 'next';

import { getAllPosts, getPostBySlug } from '../../lib/api';
import markdownToHtml from '../../lib/markdownToHtml';

import Layout from '../../components/Layout';
import Post from '../../components/Post/Page';

type Params = {
  params: {
    slug: string;
  };
};

const PostPage = ({ postData }) => {
  return (
    <Layout>
      <Head>
        <title>{postData.title}</title>
      </Head>
      <Post postData={postData}></Post>
    </Layout>
  );
};

export default PostPage;

export const getStaticProps: GetStaticProps = async ({ params }: Params) => {
  const post = getPostBySlug(params.slug, ['title', 'date', 'slug', 'content', 'coverImage']);
  const content = await markdownToHtml(post.content || '');

  return {
    props: {
      postData: {
        ...post,
        content,
      },
    },
  };
};

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = getAllPosts(['slug']);
  const paths = posts.map((post) => ({
    params: {
      slug: post.slug,
    },
  }));

  return {
    paths,
    fallback: false,
  };
};
