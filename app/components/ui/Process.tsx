import Text from './Text';

type Props = {
  id: number;
  title: string;
  text: string;
  colStart: string;
  rowStart: string;
};

export default function Process({ id, title, text, colStart, rowStart }: Props) {
  return (
    <li
      className={`bg-black-light border-main/30 hover:shadow-main mt-5 rounded-lg border p-2 text-center transition-shadow duration-300 hover:shadow-lg/30 md:mt-0 md:p-5 ${colStart} ${rowStart}`}
    >
      <h3 className="font-heading text-main text-2xl font-bold">
        {id}. {title}
      </h3>
      <Text text={text} />
    </li>
  );
}
