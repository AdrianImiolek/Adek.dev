import Link from 'next/link';

type Props = {
  className?: string;
  text: string;
  link: string;
  internal: boolean
};

export default function DarkBlackButton({ className="", text, link, internal }: Props) {
  return internal ? (
    <Link
      href={link}
      className={`${className} bg-black-dark hover:shadow-main/30 border-gray hover:border-main hover:text-main relative rounded-2xl border p-4 font-bold transition-all duration-300 hover:-translate-y-1`}
    >
      {text}
    </Link>
  ) : (
    <a target="_blank" rel="noopener nooreferrer" className={`${className} bg-black-dark hover:shadow-main/30 border-gray hover:border-main hover:text-main relative rounded-2xl border p-4 font-bold transition-all duration-300 hover:-translate-y-1`} href={link}>{text}</a>
  )
}
