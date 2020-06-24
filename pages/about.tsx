import { MainLayout } from '../components/Layout';

const About = () => {
  return (
    <MainLayout>
      <h1 className='title'>About 👨🏻‍💻</h1>
      <p className='content spaced'>
        I am a <strong>software engineer</strong> with more than 5 years of experience in sofware development. My main activity has been focused on
        <strong>web development</strong> in their different areas. Since web development is growing so fast, I have enforced myself to been equiped
        with skills for jumping from one context to another and be ready for embracing changes when they come.
      </p>
      <p className='content spaced'>
        In this blog, I will write about topics that are interesting to me, so they might be interesting to someone else too. If you want to contact
        me, please feel free to drop me a line through email or linkedin (see footer links).
      </p>
    </MainLayout>
  );
};

export default About;
