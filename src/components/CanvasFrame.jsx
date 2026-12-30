import React from 'react';

/**
 * Reusable sharp-cornered editorial artboard frame matching affinitty.framer.website
 * (1px border, 9x9px corner anchor handles at -4px, optional pill/layer labels).
 */
export function CanvasFrame({
  children,
  label,
  labelIcon,
  labelPill = false,
  rightLabel,
  className = '',
  innerClassName = '',
  interactive = false,
  tone = 'light', // 'light' | 'dark'
  showHandles = true,
  handleSize = 'md', // 'md' (9px) | 'sm' (7px)
  onClick,
  as = 'div',
}) {
  const Component = as;
  const isDark = tone === 'dark';

  const borderClass = interactive
    ? isDark
      ? 'border-white/14 group-hover:border-[#FF3C00]'
      : 'border-black/15 group-hover:border-[#FF3C00]'
    : isDark
      ? 'border-white/12'
      : 'border-black/14';

  const handleClass = interactive
    ? isDark
      ? 'border-white/30 bg-[#0A0A0A] group-hover:border-[#FF3C00] group-hover:bg-[#FF3C00]'
      : 'border-black/35 bg-[#FFF9F2] group-hover:border-[#FF3C00] group-hover:bg-[#FF3C00]'
    : isDark
      ? 'border-[#555550] bg-[#0A0A0A]'
      : 'border-black/35 bg-[#FFF9F2]';

  const sizeClass = handleSize === 'sm' ? 'h-[7px] w-[7px]' : 'h-[9px] w-[9px]';
  const offsetPos = handleSize === 'sm' ? '3.5px' : '4.5px';

  return (
    <Component
      onClick={onClick}
      className={`group relative ${interactive ? 'cursor-pointer' : ''} ${className}`}
    >
      {(label || rightLabel) && (
        <div className="mb-2.5 flex items-center justify-between gap-4 px-0.5">
          <div className="flex items-center gap-1.5">
            {label && (
              <span
                className={`font-mono-label inline-flex items-center gap-1.5 text-[11px] tracking-[0.04em] transition-colors duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  labelPill
                    ? 'rounded-[4px] border border-black/15 bg-white px-2 py-1 text-black/80 group-hover:border-[#FF3C00] group-hover:bg-[#FF3C00] group-hover:text-white'
                    : isDark
                      ? 'uppercase text-white/55'
                      : interactive
                        ? 'uppercase text-black/55 group-hover:text-[#FF3C00]'
                        : 'uppercase text-black/55'
                }`}
              >
                {labelIcon}
                {label}
              </span>
            )}
          </div>
          {rightLabel && <div className="flex items-center">{rightLabel}</div>}
        </div>
      )}

      <div
        className={`relative border transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${borderClass} ${
          isDark ? 'bg-white/[0.06] text-white' : 'bg-white text-black'
        } ${innerClassName}`}
      >
        {showHandles && (
          <>
            <span
              aria-hidden="true"
              style={{ top: `-${offsetPos}`, left: `-${offsetPos}` }}
              className={`pointer-events-none absolute border transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${sizeClass} ${handleClass}`}
            />
            <span
              aria-hidden="true"
              style={{ top: `-${offsetPos}`, right: `-${offsetPos}` }}
              className={`pointer-events-none absolute border transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${sizeClass} ${handleClass}`}
            />
            <span
              aria-hidden="true"
              style={{ bottom: `-${offsetPos}`, left: `-${offsetPos}` }}
              className={`pointer-events-none absolute border transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${sizeClass} ${handleClass}`}
            />
            <span
              aria-hidden="true"
              style={{ bottom: `-${offsetPos}`, right: `-${offsetPos}` }}
              className={`pointer-events-none absolute border transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${sizeClass} ${handleClass}`}
            />
          </>
        )}

        {children}
      </div>
    </Component>
  );
}

/**
 * Miniature framed section eyebrow with subtle blinking underscore (`Featured projects_`).
 */
export function SectionEyebrow({ text, tone = 'light' }) {
  const isDark = tone === 'dark';
  const cleanText = text.endsWith('_') ? text.slice(0, -1) : text;
  const hasUnderscore = text.endsWith('_');

  return (
    <span
      className={`font-mono-label relative inline-flex items-center border px-3 py-1.5 text-[11px] uppercase tracking-[0.08em] ${
        isDark
          ? 'border-white/20 bg-[#141413] text-white/85'
          : 'border-black/15 bg-white text-black'
      }`}
    >
      <span
        aria-hidden="true"
        className={`absolute -top-[3px] -left-[3px] h-[5px] w-[5px] border ${
          isDark ? 'border-white/35 bg-[#0A0A0A]' : 'border-black/35 bg-[#FFF9F2]'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute -top-[3px] -right-[3px] h-[5px] w-[5px] border ${
          isDark ? 'border-white/35 bg-[#0A0A0A]' : 'border-black/35 bg-[#FFF9F2]'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute -bottom-[3px] -left-[3px] h-[5px] w-[5px] border ${
          isDark ? 'border-white/35 bg-[#0A0A0A]' : 'border-black/35 bg-[#FFF9F2]'
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute -bottom-[3px] -right-[3px] h-[5px] w-[5px] border ${
          isDark ? 'border-white/35 bg-[#0A0A0A]' : 'border-black/35 bg-[#FFF9F2]'
        }`}
      />
      {cleanText}
      {hasUnderscore && <span className="eyebrow-cursor ml-[1px] font-medium">_</span>}
    </span>
  );
}
