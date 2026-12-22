'use client';

import { useEffect } from 'react';
import Logo from './Logo';

// Opening screen. The two halves of the logo slide in and lock together.
// The movement is pure CSS (see "Intro" in globals.css), so it can never get stuck.
export default function Intro() {
  // After leaving the home page, coming back does not show the logo screen again.
  useEffect(() => {
    const opened = Date.now();
    return () => {
      if (Date.now() - opened > 1500) document.documentElement.setAttribute('data-seen', '');
    };
  }, []);

  return (
    <div className="intro" aria-hidden="true">
      <Logo />
    </div>
  );
}
