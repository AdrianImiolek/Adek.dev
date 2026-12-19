'use client';

import { FormEvent, useState } from 'react';
import GreenButton from '../ui/GreenButton';

type Status = 'idle' | 'sending' | 'success' | 'error';

const inputClass =
  'w-full rounded-xl border border-main/20 bg-black-dark px-4 py-3 text-white placeholder:text-gray/60 outline-none transition-colors focus:border-main disabled:opacity-60';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus('sending');
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(json.error ?? 'Nie udało się wysłać wiadomości.');
      }

      form.reset();
      setStatus('success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Coś poszło nie tak.');
      setStatus('error');
    }
  }

  const sending = status === 'sending';

  return (
    <form
      onSubmit={handleSubmit}
      className="border-main/30 bg-black-light flex flex-col justify-between rounded-3xl border p-6 md:p-8"
      aria-label="Formularz kontaktowy"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-medium">
          <span className="mb-2 block">Imię i nazwisko</span>
          <input
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            disabled={sending}
            className={inputClass}
            placeholder="Jan Kowalski"
          />
        </label>
        <label className="block text-sm font-medium">
          <span className="mb-2 block">E-mail</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            disabled={sending}
            className={inputClass}
            placeholder="jan.kowalski@gmail.com"
          />
        </label>
      </div>

      <label className="mt-5 block text-sm font-medium">
        <span className="mb-2 block">Telefon (opcjonalnie)</span>
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={9}
          disabled={sending}
          className={inputClass}
          placeholder="435778291"
        />
      </label>

      <label className="mt-5 block text-sm font-medium">
        <span className="mb-2 block">Wiadomość</span>
        <textarea
          name="message"
          required
          minLength={10}
          rows={5}
          placeholder="Cześć Adrian! Potrzebuję strony :)"
          disabled={sending}
          className={`${inputClass} resize-y`}
        />
      </label>

      {/* Honeypot: hidden from people, bots fill it in */}
      <input
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div aria-hidden="true" className="sr-only">
        <label>
          Nie wypełniaj tego pola
          <input name="fax_number" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="mt-5 flex items-start gap-3 text-sm text-white/80">
        <input
          name="consent"
          type="checkbox"
          required
          disabled={sending}
          className="accent-main mt-1 h-4 w-4 shrink-0"
        />
        <span>
          Wyrażam zgodę na przetwarzanie moich danych osobowych w celu odpowiedzi na zapytanie.
          Szczegóły znajdziesz w{' '}
          <a href="/polityka-prywatnosci" className="text-main underline">
            polityce prywatności
          </a>
          .
        </span>
      </label>
      <GreenButton
        text={sending ? 'Wysyłanie...' : 'Wyślij zapytanie'}
        sending={sending}
        link=""
        className="form-btn"
        internal={true}
      />

      <div aria-live="polite" className="mt-4 min-h-6 text-center text-sm">
        {status === 'success' && (
          <p role="status" className="text-main">
            Dziękuję! Wiadomość wysłana, odezwę się wkrótce.
          </p>
        )}
        {status === 'error' && (
          <p role="alert" className="text-red-400">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
