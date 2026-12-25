'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ReactLenis, useLenis } from 'lenis/react';

function RouteScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    // A modal or a pinned section can leave Lenis stopped or holding the old
    // page measurements while the App Router swaps the route underneath it.
    // Start it again and measure the new document before the first scroll.
    lenis?.start();
    lenis?.resize();
    lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    requestAnimationFrame(() => lenis?.resize());
  }, [pathname, lenis]);

  return null;
}

export default function SmoothScroll({ children }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return (
    <ReactLenis root options={{ lerp: reduced ? 1 : 0.1, smoothWheel: !reduced, anchors: true }}>
      <RouteScrollReset />
      {children}
    </ReactLenis>
  );
}