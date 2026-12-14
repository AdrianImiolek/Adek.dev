import type { Metadata } from 'next';
import HeroSubPage from '@/app/components/sections/HeroSubPage';
import Section from '@/app/components/ui/Section';
import SectionTitle from '@/app/components/ui/SectionTitle';
import FAQ from '@/app/components/sections/FAQ';
import Text from '@/app/components/ui/Text';
import TitleH3 from '@/app/components/ui/TitleH3';
import { heroData, nextSteps, faqData } from './data';
import ContactForm from '@/app/components/ui/ContactForm';
import ContactSection from '@/app/components/sections/ContactSection';

export const metadata: Metadata = {
  title: 'Kontakt',
  description:
    'Napisz do mnie i umów bezpłatną konsultację. Odpowiadam zwykle w ciągu jednego dnia roboczego.',
};

export default function KontaktPage() {
  return (
    <main>
      <HeroSubPage
        textAccent={heroData.heroTitle.textAccent}
        textPlain={heroData.heroTitle.textPlain}
        textAccent2={heroData.heroTitle.textAccent2}
        text={heroData.heroText.text}
        heroImg={heroData.heroImg.img}
      />

      {/* Dane kontaktowe + formularz */}
      <ContactSection />

      {/* Co dalej */}
      <Section className="bg-black-light">
        <SectionTitle text1="Co dalej" text2="Jak to wygląda krok po kroku" />

        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {nextSteps.map(({ stepTitle, stepDescription }, index) => (
            <li key={stepTitle} className="border-main/20 bg-black-dark rounded-2xl border p-6">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-lime-300 font-bold text-black">
                {index + 1}
              </span>
              <TitleH3 text={stepTitle} />
              <Text text={stepDescription} />
            </li>
          ))}
        </ol>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionTitle text1="FAQ" text2="Najczęściej zadawane pytania" />
        {faqData.map(({ id, faqQuestion, faqAnswer }) => (
          <FAQ key={id} question={faqQuestion} answer={faqAnswer} />
        ))}
      </Section>
    </main>
  );
}
