'use client';

import { Pause, Play } from '@boxicons/react';
import { useEffect, useState } from 'react';

const ROTATE_MS = 3000;

type Token = [text: string, className: string];

const c = {
  comment: 'text-[#6b7280] italic',
  keyword: 'text-[#c792ea]', // const, function, return, html tags
  ident: 'text-[#82aaff]', // firma, rozwinBiznes, css selectors
  key: 'text-[#f78c6c]', // keys, attributes, css properties
  str: 'text-[#a5e075]', // strings, attribute values
  hot: 'text-[#ffcb6b]', // highlighted line
  plain: 'text-[#abb2bf]', // punctuation, text content
};

const files: { name: string; lines: Token[][] }[] = [
  {
    name: 'index.html',
    lines: [
      [['<!-- Strona, która się sprzedaje -->', c.comment]],
      [
        ['<section', c.keyword],
        [' class', c.key],
        ['=', c.plain],
        ['"hero"', c.str],
        ['>', c.keyword],
      ],
      [
        ['  <h1>', c.keyword],
        ['Więcej klientów', c.plain],
        ['</h1>', c.keyword],
      ],
      [
        ['  <p>', c.keyword],
        ['Strona, która budzi zaufanie', c.plain],
        ['</p>', c.keyword],
      ],
      [
        ['  <a', c.keyword],
        [' href', c.key],
        ['=', c.plain],
        ['"#kontakt"', c.str],
        ['>', c.keyword],
      ],
      [['    Umów darmową rozmowę', c.hot]],
      [['  </a>', c.keyword]],
      [['</section>', c.keyword]],
    ],
  },
  {
    name: 'style.css',
    lines: [
      [['/* Wygląd, który zostaje w pamięci */', c.comment]],
      [
        ['.strona', c.ident],
        [' {', c.plain],
      ],
      [
        ['  wyglad', c.key],
        [': ', c.plain],
        ['nowoczesny', c.str],
        [';', c.plain],
      ],
      [
        ['  telefon', c.key],
        [': ', c.plain],
        ['"działa idealnie"', c.str],
        [';', c.plain],
      ],
      [
        ['  szybkosc', c.key],
        [': ', c.plain],
        ['"poniżej 2 s"', c.str],
        [';', c.plain],
      ],
      [
        ['  zaufanie', c.key],
        [': ', c.plain],
        ['wysokie', c.hot],
        [';', c.plain],
      ],
      [['}', c.plain]],
    ],
  },
  {
    name: 'klient.js',
    lines: [
      [['// Twoja Firma w internecie', c.comment]],
      [
        ['const ', c.keyword],
        ['firma', c.ident],
        [' = {', c.plain],
      ],
      [
        ['  strona', c.key],
        [': ', c.plain],
        ['"profesjonalna"', c.str],
        [',', c.plain],
      ],
      [
        ['  cel', c.key],
        [': ', c.plain],
        ['"więcej klientów"', c.str],
        [',', c.plain],
      ],
      [
        ['  kontakt', c.key],
        [': ', c.plain],
        ['"prostszy"', c.str],
      ],
      [['};', c.plain]],
      [
        ['function ', c.keyword],
        ['rozwinBiznes', c.ident],
        ['(', c.plain],
        ['firma', c.key],
        [') {', c.plain],
      ],
      [
        ['  return ', c.keyword],
        ['"czas na nowych klientów"', c.str],
      ],
      [['}', c.plain]],
    ],
  },
];

export default function CodeCard() {
  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false); // przycisk wstrzymania
  const [interacting, setInteracting] = useState(false); // mysz lub fokus w karcie
  const running = !userPaused && !interacting;

  useEffect(() => {
    if (!running) return;

    const id = setInterval(() => {
      setActive((i) => (i + 1) % files.length);
    }, ROTATE_MS);

    return () => clearInterval(id);
  }, [running]);

  return (
    <figure
      aria-label="Dekoracyjny element - przedstawia pliki html, css i js"
      className="border-main/30 bg-black-light animate-glow w-full max-w-130 rotate-1 overflow-hidden rounded-2xl border font-mono text-sm motion-reduce:animate-none"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={() => setInteracting(false)}
    >
      {/* Title bar */}
      <div className="bg-black-dark flex items-center">
        <div className="flex gap-2 px-5" aria-hidden="true">
          <span className="bg-gray/20 size-2.5 rounded-full" />
          <span className="bg-gray/20 size-2.5 rounded-full" />
          <span className="bg-gray/20 size-2.5 rounded-full" />
        </div>

        <div className="flex" role="tablist" aria-label="Pliki przykładu">
          {files.map((file, i) => (
            <button
              key={file.name}
              id={`code-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls="code-panel"
              onClick={() => setActive(i)}
              className={`cursor-pointer border-b-2 px-5 py-3.5 transition-colors ${
                i === active
                  ? 'border-main text-main'
                  : 'text-gray/60 hover:text-gray border-transparent'
              }`}
            >
              {file.name}
            </button>
          ))}
        </div>
      </div>

      {/* Code */}
      <pre
        id="code-panel"
        role="tabpanel"
        aria-labelledby={`code-tab-${active}`}
        tabIndex={0}
        className="min-h-86 px-6 py-7 leading-8 whitespace-pre"
      >
        <code>
          {files[active].lines.map((line, i) => (
            <span key={i} className="block">
              {line.map(([text, cls], j) => (
                <span key={j} className={cls}>
                  {text}
                </span>
              ))}
            </span>
          ))}
        </code>
      </pre>

      {/* Status bar */}
      <div className="border-black-dark bg-black-dark/40 text-main flex items-center justify-end gap-3 border-t px-6 py-4">
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={
            userPaused ? 'Wznów automatyczną zmianę plików' : 'Wstrzymaj automatyczną zmianę plików'
          }
          className="cursor-pointer"
        >
          {userPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
      </div>
    </figure>
  );
}