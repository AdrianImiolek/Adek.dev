import SectionTitle from '../ui/SectionTitle';
import Section from '../ui/Section';
import Text from '../ui/Text';

export default function AboutUsSection() {
  return (
    <Section className="o-nas">
      <SectionTitle text1="O nas" text2="Twój Pomysł. Moje Zaangażowanie" />
      <Text text="Tworzę strony internetowe, które pomagają markom pokazać, kim są i co mają do zaoferowania.
        Lubię proces tworzenia od podstaw - od pierwszego pomysłu, przez projektowanie wyglądu, aż
        po dopracowanie detali i charakteru marki. Stawiam na indywidualne podejście, przemyślane
        rozwiązania i dobrą komunikację. Dziś stronę można stworzyć na wiele sposobów, również z
        pomocą AI, ale dobry efekt nadal wymaga pomysłu, czasu i uwagi. Ty znasz swój biznes - ja
        pomogę Ci przełożyć go na stronę internetową. A kto mi towarzyszy w codziennej pracy? Zrazik
        - mój koci wspólnik, który dba o to, żebym nie zapominał o przerwach i czasem odrywał wzrok
        od ekranu." />
    </Section>
  );
}
