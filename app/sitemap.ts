import type { MetadataRoute } from 'next';
import { projects } from './(site)/realizacje/[slug]/data';

const base = 'https://adek.dev';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/uslugi', '/realizacje', '/cennik', '/o-mnie', '/kontakt', '/polityka-prywatnosci'];

  return [
    ...pages.map((path) => ({ url: `${base}${path}` })),
    ...projects.map(({ slug }) => ({ url: `${base}/realizacje/${slug}` })),
  ];
}
