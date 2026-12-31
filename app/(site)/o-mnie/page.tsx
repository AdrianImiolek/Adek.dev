import type { Metadata } from 'next';
import Image from 'next/image';
import HeroSubPage from '@/app/components/sections/HeroSubPage';
import Section from '@/app/components/ui/Section';
import SectionTitle from '@/app/components/ui/SectionTitle';
import Text from '@/app/components/ui/Text';
import TitleH3 from '@/app/components/ui/TitleH3';
import GreenButton from '@/componentsUi/GreenButton';
import JsonLd from '@/app/components/JsonLd';
import { personSchema } from '@/app/lib/schema';
import { heroData, aboutData, principles, techStack } from './data'

export const metadata: Metadata = {
  title: 'O mnie: Adrian Imiolek, tworzenie stron internetowych',
  description:
    'Adrian Imiolek, webdeveloper i twórca Adek.dev. Projektuję i buduję strony internetowe dla firm. Sprawdź, jak pracuję i jakich technologii używam.',
  alternates: { canonical: '/o-mnie' },
};

export default function OMniePage() {
  return (
    <main id="main">
      <JsonLd data={personSchema} />
      <HeroSubPage
        textAccent={heroData.heroTitle.textAccent}
        textPlain={heroData.heroTitle.textPlain}
        textAccent2={heroData.heroTitle.textAccent2}
        text={heroData.heroText.text}
        heroImg={heroData.heroImg.img}
      />

      <Section>
        <SectionTitle text1="O mnie" text2="Kim jestem i czym się zajmuję" />
        <div className="grid items-start gap-8 md:grid-cols-3">
          <Image
            src={aboutData.portrait}
            alt={aboutData.portraitAlt}
            sizes="(min-width: 768px) 33vw, 100vw"
            className="border-main/30 h-auto w-full rounded-2xl border object-cover"
          />
          <div className="md:col-span-2">
            {aboutData.paragraphs.map((paragraph) => (
              <Text key={paragraph} text={paragraph} />
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-black-light">
        <SectionTitle text1="Jak pracuję" text2="Trzy zasady współpracy" />
        <ul role="list" className="mt-4 grid gap-4 md:grid-cols-3">
          {principles.map(({ title, description }) => (
            <li key={title} className="border-main/20 bg-black-dark rounded-2xl border p-6">
              <TitleH3 text={title} />
              <Text text={description} />
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionTitle text1="Technologie" text2="Z czego korzystam" />
        <ul role="list" className="mt-4 flex flex-wrap gap-3">
          {techStack.map((tech) => (
            <li key={tech} className="border-main/30 bg-black-light rounded-full border px-4 py-2">
              {tech}
            </li>
          ))}
        </ul>
      </Section>

      <Section className="bg-black-light">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle text1="Porozmawiajmy" text2="Opowiedz mi o swoim projekcie" />
          <Text text="Pierwsza konsultacja jest bezpłatna i do niczego nie zobowiązuje." />
          <div className="flex justify-center pt-4">
            <GreenButton link="/kontakt" text="Umów bezpłatną konsultację" internal={true} />
          </div>
        </div>
      </Section>
    </main>
  );
}