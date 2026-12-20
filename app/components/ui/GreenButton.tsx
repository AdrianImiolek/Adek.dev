import Link from 'next/link';

interface Props  {
  className?: string;
  text: string;
  link: string;
  sending?: boolean;
  internal: boolean;
  ariaLabel?: string;
  srText?: string;
};

export default function GreenButton({
  className = '',
  text,
  link,
  sending,
  internal,
  ariaLabel,
  srText,
}: Props) {
  return className === 'form-btn' ? (
    <button
      type="submit"
      disabled={sending}
      className={`${className} bg-main text-black-dark hover:shadow-main/30 relative mt-6 w-full cursor-pointer rounded-2xl p-4 font-bold transition-all duration-300 hover:-translate-y-2 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {text}
    </button>
  ) : internal ? (
    <Link
      href={link}
      aria-label={ariaLabel}
      className={`${className} bg-main text-black-dark hover:shadow-main/30 relative rounded-2xl p-4 font-bold transition-all duration-300 hover:-translate-y-2 hover:shadow-lg`}
    >
      {text} {srText && <span className="sr-only">{srText}</span>}
    </Link>
  ) : (
    <a
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ? `${ariaLabel} (otwiera się w nowej karcie)` : undefined}
      className={`${className} bg-main text-black-dark hover:shadow-main/30 relative rounded-2xl p-4 font-bold transition-all duration-300 hover:-translate-y-2 hover:shadow-lg`}
      href={link}
    >
      {text} {srText && <span className="sr-only">{srText}</span>}
    </a>
  );
}
