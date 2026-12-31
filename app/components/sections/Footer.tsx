'use cache';

import Link from 'next/link';


const links = [
  { label: 'Strona główna', href: '/' },
  { label: 'O mnie', href: '/o-mnie' },
  { label: 'Usługi', href: '/uslugi' },
  { label: 'Realizacje', href: '/realizacje' },
  { label: 'Cennik', href: '/cennik' },
  { label: 'Kontakt', href: '/kontakt' },
];

export default async function Footer() {

  return (
    <footer className="footer border-main/30 border-t">
      <div className="wrapper grid gap-8 py-10 md:grid-cols-3">
        {/* Marka */}
        <div>
          <h2 className="text-main text-xl font-bold">Adek.dev</h2>
          <p className="mt-2 text-sm text-white/60">
            Strony internetowe dopasowane do charakteru Twojej firmy i potrzeb klientów. Pomagam
            przekuć pomysł w estetyczną, funkcjonalną i przejrzystą stronę, która buduje zaufanie i
            pozwala zaprezentować to, co masz do zaoferowania.
          </p>
        </div>

        {/* Nawigacja */}
        <nav aria-label="Stopka">
          <h2 className="text-main text-sm font-semibold tracking-wide uppercase">Nawigacja</h2>
          <ul className="mt-3 space-y-2">
            {links.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="hover:text-main transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Kontakt */}
        <address className="not-italic">
          <h2 className="text-main text-sm font-semibold tracking-wide uppercase">Kontakt</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <a href="mailto:contact@adek.dev" className="hover:text-main transition-colors">
                contact@adek.dev
              </a>
            </li>
            <li>
              <Link href="/kontakt" className="hover:text-main transition-colors">
                Napisz do mnie
              </Link>
            </li>
          </ul>
        </address>
      </div>

      {/* Dolny pasek */}
      <div className="border-main/10 border-t">
        <div className="wrapper flex flex-col items-center justify-between gap-2 text-sm sm:flex-row">
          <p>© {new Date().getFullYear()} Adek.dev, Adrian Imiołek. Wszelkie prawa zastrzeżone.</p>
          <Link href="/polityka-prywatnosci" className="hover:text-main transition-colors">
            Polityka prywatności
          </Link>
        </div>
      </div>
    </footer>
  );
}
