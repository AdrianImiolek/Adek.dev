import Link from 'next/link';

type Props = {
  className?: string;
  text: string;
  link: string;
  sending?: boolean;
  internal: boolean;
};

export default function GreenButton({ className = "", text, link, sending, internal }: Props) {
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
      className={`${className} bg-main text-black-dark hover:shadow-main/30 relative rounded-2xl p-4 font-bold transition-all duration-300 hover:-translate-y-2 hover:shadow-lg`}
    >
      {text}
    </Link>
  ) : (
    <a
      target="_blank"
      rel="noopener nooreferrer"
      className={`${className} bg-main text-black-dark hover:shadow-main/30 relative rounded-2xl p-4 font-bold transition-all duration-300 hover:-translate-y-2 hover:shadow-lg`}
      href={link}
    >
      {text}
    </a>
  );
}
