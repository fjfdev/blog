type Props = {
  dateString: string;
};

const DateFormater: React.FC<Props> = ({ dateString }) => {
  const date = new Date(dateString);
  const parsed = date.toLocaleString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  return <time dateTime={parsed}>&#x1f4c5; {parsed}</time>;
};

export default DateFormater;
