import FAQ from '@/app/components/sections/FAQ';
import HeroSubPage from '@/app/components/sections/HeroSubPage';
import Section from '@/app/components/ui/Section';
import SectionTitle from '@/app/components/ui/SectionTitle';
import Services from '@/app/components/uslugi/Services';
import { faqData, heroData } from './data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cennik | Strony internetowe dla każdego',
  description: "Sprawdź, co dokładnie zawiera każdy pakiet: Basic, Standanrd i Premium. Jasne zasady i uczciwe ceny."
}

export default function Uslugi() {
  return (
    <main>
      <HeroSubPage
        textAccent={heroData.heroTitle.textAccent}
        textPlain={heroData.heroTitle.textPlain}
        textAccent2={heroData.heroTitle.textAccent2}
        text={heroData.heroText.text}
        heroImg={heroData.heroImg.img}
      />
      <Services />
      <Section className="faq-uslugi">
        <SectionTitle text1="FAQ" text2="Najczęściej zadawane pytania" />
        {faqData.map(({ id, faqQuestion, faqAnswer }) => (
          <FAQ key={id} question={faqQuestion} answer={faqAnswer} />
        ))}
      </Section>
    </main>
  );
}
