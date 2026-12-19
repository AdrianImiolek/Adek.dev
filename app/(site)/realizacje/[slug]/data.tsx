import {
  Css3,
  Github,
  Html5,
  Javascript,
  MotionJs,
  Nodejs,
  ReactIcon,
  ReactRouter,
  TailwindCss,
  Vercel,
  ViteJs,
} from '@boxicons/react';

import type { StaticImageData } from 'next/image';
import c2eImg from '@/assets/imgs/C2E.webp';
import springfieldImg from '@/assets/imgs/Springfield.webp';
import kawusiaImg from '@/assets/imgs/Kawusia.webp';
import willowImg from '@/assets/imgs/Willow&Oak.webp';
import plantImg from '@/assets/imgs/PlantDatabase.webp';

export interface projects {
  slug: string;
  commercial: boolean;
  title: string;
  intro: string;
  goals: string[];
  bgImg: StaticImageData;

  concepts: {
    conceptTitle: string;
    conceptDescription: Array<string>;
    conceptPalette?: Array<string>;
  }[];
}

export const projects = [
  {
    slug: 'click-to-escape',
    commercial: false,
    title: 'C2E - Click To Escape',
    intro: 'Każde kliknięcie prowadzi do przygody',
    bgImg: c2eImg,
    // Założenia projektu:
    goals: [
      "C2E to zespół miłośników escape roomów, który tworzy gry typu point-and-click. Moim zadaniem było zaprojektowanie i wykonanie strony internetowej, która przedstawia studio, jego członków oraz debiutancką grę „Trace: Trinity's Code”.",
      'Od początku zależało mi na tym, aby strona oddwała klimat samej gry, miejską cyberpunkową atmosferę, tajemnicę i poczucie, że za każdym kliknięciem czeka coś nowego. Chciałem także, aby była prosta, szybka i czytelna na każdym urządzeniu',
      'Strona miałą jednocześnie budować wizerunek marki i pokazywać, że za projketem stoi realny, zaangażowany zespół. Dlatego sporo miejsca poświęciłem prezentacji ludzi, którzy tworzą grę.',
    ],
    // Koncepcja i projektowaniwa - pomysł na wygląd
    concepts: [
      {
        conceptTitle: 'Układ i kompozycja',
        conceptDescription: [
          'Stronę podzieliłem na cztery główne sekcje dostępne z nawigacji, strona główna, o nas, nasze gry oraz kontakt. Całość zaczyna się od hasła powitalnego z logotypem, a potem stoponiowo porwadzi użytkownika przez historię studia, zespół i prezentacjęgry.',
          'Sekcja o zespole składa się z kart członków z portretem, rolą w projekcie, krótkim opisem. Dzięki temu strona jest przejrzysta, a każda osoba ma w niej swoje miejsce.',
        ],
      },
      {
        conceptTitle: 'Elementy przyciągające uwagę',
        conceptDescription: [
          'Najmocniejszym akcentem są porterty członków zespołu, przerobione w stylu cyberpunk z różowo-niebieską neonową poświatą na ciemnym tle. Tworzą spójną całość i od razu nawiązujądo świata gry.',
          "W sekcji z grą pojawią się animowany obraz z wnętrza, które zdecydowanie lepiej niż sam opis pokazuje klimat „Trace: Trinity's Code”.",
        ],
      },
      {
        conceptTitle: 'Paleta kolorystyczna',
        conceptDescription: [
          'Paleta opiera się na jasnym białym tle przełamanym neonowym różem i błękitem. Taki zestaw kojarzy się z nocym miastem przyszłości i dobrze pasuje do historii o korporacjach, androidach i podziemnym ruchu oporu.',
        ],
        conceptPalette: ['#00b6e0', '#111111'],
      },
    ],

    technologies: [
      {
        name: 'HTML',
        icon: <Html5 className="m-2" removePadding fill="#e34f26" aria-hidden="true" />,
        text: 'Struktura strony i semantyczny podział na sekcje',
      },
      {
        name: 'CSS',
        icon: <Css3 className="m-2" removePadding fill="#1572b6" aria-hidden="true" />,
        text: 'Stylowanie elementów i tworzenie responsywnego układu',
      },
      {
        name: 'JavaScript',
        icon: <TailwindCss className="m-2" removePadding fill="#f7df1e" aria-hidden="true" />,
        text: 'Interakcje na stronie o bsługa nawigacji',
      },
      {
        name: 'GitHub Pages',
        icon: <Github className="m-2" removePadding fill="#ffffff" aria-hidden="true" />,
        text: 'Publikacja strony i hosting gotowego projektu',
      },
    ],
    features: [
      {
        descriptions: [
          'Przy tworzeniue Click To Escape zależało mi na tym, aby była szybka, przystępna i wygodna zarówno na komputerze, jak i na telefonie. Zadbałem o prostą nawigację, czytelne sekcje i układ, który dobrze wygląda na różnych rozdzielczościach.',
          'Strona zawiera prezentację studia i jego debiutanckiej gry oraz karty wszystkich członków zespołu.',
        ],
        contents: ['O nas', 'Zespół', 'Kontakt'],
      },
    ],
    finalEffects: [
      {
        descriptions: [
          'W ten oto sposób powstała strona, która łączy klimat cyberpunkowej gry z przejrzystym i nowoczesnym wyglądem. Udało mi się przełożyć charakter mmarki na spójną całość: od kolorystyki i stylizowanych portretów, przez układ sekcji, po sposób przedstawienia zespołu.',
          'Strona pozwala poznać studio i jego pierwszy projekt oraz łatwo się z nim skontaktować. Całość ma budować zainteresowanie grą i pokazywać, że za Click To Escape stoi zgrana ekipa z pasją do zagadek.',
        ],
        links: [
          {
            linkTitle: 'Zobacz gotową stronę na żywo',
            link: 'https://adrianimiolek.github.io/C2E-website/',
          },
          {
            linkTitle: 'Zobacz kod źródłowy na github',
            link: 'https://github.com/AdrianImiolek/C2E-website',
          },
        ],
      },
    ],
  },
  {
    slug: 'springfield',
    commercial: false,
    title: 'Springfield',
    intro: 'Era współpracy bez granic',
    bgImg: springfieldImg,
    goals: [
      'Springfield to koncepcja strony internetowej promującej nowoczesne narzędzie do zarządzania pracą i współpracą zespołową. Projekt powstał z myślą o kreatywnych zespołach i firmach, które szukają sposobów na lepszą organizację codziennych zadań.',
      'Głównym założeniem było stworzenie strony, która w przystępny sposób przedstawia ofertę produktu, jego najważniejsze możliwości oraz korzyści płynące z jego wykorzystania.',
      'Chciałem połączyć profesjonalny charakter strony biznesowej z bardziej przyjaznym i lekkim wyglądem. Zależało mi, aby nawet rozbudowana oferta była latwa do zrozumienia, a potencjalny klient mógł szybko znaleźć informacje, których szuka.',
    ],
    concepts: [
      {
        conceptTitle: 'Układ i kompozycja',
        conceptDescription: [
          'Stronę podzieliłem na kilka sekcji, które stopniowo przedstawiają ofertę Springfield. Na początku znajduje się sekcja powitalna z głównym hasłem i krótkim opisem produktu. Następnie użytkownik może zapoznać się z prezentowanymi funkcjami, możliwościami asystenta AI, dostępnymi planami cenowymi oraz opinami i odpowiedziami na najczęściej zadawane pytania.',
          'Zależało mi na zachowaniu przejrzystej struktury która, pozwala szybko zrozumieć, czym jest Springfield i co oferuje. Każda sekcja ma określony cel i prowadzi użytkownika do kolejnych informacji.',
        ],
      },
      {
        conceptTitle: 'Elementy przyciągające uwagę',
        conceptDescription: [
          'Charakterystycznym elementem projektu są faliste kształty wykorzystane w kartach prezentujących funkcje oraz planach cenowych. Przełamują one prostą kompozycję i sprawiają, że strona nie przypomina typowej, surowej witryny biznesowej.',
        ],
      },
      {
        conceptTitle: 'Paleta kolorystyczna',
        conceptDescription: [
          'Postawiłem na jasne tło i pastelową kolorystykę opartą na różu, zieleni i błękicie. Kolory pomagają wyróżnić poszczególne elementy strony, a jednocześnie nadają jej lekki i przyjazny charakter.',
        ],
        conceptPalette: ['#ef898b', '#518CA9', '#51A951'],
      },
    ],
    technologies: [
      {
        name: 'React',
        icon: <ReactIcon className="m-2" removePadding fill="#61DBFB" aria-hidden="true" />,
        text: 'Środowisko developerskie i budowanie aplikacji',
      },
      {
        name: 'Vite',
        icon: <ViteJs className="m-2" removePadding fill="#ffc31b" aria-hidden="true" />,
        text: 'Środowisko developerskie i budowanie aplikacji',
      },
      {
        name: 'Tailwind',
        icon: <TailwindCss className="m-2" removePadding fill="#00bcff" aria-hidden="true" />,
        text: 'Stylowanie elementów i tworzenie responsywnego układu',
      },
      {
        name: 'Motion',
        icon: <MotionJs className="m-2" removePadding fill="#ffffff" aria-hidden="true" />,
        text: 'Tworzenie animacji i efektów przejścia',
      },
      {
        name: 'Vercel',
        icon: <Vercel className="m-2" removePadding fill="#ffffff" aria-hidden="true" />,
        text: 'Publikacja strony i hosting gotowego projektu',
      },
    ],
    features: [
      {
        descriptions: [
          'Springfield to strona promocyjna, której zadaniem jest przedstawienie produktu, jego możliwości i korzyści dla potencalnych użytkowników.',
          'Strona zawiera sekcję powitalną, prezentację funkcjonalności, opis możliwości asystenta AI oraz porównanie trzech pl;anów cenowych. Całość uzupełniają opinie użytkowników i sekcja FAQ, która odpowiada na najczęściej pojawiające się pytania dotyczące produktu.',
          'Dzięki takiemu układowi odwiedzający mogą stopniowo poznać ofertę Springfield, zapoznać się z jej możliwościami i znaleźć informacje pomocne przy wyborze odpowiedniego planu.',
        ],
        contents: [
          'Sekcja powitnalna',
          'Sekcja zaufania',
          'Przegląd funkcjonalności',
          'Sekcja promująca Asystenta AI',
          'Cennik',
          'Opinie użytkowników',
          'Najczęściej zadawane pytania (FAQ)',
        ],
      },
    ],
    finalEffects: [
      {
        descriptions: [
          'W efekcie powstała nowoczesna strona promocyjna, która w przejrzysty i przystępny sposób przedstawia możliwości Springfield. Udało mi się połączyć minimalistyczny układ, pastelową kolorystyke i Charakterystyczne elementy graficzne, tworząc spójną identyfikację wizualną produktu.',
          'Strona pozwala zapoznać się z ofertą, poznać prezentowane funkcje, prównać dostępne plany cenowe i znaleźć odpowiedzi na najczęściej zadawane pytania. Całość miała być przede wszystkim czytelna, nowoczesna i zachęcająca do bliższego poznania produktu.',
        ],
        links: [
          {
            linkTitle: 'Zobacz gotową stronę na żywo',
            link: 'https://springfield-jade.vercel.app/',
          },
          {
            linkTitle: 'Zobacz kod źródłowy na github',
            link: 'https://github.com/AdrianImiolek/springfield',
          },
        ],
      },
    ],
  },
  {
    slug: 'kawusia',
    commercial: false,
    title: 'Kawusia',
    intro: 'Od pierwszej kawy do stałego klienta',
    bgImg: kawusiaImg,

    // Założenia projektu:
    goals: [
      'Chciałem stworzyć stronę internetową dla kawiarni z mojego rodzinnego miasta, nawet jeśli sama kawiarnia istnieje tylko w mojej wyobraźni. Tak powstała Kawusia.',
      'Od początku zależało mi na miejscu z luźną, koleżeńską atmosferą. Bez zbędnego nadęcia, wielkich deklaracji i przekonywania na każdym kroku, że serwujemy najlepszę kawę w mieście. Chciałem, żeby już sama strona oddawała ten klimat, dlatego postawiłem na swobodne tekst, odrobinę huimoru i bezpośrednią komunikację.',
      'Bo przecież kawę najlepiej pije się z dobrym ciachem, a jeszcze lepiej w miłym towarzystwie i właśnie taka miała być Kawusia - miejsce bez spiny, do którego po prostu chce się wpaść.',
    ],

    // Koncepcja i projektowaniwa - pomysł na wygląd
    concepts: [
      {
        conceptTitle: 'Układ i kompozycja',
        conceptDescription: [
          'Stronę podzieliłem na kilka wyraźnych sekcji, które stopniowo przedstawiają kawiarnię i jej ofertę. Na początku znajduje się duża sekcja powitalna ze zdjęciem kawy i najważniejszym hasłem. Dalej użytkownik może poznać historię lokalu, zobaczyć jak przygotowywana jest kawa, a następnie przejrzeć menu z napojami i deserami.',
          'Zastosowałem naprzemienne jasne i ciemne tła, aby oddzielić poszczególne części strony, aby zachować czytelność i uniknąć monotonności.',
        ],
      },
      {
        conceptTitle: 'Elementy przyciągające uwagę',
        conceptDescription: [
          'Największą rolę odgrywają zdjęcia, które prezentują kawę, desery i atmosferę lokalu. Zestawiłem je z wyrzaistymi nagłówkami, w których pomarańczowy kolor wyróżnia najważniejsze słowa. Podobny akcent pojawia się na przyciskach i cenach w menu, dzięki czemu poszczególne elementy są łatwiejsze do zauważenia.',
          'Nie chciałem jednak, żeby strona była przeładowana ozdobnikami. Zdjęcia i treści miały mówić same za siebie',
        ],
      },
      {
        conceptTitle: 'Paleta kolorystyczna',
        conceptDescription: [
          'W projekcie postawiłem na ciepłe, kawowe odcienie przełamane jasnym tłem i pomarańczowym akcentem. Ciemny brąz nadaje stronie przytulności, biel zapewnia kontrast i czytelność, a pomarańczowy dodaje energii.',
        ],
        conceptPalette: ['#d4753e', '#ffa069', '#221610', '#140e0b'],
      },
    ],

    technologies: [
      {
        name: 'React',
        icon: <ReactIcon className="m-2" removePadding fill="#61DBFB" aria-hidden="true" />,
        text: 'Środowisko developerskie i budowanie aplikacji',
      },
      {
        name: 'Vite',
        icon: <ViteJs className="m-2" removePadding fill="#ffc31b" aria-hidden="true" />,
        text: 'Środowisko developerskie i budowanie aplikacji',
      },
      {
        name: 'Tailwind',
        icon: <TailwindCss className="m-2" removePadding fill="#00bcff" aria-hidden="true" />,
        text: 'Stylowanie elementów i tworzenie responsywnego układu',
      },
      {
        name: 'Vercel',
        icon: <Vercel className="m-2" removePadding fill="#ffffff" aria-hidden="true" />,
        text: 'Publikacja strony i hosting gotowego projektu',
      },
    ],
    features: [
      {
        descriptions: [
          'Podczas tworzenia Kawusi zależało mi na tym, aby strona była nie tylko atrakcyjna wizualnie, ale również wygodna w codziennym użytkowaniu. Dlatego zadbałem o przejrzystą nawigację, łatwy dostęp do menu oraz czytelne przedstawienie najważniejszych informacji o kawiarni.',
          'Strona zawiera między innymi sekcję prezentującą lokal, karty z ofertą kaw i deserów, dane kontaktowe oraz mapę z lokalizacją. Dzięki temu odwiedzający mogą szybko sprawdzić, co znajduje się w menu, poznać charakter miejsca i zaplanować wizytę.',
        ],
        contents: ['Menu', 'Oferta', 'Kontakt', 'Lokalizacja', 'Historia kawiarni'],
      },
    ],
    finalEffects: [
      {
        descriptions: [
          'W efekcie powstała strona, która łączy przytulny charakter Kawusi z nowoczesnym i przejrzystym wyglądem. Udało mi się przełożyć założenia projektu na spójną całość, od kolorystki i zdjęć, przez układ poszczególnych sekcji, az po swobodny sposób komunikacji.',
          'Strona pozwala poznać kawiarnię, zapoznać się z ofertą i znaleźć najważniejsze informacje potrzebne do zaplanowania wizyty. Całość miała być przede wszystkim przyjazna, czytelna i zachęcająca do odwiedzin.',
        ],
        links: [
          {
            linkTitle: 'Zobacz gotową stronę na żywo',
            link: 'https://kawusia-website.vercel.app/',
          },
          {
            linkTitle: 'Zobacz kod źródłowy na github',
            link: 'https://github.com/AdrianImiolek/KawusiaWebsite',
          },
        ],
      },
    ],
  },
  {
    slug: 'willow-and-oak',
    commercial: false,
    title: 'Willow & Oak',
    intro: 'Zakorzenione w naturze, zaprojektowane do życia',
    bgImg: willowImg,

    // Założenia projektu:
    goals: [
      'Willow & Oak to koncepcyjna strona studia projektowania wnętrz, które tworzy ciepłe, zrównoważone przestrzenie. Chciałem pokazać, jak można zaprezentować usługi z natury bardzo wizualne i parte na relacji z klientem.',
      'Od początku zależało mi na spokojnym, eleganckim i ciepłym klimacie, który odzwierciedla to, jak projektanci opisują swoją pracę: organiczne formy, miękki minimalizm i ponadczasowe kolory. Strona miała dawać oddech i zapraszać do wejścia w świat marki',
      'Ważne było dla mnie także to, aby potencjalny klient szybko zrozumiał, kim są projektanci, jak wygląda współpraca i czego może się spodziewać. Dlaczego oprócz galerii realizacji dodałem opis etapów pracy oraz sekcję z najczęstszymi pytaniami.',
    ],

    // Koncepcja i projektowaniwa - pomysł na wygląd
    concepts: [
      {
        conceptTitle: 'Układ i kompozycja',
        conceptDescription: [
          'Stronę podzieliłem na wyraźne sekcje dostępne z nawigacji: o nas, nasze realizacje, jak pracujemy, inspiracje, FAQ i kontakt. Na początku znajduje się hasło powitalne, a potem użytkownik poznaje trójkę projektantów, ogląda prace i dowiaduje się, jak przebiega współpraca.',
          'Etapy pracy ułożyłem w numerowaną listę, dzięki czemu proces od pierwszej rozmowy po finalną aranżację jest łatwy do prześledzenia. Dla odpowiedzi na najczęstsze pytania przygotowałem rozwijaną sekcję FAQ, żeby treść nie przytłaczała użytkownika.',
        ],
      },
      {
        conceptTitle: 'Elementy przyciągające uwagę',
        conceptDescription: [
          'Największą rolę odgrywają zdjęcia wnętrz i portrety projektantów. Realizacje pokazuję w slajderze ze strzałkami, a inspiracje w osobnej galerii, dzięki czemu strona ma rytm i nie jest zbyt statyczna.',
          'Nie chciałem przeładowywać układu dodatkami. Przestrzeń, proste nagłówki i dobre zdjęcia miały stworzyć klimat same, tak jak w dobrze zaprojektowanym wnętrzu.',
        ],
      },
      {
        conceptTitle: 'Paleta kolorystyczna',
        conceptDescription: [
          'W projekcie postawiłem na naturalne, stonowane odcienie nawiązujące do drewna, lnu i zieleni. Ciepłe beże i brązy nadają stronie przytulności, jasne tła zapewniają czytelność, a ciemniejszy akcent porządkuje układ.',
        ],
        conceptPalette: ['#a67a59', '#4b3f35', '#6e846c'],
      },
    ],

    technologies: [
      {
        name: 'HTML',
        icon: <Html5 className="m-2" removePadding fill="#e34f26" aria-hidden="true" />,
        text: 'Struktura strony i semantyczny podział na sekcje',
      },
      {
        name: 'CSS',
        icon: <Css3 className="m-2" removePadding fill="#1572b6" aria-hidden="true" />,
        text: 'Stylowanie elementów i tworzenie responsywnego układu',
      },
      {
        name: 'JavaScript',
        icon: <Javascript className="m-2" removePadding fill="#f7df1e" aria-hidden="true" />,
        text: 'Slajder z realizacjami, rozwijane FAQ i obsługa nawigacji',
      },
      {
        name: 'GitHub Pages',
        icon: <Github className="m-2" removePadding fill="#ffffff" aria-hidden="true" />,
        text: 'Publikacja strony i hosting gotowego projektu',
      },
    ],
    features: [
      {
        descriptions: [
          'Przy tworzeniu Willow & Oak zależało mi na tym, aby strona była nie tylko piękna, ale też praktyczna. Zadbałem o przejrzystą nawigację, czytelny opis procesu współpracy i odpowiedzi na pytania, które klienci zadają najczęściej.',
          'Strona zawiera prezentację zespołu, slajder z realizacjami, pięć etapów pracy, galerię inspiracji, rozwijane FAQ oraz dane kontaktowe i odnośniki do mediów społecznościowych. Dzięki temu odwiedzający mogą poznać styl studia i łatwo się z nim skontaktować.',
        ],
        contents: ['O nas', 'Realizacje', 'Jak pracujemy', 'Inspiracje', 'FAQ', 'Kontakt'],
      },
    ],
    finalEffects: [
      {
        descriptions: [
          'W efekcie powstała strona, która łączy spokojny, naturalny charakter marki z nowoczesnym i przejrzystym wyglądem. Udało mi się przełożyć założenia projektu na spójną całość: od palety kolorów i zdjęć, przez układ sekcji, po ciepły ton komunikacji.',
          'Strona pozwala poznać studio, zobaczyć jego prace i zrozumieć, jak wygląda współpraca krok po kroku. Całość miała być przede wszystkim elegancka, czytelna i zachęcająca do pierwszej rozmowy.',
        ],
        links: [
          {
            linkTitle: 'Zobacz gotową stronę na żywo',
            link: 'https://adrianimiolek.github.io/Willow-and-Oak/',
          },
          {
            linkTitle: 'Zobacz kod źródłowy na github',
            link: 'https://github.com/AdrianImiolek/Willow-and-Oak',
          },
        ],
      },
    ],
  },
  {
    slug: 'plant-search',
    commercial: false,
    title: 'Plant Search',
    intro: 'Wyszukaj roślinę i poznaj ją od podszewki',
    bgImg: plantImg,

    // Założenia projektu:
    goals: [
      'Plant Search to aplikacja webowa, w której można wyszukiwać rośliny i przeglądać szczegółowe informacje na ich temat. Chciałem stworzyć projekt, który wychodzi poza statyczną stronę i pozwala mi zmierzyć się z prawdziwą architekturą fullstack.',
      'Od początku zależało mi na tym, aby aplikacja była prosta w obsłudze: wpisujesz nazwę, dostajesz wyniki i możesz zajrzeć w szczegóły. Za tą prostotą stoi własny backend, który komunikuje się z zewnętrznym źródłem danych o roślinach.',
      'Ważnym celem było też poprawne zabezpieczenie kluczy API. Dlatego zapytania do zewnętrznego serwisu nie wychodzą bezpośrednio z przeglądarki, tylko przechodzą przez serwer, który chroni poufne dane.',
    ],

    // Koncepcja i projektowanie - pomysł na wygląd
    concepts: [
      {
        conceptTitle: 'Układ i kompozycja',
        conceptDescription: [
          'Aplikację podzieliłem na osobne widoki, między którymi użytkownik porusza się bez przeładowywania strony. Pierwszy służy do wyszukiwania roślin, a kolejny do przeglądania informacji o wybranym gatunku.',
          'Postawiłem na prosty, czytelny układ, w którym wyszukiwarka i wyniki są na pierwszym planie, a nawigacja nie odciąga uwagi od treści.',
        ],
      },
      {
        conceptTitle: 'Elementy przyciągające uwagę',
        conceptDescription: [
          'Główną rolę odgrywają zdjęcia roślin i czytelne karty z wynikami wyszukiwania, dzięki którym łatwo porównać kilka gatunków i szybko wybrać ten, który nas interesuje.',
          'Nie chciałem przeładowywać interfejsu. Dane z zewnętrznego API miały być głównym bohaterem, a styl ma je tylko wyeksponować.',
        ],
      },
      {
        conceptTitle: 'Paleta kolorystyczna',
        conceptDescription: [
          'W projekcie postawiłem na naturalne odcienie zieleni, które od razu kojarzą się z roślinami i przyrodą. Jasne tła zapewniają czytelność, a ciemniejszy akcent porządkuje układ i wyróżnia ważne elementy.',
        ],
        conceptPalette: ['#00c950', '#99a1af'],
      },
    ],

    technologies: [
      {
        name: 'React',
        icon: <ReactIcon className="m-2" removePadding fill="#61DBFB" aria-hidden="true" />,
        text: 'Budowa interfejsu z wielokrotnego użytku komponentów',
      },
      {
        name: 'React Router',
        icon: <ReactRouter className="m-2" removePadding fill="#ffffff" aria-hidden="true" />,
        text: 'Nawigacja między widokami po stronie klienta',
      },
      {
        name: 'Vite',
        icon: <ViteJs className="m-2" removePadding fill="#ffc31b" aria-hidden="true" />,
        text: 'Środowisko developerskie i budowanie aplikacji',
      },
      {
        name: 'Tailwind',
        icon: <TailwindCss className="m-2" removePadding fill="#00bcff" aria-hidden="true" />,
        text: 'Stylowanie elementów i tworzenie responsywnego układu',
      },
      {
        name: 'Node.js',
        icon: <Nodejs className="m-2" removePadding fill="#5fa04e" aria-hidden="true" />,
        text: 'Własny backend pośredniczący w zapytaniach do zewnętrznego API',
      },
      {
        name: 'Vercel',
        icon: <Vercel className="m-2" removePadding fill="#ffffff" />,
        text: 'Publikacja aplikacji i hosting gotowego projektu',
      },
    ],
    features: [
      {
        descriptions: [
          'Podczas tworzenia Plant Search zależało mi na tym, aby aplikacja była nie tylko ciekawa technicznie, ale też wygodna w użyciu. Dlatego zadbałem o przejrzystą prezentację wyników i płynne przechodzenie między widokami.',
          'Aplikacja pobiera dane o roślinach z zewnętrznego serwisu za pośrednictwem własnego serwera. Dzięki temu klucze API pozostają ukryte w zmiennych środowiskowych, a użytkownik dostaje zawsze aktualne informacje.',
        ],
        contents: [
          'Wyszukiwarka roślin',
          'Szczegóły gatunku',
          'Własny backend',
          'Bezpieczne klucze API',
          'Nawigacja bez przeładowań',
        ],
      },
    ],
    finalEffects: [
      {
        descriptions: [
          'W efekcie powstała aplikacja, która łączy prosty, przyjazny interfejs z solidnym zapleczem technicznym. Udało mi się stworzyć kompletny projekt fullstack, w którym frontend i backend współpracują ze sobą, a dane z zewnętrznego API są bezpiecznie obsługiwane.',
        ],
        links: [
          {
            linkTitle: 'Zobacz gotową aplikację na żywo',
            link: 'https://plant-search.vercel.app/',
          },
          {
            linkTitle: 'Zobacz kod źródłowy na github',
            link: 'https://github.com/AdrianImiolek/Plant-Search',
          },
        ],
      },
    ],
  },
];
