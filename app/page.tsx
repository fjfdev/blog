import { About } from '@/components/About';
import { Achievements } from '@/components/Achievements';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Process } from '@/components/Process';
import { Stack } from '@/components/Stack';
import { Value } from '@/components/Value';
import { profile } from '@/content/profile';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedin],
  knowsAbout: profile.stack.flatMap((group) => group.items.map((item) => item.name)),
};

export default function Home() {
  const hasAchievements = profile.achievements.length > 0;

  return (
    <>
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <a className='skip-link' href='#main'>
        Skip to content
      </a>
      <Header showAchievements={hasAchievements} />
      <main id='main'>
        <Hero />
        <About />
        <Value />
        <Stack />
        {hasAchievements && <Achievements />}
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
