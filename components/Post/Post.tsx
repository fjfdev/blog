import { useEffect } from 'react';
import Prism from 'prismjs';

import { IPost } from './Post.interface';
import Header from './Header';

import styles from './Post.module.scss';

type Props = {
  postData: IPost;
};

const Post: React.FC<Props> = ({ postData }) => {
  const { title, content, coverImage, date } = postData;

  useEffect(() => {
    Prism.highlightAll();
  }, []);

  return (
    <article className={`postArticle ${styles.postArticle}`}>
      <Header title={title} date={date} image={coverImage} content={content} />
      <div className={`content ${styles.content}`} dangerouslySetInnerHTML={{ __html: content }} />
    </article>
  );
};

export default Post;
