import { packagePrice } from "@/app/lib/prices";
import cennikImg from '@/assets/imgs/cennik.png'

export const heroData = {
  heroTitle: {
    textAccent: 'Jasne',
    textPlain: 'zasady i',
    textAccent2: 'uczciwe ceny',
  },
  heroText: {
    text: 'Każda firma ma inne potrzeby, dlatego wycena zawsze zależy od zakresu projektu. Poniżej znajdziesz orientacyjne pakiety, które pokazują, czego możesz się spodziewać. Bez ukrytych kosztów i bez niespodzianek, a koszt ustalamy z góry, zanim zaczniemy pracę.',
  },
  heroImg: {
    img: cennikImg,
  },
};

export const processData = [
  {
    id: 1,
    title: 'Pierwsza rozmowa',
    text: 'Poznaję Twoją firmę, pomysł i potrzeby. Rozmawiamy o celu strony, odbiorcach, charakterze marki i tym, co chcesz dzięki niej osiągnąć. Nie musisz mieć gotowego planu - pomogę Ci uporządkować pomysły i określić, od czego warto zacząć.',
    colStart: 'md:col-start-1 ',
    rowStart: 'md:row-start-1',
  },
  {
    id: 2,
    title: 'Plan i wycena',
    text: 'Ustalamy zakres prac, potrzebne funkcje i wygląd strony. Omawiamy strukturę podstron, materiały oraz rozwiązania, które najlepiej sprawdzą się w Twoim przypadku. Na tej podstawie przygotowuję plan działania i wycenę, dzięki czemu od początku wiesz, czego możesz się spodziewać.',
    colStart: 'md:col-start-2 ',
    rowStart: 'md:row-start-2',
  },
  {
    id: 3,
    title: 'Projektowanie i tworzenie',
    text: 'Przechodzę do projektowania i budowania Twojej strony. Dobieram układ, kolorystykę, typografię i rozwiązania dopasowane do charakteru Twojej marki. Na bieżąco pokazuję Ci efekty pracy, zbieram uwagi i wspólnie dopracowujemy wygląd oraz funkcjonalności.',
    colStart: 'md:col-start-1 ',
    rowStart: 'md:row-start-3',
  },
  {
    id: 4,
    title: 'Testy i poprawki',
    text: 'Kiedy strona jest gotowa, dokładnie sprawdzam jej działanie. Testuję wyświetlanie na różnych urządzeniach, działanie formularzy, linków i najważniejszych funkcjonalności. Wprowadzam ustalone poprawki, aby przed publikacją wszystko było gotowe do działania.',
    colStart: 'md:col-start-2 ',
    rowStart: 'md:row-start-4',
  },
  {
    id: 5,
    title: 'Publikacja strony',
    text: 'Po Twojej akceptacji przygotowuję stronę do uruchomienia i publikuję ją pod ustalonym adresem. Pomagam w kwestiach związanych z domeną i hostingiem, a następnie sprawdzam, czy witryna działa poprawnie już po publikacji.',
    colStart: 'md:col-start-1 ',
    rowStart: 'md:row-start-5',
  },
  {
    id: 6,
    title: 'Co dalej?',
    text: 'Publikacja strony to nie musi być koniec naszej współpracy. Jeśli będziesz potrzebować zmian, aktualizacji lub nowych funkcjonalności, możemy wspólnie zaplanować dalszy rozwój witryny. Możesz również liczyć na pomoc w kwestiach związanych z jej utrzymaniem.',
    colStart: 'md:col-start-2 ',
    rowStart: 'md:row-start-6',
  },
];

export const paymentData = [
  {
    stepTitle: 'Bezpłatna konsultacja',
    stepDescription:
      'Opowiadasz mi o swojej firmie i potrzebach, a ja doradzam, jaka strona będzie dla Ciebie najlepsza. Ta rozmowa nic nie kosztuje i do niczego nie zobowiązuje.',
  },
  {
    stepTitle: '50% na rozpoczęcie',
    stepDescription:
      'Gdy ustalimy zakres i koszt projektu, biorę połowę kwoty z góry. Dopiero wtedy zaczynam prace nad Twoją stroną.',
  },
  {
    stepTitle: '50% po zakończeniu',
    stepDescription:
      'Pozostałą część płacisz po ukończeniu projektu, kiedy strona jest gotowa i sprawdzona.',
  },
];

export const packagesData = [
  {
    name: 'Basic',
    title: 'Prosta strona na dobry początek',
    price: `Od ${packagePrice.basicPrice}`,
    projectTime: '1 tydzień',
    descriptions: [
      'Dla jednoosobowych działalności, początkujących firm i lokalnych usługodawców, którzy potrzebują wizytówki w sieci: prostej, czytelnej i gotowej w krótkim czasie.',
      'Jedna dobrze zaprojektowana strona, na której odwiedzający szybko dowiedzą się, czym się zajmujesz, co oferujesz i jak się z Tobą skontaktować.',
    ],
    perks: [
      {
        perkTitle: 'Strona typu one-page',
        perkDescription:
          'Wszystkie najważniejsze informacje na jednej stronie, podzielone na przejrzyste sekcje: o firmie, oferta, kontakt. Odwiedzający przewija stronę w dół i nie musi niczego szukać.',
      },
      {
        perkTitle: 'Responsywność na telefonach i komputerach',
        perkDescription:
          'Strona dopasowuje się do ekranu telefonu, tabletu i komputera, tak aby wszystko było czytelne i wygodne w obsłudze na każdym urządzeniu.',
      },
      {
        perkTitle: 'Podstawowa optymalizacja SEO',
        perkDescription:
          'Poprawna struktura nagłówków, tytuł i opis strony oraz szybkie ładowanie, aby wyszukiwarki łatwiej zrozumiały, o czym jest Twoja strona.',
      },
      {
        perkTitle: 'Sekcja kontaktowa',
        perkDescription:
          'Telefon, adres e-mail, godziny działania i odnośniki do mediów społecznościowych w jednym miejscu, tak aby klient mógł się z Tobą szybko skontaktować.',
      },
      {
        perkTitle: 'Pomoc przy publikacji strony',
        perkDescription:
          'Pomagam w wyborze hostingu i domeny, w ich konfiguracji oraz w opublikowaniu gotowej strony, tak aby działała pod Twoim adresem.',
      },
    ],
  },
  {
    name: 'Standard',
    title: 'Więcej miejsca na Twoją ofertę',
    price: `Od ${packagePrice.standardPrice}`,
    projectTime: '1-2 tygodnie',
    descriptions: [
      'Dla firm, które mają więcej do pokazania: kilka usług, rozbudowaną ofertę albo potrzebę przedstawienia marki w bardziej dopracowany sposób.',
      'Strona z kilkoma podstronami, wyglądem dopasowanym do charakteru Twojej marki i formularzem, przez który klienci mogą się z Tobą skontaktować jednym kliknięciem.',
    ],
    perks: [
      {
        perkTitle: 'Strona z kilkoma podstronami',
        perkDescription:
          'Osobne miejsce na ofertę, informacje o firmie, kontakt i inne ważne treści. Dzięki temu każdy temat ma swoją przestrzeń, a strona pozostaje przejrzysta.',
      },
      {
        perkTitle: 'Wygląd dopasowany do charakteru marki',
        perkDescription:
          'Kolory, typografia i układ dobrane do Twojej branży i stylu komunikacji, aby strona była spójna z tym, jak postrzegają Cię klienci.',
      },
      {
        perkTitle: 'Responsywność na telefonach i komputerach',
        perkDescription:
          'Każda podstrona jest dopracowana pod kątem różnych rozmiarów ekranu, tak aby całość była wygodna w użyciu na każdym urządzeniu.',
      },
      {
        perkTitle: 'Podstawowa optymalizacja SEO',
        perkDescription:
          'Przemyślana struktura podstron, tytuły i opisy oraz szybkie działanie, aby Twoja firma miała większe szanse na wyższe pozycje w wynikach wyszukiwania.',
      },
      {
        perkTitle: 'Formularz kontaktowy',
        perkDescription:
          'Klienci mogą wysłać wiadomość bezpośrednio ze strony, bez otwierania poczty. Zapytania trafiają prosto na Twój adres e-mail.',
      },
      {
        perkTitle: 'Pomoc przy publikacji strony',
        perkDescription:
          'Wsparcie w wyborze domeny i hostingu, konfiguracji oraz opublikowaniu gotowej strony.',
      },
    ],
  },
  {
    name: 'Premium',
    title: 'Rozwiązanie dopasowane do większych potrzeb',
    price: 'Wycena indywidualna',
    projectTime: 'Zależy od zakresu prac',
    descriptions: [
      'Dla firm o większych wymaganiach, które potrzebują czegoś więcej niż standardowej strony: unikalnego wyglądu, dodatkowych funkcji lub nietypowego rozwiązania.',
      'Projekt tworzony od podstaw pod Twoją firmę. Wspólnie ustalamy zakres, wygląd i funkcjonalności, a na końcu dostajesz stronę, która dokładnie odpowiada Twoim potrzebom.',
    ],
    perks: [
      {
        perkTitle: 'Rozbudowana strona internetowa',
        perkDescription:
          'Większa liczba podstron i bardziej rozbudowana struktura, dopasowana do skali Twojej działalności i ilości treści.',
      },
      {
        perkTitle: 'Indywidualny projekt wizualny',
        perkDescription:
          'Unikalny wygląd zaprojektowany specjalnie dla Twojej marki, a nie oparty na gotowym schemacie. Wyróżnia Cię na tle konkurencji.',
      },
      {
        perkTitle: 'Dodatkowe funkcjonalności według potrzeb',
        perkDescription:
          'Rozwiązania ustalane wspólnie, np. rezerwacje, galerie, wyszukiwarki, integracje z zewnętrznymi narzędziami czy inne elementy dopasowane do Twojego biznesu.',
      },
      {
        perkTitle: 'Responsywność na różnych urządzeniach',
        perkDescription:
          'Strona jest testowana i dopracowywana pod kątem wielu urządzeń i rozdzielczości, aby działała tak samo dobrze wszędzie.',
      },
      {
        perkTitle: 'Podstawowa optymalizacja SEO',
        perkDescription:
          'Solidne podstawy pod widoczność w wyszukiwarkach: poprawna struktura, opisy, nagłówki i wydajność.',
      },
      {
        perkTitle: 'Pomoc przy publikacji strony',
        perkDescription:
          'Wsparcie przy konfiguracji domeny i hostingu oraz przy publikacji gotowego projektu.',
      },
    ],
  },
];

export const faqData = [
  {
    id: 1,
    faqQuestion: 'Skąd bierze się różnica w cenie między pakietami?',
    faqAnswer:
      'Różnica wynika z zakresu pracy: liczby podstron, stopnia dopasowania wyglądu do Twojej marki oraz dodatkowych funkcjonalności. Im więcej indywidualnych elementów, tym więcej czasu wymaga projekt. Dzięki temu płacisz tylko za to, czego faktycznie potrzebujesz.',
  },
  {
    id: 2,
    faqQuestion: 'Czy cena „od” oznacza, że mogę zapłacić więcej?',
    faqAnswer:
      'Cena „od” to punkt wyjścia dla standardowego zakresu pakietu. Dokładną kwotę ustalamy przed rozpoczęciem prac, na podstawie Twoich potrzeb, dzięki czemu od początku wiesz, ile będzie kosztować realizacja i co dokładnie obejmuje.',
  },
  {
    id: 3,
    faqQuestion: 'Który pakiet wybrać, jeśli nie jestem pewien?',
    faqAnswer:
      'Napisz do mnie i opowiedz w kilku zdaniach o swojej firmie i tym, co chcesz osiągnąć. Pomogę dobrać pakiet, który będzie wystarczający, bez płacenia za rzeczy, z których nie skorzystasz.',
  },
  {
    id: 4,
    faqQuestion: 'Czy mogę później rozbudować swoją stronę?',
    faqAnswer:
      'Oczywiście! Możesz zacząć od mniejszego pakietu, a gdy Twoja firma się rozwinie, dodać kolejne podstrony lub nowe funkcje. Nie musisz od razu decydować o wszystkim, strona może rosnąć razem z Twoim biznesem.',
  },
];
