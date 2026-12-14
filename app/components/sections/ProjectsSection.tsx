import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import Click2Escape from '@/assets/imgs/C2E.webp';
import WillowAndOak from '@/assets/imgs/Willow&Oak.webp';
import Springfield from '@/assets/imgs/Springfield.webp';
import Kawusia from '@/assets/imgs/Kawusia.webp';
import PlantDatabase from '@/assets/imgs/PlantDatabase.webp';
import Text from '../ui/Text';

export default function ProjectsSection() {

  const btn = 'Więcej o projekcie';
  const realizacje = [
    {
      id: 1,
      cardTitle: 'Click 2 Escape',
      cardImg: Click2Escape,
      cardImgAlt:
        'Strona główna Click2Escape: neonowe nocne miasto w stylu cyberpunk i hasło „Click to Escape" nad opisem gier point-and-click',
      cardText:
        'Prosty landing page, który reklamuję firmę C2E, która zajmuje się tworzeniem gier typu point-and-click.',
      cardBtnText: btn,
      cardBtnLink: '/realizacje/click-to-escape',
      cardBtnClass: 'card-btn',
      commercial: false,
            project: true,
    },
    {
      id: 2,
      cardTitle: 'Willow & Oak',
      cardImg: WillowAndOak,
      cardImgAlt:
        "Strona główna Willow & Oak: ciepłe i przytulnie udekorowane pomieszczenie z hasłem 'Rooted in Nature, Designed for Living'",
      cardText:
        'Projekt strony dla marki inspirowanej naturą, roślinami i naturalnym stylem życia, która zajmuje się dekorowaniem wnętrz. Minimalistyczny design nawiązujący do spokojnej, przyrodniczej estetyki.',
      cardBtnText: btn,
      cardBtnLink: '/realizacje/willow-and-oak',
      cardBtnClass: 'card-btn',
      commercial: false,
            project: true,
    },
    {
      id: 3,
      cardTitle: 'Springfield',
      cardImg: Springfield,
      cardImgAlt:
        'Strona główna Springfield: narzędzie do zarządzania projektami dla kreatywnych zespołów',
      cardText:
        'Strona reklamuje narzędzia do zarządzania projektami, stworzonego z myślą o kreatywnych zespołach i organizacji ich codziennej pracy.',
      cardBtnText: btn,
      cardBtnLink: '/realizacje/springfield',
      cardBtnClass: 'card-btn',
      commercial: false,
            project: true,
    },
    {
      id: 4,
      cardTitle: 'Kawusia',
      cardImg: Kawusia,
      cardImgAlt: 'Strona główna Kawusi: zdjęcie kawy i hasło „Od pierwszej kawy do stałego klienta”',
      cardText:
        'Strona internetowa kawiarni prezentująca ofertę lokalu, jego charakter i najważniejsze informacje dla osób planujących wizytę.',
      cardBtnText: btn,
      cardBtnLink: '/realizacje/kawusia',
      cardBtnClass: 'card-btn',
      commercial: false,
            project: true,
    },
    {
      id: 5,
      cardTitle: 'Plant Search',
      cardImg: PlantDatabase,
      cardImgAlt: 'Aplikacja Plant Search do wyszukiwania roślin i przeglądania informacji o nich',
      cardText:
        'Aplikacja do wyszukiwania roślin i przeglądania informacji o różnych gatunkach, ułatwiająca miłośnikom roślin poznawanie ich właściwości.',
      cardBtnText: btn,
      cardBtnLink: '/realizacje/plant-search',
      cardBtnClass: 'card-btn',
      commercial: false,
      project: true,
    },
  ];

  return (
    <Section className="realizacje">
      <SectionTitle text1="Realizacje" text2="Stworzone od serca dla Twoich potrzeb" />
      <Text text="Za każdą stroną stoi pomysł i cel, który chcę pomóc zrealizować. W tej sekcji znajdziesz moje dotychczasowe projekty - każdy z własnym charakterem i rozwiązaniami dopasowanymi do jego potrzeb. To tutaj najlepiej zobaczysz, jak pracuję i co mogę stworzyć."/>

      <div className="uslugi-cards-container grid grid-cols-1 gap-5 pt-5 md:grid-cols-2 md:pt-10 lg:grid-cols-3">
        {realizacje.map(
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
  );
}
