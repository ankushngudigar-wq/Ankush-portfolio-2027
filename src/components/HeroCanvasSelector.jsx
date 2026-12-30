import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Lightweight Figma-style drag-to-create selection frame scoped strictly to
 * the empty hero background area. Never modifies global styles or blocks clicks.
 */
export function useHeroCanvasDrag(containerRef) {
  const [frame, setFrame] = useState(null); // { x, y, width, height }
  const [isDragging, setIsDragging] = useState(false);
  const startRef = useRef(null);
  const fadeTimerRef = useRef(null);

  const clearFadeTimer = () => {
    if (fadeTimerRef.current) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  };

  const handlePointerDown = useCallback(
    (e) => {
      // Only primary mouse button or touch/pen
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      const target = e.target;
      // Ignore clicks on interactive controls, text, images, or the hero artboard itself
      if (
        target instanceof Element &&
        target.closest(
          'a, button, input, textarea, select, img, h1, h2, h3, p, span, [role="button"], [data-no-drag="true"]'
        )
      ) {
        return;
      }

      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const startX = e.clientX - rect.left;
      const startY = e.clientY - rect.top;

      clearFadeTimer();
      startRef.current = { x: startX, y: startY, rect };
      setIsDragging(true);
      setFrame(null);

      // Prevent native text highlighting while sketching a frame on the empty canvas
      e.preventDefault();
    },
    [containerRef]
  );

  useEffect(() => {
    if (!isDragging) return undefined;

    const handlePointerMove = (e) => {
      const start = startRef.current;
      const container = containerRef.current;
      if (!start || !container) return;

      const rect = container.getBoundingClientRect();
      const currX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
      const currY = Math.max(0, Math.min(rect.height, e.clientY - rect.top));

      const width = Math.abs(currX - start.x);
      const height = Math.abs(currY - start.y);

      // Ignore tiny incidental clicks under 4px
      if (width < 4 && height < 4) return;

      setFrame({
        x: Math.min(start.x, currX),
        y: Math.min(start.y, currY),
        width,
        height,
      });
    };

    const handlePointerUp = () => {
      setIsDragging(false);
      startRef.current = null;
      // Trigger smooth 0.4s fade-out immediately upon release
      clearFadeTimer();
      fadeTimerRef.current = window.setTimeout(() => {
        setFrame(null);
      }, 60);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [isDragging, containerRef]);

  useEffect(() => {
    return () => clearFadeTimer();
  }, []);

  return { frame, handlePointerDown };
}

/**
 * Pure pointer-events-none visual overlay rendering the live selection frame,
 * four 6x6px corner anchor handles, and floating bottom-right live dimension pill.
 */
export function HeroSelectionOverlay({ frame }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[15] overflow-hidden select-none"
    >
      <AnimatePresence>
        {frame && (
          <motion.div
            key="hero-drag-frame"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.08, ease: 'easeOut' } }}
            exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
            style={{
              transform: `translate3d(${frame.x}px, ${frame.y}px, 0)`,
              width: `${frame.width}px`,
              height: `${frame.height}px`,
            }}
            className="absolute top-0 left-0 border border-[#FF3C00] bg-[#FF3C00]/5"
          >
            {/* Four crisp 6x6px square corner handles */}
            <span className="absolute -top-[3px] -left-[3px] h-[6px] w-[6px] border border-[#FF3C00] bg-white" />
            <span className="absolute -top-[3px] -right-[3px] h-[6px] w-[6px] border border-[#FF3C00] bg-white" />
            <span className="absolute -bottom-[3px] -left-[3px] h-[6px] w-[6px] border border-[#FF3C00] bg-white" />
            <span className="absolute -bottom-[3px] -right-[3px] h-[6px] w-[6px] border border-[#FF3C00] bg-white" />

            {/* Floating monospace live dimension pill */}
            <span className="font-mono-label absolute right-0 -bottom-7 whitespace-nowrap rounded-[3px] bg-[#FF3C00] px-1.5 py-0.5 text-[10px] leading-none tracking-[0.04em] text-white shadow-sm">
              {Math.round(frame.width)} × {Math.round(frame.height)}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
