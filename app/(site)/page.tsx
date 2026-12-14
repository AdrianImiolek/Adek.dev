import GreenButton from '@/componentsUi/GreenButton';
import DarkBlackButton from '@/componentsUi/DarkBlackButton';
import CodeCard from '@/app/components/ui/CodeCard';
import ServicesSection from '@/components/sections/ServicesSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ProcessSection from '@/components/sections/ProcessSection';
import PricesSection from '@/components/sections/PricesSection';
import ContactSection from '../components/sections/ContactSection';
import AboutUsSection from '../components/sections/AboutUsSection';
import HeroTitle from '../components/ui/HeroTitle';
import HeroText from '../components/ui/HeroText';
import Section from '../components/ui/Section';
import SectionTitle from '../components/ui/SectionTitle';
import Text from '../components/ui/Text';

export default function HomePage() {
  const contactCtaData = {
    textAccent: 'Porozmawiajmy',
    textPlain: 'o Twoim projekcie',
    text: 'Pierwsza konsultacja jest bezpłatna i do niczego nie zobowiązuje. Opowiedz mi o swojej firmie, a razem ustalimy, jakiej strony potrzebujesz.',
    button: { text: 'Umów bezpłatną konsultację', link: '/kontakt' },
  };

  return (
    <main>
      <section className="hero md:pt-20 md:pb-20">
        <div className="hero-content wrapper grid grid-cols-1 md:grid-cols-2 md:gap-10">
          <div className="flex flex-col">
            <HeroTitle
              textAccent="Więcej klientów"
              textPlain="dzięki stronie, która"
              textAccent2="pracuje za Ciebie"
            />
            <HeroText
              text=" Nie musisz znać się na technologii, żeby mieć profesjonalną stronę internetową. Pomogę
              Ci przełożyć pomysł na przejrzystą, nowoczesną witrynę, która pokaże Twoją ofertę i
              ułatwi klientom znalezienie najważniejszych informacji."
            />
            <div className="hero-buttons mt-auto flex pt-2 pb-2">
              <GreenButton
                link="/kontakt"
                className="hero-button"
                text="Umów się na konsultacje"
                internal={true}
              />
              <DarkBlackButton
                className="hero-button-dark ml-5"
                link="/realizacje"
                text="Zobacz realizacje"
                internal={true}
              />
            </div>
          </div>
          <div className="hidden items-center justify-center pt-2 pb-2 md:flex">
            <CodeCard />
          </div>
        </div>
      </section>
      <AboutUsSection />
      <ServicesSection />
      <PricesSection />
      <Section className="bg-black-light">
        <div className="border-main/30 bg-black-dark mx-auto max-w-3xl rounded-3xl border p-8 text-center md:p-12">
          <SectionTitle text1={contactCtaData.textAccent} text2={contactCtaData.textPlain} />

          <div className="mx-auto mt-4 max-w-xl">
            <Text text={contactCtaData.text} />
          </div>

          <div className="mt-8 flex justify-center">
            <GreenButton
              text={contactCtaData.button.text}
              link={contactCtaData.button.link}
              internal={true}
            />
          </div>
        </div>
      </Section>
    </main>
  );
}
