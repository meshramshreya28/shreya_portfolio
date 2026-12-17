import type { Metadata } from 'next';
import './globals.css';
import SmoothScroll from '@/components/motion/SmoothScroll';
import Preloader from '@/components/motion/Preloader';
import CustomCursor from '@/components/motion/CustomCursor';
import { PreloaderProvider } from '@/context/PreloaderContext';

export const metadata: Metadata = {
  title: 'SHREYA — Creative Web Developer',
  description: 'Personal portfolio of Shreya, a creative developer engineering high-performance digital experiences at the intersection of design, motion, and code.',
  keywords: ['Creative Developer', 'Frontend Engineer', 'Web Developer', 'Shreya Meshram', 'Design Engineering', 'Next.js', 'Framer Motion'],
  openGraph: {
    title: 'SHREYA — Creative Web Developer',
    description: 'Engineering digital artifacts and high-performance interfaces at the intersection of design, motion, and code.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#0A0A0A] text-[#F4F1EB] selection:bg-[#F4F1EB] selection:text-[#0A0A0A]">
        <PreloaderProvider>
          <Preloader />
          <CustomCursor />
          <div className="grain-overlay" aria-hidden="true" />
          <SmoothScroll>
            {children}
          </SmoothScroll>
        </PreloaderProvider>
      </body>
    </html>
  );
}
