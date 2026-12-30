import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Compass, LayoutGrid, Layers, Sparkles } from 'lucide-react';
import { EDITORIAL_EASE, REVEAL_VIEWPORT } from './MotionPrimitives.jsx';

const iconMap = {
  layers: Layers,
  compass: Compass,
  grid: LayoutGrid,
  sparkles: Sparkles,
};

const themeClasses = {
  dark: 'bg-[#0E0E0D] text-white border-[#0E0E0D]',
  light: 'bg-white text-black border-black/14',
  accent: 'bg-[#FF3C00] text-[#0A0A0A] border-[#FF3C00]',
  stone: 'bg-[#F0EBE3] text-black border-black/12',
};

const mutedTextClasses = {
  dark: 'text-white/70',
  light: 'text-[#06060699]',
  accent: 'text-[#1D0B03]/85',
  stone: 'text-[#06060699]',
};

const indexClasses = {
  dark: 'text-white/45',
  light: 'text-black/40',
  accent: 'text-black/70',
  stone: 'text-black/45',
};

function FannedCard({ item, index, total, smoothProgress }) {
  const Icon = iconMap[item.icon] || Layers;

  const centerIndex = (total - 1) / 2;
  const offsetFromCenter = index - centerIndex;
  const targetX = offsetFromCenter * 246;
  const targetY = Math.abs(offsetFromCenter) * 14;
  const targetRotate = offsetFromCenter * 3.4;

  const initialRotate = (index % 2 === 0 ? -1 : 1) * (index + 1) * 1.1;

  const x = useTransform(smoothProgress, [0.08, 0.72], [0, targetX]);
  const y = useTransform(smoothProgress, [0.08, 0.72], [0, targetY]);
  const rotate = useTransform(smoothProgress, [0.08, 0.72], [initialRotate, targetRotate]);

  return (
    <motion.div
      style={{ x, y, rotate, zIndex: total - index }}
      whileHover={{ y: targetY - 12, rotate: 0, zIndex: 25 }}
      transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
      className={`absolute left-1/2 top-0 -ml-[120px] flex h-[304px] w-[240px] flex-col justify-between rounded-[6px] border p-6 shadow-[0_20px_44px_-26px_rgba(0,0,0,0.22)] transition-shadow duration-500 hover:shadow-[0_28px_56px_-24px_rgba(0,0,0,0.28)] ${
        themeClasses[item.theme] || themeClasses.light
      }`}
    >
      <div className="flex items-start justify-between">
        <span className={`font-mono-label text-[11px] tracking-[0.06em] ${indexClasses[item.theme]}`}>
          {item.index}
        </span>
        <Icon className="h-7 w-7" strokeWidth={1.4} />
      </div>

      <div>
        <h3 className="font-display text-[23px] font-medium leading-[1.16] tracking-[-0.025em]">
          {item.title}
        </h3>
        <p className={`mt-2.5 text-[13.5px] leading-[1.52] ${mutedTextClasses[item.theme]}`}>
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

/**
 * Scroll-driven fanned service cards using weighty damped inertia on desktop,
 * and smooth 0.85s fade-up reveals on tablet/mobile.
 */
export function ServicesFan({ items }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.9', 'center 0.45'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 24,
    mass: 0.45,
  });

  return (
    <div ref={sectionRef} className="w-full">
      <div className="relative mx-auto hidden h-[356px] w-full max-w-[1040px] items-start justify-center lg:flex">
        {items.map((item, idx) => (
          <FannedCard
            key={item.index}
            item={item}
            index={idx}
            total={items.length}
            smoothProgress={smoothProgress}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
        {items.map((item, idx) => {
          const Icon = iconMap[item.icon] || Layers;
          return (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.85, delay: idx * 0.08, ease: EDITORIAL_EASE }}
              className={`flex min-h-[224px] flex-col justify-between rounded-[6px] border p-6 ${
                themeClasses[item.theme] || themeClasses.light
              }`}
            >
              <div className="flex items-start justify-between">
                <span className={`font-mono-label text-[11px] tracking-[0.06em] ${indexClasses[item.theme]}`}>
                  {item.index}
                </span>
                <Icon className="h-6 w-6" strokeWidth={1.4} />
              </div>
              <div className="mt-8">
                <h3 className="font-display text-[22px] font-medium leading-[1.2] tracking-[-0.025em]">
                  {item.title}
                </h3>
                <p className={`mt-2 text-[14px] leading-[1.52] ${mutedTextClasses[item.theme]}`}>
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
