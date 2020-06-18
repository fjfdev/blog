import { IPost } from './Post.interface';
import Header from './Header';

type Props = {
  postData: IPost;
};

const Post: React.FC<Props> = ({ postData }) => {
  const { title, content, coverImage, date } = postData;
  return (
    <article>
      <Header title={title} date={date} image={coverImage} content={content} />
      <div>{date}</div>
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </article>
  );
};

export default Post;
