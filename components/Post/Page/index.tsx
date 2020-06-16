import { IPost } from '../Post.interface';
import PostHeader from './Header';

type Props = {
  postData: IPost;
};

const Post: React.FC<Props> = ({ postData }) => {
  const { title, content, coverImage, date } = postData;
  return (
    <article>
      <PostHeader title={title} date={title} image={coverImage} />
      <div>{date}</div>
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </article>
  );
};

export default Post;
