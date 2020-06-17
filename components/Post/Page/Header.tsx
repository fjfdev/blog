import PostTitle from '../Title';
import styles from './Header.module.scss';

interface Props {
  title: string;
  image: string;
  date: string;
}

const PostHeader: React.FC<Props> = ({ title, image, date }) => {
  return (
    <div className={`postHeader ${styles.postHeader}`}>
      <PostTitle title={title} />
      <figure className='image is-3by2'>
        <img title={title} src={image} />
      </figure>
      <div>{date}</div>
    </div>
  );
};

export default PostHeader;
