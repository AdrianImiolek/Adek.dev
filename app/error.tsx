'use client';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main
      id="main"
      className="wrapper flex flex-1 flex-col items-center justify-center gap-6 py-24 text-center"
    >
      <h1 className="font-heading text-3xl font-bold">Coś poszło nie tak</h1>
      <p className="text-white/70">
        Spróbuj ponownie. Jeśli problem wraca, napisz na contact@adek.dev.
      </p>
      <button
        type="button"
        onClick={reset}
        className="bg-main text-black-dark cursor-pointer rounded-2xl p-4 font-bold transition-all duration-300 hover:-translate-y-2"
      >
        Spróbuj ponownie
      </button>
    </main>
  );
}
