import { IPost } from '../Post.interface';
import ListImage from './Image';
import ListBody from './Body';

import ListContainer from './Container';

interface IPostList {
  posts: IPost[];
}

const PostList: React.FC<IPostList> = ({ posts }) => {
  return (
    <div className='columns is-multiline'>
      {posts.map((post) => (
        <ListContainer key={post.slug}>
          <ListImage post={post} />
          <ListBody post={post} />
        </ListContainer>
      ))}
    </div>
  );
};

export default PostList;
