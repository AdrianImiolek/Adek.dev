import Click2Escape from '@/assets/imgs/C2E.webp';
import WillowAndOak from '@/assets/imgs/Willow&Oak.webp';
import Springfield from '@/assets/imgs/Springfield.webp';
import Kawusia from '@/assets/imgs/Kawusia.webp';
import PlantDatabase from '@/assets/imgs/PlantDatabase.webp';


import realizacjeImg from '@/assets/imgs/hero-realizacje.webp'

export const heroData = {
    heroTitle: {
      textAccent: 'Pomysły,',
      textPlain: 'które ',
      textAccent2: 'nabierają kształtu',
    },
    heroText: {
      text: 'Każda realizacja zaczyna się od pomysłu. Znajdziesz tutaj moje dotychczasowe prace, w których eksperymentuję z wyglądem, funkcjonalnością i różnymi rozwiązaniami. Zobacz, jak rozwijam swoje pomysły i zamieniam je w gotowe strony internetowe.',
    },
    heroImg: {
      img: realizacjeImg,
    },
  };

export const btnData = 'Więcej o projekcie';

export const projectData = [
    {
      id: 1,
      cardTitle: 'Click 2 Escape',
      cardImg: Click2Escape,
      cardImgAlt:
        'Strona główna Click2Escape: neonowe nocne miasto w stylu cyberpunk i hasło „Click to Escape" nad opisem gier point-and-click',
      cardText:
        'Prosty landing page, który reklamuję firmę C2E, która zajmuje się tworzeniem gier typu point-and-click.',
      cardBtnText: btnData,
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
      cardBtnText: btnData,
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
      cardBtnText: btnData,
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
      cardBtnText: btnData,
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
      cardBtnText: btnData,
      cardBtnLink: '/realizacje/plant-search',
      cardBtnClass: 'card-btn',
      commercial: false,
      project: true,
    },
  ];