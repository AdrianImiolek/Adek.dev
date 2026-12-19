import GreenButton from '@/componentsUi/GreenButton';
import DarkBlackButton from '@/componentsUi/DarkBlackButton';
import CodeCard from '@/app/components/ui/CodeCard';
import HeroTitle from '../components/ui/HeroTitle';
import HeroText from '../components/ui/HeroText';
import Section from '../components/ui/Section';
import SectionTitle from '../components/ui/SectionTitle';
import Text from '../components/ui/Text';
import type { Metadata } from 'next';
import Service1 from '@/assets/imgs/service1.webp';
import Service2 from '@/assets/imgs/service2.webp';
import Service3 from '@/assets/imgs/service3.webp';
import Card from '../components/ui/Card';
import { packagePrice } from '@/app/lib/prices';
import PriceCard from '../components/ui/PriceCard';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const contactCtaData = {
    textAccent: 'Porozmawiajmy',
    textPlain: 'o Twoim projekcie',
    text: 'Pierwsza konsultacja jest bezpłatna i do niczego nie zobowiązuje. Opowiedz mi o swojej firmie, a razem ustalimy, jakiej strony potrzebujesz.',
    button: { text: 'Umów bezpłatną konsultację', link: '/kontakt' },
  };

  const uslugi = [
    {
      id: 1,
      cardTitle: 'Tworzenie i projektowanie stron internetowych',
      cardImg: Service1,
      cardText:
        'Tworzę i projektuję strony internetowe od podstaw: od pomysłu i układu po gotową, responsywną witrynę dopasowaną do Twojej firmy.',
      cardBtnText: 'Dowiedz się więcej',
      cardBtnLink: '/uslugi',
      cardBtnClass: 'card-btn',
      project: false,
    },
    {
      id: 2,
      cardTitle: 'Optymalizacja i SEO',
      cardImg: Service2,
      cardText:
        'Dbam o podstawy SEO, strukturę treści i techniczne aspekty strony, aby ułatwić wyszukiwarkom jej zrozumienie.',
      cardBtnText: 'Dowiedz się więcej',
      cardBtnLink: '/uslugi',
      cardBtnClass: 'card-btn',
      project: false,
    },
    {
      id: 3,
      cardTitle: 'Rozwój i opieka nad stroną',
      cardImg: Service3,
      cardText:
        'Pomagam rozwijać istniejące strony, wprowadzać poprawki i aktualizacje oraz dopasowywać je do zmieniających się potrzeb.',
      cardBtnText: 'Dowiedz się więcej',
      cardBtnLink: '/uslugi',
      cardBtnClass: 'card-btn',
      project: false,
    },
  ];

  const cennik = [
    {
      id: 1,
      title: 'Basic',
      description: 'Prosta strona na dobry początek',
      price: packagePrice.basicPrice,
      perks: [
        'Strona typu one-page',
        'Responsywność na telefonach i komputerach',
        'Podstawowa optymalizacja SEO',
        'Sekcja kontaktowa',
        'Pomoc przy publikacji strony',
      ],
      recommended: false,
      buttonText: 'Zapytaj o wycenę',
      buttonLink: '/kontakt',
    },
    {
      id: 2,
      title: 'Standard',
      description: 'Więcej miejsca na Twoją ofertę',
      price: packagePrice.standardPrice,
      perks: [
        'Strona z kilkoma podstronami',
        'Wygląd dopasowany do charakteru marki',
        'Responsywność na telefonach i komputerach',
        'Podstawowa optymalizacja SEO',
        'Formularz kontaktowy',
        'Pomoc przy publikacji strony',
      ],
      recommended: true,
      buttonText: 'Zapytaj o wycenę',
      buttonLink: '/kontakt',
    },
    {
      id: 3,
      title: 'Premium',
      description: 'Rozwiązanie dopasowane do większych potrzeb',
      price: 'Wycena indywidualna',
      perks: [
        'Rozbudowana strona internetowa',
        'Indywidualny projekt wizualny',
        'Dodatkowe funkcjonalności według potrzeb',
        'Responsywność na różnych urządzeniach',
        'Podstawowa optymalizacja SEO',
        'Pomoc przy publikacji strony',
      ],
      recommended: false,
      buttonText: 'Omówmy projekt',
      buttonLink: '/kontakt',
    },
  ];

  return (
    <main id="main">
      <section className="hero md:pt-20 md:pb-20">
        <div className="hero-content wrapper grid grid-cols-1 lg:grid-cols-2 md:gap-10">
          <div className="flex flex-col">
            <HeroTitle
              textAccent="Więcej klientów"
              textPlain="dzięki stronie, która"
              textAccent2="pracuje za Ciebie"
            />
            <HeroText
              text=" Nie musisz znać się na technologii, żeby mieć profesjonalną stronę internetową. Pomogę
              Ci przełożyć pomysł na przejrzystą, nowoczesną witrynę, która pokaże Twoją ofertę i
              ułatwi klientom znalezienie najważniejszych informacji."
            />
            <div className="hero-buttons mt-auto flex pt-2 pb-2">
              <GreenButton
                link="/kontakt"
                className="hero-button"
                text="Umów się na konsultację"
                internal={true}
              />
              <DarkBlackButton
                className="hero-button-dark ml-5"
                link="/realizacje"
                text="Zobacz realizacje"
                internal={true}
              />
            </div>
          </div>
          <div className="hidden items-center justify-center pt-2 pb-2 lg:flex">
            <CodeCard />
          </div>
        </div>
      </section>
      <Section className="o-nas">
        <SectionTitle text1="O nas" text2="Twój Pomysł. Moje Zaangażowanie" />
        <Text
          text="Tworzę strony internetowe, które pomagają markom pokazać, kim są i co mają do zaoferowania.
              Lubię proces tworzenia od podstaw - od pierwszego pomysłu, przez projektowanie wyglądu, aż
              po dopracowanie detali i charakteru marki. Stawiam na indywidualne podejście, przemyślane
              rozwiązania i dobrą komunikację. Dziś stronę można stworzyć na wiele sposobów, również z
              pomocą AI, ale dobry efekt nadal wymaga pomysłu, czasu i uwagi. Ty znasz swój biznes - ja
              pomogę Ci przełożyć go na stronę internetową. A kto mi towarzyszy w codziennej pracy? Zrazik
              - mój koci wspólnik, który dba o to, żebym nie zapominał o przerwach i czasem odrywał wzrok
              od ekranu."
        />
      </Section>
      <Section className="uslugi">
        <SectionTitle text1="Usługi" text2="W czym mogę Ci pomóc?" />
        <Text
          text="Każda firma ma swoją historię, potrzeby i pomysł na rozwój. Pomagam przełożyć je na stronę
                internetową, która dobrze prezentuje Twoją ofertę i ułatwia klientom poznanie Twojej
                marki. Niezależnie od tego, czy zaczynasz od zera, czy chcesz ulepszyć istniejącą stronę,
                wspólnie znajdziemy rozwiązanie dopasowane do Ciebie."
        />
        <ul className="uslugi-cards-container grid grid-cols-1 gap-5 pt-5 md:grid-cols-2 md:pt-10 lg:grid-cols-3">
          {uslugi.map(
            ({
              id,
              cardTitle,
              cardImg,
              cardText,
              cardBtnText,
              cardBtnLink,
              cardBtnClass,
              project,
            }) => (
              <li key={id}>
                <Card
                  cardTitle={cardTitle}
                  cardImg={cardImg}
                  cardImgAlt=""
                  cardText={cardText}
                  cardBtnText={cardBtnText}
                  cardBtnLink={cardBtnLink}
                  cardBtnClass={cardBtnClass}
                  isProject={project}
                />
              </li>
            )
          )}
        </ul>
      </Section>
      <Section className="cennik">
        <SectionTitle text1="Cennik" text2="Nie kupujesz kota w worku - wiesz za co płacisz" />
        <Text
          text="        Każdy projekt jest inny, dlatego cena zależy od zakresu prac i Twoich potrzeb. Przed
              rozpoczęciem ustalamy, co ma znaleźć się na stronie, jakie funkcje będą potrzebne i jaki
              budżet mamy do dyspozycji. Otrzymujesz jasną wycenę i wiesz, za co płacisz - bez ukrytych
              kosztów i nieprzyjemnych niespodzianek."
        />
        <div className="priced-card-container">
          <div className="grid gap-x-6 gap-y-10 pt-5 md:grid-cols-2 md:pt-10 lg:grid-cols-3">
            {cennik.map(
              ({ id, title, description, price, perks, recommended, buttonText, buttonLink }) => (
                <PriceCard
                  key={id}
                  title={title}
                  description={description}
                  price={price}
                  perks={perks}
                  recommended={recommended}
                  buttonText={buttonText}
                  buttonLink={buttonLink}
                />
              )
            )}
          </div>
        </div>
      </Section>
      <Section className="bg-black-light">
        <div className="border-main/30 bg-black-dark mx-auto max-w-3xl rounded-3xl border p-8 text-center md:p-12">
          <SectionTitle text1={contactCtaData.textAccent} text2={contactCtaData.textPlain} />

          <div className="mx-auto mt-4 max-w-xl">
            <Text text={contactCtaData.text} />
          </div>

          <div className="mt-8 flex justify-center">
            <GreenButton
              text={contactCtaData.button.text}
              link={contactCtaData.button.link}
              internal={true}
            />
          </div>
        </div>
      </Section>
    </main>
  );
}
