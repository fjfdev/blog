import Link from 'next/link';
import { IPost } from '../../Post.interface';
import DateFormater from '../../../DateFormater';
import MinuteCounter from '../../../MinuteCounter';

import './style.scss';

type Props = {
  post: IPost;
};

const ListBody: React.FC<Props> = ({ post }) => {
  const { slug, date, content, title } = post;

  return (
    <>
      <Link href='/posts/[slug]' as={`/posts/${slug}`}>
        <a>
          <h5 className='title is-5 mt-3 mb-2'>{title}</h5>
        </a>
      </Link>
      <p className='subtitle is-7'>
        <DateFormater dateString={date} /> - <MinuteCounter textContent={content}></MinuteCounter>
      </p>
    </>
  );
};

export default ListBody;
