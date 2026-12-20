import { Check } from '@boxicons/react';
import Text from '../ui/Text';
import { ReactNode } from 'react';

interface Props {
  serviceIcon: ReactNode;
  serviceTitle: string;
  serviceText: string;
  servicePerks: string[];
  serviceForWho: string,
}

export default function ServiceSection({
  serviceIcon,
  serviceTitle,
  serviceText,
  servicePerks,
  serviceForWho
}: Props) {
  return (
    <article className="service-card border-main/30 mt-5 border-b-2 md:mt-10">
      <div className="flex items-center flex-col md:flex-row pt-2 pb-2 text-center">
        {serviceIcon}
        <h3 className="text-2xl font-bold">{serviceTitle}</h3>
      </div>
      <Text text={serviceText} />
      <h4 className="mt-5 pt-2 text-center text-xl font-bold">Co obejmuje usługa?</h4>
      <ul className="grid p-5 grid-cols-1 md:grid-cols-2">
        {servicePerks.map((perk, id) => (
          <li key={id} className="flex items-center text-xl p-2">
            <Check className="text-main mr-2" removePadding aria-hidden="true" />
            {perk}
          </li>
        ))}
      </ul>
      <div className="bg-black-light mb-2 rounded-xl p-2">
        <h4 className="text-main text-xl font-bold">Dla kogo?</h4>
        <Text text={serviceForWho} className="p-2" />
      </div>
    </article>
  );
}
