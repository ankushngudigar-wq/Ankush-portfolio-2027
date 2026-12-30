import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

function Word({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <span className="relative mr-[0.26em] inline-block">
      <span className="select-none text-black/15" aria-hidden="true">
        {word}
      </span>
      <motion.span style={{ opacity }} className="absolute inset-0 text-black">
        {word}
      </motion.span>
    </span>
  );
}

/**
 * Spring-smoothed word-by-word scroll-opacity reveal matching affinitty.framer.website
 * and gliding seamlessly in sync with Lenis inertia scrolling.
 */
export function ScrollRevealText({ text, className = '' }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.86', 'end 0.44'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.3,
  });

  const words = text.split(' ');

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(start + 1.45 / words.length, 1);
        return (
          <Word
            key={`${word}-${index}`}
            word={word}
            progress={smoothProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}
