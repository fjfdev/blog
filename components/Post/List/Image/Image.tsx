type Props = {
  coverImage: string;
  title: string;
};

export const Image: React.FC<Props> = ({ coverImage, title }) => {
  return (
    <figure className={`image is-16by9`}>
      <img src={coverImage ? coverImage : 'https://bulma.io/images/placeholders/1280x960.png'} alt={title} />
    </figure>
  );
};
