import HeroText from '@/app/components/ui/HeroText';
import HeroTitle from '@/app/components/ui/HeroTitle';
import Image, { StaticImageData } from 'next/image';

interface Props {
  textAccent: string;
  textPlain: string;
  textAccent2: string;
  text: string;
  heroImg: StaticImageData;
}

export default function HeroSubPage({ textAccent, textPlain, textAccent2, text, heroImg }: Props) {
  return (
    <section className={`hero relative bg-cover md:pt-20 md:pb-20`}>
      <Image src={heroImg} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="from-black-dark to-black-dark/50 absolute top-0 bottom-0 w-full bg-linear-to-r from-80% to-100% md:from-40%"></div>
      <div className="to-black-dark pointer-events-none absolute inset-0 bg-radial-[ellipse_at_top_right] from-transparent from-10% to-70% md:from-60%"></div>
      <div className="hero-content wrapper relative grid grid-cols-1 md:grid-cols-2">
        <div className="flex flex-col">
          <HeroTitle textAccent={textAccent} textPlain={textPlain} textAccent2={textAccent2} />
          <HeroText text={text} />
        </div>
      </div>
    </section>
  );
}
