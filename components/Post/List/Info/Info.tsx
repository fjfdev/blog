import DateFormater from '../../../DateFormater';
import MinuteCounter from '../../../MinuteCounter';

type Props = {
  date: string;
  content: string;
  title: string;
};

export const Info: React.FC<Props> = ({ date, content, title }) => {
  return (
    <div className={`px-5 py-5 has-background-white`}>
      <h4 className={`title is-4`}>{title}</h4>
      <p className='subtitle is-7 mt-1'>
        &#x1f4c5; <DateFormater dateString={date} /> - &#x23f3; <MinuteCounter textContent={content}></MinuteCounter>
      </p>
    </div>
  );
};
