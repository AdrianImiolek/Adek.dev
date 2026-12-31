export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Adek.dev',
  url: 'https://adek.dev',
  description: 'Strony internetowe dla firm: projekt, wykonanie, publikacja i opieka.',
  email: 'contact@adek.dev',
  areaServed: { '@type': 'Country', name: 'Polska' },
  founder: { '@type': 'Person', name: 'Adrian Imiołek' },
  serviceType: ['Tworzenie stron internetowych', 'Projektowanie stron internetowych','Modernizacja stron', 'Opieka nad stroną'],
  telephone: "(+48) 729 339 772"
};

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Adrian Imiołek',
  url: 'https://adek.dev/o-mnie',
  jobTitle: 'Webdeveloper',
  worksFor: { '@type': 'Organization', name: 'Adek.dev', url: 'https://adek.dev' },
  email: 'contact@adek.dev',
  sameAs: ['https://github.com/AdrianImiolek','https://www.linkedin.com/in/adrian-imiolek/','https://www.instagram.com/adek.dev/','https://www.facebook.com/profile.php?id=61598243732783'],
  knowsAbout: ['Tworzenie stron internetowych', 'Next.js', 'React', 'TypeScript', 'SEO'],
};

export function faqSchema(items: { faqQuestion: string; faqAnswer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ faqQuestion, faqAnswer }) => ({
      '@type': 'Question',
      name: faqQuestion,
      acceptedAnswer: { '@type': 'Answer', text: faqAnswer },
    })),
  };
}