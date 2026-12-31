import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';
import Nav from './components/sections/Nav';
import Footer from './components/sections/Footer';
import JsonLd from './components/JsonLd';
import { businessSchema } from './lib/schema';

const space_grotesk = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-space-grotesk',
});

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://adek.dev'),
  title: {
    default: 'Adek.dev | Strony internetowe dla firm',
    template: '%s | Adek.dev',
  },
  description:
    'Tworzę nowoczesne, responsywne strony internetowe dla firm: od pomysłu i projektu, przez wykonanie, po publikację i opiekę.',
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    siteName: 'Adek.dev',
  },
  twitter: { card: 'summary_large_image' },
  authors: [{ name: 'Adrian Imiolek', url: 'https://adek.dev/o-mnie' }],
  creator: 'Adrian Imiolek',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="pl"
      className={`h-full antialiased ${space_grotesk.variable} ${inter.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={businessSchema} />
        <a
          href="#main"
          className="bg-main text-black-dark sr-only z-50 rounded-xl px-4 py-2 font-bold focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Przejdź do treści
        </a>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
