import ContactForm from './ContactForm';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import { Phone, Envelope, Facebook, Linkedin, Instagram } from '@boxicons/react';
import Text from '../ui/Text';

const contacts = [
  {
    id: 1,
    icon: <Phone aria-hidden="true" />,
    label: 'Telefon',
    link: 'tel:+48729339772',
    linkContent: '729 339 772',
  },
  {
    id: 2,
    icon: <Envelope aria-hidden="true" />,
    label: 'E-mail',
    link: 'mailto:contact@adek.dev',
    linkContent: 'contact@adek.dev',
  },
  {
    id: 3,
    icon: <Facebook aria-hidden="true" />,
    label: 'Facebook',
    link: 'https://www.facebook.com/profile.php?id=61598243732783',
    linkContent: 'facebook.com/adekdev',
  },
  {
    id: 4,
    icon: <Linkedin aria-hidden="true" />,
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/adrian-imiolek/',
    linkContent: 'linkedin.com/in/adrian-imiolek',
  },
  {
    id: 5,
    icon: <Instagram aria-hidden="true" />,
    label: 'Social media',
    link: 'https://www.instagram.com/adek.dev/',
    linkContent: 'instagram.com/adek.dev',
  },
];

export default function ContactSection() {
  return (
    <Section className="kontakt">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16" id="kontakt">
        {/* Left column */}
        <div className="flex flex-col">
          <SectionTitle text1="Kontakt" text2="Tu dzieje się magia" />

          <Text text="Masz pomysł na stronę, ale nie wiesz, od czego zacząć? Napisz do mnie i porozmawiamy o Twoich potrzebach, wspólnie uporządkujemy pomysły i zastanowimy się, co najlepiej sprawdzi się w Twojej firmie." />

          <address className="not-italic">
            <ul className="divide-main/15 border-main/20 mt-10 divide-y border-y">
              {contacts.map(({ id, icon, label, link, linkContent }) => (
                <li key={id}>
                  <a
                    href={link}
                    {...(link.startsWith('http') && {
                      target: '_blank',
                      rel: 'noopener noreferrer',
                    })}
                    className="group"
                  >
                    <div className="flex items-center gap-4 py-5">
                      <span className="bg-main/10 text-main flex h-11 w-11 shrink-0 items-center justify-center rounded-xl duration-100 group-hover:scale-105 group-hover:transition-all">
                        {icon}
                      </span>

                      <div>
                        <p className="group-hover:text-main font-mono text-xs duration-300 group-hover:transition-colors">
                          {label}
                        </p>
                        <p className="group-hover:text-main font-semibold text-white duration-300 group-hover:scale-105 group-hover:transition-all">
                          {linkContent}
                        </p>
                      </div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </div>

        {/* Right column */}
        <ContactForm />
      </div>
    </Section>
  );
}
