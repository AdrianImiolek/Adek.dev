import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import PriceCard from '../ui/PriceCard';
import Text from '../ui/Text';
import { packagePrice } from '@/app/lib/prices';


export default function PricesSection() {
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
    <Section className="cennik">
      <SectionTitle text1="Cennik" text2="Nie kupujesz kota w worku - wiesz za co płacisz" />
      <Text text="        Każdy projekt jest inny, dlatego cena zależy od zakresu prac i Twoich potrzeb. Przed
        rozpoczęciem ustalamy, co ma znaleźć się na stronie, jakie funkcje będą potrzebne i jaki
        budżet mamy do dyspozycji. Otrzymujesz jasną wycenę i wiesz, za co płacisz - bez ukrytych
        kosztów i nieprzyjemnych niespodzianek." />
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
  );
}
