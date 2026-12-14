export default function TitleH3({ text,className = ""}: { text: string, className?:string}) {
  return <h3 className={`pt-5 pb-2 text-2xl font-bold ${className}`}>{text}</h3>;
}
