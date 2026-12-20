import FAQ from '@/app/components/sections/FAQ';
import HeroSubPage from '@/app/components/sections/HeroSubPage';
import Section from '@/app/components/ui/Section';
import SectionTitle from '@/app/components/ui/SectionTitle';
import Services from '@/app/components/sections/Services';
import { faqData, heroData } from './data';
import type { Metadata } from 'next';
import JsonLd from '@/app/components/JsonLd';
import { faqSchema } from '@/app/lib/schema';

export const metadata: Metadata = {
  title: 'Usługi',
  description:
    'Tworzenie stron internetowych od podstaw, modernizacja istniejących witryn i opieka nad stroną. Zobacz, w czym mogę pomóc Twojej firmie.',
  alternates: { canonical: '/uslugi' },
};

export default function Uslugi() {
  return (
    <main id="main">
      <JsonLd data={faqSchema(faqData)} />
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
