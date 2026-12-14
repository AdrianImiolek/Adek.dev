import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Process from '../ui/Process';
import Text from '../ui/Text';

export default function ProcessSection() {
  const proces = [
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

  return (
    <Section className="proces">
      <SectionTitle text1="Proces" text2="Od pomysłu do gotowej strony" />
        <Text text="Każdy projekt zaczyna się od rozmowy. Poznaję Twoje potrzeby, wspólnie ustalamy kierunek i
        krok po kroku przechodzimy do realizacji. Wiesz, na jakim etapie jesteśmy i co będzie dalej.
        Nie musisz mieć wszystkiego zaplanowanego od początku. Wspólnie ustalimy, czego
        potrzebujesz, uporządkujemy pomysły i przejdziemy przez kolejne etapy tworzenia strony."/>


      <div className="how-it-works grid grid-cols-1 gap-5 pt-5 md:grid-cols-2 md:gap-10 md:pt-10 lg:pt-20">
        {proces.map(({ id, title, text, colStart, rowStart }) => (
          <Process
            key={id}
            id={id}
            title={title}
            text={text}
            colStart={colStart}
            rowStart={rowStart}
          />
        ))}
      </div>
    </Section>
  );
}
