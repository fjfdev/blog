import Document, { Html, Head, Main, NextScript } from 'next/document';

export default class MyDocument extends Document {
  render() {
    return (
      <Html lang='en'>
        <Head>
          <script async src='https://www.googletagmanager.com/gtag/js?id=UA-172950071-1'></script>
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
  
              gtag('config', 'UA-172950071-1');`,
            }}
          ></script>
          <meta
            name='description'
            content='Tech blog. Here you can find useful articles about software engineering, specially focused on web development.'
          ></meta>
          <meta name='robots' content='index, follow'></meta>
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
