import { IPost } from '../Post.interface';
import { Image } from './Image/Image';
import { Info } from './Info/Info';

import { Container } from './Container';

interface IPostList {
  posts: IPost[];
}

export const List: React.FC<IPostList> = ({ posts }) => {
  return (
    <div className='columns is-multiline'>
      {posts.map((post) => (
        <Container key={post.slug}>
          <Image post={post} />
          <Info post={post} />
        </Container>
      ))}
    </div>
  );
};
