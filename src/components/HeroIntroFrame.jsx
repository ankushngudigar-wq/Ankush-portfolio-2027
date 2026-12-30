import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useMotionValueEvent, useTransform } from 'framer-motion';
import { EDITORIAL_EASE } from './MotionPrimitives.jsx';

/**
 * Hero-only Figma-style cursor drag-to-create entrance:
 * 1. An animated #FF3C00 cursor appears at the top-left corner and drags diagonally
 *    to the bottom-right corner, actively pulling open an empty rounded selection frame
 *    with a live W × H monospace dimension pill and 4 crisp corner handles.
 * 2. When the cursor completes the drag, the orange selection box settles smoothly into
 *    the white Hero artboard with hairline border, handles, and top metadata labels.
 * 3. Uses Framer Motion values for smooth 60fps choreography with zero layout shift.
 */
export function HeroIntroFrame({ label, rightLabel, children, className = '' }) {
  const frameRef = useRef(null);
  const [size, setSize] = useState({ width: 900, height: 468 });
  const [dragComplete, setDragComplete] = useState(false);

  // Normalized drag progress 0 -> 1
  const progress = useMotionValue(0);
  const [dimLabel, setDimLabel] = useState('0 × 0');

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return undefined;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ width: Math.round(rect.width), height: Math.round(rect.height) });
      }
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Run the smooth cursor drag once on mount (respects prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      progress.set(1);
      setDragComplete(true);
      return undefined;
    }

    progress.set(0);
    setDragComplete(false);

    const controls = animate(progress, 1, {
      duration: 0.88,
      delay: 0.12,
      ease: EDITORIAL_EASE,
      onComplete: () => {
        setDragComplete(true);
      },
    });

    return () => controls.stop();
  }, [progress]);

  // Update the live monospace dimension badge smoothly as the frame is dragged open
  useMotionValueEvent(progress, 'change', (v) => {
    const w = Math.max(0, Math.round(v * size.width));
    const h = Math.max(0, Math.round(v * size.height));
    setDimLabel(`${w} × ${h}`);
  });

  // Live frame dimensions and dragging cursor coordinates
  const dragWidth = useTransform(progress, (v) => `${Math.max(v * 100, 0)}%`);
  const dragHeight = useTransform(progress, (v) => `${Math.max(v * 100, 0)}%`);
  const cursorX = useTransform(progress, (v) => v * size.width);
  const cursorY = useTransform(progress, (v) => v * size.height);

  return (
    <div className={`relative ${className}`}>
      {/* Top metadata bar fades in right after cursor finishes creating the frame */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.92, ease: EDITORIAL_EASE }}
        className="mb-2.5 flex items-center justify-between gap-4 px-0.5"
      >
        <span className="font-mono-label inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.06em] text-black/55">
          {label}
        </span>
        {rightLabel && <div className="flex items-center">{rightLabel}</div>}
      </motion.div>

      {/* Full-size layout placeholder prevents any CLS while the frame drags open */}
      <div ref={frameRef} className="relative p-7 sm:p-10 md:p-12">
        {/* Step 1: Live Figma drag-to-create selection box pulled from (0,0) -> (W,H) */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: dragComplete ? 0 : 1 }}
          transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
          style={{ width: dragWidth, height: dragHeight }}
          className="pointer-events-none absolute top-0 left-0 z-30 border border-[#FF3C00] bg-[#FF3C00]/[0.06]"
        >
          {/* Four crisp 7x7px orange corner handles following the dragged box */}
          <span className="absolute -top-[3.5px] -left-[3.5px] h-[7px] w-[7px] border border-[#FF3C00] bg-white" />
          <span className="absolute -top-[3.5px] -right-[3.5px] h-[7px] w-[7px] border border-[#FF3C00] bg-white" />
          <span className="absolute -bottom-[3.5px] -left-[3.5px] h-[7px] w-[7px] border border-[#FF3C00] bg-white" />
          <span className="absolute -bottom-[3.5px] -right-[3.5px] h-[7px] w-[7px] border border-[#FF3C00] bg-white" />

          {/* Floating live monospace dimension pill anchored at bottom-right edge */}
          <span className="font-mono-label absolute right-0 -bottom-7 whitespace-nowrap bg-[#FF3C00] px-1.5 py-0.5 text-[10px] leading-none tracking-[0.04em] text-white shadow-sm">
            {dimLabel}
          </span>
        </motion.div>

        {/* Live animated #FF3C00 dragging cursor moving diagonally from top-left to bottom-right */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: dragComplete ? 0 : 1 }}
          transition={{ duration: 0.32, delay: 0.08, ease: EDITORIAL_EASE }}
          style={{ x: cursorX, y: cursorY }}
          className="pointer-events-none absolute top-0 left-0 z-40 -mt-[2px] -ml-[2px]"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 18 18"
            fill="none"
            className="text-[#FF3C00] drop-shadow-[0_4px_10px_rgba(255,60,0,0.45)]"
          >
            <path
              d="M2.5 2L7.1 15.8L9.6 9.9L15.5 7.4L2.5 2Z"
              fill="currentColor"
              stroke="#0A0A0A"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        {/* Step 2: Crisp settled white artboard surface fades in smoothly as drag finishes */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.48, delay: 0.78, ease: EDITORIAL_EASE }}
          className="pointer-events-none absolute inset-0 border border-black/14 bg-white"
        />

        {/* Final settled corner anchor handles */}
        {[
          'top-[-4.5px] left-[-4.5px]',
          'top-[-4.5px] right-[-4.5px]',
          'bottom-[-4.5px] left-[-4.5px]',
          'bottom-[-4.5px] right-[-4.5px]',
        ].map((pos) => (
          <motion.span
            key={pos}
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.32, delay: 0.88, ease: EDITORIAL_EASE }}
            className={`pointer-events-none absolute z-20 h-[9px] w-[9px] border border-black/35 bg-[#FFF9F2] ${pos}`}
          />
        ))}

        {/* Existing hero inner content */}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
