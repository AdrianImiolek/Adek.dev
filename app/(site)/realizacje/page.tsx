import type { Metadata } from 'next';
import HeroSubPage from '@/app/components/sections/HeroSubPage';
import ProjectsSection from '@/app/components/sections/ProjectsSection';
import { heroData } from './data';

export const metadata: Metadata = {
  title: 'Realizacje',
  description:
    'Moje dotychczasowe projekty: strony internetowe i aplikacje stworzone od pomysłu po wdrożenie. Zobacz, jak pracuję.',
  alternates: { canonical: '/realizacje' },
};

export default function Realizacje() {
  return (
    <main id="main">
      <HeroSubPage
        textAccent={heroData.heroTitle.textAccent}
        textPlain={heroData.heroTitle.textPlain}
        textAccent2={heroData.heroTitle.textAccent2}
        text={heroData.heroText.text}
        heroImg={heroData.heroImg.img}
      />
      <ProjectsSection />
    </main>
  );
}
