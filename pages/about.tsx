import { MainLayout } from '../components/Layout';

const About = () => {
  const titlesClassName = 'title is-4';
  const imagesClassName = 'mr-1';

  return (
    <MainLayout>
      <h3 className={`${titlesClassName}`}>👨🏻‍💻 About</h3>
      <p className='content spaced'>
        I am a <strong>software engineer</strong> with 6+ years of experience in sofware development. My main activity has been focused on
        <strong> web development</strong> in their different areas. Since web development is growing so fast, I have enforced myself to been equiped
        with skills for jumping from one context to another and be ready for embracing changes when they come.
      </p>
      <p className='content spaced'>
        I love building software with a devops mindset in a context of innovation, following best practices and taking care about technology.
      </p>
      <p className='content spaced'>
        In this blog, I will write about topics that are interesting to me, so they might be interesting to someone else too. If you want to contact
        me, please feel free to drop me a line through email or linkedin (see footer links).
      </p>

      <h3 className={`${titlesClassName}`}>Main tech skills</h3>
      <p className='content spaced'>
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/Javascript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=white&labelColor=000000'
        ></img>
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/Typescript-007ACC?style=for-the-badge&logo=typescript&logoColor=white&labelColor=000000'
        ></img>
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white&labelColor=000000'
        ></img>
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white&labelColor=000000'
        ></img>
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white&labelColor=000000'
        ></img>
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/CSS-F43059?style=for-the-badge&logo=css3&logoColor=white&labelColor=000000'
        ></img>
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white&labelColor=000000'
        ></img>
        <br />
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/eslint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white&labelColor=000000'
        ></img>
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=white&labelColor=000000'
        ></img>
        <br />
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white&labelColor=000000'
        ></img>
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white&labelColor=000000'
        ></img>
        <br />
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white&labelColor=000000'
        ></img>
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/PostgreSQL-336791?style=for-the-badge&logo=nginx&logoColor=white&labelColor=000000'
        ></img>
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=postgresql&logoColor=white&labelColor=000000'
        ></img>
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/Rancher-0075A8?style=for-the-badge&logo=rancher&logoColor=white&labelColor=000000'
        ></img>
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/AWS-ff9900?style=for-the-badge&logo=amazon-aws&logoColor=white&labelColor=000000'
        ></img>
      </p>

      <h3 className={`${titlesClassName}`}>Contact me</h3>
      <p className='content spaced'>
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/info@fjfdev.com-82BC23?style=for-the-badge&logo=mail.ru&logoColor=white&labelColor=000000'
        />
        <img
          className={`${imagesClassName}`}
          src='https://img.shields.io/badge/Linkedin-0077B5?style=for-the-badge&logo=linkedin&logoColor=white&labelColor=000000'
        ></img>
      </p>
    </MainLayout>
  );
};

export default About;
