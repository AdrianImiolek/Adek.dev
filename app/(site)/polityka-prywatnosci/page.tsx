import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Polityka prywatności',
  description: 'Informacje o tym, jak przetwarzane są dane osobowe przekazane przez formularz kontaktowy.',
  robots: { index: true, follow: true },
};


const ADMIN = {
  name: 'Adrian Imiołek',
  address: '58-506 Jelenia Góra',
  email: 'contact@adek.dev',
};

const UPDATED_AT = '2026-12-31';

const sections = [
  {
    title: '1. Administrator danych',
    content: (
      <p>
        Administratorem Twoich danych osobowych jest {ADMIN.name}, {ADMIN.address}.
        W sprawach dotyczących danych możesz napisać na adres:{' '}
        <a href={`mailto:${ADMIN.email}`} className="text-main underline">{ADMIN.email}</a>.
      </p>
    ),
  },
  {
    title: '2. Jakie dane zbieram',
    content: (
      <>
        <p>Przez formularz kontaktowy zbieram dane, które sam podajesz:</p>
        <ul>
          <li>imię i nazwisko,</li>
          <li>adres e-mail,</li>
          <li>numer telefonu (opcjonalnie),</li>
          <li>treść wiadomości.</li>
        </ul>
        <p>
          Dodatkowo zapisuję datę i wersję udzielonej zgody na przetwarzanie danych. Podanie danych
          jest dobrowolne, ale bez nich nie mogę odpowiedzieć na zapytanie.
        </p>
      </>
    ),
  },
  {
    title: '3. Cel i podstawa prawna',
    content: (
      <ul>
        <li>
          <strong>Odpowiedź na Twoje zapytanie</strong>: art. 6 ust. 1 lit. a RODO (Twoja zgoda)
          oraz lit. b (działania przed zawarciem umowy na Twoje żądanie).
        </li>
        <li>
          <strong>Obrona przed roszczeniami i prowadzenie dokumentacji</strong>: art. 6 ust. 1 lit. f
          RODO (prawnie uzasadniony interes administratora).
        </li>
      </ul>
    ),
  },
  {
    title: '4. Odbiorcy danych',
    content: (
      <>
        <p>
          Dane mogą być przekazywane podmiotom, z których usług korzystam przy obsłudze strony i wiadomości, wyłącznie w niezbędnym zakresie:
        </p>
        <ul>
          <li>Vercel Inc. (USA): hosting strony</li>
          <li>OVH: poczta e-mail, na którą trafiają wiadomości z formularza.</li>
        </ul>
        <p>
          Vercel ma siedzibę poza Europejskim Obszarem Gospodarczym, więc przekazanie danych odbywa się z zastosowaniem zabezpieczeń przewidzianych w RODO (np. standardowe klauzule umowne lub mechanizmy certyfikacji dla przekazań do USA).
        </p>
        <p>
          Dostawca hostingu może automatycznie rejestrować dane techniczne (np. adres IP, czas żądania) w logach serwera w celu zapewnienia bezpieczeństwa i działania strony.
        </p>
      </>
    ),
  },
  {
    title: '5. Jak długo przechowuję dane',
    content: (
      <p>
        Dane z formularza przechowuję przez czas niezbędny do obsłużenia zapytania, a jeśli dojdzie
        do współpracy, do czasu jej zakończenia i upływu terminów przedawnienia roszczeń. Jeśli
        współpraca nie dojdzie do skutku, dane usuwam w ciągu miesiąca od ostatniego
        kontaktu. Zgodę możesz wycofać w dowolnym momencie.
      </p>
    ),
  },
  {
    title: '6. Twoje prawa',
    content: (
      <>
        <p>Przysługuje Ci prawo do:</p>
        <ul>
          <li>dostępu do swoich danych i uzyskania ich kopii,</li>
          <li>sprostowania danych,</li>
          <li>usunięcia danych oraz ograniczenia ich przetwarzania,</li>
          <li>przenoszenia danych,</li>
          <li>sprzeciwu wobec przetwarzania opartego na uzasadnionym interesie,</li>
          <li>wycofania zgody w dowolnym momencie (bez wpływu na zgodność z prawem przetwarzania przed jej wycofaniem).</li>
        </ul>
        <p>
          Masz też prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2,
          00-193 Warszawa).
        </p>
      </>
    ),
  },
  {
    title: '7. Pliki cookies',
    content: (
      <p>
        
        Strona nie wykorzystuje plików cookies do śledzenia ani analityki. Mogą być używane wyłącznie
        pliki niezbędne do działania strony. 
      </p>
    ),
  },
  {
    title: '8. Bezpieczeństwo',
    content: (
      <p>
        Stosuję odpowiednie środki techniczne i organizacyjne, w tym szyfrowane połączenie HTTPS,
        aby chronić dane przed nieuprawnionym dostępem.
      </p>
    ),
  },
  {
    title: '9. Zmiany polityki',
    content: (
      <p>
        Polityka może być aktualizowana, np. po zmianie wykorzystywanych narzędzi. Aktualna wersja
        zawsze znajduje się na tej stronie.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main id="main" className="mx-auto max-w-3xl px-4 py-20 text-white">
      <h1 className="text-4xl font-bold">Polityka prywatności</h1>
      <p className="mt-2 text-sm text-white/60">Ostatnia aktualizacja: <time dateTime={UPDATED_AT}>14-12-2026</time></p>

      <div className="mt-10 space-y-10">
        {sections.map(({ title, content }) => (
          <section key={title}>
            <h2 className="text-xl font-semibold">{title}</h2>
            <div className="mt-3 space-y-3 text-white/80 [&_li]:ml-5 [&_li]:list-disc [&_li]:mt-1">
              {content}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}