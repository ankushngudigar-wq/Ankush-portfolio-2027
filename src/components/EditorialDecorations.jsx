import React from 'react';
import { motion } from 'framer-motion';
import { EDITORIAL_EASE } from './MotionPrimitives.jsx';

/**
 * Architectural drafting ribbons matching affinitty's smooth stroke draw-in on load
 * in restrained monochrome ink, with a whisper of #FF3C00 anchor dot.
 */
export function HeroDraftingCurves() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Left sweeping ribbon */}
      <svg
        className="absolute -left-24 top-14 hidden h-[380px] w-[380px] text-black/[0.085] md:block"
        viewBox="0 0 380 380"
        fill="none"
      >
        <motion.path
          d="M-10 305 C 95 305, 210 190, 158 95 C 116 20, 42 115, 100 200 C 152 275, 275 225, 360 258"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>

      {/* Right sweeping ribbon with tiny orange anchor node */}
      <svg
        className="absolute -right-16 top-24 hidden h-[340px] w-[340px] text-black/[0.085] md:block"
        viewBox="0 0 340 340"
        fill="none"
      >
        <motion.path
          d="M22 65 C 138 42, 265 116, 244 218 C 228 292, 118 286, 165 196 C 196 136, 270 138, 338 122"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.4, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
        />
        <motion.circle
          cx="244"
          cy="218"
          r="4"
          fill="#FF3C00"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.5, ease: EDITORIAL_EASE }}
        />
      </svg>
    </div>
  );
}

/**
 * Dark-mode footer drafting loops drawing in smoothly on scroll.
 */
export function FooterDraftingCurves() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.2, ease: EDITORIAL_EASE }}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        className="absolute -left-24 top-12 h-[420px] w-[420px] text-white/[0.065]"
        viewBox="0 0 420 420"
        fill="none"
      >
        <motion.path
          d="M-20 340 C 120 320, 230 200, 170 95 C 125 18, 45 120, 110 215 C 165 295, 290 255, 390 285"
          stroke="currentColor"
          strokeWidth="1.25"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
      <svg
        className="absolute -right-24 bottom-8 h-[400px] w-[400px] text-white/[0.065]"
        viewBox="0 0 400 400"
        fill="none"
      >
        <motion.path
          d="M40 90 C 160 55, 295 135, 270 250 C 250 335, 130 315, 185 215 C 225 142, 315 150, 410 130"
          stroke="currentColor"
          strokeWidth="1.25"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 2.4, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
    </motion.div>
  );
}

/**
 * Multiplayer cursor + role pill with subtle continuous vertical bob matching affinitty.framer.website.
 */
export function CursorTag({ label, delay = 0.45 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 14, y: 12 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.8, delay, ease: EDITORIAL_EASE }}
      className="pointer-events-none hidden sm:inline-flex"
    >
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        className="inline-flex items-start gap-1"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          className="-mt-1 text-[#FF3C00]"
        >
          <path
            d="M2.5 2L7.1 15.8L9.6 9.9L15.5 7.4L2.5 2Z"
            fill="currentColor"
            stroke="#0A0A0A"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
        <span className="font-mono-label mt-2.5 rounded-full bg-[#FF3C00] px-3.5 py-1.5 text-[11.5px] font-medium leading-none tracking-[0.02em] text-white shadow-[0_8px_22px_-8px_rgba(255,60,0,0.6)]">
          {label}
        </span>
      </motion.div>
    </motion.div>
  );
}
