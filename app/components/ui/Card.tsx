import Image, { StaticImageData } from 'next/image';
import GreenButton from './GreenButton';
import Text from './Text';

interface Props {
  cardTitle: string;
  cardImg: StaticImageData;
  cardImgAlt?: string;
  cardText: string;
  cardBtnText: string;
  cardBtnLink: string;
  cardBtnClass: string;
  isCommercial?: boolean;
  isProject: boolean;
}

export default function Card({
  cardTitle,
  cardImg,
  cardImgAlt = '',
  cardText,
  cardBtnText,
  cardBtnLink,
  cardBtnClass,
  isCommercial,
  isProject,
}: Props) {
  return (
    <article className="card border-main/30 bg-black-light row-span-5 grid grid-rows-subgrid gap-y-0 rounded-2xl border p-4">
      {isProject ? (
        <h3 className="pt-3 pb-3 text-center text-2xl font-bold">
          {isCommercial ? `Projekt komercyjny: ${cardTitle}` : `Projekt własny: ${cardTitle}`}
        </h3>
      ) : (
        <h3 className="pt-3 pb-3 text-center text-2xl font-bold">{cardTitle}</h3>
      )}
      <div className="relative aspect-3/2">
        <Image
          className="rounded-md object-cover"
          src={cardImg}
          fill={true}
          alt={cardImgAlt}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        />
      </div>
      <Text text={cardText} className="pt-3" />
      <div className="flex justify-center pt-5 pb-5">
        <GreenButton
          link={cardBtnLink}
          className={cardBtnClass}
          text={cardBtnText}
          ariaLabel={`${cardBtnText}: ${cardTitle}`}
          internal={true}
        />
      </div>
    </article>
  );
}
