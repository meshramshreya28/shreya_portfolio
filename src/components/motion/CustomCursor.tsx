'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isPointer, setIsPointer] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // High-performance smooth spring
  const springX = useSpring(mouseX, { damping: 30, stiffness: 350, mass: 0.35 });
  const springY = useSpring(mouseY, { damping: 30, stiffness: 350, mass: 0.35 });

  useEffect(() => {
    // Only enable on desktop pointer devices
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest('[data-cursor]');
      const clickable = target.closest('a, button, input, textarea, [role="button"]');

      if (cursorEl) {
        setIsHovered(true);
        const text = cursorEl.getAttribute('data-cursor') || '';
        setCursorText(text);
      } else if (clickable) {
        setIsPointer(true);
        setIsHovered(false);
        setCursorText('');
      } else {
        setIsPointer(false);
        setIsHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Precision Center Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] w-1.5 h-1.5 bg-[#F4F1EB] rounded-full mix-blend-difference"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 0 : isPointer ? 1.5 : 1,
          opacity: isHovered ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Outer Follower Ring / Badge */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] flex items-center justify-center rounded-full border mix-blend-difference backdrop-blur-[1px]"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovered ? 88 : isPointer ? 48 : 28,
          height: isHovered ? 88 : isPointer ? 48 : 28,
          borderColor: isHovered ? 'rgba(244, 241, 235, 1)' : isPointer ? 'rgba(204, 204, 204, 0.8)' : 'rgba(204, 204, 204, 0.4)',
          backgroundColor: isHovered ? 'rgba(244, 241, 235, 0.95)' : isPointer ? 'rgba(244, 241, 235, 0.08)' : 'rgba(244, 241, 235, 0)',
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      >
        {isHovered && cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="font-mono text-[9px] font-semibold tracking-widest text-[#0A0A0A] uppercase select-none text-center px-1 leading-tight"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
