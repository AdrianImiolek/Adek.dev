interface Props {
  textAccent: string;
  textPlain: string;
  textAccent2?: string;
}

export default function HeroTitle({ textAccent, textPlain, textAccent2 }: Props) {
  return (
    <h1 className="hero-heading font-heading pt-2 pb-2 text-4xl font-bold md:text-6xl">
      <span className="text-main">{textAccent}</span> {textPlain}{' '}
      <span className="text-main">{textAccent2}</span>
    </h1>
  );
}
