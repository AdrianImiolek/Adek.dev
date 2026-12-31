'use client';
import { Menu, X } from '@boxicons/react';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Logo from '@/assets/imgs/logo.png';

const links = [
  { id: 1, text: 'O mnie', link: '/o-mnie' },
  { id: 2, text: 'Usługi', link: '/uslugi' },
  { id: 3, text: 'Realizacje', link: '/realizacje' },
  { id: 4, text: 'Cennik', link: '/cennik' },
  { id: 5, text: 'Kontakt', link: '/kontakt' },
];

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);
  const pathname = usePathname();
  const [isHidden, setIsHidden] = useState(false);
  const toggleMenu = () => setIsMenuOpen((open) => !open);

  useEffect(() => {
    const TOP_OFFSET = 80; // powyżej tej wartości pasek jest zawsze widoczny
    const THRESHOLD = 8; // minimalny ruch (px), żeby reagować na kierunek
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY;

      if (y <= TOP_OFFSET) {
        setIsHidden(false);
        lastY = y;
      } else if (Math.abs(delta) > THRESHOLD) {
        setIsHidden(delta > 0);
        lastY = y;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    if (isMenuOpen) document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      onFocusCapture={() => setIsHidden(false)}
      className={`nav shadow-main bg-black-dark sticky top-0 z-1 transition-transform duration-300 motion-reduce:transition-none ${
        isHidden && !isMenuOpen ? '-translate-y-full' : 'shadow-md'
      }`}
    >
      <nav className="flex items-center justify-between p-2" aria-label="Główna nawigacja">
        <Link href="/" className="p-5">
          <Image
            src={Logo}
            width={150}
            alt="Adek.dev - strona główna"
            priority
            className="h-auto w-37.5"
          />
        </Link>

        <button
          type="button"
          className="cursor-pointer md:hidden"
          aria-label="Otwórz menu"
          aria-expanded={isMenuOpen}
          aria-controls="nav-links"
          onClick={toggleMenu}
        >
          <Menu />
        </button>

        {isMenuOpen && (
          <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={toggleMenu} />
        )}

        <ul
          id="nav-links"
          className={`fixed top-0 right-0 z-50 flex h-full w-3/4 max-w-xs flex-col justify-center transition-all duration-300 ${isMenuOpen ? 'translate-x-0' : 'invisible translate-x-full'} bg-black-light md:visible md:static md:z-auto md:h-auto md:w-auto md:max-w-none md:translate-x-0 md:flex-row md:justify-end md:bg-transparent md:transition-none`}
        >
          <li>
            <button
              type="button"
              className="cursor-pointer md:hidden"
              aria-label="Zamknij menu"
              aria-controls="nav-links"
              onClick={toggleMenu}
            >
              <X className="m-5" removePadding />
            </button>
          </li>
          {links.map(({ id, text, link }) => {
            const isActive = pathname === link || pathname.startsWith(`${link}/`);

            return (
              <li key={id} className="m-5">
                <Link
                  href={link}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative p-5 text-xl transition-all duration-300 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-current after:transition-all after:duration-300 hover:text-gray-50 hover:after:w-full md:p-4 ${isActive ? 'active-link text-main after:w-full' : 'text-gray'}`}
                  onClick={closeMenu}
                >
                  {text}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
