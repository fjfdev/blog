import PostTitle from '../Title';
import './header.scss';

interface Props {
  title: string;
  image: string;
  date: string;
}

const PostHeader: React.FC<Props> = ({ title, image, date }) => {
  return (
    <>
      <PostTitle title={title} />
      <figure className='image is-3by2'>
        <img title={title} src={image} />
      </figure>
      <div>{date}</div>
    </>
  );
};

export default PostHeader;
