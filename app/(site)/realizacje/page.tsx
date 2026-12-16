import type { Metadata } from 'next';
import HeroSubPage from '@/app/components/sections/HeroSubPage';
import { heroData,projectData } from './data';
import Click2Escape from '@/assets/imgs/C2E.webp';
import WillowAndOak from '@/assets/imgs/Willow&Oak.webp';
import Springfield from '@/assets/imgs/Springfield.webp';
import Kawusia from '@/assets/imgs/Kawusia.webp';
import PlantDatabase from '@/assets/imgs/PlantDatabase.webp';
import Text from '@/app/components/ui/Text';
import Section from '@/app/components/ui/Section';
import SectionTitle from '@/app/components/ui/SectionTitle';
import Card from '@/app/components/ui/Card';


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
       <Section className="realizacje">
            <SectionTitle text1="Realizacje" text2="Stworzone od serca dla Twoich potrzeb" />
            <Text text="Za każdą stroną stoi pomysł i cel, który chcę pomóc zrealizować. W tej sekcji znajdziesz moje dotychczasowe projekty - każdy z własnym charakterem i rozwiązaniami dopasowanymi do jego potrzeb. To tutaj najlepiej zobaczysz, jak pracuję i co mogę stworzyć."/>
      
            <div className="uslugi-cards-container grid grid-cols-1 gap-5 pt-5 md:grid-cols-2 md:pt-10 lg:grid-cols-3">
              {projectData.map(
                ({
                  id,
                  cardTitle,
                  cardImg,
                  cardImgAlt,
                  cardText,
                  cardBtnText,
                  cardBtnLink,
                  cardBtnClass,
                  commercial,
                  project,
                }) => (
                  <Card
                    key={id}
                    cardTitle={cardTitle}
                    cardImg={cardImg}
                    cardImgAlt={cardImgAlt}
                    cardText={cardText}
                    cardBtnText={cardBtnText}
                    cardBtnLink={cardBtnLink}
                    cardBtnClass={cardBtnClass}
                    isProject={project}
                    isCommercial={commercial}
                  />
                )
              )}
            </div>
          </Section>
    </main>
  );
}
