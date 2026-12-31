'use client';
import { CaretRight } from '@boxicons/react';
import Text from '../ui/Text';

interface Props {
  question: string;
  answer: string;
}

export default function FAQ({ question, answer }: Props) {
  return (
    <details className="group cursor-pointer">
      <summary className="group-open:text-main flex list-none flex-col items-center gap-3 pt-5 pb-2 text-3xl transition-all duration-300 md:flex-row [&::-webkit-details-marker]:hidden">
        <CaretRight
          className="inline transition-all duration-300 group-open:rotate-90"
          removePadding
          aria-hidden="true"
        />
        <h3>{question}</h3>
      </summary>
      <div
        className="cursor-pointer"
        onClick={(e) => {
          // nie zamykaj, jeśli ktoś właśnie zaznacza tekst do skopiowania
          if (window.getSelection()?.toString()) return;
          e.currentTarget.closest('details')?.removeAttribute('open');
        }}
      >
        <Text text={answer} className="pt-2 pl-4 md:pl-10" />
      </div>
    </details>
  );
}
