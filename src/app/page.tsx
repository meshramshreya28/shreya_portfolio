import Navbar from '@/components/navigation/Navbar';
import Hero from '@/components/hero/Hero';
import IntroStatement from '@/components/about/IntroStatement';
import SelectedWork from '@/components/work/SelectedWork';
import MotionStrip from '@/components/motion/MotionStrip';
import Playground from '@/components/playground/Playground';
import Skills from '@/components/skills/Skills';
import Experience from '@/components/experience/Experience';
import About from '@/components/about/About';
import Contact from '@/components/contact/Contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0A0A0A] text-[#F4F1EB] selection:bg-[#F4F1EB] selection:text-[#0A0A0A]">
      <Navbar />
      <main className="flex flex-col w-full">
        {/* 00 — HERO [Jet Black #0A0A0A] */}
        <Hero />

        {/* 01 — MANIFESTO [Warm White #F4F1EB] */}
        <IntroStatement />

        {/* 02 — ARCHIVE / SELECTED WORK [Jet Black #0A0A0A] */}
        <SelectedWork />

        {/* MOTION DIVIDER [Jet Black #0A0A0A] */}
        <MotionStrip />

        {/* 03 — CREATIVE DEV PLAYGROUND [Warm White #F4F1EB] */}
        <Playground />

        {/* 04 — CAPABILITIES & ARCHITECTURE [Jet Black #0A0A0A] */}
        <Skills />

        {/* 05 — CHRONOLOGY & DELIVERABLES [Soft Black #151515] */}
        <Experience />

        {/* 06 — THE DEVELOPER [Warm White #F4F1EB] */}
        <About />

        {/* 07 — INITIATION & COLOPHON [Jet Black #0A0A0A] */}
        <Contact />
      </main>
    </div>
  );
}
