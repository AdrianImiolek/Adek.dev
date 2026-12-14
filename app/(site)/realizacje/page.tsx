'use client'
import HeroSubPage from '@/app/components/sections/HeroSubPage';
import ProjectsSection from '@/app/components/sections/ProjectsSection';
import { heroData } from './data';


export default function Realizacje() {

  return (
    <main>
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
