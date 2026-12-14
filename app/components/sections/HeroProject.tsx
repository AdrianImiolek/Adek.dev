import { ReactIcon, TailwindCss, ViteJs } from '@boxicons/react';
import HeroText from '../ui/HeroText';
import HeroTitle from '../ui/HeroTitle';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Text from '../ui/Text';

export default function HeroProject() {
  return (
    <main>
      <section className="hero relative flex items-center justify-center text-center md:pt-10 md:pb-10">
        <div className="absolute top-0 right-0 bottom-0 left-0 z-[-2] bg-[url('./assets/imgs/Kawusia.webp')] bg-cover" />
        <div className="from-black-dark to-black-dark/70 absolute top-0 right-0 bottom-0 left-0 z-[-1] bg-linear-to-t from-10%"></div>
        <div>
          <HeroTitle textAccent="Projekt własny:" textPlain="Kawusia" />
          <HeroText text="Od pierwszej kawy do stałego klienta" />
        </div>
      </section>
      <Section>
        <SectionTitle text1="Założenia projektu" text2="Co chciałem osiągnąć" />
        <Text text="Chciałem stworzyć stronę internetową dla kawiarni z mojego rodzinnego miasta, nawet jeśli sama kawiarnia istnieje tylko w mojej wyobraźni. Tak powstała Kawusia." />
        <Text
          text="Od początku zależało mi na miejscu z luźną, koleżeńską atmosferą. Bez zbędnego nadęcia, wielkich deklaracji i przekonywania na każdym kroku, że serwujemy najlepszę kawę w mieście. Chciałem, żeby już sama strona oddawała ten klimat, dlatego postawiłem na swobodne tekst, odrobinę huimoru i bezpośrednią komunikację."
          className="pt-2"
        />
        <Text
          text="Bo przecież kawę najlepiej pije się z dobrym ciachem, a jeszcze lepiej w miłym towarzystwie i właśnie taka miała być Kawusia - miejsce bez spiny, do którego po prostu chce się wpaść."
          className="pt-2"
        />
      </Section>
      <Section>
        <SectionTitle text1="Koncepcja i projektowanie" text2="Pomysł na wygląd" />
        <Text text="Zależało mi na tym, żeby strona była równie przyjemna i swobodna jak sama kawiarnia. Postawiłem na ciepłą kolorystykę, przyjazną typografię i układ, który nie przytłacza nadmiarem informacji. Całość miała sprawiać wrażenie miejsca, w którym można na chwilę zwolnić, usiąść i po prostu dobrze spędzić czas." />

        <h3 className="pt-5 pb-2 text-2xl font-bold">Układ i kompozycja</h3>
        <Text text="Stronę podzieliłem na kilka wyraźnych sekcji, które stopniowo przedstawiają kawiarnię i jej ofertę. Na początku znajduje się duża sekcja powitalna ze zdjęciem kawy i najważniejszym hasłem. Dalej użytkownik może poznać historię lokalu, zobaczyć jak przygotowywana jest kawa, a następnie przejrzeć menu z napojami i deserami." />
        <Text text="Zastosowałem naprzemienne jasne i ciemne tła, aby oddzielić poszczególne części strony, aby zachować czytelność i uniknąć monotonności." />

        <h3 className="pt-5 pb-2 text-2xl font-bold">Elementy przyciągające uwagę</h3>
        <Text text="Największą rolę odgrywają zdjęcia, które prezentują kawę, desery i atmosferę lokalu. Zestawiłem je z wyrzaistymi nagłówkami, w których pomarańczowy kolor wyróżnia najważniejsze słowa. Podobny akcent pojawia się na przyciskach i cenach w menu, dzięki czemu poszczególne elementy są łatwiejsze do zauważenia." />
        <Text text="Nie chciałem jednak, żeby strona była przeładowana ozdobnikami. Zdjęcia i treści miały mówić same za siebie." />

        <h3 className="pt-5 pb-2 text-2xl font-bold">Paleta kolorystyczna</h3>
        <Text text="W projekcie postawiłem na ciepłe, kawowe odcienie przełamane jasnym tłem i pomarańczowym akcentem. Ciemny brąz nadaje stronie przytulności, biel zapewnia kontrast i czytelność, a pomarańczowy dodaje energii." />
        <Text text="Nie chciałem jednak, żeby strona była przeładowana ozdobnikami. Zdjęcia i treści miały mówić same za siebie." />
        <div className="grid grid-cols-1 gap-5 pt-2 pb-2 md:grid-cols-2">
          <div
            className="flex items-end justify-center rounded-2xl p-2"
            style={{ backgroundColor: '#d4753e' }}
          >
            <p>HEX #2341</p>
          </div>
          <div
            className="flex items-end justify-center rounded-2xl p-2"
            style={{ backgroundColor: '#ffa069' }}
          >
            <p>HEX #2341</p>
          </div>
          <div
            className="flex items-end justify-center rounded-2xl p-2"
            style={{ backgroundColor: '#221610' }}
          >
            <p>HEX #2341</p>
          </div>
          <div
            className="flex items-end justify-center rounded-2xl p-2"
            style={{ backgroundColor: '#140e0b' }}
          >
            <p>HEX #2341</p>
          </div>
        </div>
      </Section>
      <Section>
        <SectionTitle text1="Technologie" text2="Narzędzia wykorzystane w projekcie" />
        {/* Sprawdź czy article jest tutaj poprawnie zastosowany.... */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
          <article className='border border-main/20 rounded-2xl'>
            <h3 className="flex items-center text-2xl">
              <ReactIcon className="m-2" removePadding fill="#61DBFB" /> React
            </h3>
            <Text text="Budowanie interfejsu z wykorzystaniem komponentów" />
          </article>
          <article className='border border-main/20 rounded-2xl'>
            <h3 className="flex items-center text-2xl">
              <TailwindCss className="m-2" removePadding fill="#00bcff" /> Tailwind CSS
            </h3>
            <Text text="Stylowanie elementów i tworzenie responsywnego układu" />
          </article>
          <article className='border border-main/20 rounded-2xl'>
            <h3 className="flex items-center text-2xl justify-center">
              <ViteJs className="m-2" removePadding fill="#ffc31b" /> Vite
            </h3>
            <Text text="Środowisko developerskie i budowanie aplikacji." className='text-center' />
          </article>
        </div>
      </Section>
      <Section>
        <SectionTitle text1="Funkcjonalności" text2="Co znajduje się na stronie?" />
        <Text text="Podczas tworzenia Kawusi zależało mi na tym, aby strona była nie tylko atrakcyjna wizualnie, ale również wygodna w codziennym użytkowaniu. Dlatego zadbałem o przejrzystą nawigację, łatwy dostęp do menu oraz czytelne przedstawienie najważniejszych informacji o kawiarni."/>
        <Text text="Strona zawiera między innymi sekcję prezentującą lokal, karty z ofertą kaw i deserów, dane kontaktowe oraz mapę z lokalizacją. Dzięki temu odwiedzający mogą szybko sprawdzić, co znajduje się w menu, poznać charakter miejsca i zaplanować wizytę."/>
        <h3>Zawartość strony</h3>
        <ul>
          <li>Menu</li>
          <li>Oferta</li>
          <li>Historia kawiarni</li>
        </ul>
      </Section>
      <Section>
        <SectionTitle text1="Efekt końcowy" text2="Gotowy projekt" />
        <Text text="W efekcie powstała strona, która łączy przytulny charakter Kawusi z nowoczesnym i przejrzystym wyglądem. Udało mi się przełożyć założenia projektu na spójną całość, od kolorystki i zdjęć, przez układ poszczególnych sekcji, az po swobodny sposób komunikacji." />
        <Text text="Strona pozwala poznać kawiarnię, zapoznać się z ofertą i znaleźć najważniejsze informacje potrzebne do zaplanowania wizyty. Całość miała być przede wszystkim przyjazna, czytelna i zachęcająca do odwiedzin." />
        {/* Zobacz kod na githubie / zobacz stronę na żywo  + zdjęcia kawusi tablet/komp/telefon*/}
      </Section>
    </main>
  );
}
