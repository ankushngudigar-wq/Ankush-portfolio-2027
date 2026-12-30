import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Home, Layers, Mail, User } from 'lucide-react';
import { EDITORIAL_EASE, SPRING_DOCK } from './MotionPrimitives.jsx';

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'work', label: 'Work', icon: Layers },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'contact', label: 'Contact', icon: Mail },
];

/**
 * Nested floating bottom dock matching affinitty.framer.website's exact tactile construction:
 * outer #2C2C2C shell (rounded-[12px], p-1) -> inner #444444 rail (rounded-[8px], p-1)
 * -> active black tile with crisp highlight border and #FF3C00 icon accent.
 */
export function FloatingDock({ onNavigate }) {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    let ticking = false;

    const updateActive = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollBottom >= docHeight - 120) {
        setActiveId('contact');
        return;
      }

      const probeY = window.innerHeight * 0.4;
      let current = navItems[0].id;

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = item.id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <motion.nav
      aria-label="Primary navigation"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.35, ease: EDITORIAL_EASE }}
      className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2"
    >
      {/* Outer charcoal bezel (#2C2C2C) */}
      <div className="rounded-[12px] bg-[#2C2C2C] p-1 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,255,255,0.08)]">
        {/* Inner rail (#444444) */}
        <div className="flex items-center gap-1.5 rounded-[8px] bg-[#444444] p-1">
          {navItems.map(({ id, label, icon: Icon }) => {
            const isActive = activeId === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-label={label}
                title={label}
                onClick={(e) => {
                  setActiveId(id);
                  if (onNavigate) onNavigate(e, `#${id}`);
                }}
                className={`group/dock relative flex h-9 w-9 items-center justify-center rounded-[8px] transition-colors duration-300 ${
                  isActive ? 'text-[#FF3C00]' : 'text-white/90 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dock-active-indicator"
                    transition={SPRING_DOCK}
                    className="pointer-events-none absolute inset-0 rounded-[8px] border border-white/25 bg-black shadow-[1px_1px_2px_rgba(0,0,0,0.3)]"
                  />
                )}
                <Icon
                  className="relative z-10 h-[18px] w-[18px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/dock:scale-105"
                  strokeWidth={1.7}
                />
                <span className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-[4px] border border-white/15 bg-[#121211] px-2.5 py-1 font-mono-label text-[10px] uppercase tracking-[0.06em] text-white opacity-0 shadow-lg transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/dock:translate-y-0 group-hover/dock:opacity-100">
                  {label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </motion.nav>
  );
}
