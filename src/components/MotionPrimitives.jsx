import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Weighted, silky editorial Framer Motion constants.
 * Custom curve [0.16, 1, 0.3, 1] with 0.8s-1.0s durations — zero bouncy springs on reveals.
 * Strictly animates GPU-composited properties: transform & opacity only.
 */
export const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.12,
};

export const SMOOTH_TRANSITION = {
  duration: 0.85,
  ease: EDITORIAL_EASE,
};

export const HOVER_IMAGE_TRANSITION = {
  duration: 0.6,
  ease: EDITORIAL_EASE,
};

export const SPRING_CRISP = {
  duration: 0.35,
  ease: EDITORIAL_EASE,
};

export const SPRING_DOCK = {
  duration: 0.45,
  ease: EDITORIAL_EASE,
};

/**
 * Reusable scroll-triggered editorial fade & slide-up reveal.
 * y: 40 -> 0, opacity: 0 -> 1, duration: 0.85s, ease: [0.16, 1, 0.3, 1], once: true.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 40,
  duration = 0.85,
  as = 'div',
}) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Staggered hero entrance sequence (0.08s apart, smooth weighted settle).
 */
export const heroStaggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.08,
    },
  },
};

export const heroStaggerItem = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: EDITORIAL_EASE,
    },
  },
};

/**
 * Subtle magnetic hover link with animated #FF3C00 scaleX underline.
 */
export function MagneticNavLink({
  href,
  children,
  className = '',
  underline = true,
  onClick,
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 180, damping: 24, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 180, damping: 24, mass: 0.5 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.14);
    y.set(relY * 0.18);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`group/navlink relative inline-flex items-center ${className}`}
    >
      {children}
      {underline && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#FF3C00] transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/navlink:scale-x-100"
        />
      )}
    </motion.a>
  );
}
