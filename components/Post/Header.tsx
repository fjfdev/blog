import styles from './Header.module.scss';
import DateFormater from '../DateFormater';
import MinuteCounter from '../MinuteCounter';

interface Props {
  title: string;
  image: string;
  date: string;
  content: string;
}

const PostHeader: React.FC<Props> = ({ title, image, date, content }) => {
  return (
    <div className={`postHeader ${styles.postHeader}`}>
      <h1 className='title mt-6 mb-6'>
        {title}
        <p className='subtitle is-6 mt-2'>
          <DateFormater dateString={date} /> - <MinuteCounter textContent={content}></MinuteCounter>
        </p>
      </h1>

      <figure className='image is-3by2'>
        <img title={title} src={image} />
      </figure>
    </div>
  );
};

export default PostHeader;
