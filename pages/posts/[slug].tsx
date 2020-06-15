import Head from 'next/head';

import { getAllPosts, getPostBySlug } from '../../lib/api';
import markdownToHtml from '../../lib/markdownToHtml';

import Layout from '../../components/Layout';

import PostHeader from '../../components/Post/Header';

type Params = {
  params: {
    slug: string;
  };
};

const Post = ({ postData }) => {
  return (
    <Layout>
      <Head>
        <title>{postData.title}</title>
      </Head>
      <article>
        <PostHeader title={postData.title} date={postData.title} image={postData.coverImage} />
        <div>{postData.date}</div>
        <div dangerouslySetInnerHTML={{ __html: postData.content }} />
      </article>
    </Layout>
  );
};

export default Post;

export async function getStaticProps({ params }: Params) {
  const post = getPostBySlug(params.slug, ['title', 'date', 'slug', 'author', 'content', 'ogImage', 'coverImage']);
  const content = await markdownToHtml(post.content || '');

  return {
    props: {
      postData: {
        ...post,
        content,
      },
    },
  };
}

export async function getStaticPaths() {
  const posts = getAllPosts(['slug']);
  const paths = posts.map((posts) => ({
    params: {
      slug: posts.slug,
    },
  }));
  return {
    paths,
    fallback: false,
  };
}
