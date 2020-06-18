import Link from 'next/link';
import DateFormater from '../../../DateFormater';
import MinuteCounter from '../../../MinuteCounter';

import styles from './Info.module.scss';

type Props = {
  slug: string;
  date: string;
  content: string;
  title: string;
};

export const Info: React.FC<Props> = ({ slug, date, content, title }) => {
  return (
    <div className={`px-5 py-5 ${styles.infoContainer}`}>
      <Link href='/posts/[slug]' as={`/posts/${slug}`}>
        <a>
          <h4 className={`title is-4 mb-3 ${styles.title}`}>{title}</h4>
        </a>
      </Link>
      <p className='subtitle is-7'>
        &#x1f4c5; <DateFormater dateString={date} /> - &#x23f3; <MinuteCounter textContent={content}></MinuteCounter>
      </p>
    </div>
  );
};
