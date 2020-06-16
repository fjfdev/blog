const getMinutes = (textContent: string) => {
  const wordsPerMinute = 200;
  const noOfWords = textContent.split(/\s/g).length;
  const minutes = noOfWords / wordsPerMinute;
  return Math.ceil(minutes);
};

type Props = {
  textContent: string;
};

const MinuteCounter: React.FC<Props> = ({ textContent }) => {
  return <span>&#x23f3; {getMinutes(textContent)} min read</span>;
};

export default MinuteCounter;
