import GreenButton from './GreenButton';

type Props = {
  title: string;
  description: string;
  price: string;
  perks: string[];
  recommended?: boolean;
  buttonText: string;
  buttonLink: string;
};

export default function PriceCard({
  title,
  description,
  price,
  perks,
  recommended = false,
  buttonText,
  buttonLink,
}: Props) {
  return (
    <li
      className={`card bg-black-light relative row-span-4 grid grid-rows-subgrid gap-y-0 rounded-2xl border p-6 ${
        recommended ? 'border-main shadow-lg' : 'border-main/30'
      }`}
    >
      {recommended && (
        <span className="bg-main absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-3 py-1 text-xs font-bold text-black">
          Polecany<span className="sr-only"> pakiet</span>
        </span>
      )}

      {/* Row 1: header */}
      <div className="pb-4 text-center">
        <h3 className="pb-2 text-2xl font-bold">{title}</h3>
        <p className="text-sm opacity-80">{description}</p>
      </div>

      {/* Row 2: price */}
      <p className="border-main/20 border-y py-4 text-center text-3xl font-bold">{price}</p>

      {/* Row 3: perks */}
      <ul className="space-y-2 py-6">
        {perks.map((perk) => (
          <li key={perk} className="flex items-start gap-2">
            <span className="text-main mt-0.5" aria-hidden="true">
              ✓
            </span>
            <span>{perk}</span>
          </li>
        ))}
      </ul>

      {/* Row 4: button */}
      <div className="flex justify-center">
        <GreenButton text={buttonText} link={buttonLink} internal={true}/>
      </div>
    </li>
  );
}
