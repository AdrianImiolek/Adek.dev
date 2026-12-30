import HeroSubPage from '@/app/components/sections/HeroSubPage';
import { heroData, faqData, packagesData, paymentData, processData } from './data';
import Section from '@/app/components/ui/Section';
import SectionTitle from '@/app/components/ui/SectionTitle';
import FAQ from '@/app/components/sections/FAQ';
import Text from '@/app/components/ui/Text';
import TitleH3 from '@/app/components/ui/TitleH3';
import type { Metadata } from 'next';
import Process from '@/app/components/ui/Process';
import JsonLd from '@/app/components/JsonLd';
import { faqSchema } from '@/app/lib/schema';

export const metadata: Metadata = {
  title: 'Cennik',
  description:
    'Sprawdź, co dokładnie zawiera każdy pakiet: Basic, Standard i Premium. Jasne zasady płatności i uczciwe ceny.',
  alternates: { canonical: '/cennik' },
};

export default function CennikPage() {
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

      <Section className="bg-black-dark">
        <SectionTitle text1="Zasady" text2="Jak wyglądają płatności" />

        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {paymentData.map(({ stepTitle, stepDescription }, index) => (
            <li key={stepTitle} className="border-main/20 bg-black-light rounded-2xl border p-6">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-main font-bold text-black">
                {index + 1}
              </span>
              <TitleH3 text={stepTitle} />
              <Text text={stepDescription} />
            </li>
          ))}
        </ol>
      </Section>

      <Section className="proces">
        <SectionTitle text1="Proces" text2="Od pomysłu do gotowej strony" />
        <Text
          text="Każdy projekt zaczyna się od rozmowy. Poznaję Twoje potrzeby, wspólnie ustalamy kierunek i
              krok po kroku przechodzimy do realizacji. Wiesz, na jakim etapie jesteśmy i co będzie dalej.
              Nie musisz mieć wszystkiego zaplanowanego od początku. Wspólnie ustalimy, czego
              potrzebujesz, uporządkujemy pomysły i przejdziemy przez kolejne etapy tworzenia strony."
        />

        <ol className="how-it-works grid grid-cols-1 gap-5 pt-5 md:grid-cols-2 md:gap-10 md:pt-10 lg:pt-20">
          {processData.map(({ id, title, text, colStart, rowStart }) => (
            <Process
              key={id}
              id={id}
              title={title}
              text={text}
              colStart={colStart}
              rowStart={rowStart}
            />
          ))}
        </ol>
      </Section>

      {packagesData.map(({ name, title, price, projectTime, descriptions, perks }, index) => {
        const reversed = index % 2 === 1;

        return (
          <Section key={name} className={reversed ? 'bg-black-light' : ''}>
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              {/* Opis pakietu */}
              <div
                className={`relative self-start lg:sticky lg:top-24 ${
                  reversed ? 'lg:order-2' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -left-2 text-[8rem] leading-none font-black text-transparent select-none [-webkit-text-stroke:1px_color-mix(in_srgb,var(--color-main)_25%,transparent)]"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="relative">
                  <SectionTitle text1={name} text2={title} />

                  <div className="mt-6 space-y-4">
                    {descriptions.map((description, index) => (
                      <Text key={index} text={description} />
                    ))}
                  </div>

                  {/* Cena i czas realizacji */}
                  <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-lime-900/40 pt-6">
                    <div>
                      <dt className="text-sm tracking-wide text-white/60 uppercase">Cena</dt>
                      <dd className="mt-1 text-2xl font-bold text-main">{price}</dd>
                    </div>
                    <div>
                      <dt className="text-sm tracking-wide text-white/60 uppercase">
                        Czas realizacji
                      </dt>
                      <dd className="mt-1 text-2xl font-bold">{projectTime}</dd>
                    </div>
                  </dl>
                </div>
              </div>

              {/* Korzyści */}
              <ul className="grid gap-4 sm:grid-cols-2">
                {perks.map(({ perkTitle, perkDescription }, index) => {
                  //Jęsli ilość perków jest nieparzysta to ostatni "rozlewa się" na 2 kolumny
                  const isLastOdd = perks.length % 2 === 1 && index === perks.length - 1;

                  return (
                    <li
                      key={index}
                      className={`group border-main/20 rounded-2xl border ${reversed ? 'bg-black-dark' : 'bg-black-light'} ${
                        isLastOdd ? 'sm:col-span-2' : ''
                      } hover:border-main/60 p-5 transition hover:-translate-y-1`}
                    >
                      <span
                        aria-hidden="true"
                        className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-main/10 text-main transition group-hover:bg-main group-hover:text-black"
                      >
                        ✓
                      </span>
                      <TitleH3 text={perkTitle} />
                      <Text text={perkDescription} />
                    </li>
                  );
                })}
              </ul>
            </div>
          </Section>
        );
      })}

      <Section className="faq-cennik">
        <SectionTitle text1="FAQ" text2="Najczęściej zadawane pytania" />
        {faqData.map(({ id, faqQuestion, faqAnswer }) => (
          <FAQ key={id} question={faqQuestion} answer={faqAnswer} />
        ))}
      </Section>
    </main>
  );
}
