import portrait from '@/assets/imgs/AdrianImiolek.jpg';
import heroImg from '@/assets/imgs/hero-wide.png'
export const heroData = {
  heroTitle: {
    textAccent: 'Adrian Imiołek,',
    textPlain: 'tworzę strony, które',
    textAccent2: 'pracują dla firm',
  },
  heroText: {
    text: 'Jestem webdeveloperem. Projektuję i buduję strony internetowe dla firm: od pierwszej rozmowy, przez wygląd i wykonanie, po publikację i dalszą opiekę.',
  },
  heroImg: { img: heroImg },
};

export const aboutData = {
  portrait,
  portraitAlt: 'Adrian Imiołek, twórca stron internetowych Adek.dev',
  paragraphs: [
    'Nazywam się Adrian Imiołek i prowadzę Adek.dev, czyli pracownię, w której tworzę strony internetowe dla małych i średnich firm.',
    'Lubię cały proces od podstaw: od pierwszego pomysłu, przez projekt wyglądu, po dopracowanie detali i charakteru marki. Stawiam na indywidualne podejście, przemyślane rozwiązania i dobrą komunikację.',
    // TODO: dopisz 1-2 zdania o sobie: skąd jesteś, od kiedy tworzysz strony, czego się uczyłeś.
    'Pochodzę ze stolicy Karkonoszy - Jeleniej Góry. Tworzenie stron internetowych zaczęło się u mnie od pasji, która z czasem przerodziła się w coś znacznie większego. Choć zajmuję się tym hobbystycznie, nie oznacz to, że podchodzę do swoich projektów bez zaangażowania, wręczp przeciwnie! Każda strona to dla mnie okazja do nauki, rozwijania umiejętności i tworzenia czegoś, z czego naprawdę mogę być dumny.',
    'A kto mi towarzyszy w codziennej pracy? Zrazik, mój koci wspólnik, który dba o to, żebym nie zapominał o przerwach.',
  ],
};

export const principles = [
  {
    title: 'Rozmowa przed kodem',
    description:
      'Najpierw poznaję Twoją firmę i cele. Dopiero potem ustalamy zakres, wygląd i cenę, żebyś od początku wiedział, za co płacisz.',
  },
  {
    title: 'Jasne zasady',
    description:
      'Konsultacja jest bezpłatna. Po ustaleniu kosztów biorę 50% na start, a resztę po zakończeniu projektu. Bez ukrytych opłat.',
  },
  {
    title: 'Strona, którą da się znaleźć',
    description:
      'Dbam o podstawy SEO, szybkość, dostępność i dobre działanie na telefonach, żeby klienci łatwo trafiali na Twoją stronę i z niej korzystali.',
  },
];

export const techStack = ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'SEO','HTML','CSS','Sass/SCSS','CSS modules','Bun.js','Node.js','JavaScript','Vite','Gulp','Taiga','Forgejo'];