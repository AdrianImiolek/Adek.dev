import Text from "./Text";

type Props = {
  id: number;
  title: string;
  text: string;
  colStart: string;
  rowStart: string;
};

export default function Process({ id, title, text, colStart, rowStart }: Props) {
  return (
    <div
      className={`bg-black-light border-main/30 mt-5 rounded-lg border p-2 text-center md:mt-0 md:p-5 hover:shadow-main hover:shadow-lg/30 transition-shadow duration-300 ${colStart} ${rowStart}`}
    >
      <h3 className="text-2xl font-bold font-heading text-main">
        {id}. {title}
      </h3>
      <Text text={text} />
    </div>
  );
}
