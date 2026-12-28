import { Manrope } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import Navbar from '@/components/Navbar';
import SmoothScroll from '@/components/SmoothScroll';
import EnquiryPanel from '@/components/EnquiryPanel';
import PageCover from '@/components/PageCover';
import { address } from '@/lib/seo';
import { answers, site } from '@/data/site';

const sans = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
});

const description =
  'Shreya Meshram is a UI/UX designer, frontend developer and SEO specialist in Nagpur. She is the UI/UX Tech Lead at Bizleap.';

export const metadata = {
  metadataBase: new URL(address),
  title: { default: 'Shreya Meshram – UI/UX Designer & Developer, Nagpur', template: '%s | Shreya Meshram' },
  authors: [{ name: 'Shreya Meshram', url: address }],
  description,
  openGraph: {
    url: '/',
    siteName: 'Shreya Meshram',
    title: 'Shreya Meshram | UI/UX, frontend and SEO',
    description,
    type: 'website',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image' },
  ...(site.googleVerification && { verification: { google: site.googleVerification } }),
};

export const viewport = {
  themeColor: '#000000',
};

// Tells Google who this site is about, in the format it reads (schema.org).
const person = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${address}/#person`,
      name: site.name,
      url: address,
      description: answers[0].answer,
      image: `${address}/about/shreya-meshram.webp`,
      jobTitle: site.role,
      email: `mailto:${site.email}`,
      address: { '@type': 'PostalAddress', addressLocality: 'Nagpur', addressRegion: 'Maharashtra', addressCountry: 'IN' },
      worksFor: {
        '@type': 'Organization',
        '@id': `${site.companyUrl}/#organization`,
        name: site.company,
        url: site.companyUrl,
        sameAs: [site.companyLinkedin].filter(Boolean),
      },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'G.H. Raisoni University, Amravati' },
      knowsAbout: ['UI/UX design', 'Web design', 'Frontend development', 'React', 'Next.js', 'Tailwind CSS', 'GSAP', 'Search engine optimization'],
      sameAs: [site.linkedin, site.github, ...site.profiles].filter(Boolean),
    },
    {
      '@type': 'WebSite',
      '@id': `${address}/#website`,
      name: site.name,
      url: address,
      inLanguage: 'en',
      publisher: { '@id': `${address}/#person` },
    },
  ],
};

// Runs before anything is drawn. The logo screen shows only on the first visit in a tab,
// not on a refresh or when someone opens a direct link such as /#work.
const remember = `try {
  var root = document.documentElement;
  if (sessionStorage.getItem('seen') || location.hash) root.setAttribute('data-seen', 'load');
  // After a refresh the Work section waits until it knows which project was on
  if (/reload|back/.test(performance.getEntriesByType('navigation')[0]?.type)) root.setAttribute('data-still', '');
  sessionStorage.setItem('seen', '1');
} catch (e) {}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: remember }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <SmoothScroll>
          <Navbar />
          <div className="sheet">{children}</div>
          <EnquiryPanel />
          <PageCover />
        </SmoothScroll>
        {/* Vercel Web Analytics: visits and clicks, no cookies. Turn it on in the Vercel project
            under Analytics. Only loads on the live site, not while you work locally. */}
        {process.env.NODE_ENV === 'production' && (
          <>
            <Script id="analytics-queue" strategy="afterInteractive">
              {'window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };'}
            </Script>
            <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
          </>
        )}
      </body>
    </html>
  );
}