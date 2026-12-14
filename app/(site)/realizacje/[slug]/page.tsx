export const instant = false;

import { notFound } from 'next/navigation';
import { projects } from './data';
import HeroText from '@/app/components/ui/HeroText';
import HeroProject from '@/app/components/sections/HeroProject';
import Text from '@/app/components/ui/Text';
import Section from '@/app/components/ui/Section';
import SectionTitle from '@/app/components/ui/SectionTitle';
import { Check, ReactIcon, TailwindCss, ViteJs } from '@boxicons/react';
import HeroTitle from '@/app/components/ui/HeroTitle';
import TitleH3 from '@/app/components/ui/TitleH3';
import { Fragment } from 'react/jsx-runtime';
import GreenButton from '@/app/components/ui/GreenButton';
import DarkBlackButton from '@/app/components/ui/DarkBlackButton';

export async function generateStaticParams() {
  const generatedProjects = projects.map((item) => ({ slug: item.slug }));
  // console.log("Generated params:", generatedProjects)
  return generatedProjects;
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // console.log("Project name:", projectName, "Params: ", await params)

  const projectData = projects.find((project) => project.slug === slug);

  // console.log(projectData)

  if (!projectData) notFound();
  return (
    <main>
      <section className="hero relative flex items-center justify-center text-center md:pt-10 md:pb-10">
        <div
          className={`absolute top-0 right-0 bottom-0 left-0 z-[-2] ${projectData.bgImg} bg-cover`}
        />
        <div className="from-black-dark to-black-dark/70 absolute top-0 right-0 bottom-0 left-0 z-[-1] bg-linear-to-t from-10%"></div>
        <div>
          <HeroTitle
            textAccent={projectData.commercial ? 'Projekt komercyjny:' : 'Projekt własny:'}
            textPlain={projectData.title}
          />
          <HeroText text={projectData.intro} />
        </div>
      </section>
      <Section>
        <SectionTitle text1="Założenia projektu" text2="Co chciałem osiągnąć" />
        {projectData.goals.map((goal, index) => (
          <Text key={index} text={goal} />
        ))}
      </Section>
      <Section>
        <SectionTitle text1="Koncepcja i projektowanie" text2="Pomysł na wygląd" />

        {projectData.concepts.map(({ conceptTitle, conceptDescription, conceptPalette }, index) => (
          <Fragment key={index}>
            <TitleH3 text={conceptTitle} />
            {conceptDescription.map((text, index) => (
              <Text key={index} text={text} />
            ))}

            {conceptPalette && (
              <div className="grid grid-cols-1 gap-5 pt-2 pb-2 md:grid-cols-2">
                {conceptPalette.map((color: string, index: number) => (
                  <div
                    key={index}
                    className="flex items-end justify-center rounded-2xl p-2"
                    style={{ backgroundColor: color }}
                  >
                    <p>{color.toUpperCase()}</p>
                  </div>
                ))}
              </div>
            )}
          </Fragment>
        ))}
      </Section>
      <Section>
        <SectionTitle text1="Technologie" text2="Narzędzia wykorzystane w projekcie" />
        {/* Sprawdź czy article jest tutaj poprawnie zastosowany.... */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {projectData.technologies?.map(({ name, icon, text }, index) => (
            <article className="border-main/20 rounded-2xl border" key={index}>
              <h3 className="flex items-center justify-center text-2xl">
                {icon} {name}
              </h3>
              <Text text={text} className="text-center" />
            </article>
          ))}
        </div>
      </Section>
      <Section>
        <SectionTitle text1="Funkcjonalności" text2="Co znajduje się na stronie?" />
        {projectData.features?.map(({ descriptions, contents }, index) => (
          <Fragment key={index}>
            {descriptions.map((description, index) => (
              <Text text={description} key={index} />
            ))}
            <TitleH3 text="Zawartość strony" className="text-center" />
            <ul className="grid grid-cols-1 md:grid-cols-2">
              {contents.map((content, index) => (
                <li className="flex items-center text-xl p-2" key={index}>
                  <Check className="text-main mr-2" removePadding /> {content}
                </li>
              ))}
            </ul>
          </Fragment>
        ))}
      </Section>
      <Section>
        <SectionTitle text1="Efekt końcowy" text2="Gotowy projekt" />
        {projectData.finalEffects?.map(({ descriptions, links }, index) => (
          <Fragment key={index}>
            {descriptions.map((description, index) => (
              <Text text={description} key={index} />
            ))}
            <div className="mt-5 flex flex-col justify-evenly gap-5 md:flex-row">
              {links.map(({ linkTitle, link }, index) =>
                index === 0 ? (
                  <GreenButton key={index} text={linkTitle} link={link} internal={false} />
                ) : (
                  <DarkBlackButton key={index} text={linkTitle} link={link} internal={false} />
                )
              )}
            </div>
          </Fragment>
        ))}
        {/* Zobacz kod na githubie / zobacz stronę na żywo  + zdjęcia kawusi tablet/komp/telefon*/}
      </Section>
    </main>
  );
}
