import Hero from '@/components/Hero';
import Tunnel from '@/components/Tunnel';
import About from '@/components/About';
import Work from '@/components/Work';
import Me from '@/components/Me';
import Proof from '@/components/Proof';
import Contact from '@/components/Contact';

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Tunnel />
        <About />
        <Work />
        <Me />
        <Proof />
      </main>
      <Contact />
    </>
  );
}