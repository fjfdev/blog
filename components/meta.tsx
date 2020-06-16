import Head from 'next/head';
import { ReactNode } from 'react';

type Props = {
  children?: ReactNode;
};

const Meta: React.FC<Props> = ({ children }) => {
  return <Head>{children}</Head>;
};

export default Meta;
