import { IPost } from '../Post.interface';

interface IPostList {
  posts: IPost[];
}

const PostList: React.FC<IPostList> = ({ posts }) => {
  console.log(posts);
  return (
    <div className='columns is-multiline'>
      {posts.map((post) => (
        <div className='column is-full-mobile is-half-tablet is-one-third-desktop'>
          <div>
            <figure className='image is-4by3'>
              <img src='https://bulma.io/images/placeholders/1280x960.png' alt='Placeholder image' />
            </figure>
          </div>
          <div>
            <p className='title is-4'>{post.title}</p>
            <p className='is-small'>{post.date}</p>
            <p className='is-small'>3 min</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PostList;
