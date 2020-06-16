import { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

const ListContainer: React.FC<Props> = ({ children }) => {
  const sizesClassNames = 'is-full-mobile is-half-tablet is-one-third-desktop';
  return <div className={`column mb-4 ${sizesClassNames}`}>{children}</div>;
};

export default ListContainer;
