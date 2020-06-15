interface Props {
  title: string;
}

const PostTitle: React.FC<Props> = ({ title }) => <h1 className='title'>{title}</h1>;

export default PostTitle;
