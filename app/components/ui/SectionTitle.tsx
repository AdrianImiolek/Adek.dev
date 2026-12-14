export default function SectionTitle({ text1, text2 }: { text1: string; text2: string }) {
  return (
    <div className="pt-5 pb-5 font-bold">
      <h2 className="text-main font-heading text-2xl">
        {text1}{' '}
        <span className="mt-2 block text-4xl text-white">{text2}</span>
      </h2>
    </div>
  );
}
