import Link from 'next/link';
import { IPost } from '../Post.interface';

import { Image } from './Image';
import { Info } from './Info';
import { Container } from './Container';

import styles from './List.module.scss';

interface IPostList {
  posts: IPost[];
}

export const List: React.FC<IPostList> = ({ posts }) => {
  return (
    <div className='columns is-multiline'>
      {posts.map((post) => (
        <Link href='/posts/[slug]' as={`/posts/${post.slug}`} key={post.slug}>
          <div className={`column ${styles.column}`}>
            <Container>
              <Image coverImage={post.coverImage} title={post.title} />
              <Info date={post.date} content={post.content} title={post.title} />
            </Container>
          </div>
        </Link>
      ))}
    </div>
  );
};
