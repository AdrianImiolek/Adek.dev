import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import Service1 from '@/assets/imgs/service1.webp';
import Service2 from '@/assets/imgs/service2.webp';
import Service3 from '@/assets/imgs/service3.webp';
import Text from '../ui/Text';

export default function ServicesSection() {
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

  return (
    <Section className="uslugi">
      <SectionTitle text1="Usługi" text2="W czym mogę Ci pomóc?" />
      <Text
        text="Każda firma ma swoją historię, potrzeby i pomysł na rozwój. Pomagam przełożyć je na stronę
          internetową, która dobrze prezentuje Twoją ofertę i ułatwia klientom poznanie Twojej
          marki. Niezależnie od tego, czy zaczynasz od zera, czy chcesz ulepszyć istniejącą stronę,
          wspólnie znajdziemy rozwiązanie dopasowane do Ciebie."
      />
      <div className="uslugi-cards-container grid grid-cols-1 gap-5 pt-5 md:grid-cols-2 md:pt-10 lg:grid-cols-3">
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
            <Card
              key={id}
              cardTitle={cardTitle}
              cardImg={cardImg}
              cardImgAlt=""
              cardText={cardText}
              cardBtnText={cardBtnText}
              cardBtnLink={cardBtnLink}
              cardBtnClass={cardBtnClass}
              isProject={project}
            />
          )
        )}
      </div>
    </Section>
  );
}
