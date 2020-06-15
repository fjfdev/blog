import { useRouter } from 'next/router';
import { IPost } from '../Post.interface';

interface IPostList {
  posts: IPost[];
}

const PostList: React.FC<IPostList> = ({ posts }) => {
  const router = useRouter();

  const onClick = (postSlug: string) => {
    router.push(`/posts/${postSlug}`);
  };

  return (
    <div className='columns is-multiline pointer'>
      {posts.map((post) => (
        <div key={post.slug} className='column is-full-mobile is-half-tablet is-one-third-desktop' onClick={() => onClick(post.slug)}>
          <div>
            <figure className='image is-3by2'>
              {/* <img src='https://bulma.io/images/placeholders/1280x960.png' alt='Placeholder image' /> */}
              <img src={post.coverImage ? post.coverImage : 'https://bulma.io/images/placeholders/1280x960.png'} alt={post.title} />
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
