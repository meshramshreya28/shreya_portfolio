import Hero from '@/components/Hero';
import Statement from '@/components/Statement';
import Tunnel from '@/components/Tunnel';
import About from '@/components/About';
import Work from '@/components/Work';
import Profile from '@/components/Profile';
import Journey from '@/components/Journey';
import Lab from '@/components/Lab';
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
        <Statement />
        <Profile />
        <Journey />
        <Lab />
      </main>
      <Contact />
    </>
  );
}