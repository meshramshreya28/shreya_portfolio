import { site } from '@/data/site';

// Your website address. Used for Google and for the picture shown when a link is shared.
export const address = 'https://shreyameshram.in';

// Title, description and the main address of one page.
export function pageInfo({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: path, siteName: site.name, type: 'website', locale: 'en_IN', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630, alt: site.name }] },
  };
}

// The path to a page, in the format Google reads: Home > Blog > Post
export function trail(...steps) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ...steps].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${address}${path === '/' ? '' : path}`,
    })),
  };
}

export const day = (date) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });