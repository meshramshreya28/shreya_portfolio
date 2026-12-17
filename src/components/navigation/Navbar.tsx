'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import Link from 'next/link';
import { usePreloader } from '@/context/PreloaderContext';

export default function Navbar() {
  const { isHeroReady } = usePreloader();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  // Live IST Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setCurrentTime(new Intl.DateTimeFormat('en-GB', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 30);

    if (latest > 180 && latest > previous && !menuOpen) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const navLinks = [
    { label: 'INDEX', href: '#hero', number: '00' },
    { label: 'WORK', href: '#work', number: '01' },
    { label: 'PLAYGROUND', href: '#playground', number: '02' },
    { label: 'CAPABILITIES', href: '#skills', number: '03' },
    { label: 'ABOUT', href: '#about', number: '04' },
    { label: 'CONTACT', href: '#contact', number: '05' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: '-100%', opacity: 0 },
        }}
        animate={isHeroReady ? (hidden ? 'hidden' : 'visible') : { y: -30, opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#0A0A0A]/95 border-b border-[#262626] backdrop-blur-md py-4'
            : 'bg-transparent py-5 sm:py-7 border-b border-transparent'
        }`}
      >
        <div className="w-full px-5 sm:px-8 md:px-12 flex items-center justify-between">
          {/* Brand Mark */}
          <Link
            href="/"
            className="flex items-center gap-2 text-[#F4F1EB] group"
          >
            <span className="font-display font-medium text-base sm:text-lg tracking-[-0.03em] uppercase">
              SHREYA®
            </span>
            <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.16em] text-[#929292] uppercase pl-1.5 border-l border-[#262626]">
              WEB DEVELOPER
            </span>
          </Link>

          {/* Center Info / Live Time (Desktop) */}
          <div className="hidden lg:flex items-center gap-4 font-mono text-[11px] tracking-[0.12em] text-[#929292] uppercase">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F4F1EB] animate-pulse" />
              <span className="text-[#CCCCCC]">AVAILABLE FOR COMMISSIONS</span>
            </span>
            <span className="text-[#262626]">/</span>
            <span>MUMBAI: {currentTime || '12:00:00'} IST</span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-8 font-mono text-[11px] tracking-[0.18em] text-[#929292]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#F4F1EB] transition-colors relative py-1 group"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#F4F1EB] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
              </a>
            ))}
          </nav>

          {/* Mobile Menu Trigger Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden font-mono text-[11px] tracking-[0.2em] uppercase text-[#F4F1EB] px-3 py-1.5 border border-[#262626] bg-[#151515] hover:bg-[#262626] transition-colors flex items-center gap-2"
            aria-label="Toggle Navigation Menu"
          >
            <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#F4F1EB]" />
          </button>
        </div>
      </motion.header>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 bg-[#0A0A0A] text-[#F4F1EB] flex flex-col justify-between p-6 sm:p-10 select-none overflow-y-auto"
          >
            {/* Top Bar inside Menu */}
            <div className="flex items-center justify-between border-b border-[#262626] pb-5">
              <span className="font-display font-medium text-lg uppercase tracking-tight">
                SHREYA®
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className="font-mono text-xs tracking-widest uppercase text-[#929292] hover:text-[#F4F1EB] px-3 py-1.5 border border-[#262626]"
              >
                CLOSE [×]
              </button>
            </div>

            {/* Menu Items */}
            <div className="flex flex-col gap-6 py-10 my-auto">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.06, duration: 0.4 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline justify-between py-2 border-b border-[#262626]/50"
                  >
                    <span className="font-display text-4xl sm:text-5xl uppercase tracking-[-0.03em] group-hover:pl-3 transition-all duration-200">
                      {link.label}
                    </span>
                    <span className="font-mono text-xs tracking-widest text-[#929292]">
                      [{link.number}]
                    </span>
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Bottom Meta in Menu */}
            <div className="border-t border-[#262626] pt-6 flex flex-col sm:flex-row justify-between gap-4 font-mono text-[11px] tracking-wider text-[#929292] uppercase">
              <div>
                <span>COORDINATES: 19.0760° N, 72.8777° E</span>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href="mailto:meshramshreya21@gmail.com"
                  className="hover:text-[#F4F1EB] transition-colors"
                >
                  EMAIL ↗
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F4F1EB] transition-colors"
                >
                  GITHUB ↗
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F4F1EB] transition-colors"
                >
                  LINKEDIN ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
