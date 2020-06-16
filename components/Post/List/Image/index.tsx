import Link from 'next/link';

import { IPost } from '../../Post.interface';

import './style.scss';

type Props = {
  post: IPost;
};

const ListImage: React.FC<Props> = ({ post }) => {
  const { slug, coverImage, title } = post;

  return (
    <Link href='/posts/[slug]' as={`/posts/${slug}`}>
      <a>
        <figure className='image is-3by2'>
          {/* <img src='https://bulma.io/images/placeholders/1280x960.png' alt='Placeholder image' /> */}
          <img src={coverImage ? coverImage : 'https://bulma.io/images/placeholders/1280x960.png'} alt={title} />
        </figure>
      </a>
    </Link>
  );
};

export default ListImage;
