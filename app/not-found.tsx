import Link from "next/link";
import GreenButton from "./components/ui/GreenButton";

export default function NotFound() {
  return (
    <main id="main" className="wrapper flex flex-1 flex-col items-center justify-center gap-6 py-24 text-center">
      <p className="text-main text-7xl font-black">404</p>
      <h1 className="font-heading text-3xl font-bold">Nie ma takiej strony</h1>
      <p className="text-white/70">Adres mógł się zmienić albo został wpisany z błędem.</p>
       <GreenButton 
        className="bg-main text-black-dark rounded-xl px-6 py-3 font-bold" text="Wróć na stronę główną"  link="/" internal={true}/>
        

    </main>
  );
}