'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Copy, Check, ArrowUp } from 'lucide-react';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const emailAddress = 'meshramshreya21@gmail.com';

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      className="py-28 sm:py-36 md:py-48 px-5 sm:px-8 md:px-12 bg-[#0A0A0A] text-[#F4F1EB] relative select-none border-t border-[#262626]"
    >
      <div className="max-w-[1720px] mx-auto flex flex-col gap-24 sm:gap-32">
        
        {/* Massive Editorial Closing Callout */}
        <div className="flex flex-col gap-8 max-w-6xl">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.24em] text-[#929292] uppercase">
            <span className="text-[#F4F1EB] font-medium">07 // INITIATION</span>
            <span>/</span>
            <span>COMMISSIONS & INQUIRIES</span>
          </div>

          <h2 className="clamp-section font-display uppercase tracking-[-0.045em] text-[#F4F1EB] leading-[0.9]">
            LET&apos;S CRAFT SOMETHING <br />
            <span className="font-editorial-serif lowercase font-normal text-[#CCCCCC] tracking-normal">
              remarkable
            </span>{' '}
            TOGETHER.
          </h2>

          <p className="text-lg sm:text-xl leading-relaxed text-[#CCCCCC] font-sans font-normal max-w-2xl">
            Currently accepting select freelance inquiries, creative frontend commissions, and full-time engineering opportunities. Let&apos;s talk about your next project.
          </p>
        </div>

        {/* Interactive Action Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-y border-[#262626] py-12">
          
          {/* Main Direct Email Action */}
          <div className="col-span-1 lg:col-span-6 flex flex-col gap-4">
            <span className="font-mono text-xs tracking-widest text-[#929292] uppercase">
              DIRECT INQUIRY //
            </span>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={`mailto:${emailAddress}`}
                className="px-6 py-4 border border-[#F4F1EB] bg-[#F4F1EB] text-[#0A0A0A] font-mono text-sm sm:text-base tracking-wider uppercase font-medium hover:bg-[#CCCCCC] transition-colors flex items-center justify-center gap-3"
              >
                <span>SEND DIRECT EMAIL</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                onClick={copyEmailToClipboard}
                className="px-5 py-4 border border-[#262626] bg-[#151515] font-mono text-xs tracking-wider uppercase text-[#CCCCCC] hover:border-[#CCCCCC] hover:text-[#F4F1EB] transition-colors flex items-center justify-center gap-2"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#F4F1EB]" />
                    <span className="text-[#F4F1EB]">ADDRESS COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#929292]" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>
            </div>

            <span className="font-mono text-xs text-[#929292] tracking-wider pt-1">
              {emailAddress}
            </span>
          </div>

          {/* Social Channels Network */}
          <div className="col-span-1 lg:col-span-6 flex flex-col gap-4 lg:border-l lg:border-[#262626] lg:pl-10">
            <span className="font-mono text-xs tracking-widest text-[#929292] uppercase">
              NETWORK CHANNELS //
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs tracking-wider uppercase">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-4 border border-[#262626] bg-[#151515] hover:border-[#CCCCCC] hover:bg-[#262626] transition-colors flex items-center justify-between text-[#CCCCCC] hover:text-[#F4F1EB]"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#929292]" />
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-4 border border-[#262626] bg-[#151515] hover:border-[#CCCCCC] hover:bg-[#262626] transition-colors flex items-center justify-between text-[#CCCCCC] hover:text-[#F4F1EB]"
              >
                <span>GITHUB</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#929292]" />
              </a>

              <a
                href={`mailto:${emailAddress}`}
                className="p-4 border border-[#262626] bg-[#151515] hover:border-[#CCCCCC] hover:bg-[#262626] transition-colors flex items-center justify-between text-[#CCCCCC] hover:text-[#F4F1EB]"
              >
                <span>ELECTRONIC MAIL</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#929292]" />
              </a>

              <a
                href="#"
                className="p-4 border border-[#262626] bg-[#151515] hover:border-[#CCCCCC] hover:bg-[#262626] transition-colors flex items-center justify-between text-[#CCCCCC] hover:text-[#F4F1EB]"
              >
                <span>CURRICULUM VITAE</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#929292]" />
              </a>
            </div>
          </div>

        </div>

        {/* Detailed Technical Colophon */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 font-mono text-[11px] tracking-wider uppercase text-[#929292] border-b border-[#262626] pb-12">
          <div className="md:col-span-3 flex flex-col gap-1">
            <span className="text-[#F4F1EB] font-medium">TYPOGRAPHY SYSTEM</span>
            <span>GEIST SANS (VERCEL)</span>
            <span>INSTRUMENT SERIF (RODRIGO FUENZALIDA)</span>
            <span>GEIST MONO</span>
          </div>

          <div className="md:col-span-3 flex flex-col gap-1">
            <span className="text-[#F4F1EB] font-medium">TECHNICAL STACK</span>
            <span>NEXT.JS 16 (TURBOPACK)</span>
            <span>REACT 19 CORE ENGINE</span>
            <span>TAILWIND CSS v4</span>
            <span>FRAMER MOTION & LENIS SCROLL</span>
          </div>

          <div className="md:col-span-3 flex flex-col gap-1">
            <span className="text-[#F4F1EB] font-medium">COORDINATES & TIME</span>
            <span>19.0760° N, 72.8777° E</span>
            <span>MUMBAI, INDIA [UTC +05:30]</span>
            <span>DESIGNED & ENGINEERED IN 2026</span>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end">
            <span className="text-[#F4F1EB] font-medium">SHREYA MESHRAM</span>
            <button
              onClick={scrollToTop}
              className="mt-4 md:mt-0 flex items-center gap-2 px-3 py-1.5 border border-[#262626] bg-[#151515] text-[#F4F1EB] hover:border-[#CCCCCC] transition-colors"
            >
              <span>BACK TO SUMMIT</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Final Copyright Row */}
        <footer className="flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] tracking-[0.2em] uppercase text-[#929292]">
          <span>© 2026 SHREYA MESHRAM. ALL RIGHTS RESERVED.</span>
          <span>CURATED MONOCHROME PORTFOLIO EDITION 04</span>
        </footer>

      </div>
    </section>
  );
}
