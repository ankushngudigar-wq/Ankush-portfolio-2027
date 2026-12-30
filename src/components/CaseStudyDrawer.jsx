import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Expand, Lock, Unlock, X } from 'lucide-react';
import { EDITORIAL_EASE, SPRING_CRISP } from './MotionPrimitives.jsx';
import { GalleryLightbox } from './GalleryLightbox.jsx';

/**
 * Full-height editorial case study drawer with AnimatePresence cross-fades
 * for project switching, an optional password gate (`isLocked` / `locked` + `password`),
 * and a minimalist 2-column masonry gallery with click-to-enlarge lightbox for gallery showcases.
 */
export function CaseStudyDrawer({ project, allProjects, onClose, onSelectProject }) {
  const [unlockedIds, setUnlockedIds] = useState(() => new Set());
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    setPasswordInput('');
    setPasswordError(false);
    setActiveCategory('All');
    setLightboxIndex(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape' && lightboxIndex === null) onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, lightboxIndex, onClose]);

  const currentIdx = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0 ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length] : null;
  const nextProject =
    currentIdx >= 0 ? allProjects[(currentIdx + 1) % allProjects.length] : null;

  const isLockedFlag = project?.isLocked ?? project?.locked ?? false;
  const isLocked = Boolean(isLockedFlag && project?.password && !unlockedIds.has(project.id));
  const isGalleryType = project?.type === 'gallery';

  const categories = useMemo(() => {
    if (!project?.gallery?.length) return [];
    const unique = Array.from(new Set(project.gallery.map((g) => g.category).filter(Boolean)));
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [project?.gallery]);

  const filteredGallery = useMemo(() => {
    if (!project?.gallery?.length) return [];
    if (activeCategory === 'All') return project.gallery;
    return project.gallery.filter((item) => item.category === activeCategory);
  }, [project?.gallery, activeCategory]);

  const handleUnlock = (e) => {
    e.preventDefault();
    if (!project) return;
    if (passwordInput.trim() === String(project.password)) {
      setUnlockedIds((prev) => {
        const next = new Set(prev);
        next.add(project.id);
        return next;
      });
      setPasswordError(false);
      setPasswordInput('');
    } else {
      setPasswordError(true);
    }
  };

  return (
    <>
      <AnimatePresence>
        {project && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={onClose}
              className="absolute inset-0 bg-[#0A0A0A]/55 backdrop-blur-[3px]"
            />

            {/* Slide-over editorial sheet */}
            <motion.aside
              initial={{ x: '100%', opacity: 0.85 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0.85 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="relative z-10 flex h-full w-full max-w-[820px] flex-col overflow-y-auto border-l border-[#D9D7CE] bg-[#F8F7F3] text-[#0A0A0A] shadow-2xl"
            >
              {/* Sticky drawer header */}
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#DDDBD3] bg-[#F8F7F3]/95 px-6 py-4 backdrop-blur-md sm:px-10">
                <div className="flex items-center gap-2.5">
                  <span className="inline-block h-1.5 w-1.5 bg-[#FF3C00]" aria-hidden="true" />
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#585852]">
                    {isGalleryType ? 'Showcase' : 'Case study'} {project.index} · {project.client}
                  </span>
                </div>
                <motion.button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  whileHover={{ rotate: 90 }}
                  whileTap={{ scale: 0.92 }}
                  transition={SPRING_CRISP}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#D4D2C9] bg-white text-[#0A0A0A] transition-colors hover:border-[#FF3C00] hover:bg-[#FF3C00] hover:text-white"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </motion.button>
              </div>

              {/* Body content wrapped in AnimatePresence for smooth project & lock cross-fades */}
              <div className="flex-1 px-6 py-10 sm:px-10 sm:py-12">
                <AnimatePresence mode="wait">
                  {isLocked ? (
                    <motion.div
                      key={`gate-${project.id}`}
                      initial={{ opacity: 0, y: 16 }}
                      animate={
                        passwordError
                          ? { opacity: 1, y: 0, x: [0, -8, 8, -6, 6, 0] }
                          : { opacity: 1, y: 0, x: 0 }
                      }
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="mx-auto my-12 max-w-[440px] border border-[#D9D7CE] bg-white p-8 sm:p-10"
                    >
                      <div className="flex h-11 w-11 items-center justify-center border border-[#E2E0D8] bg-[#F8F7F3] text-[#FF3C00]">
                        <Lock className="h-5 w-5" strokeWidth={1.6} />
                      </div>
                      <p className="font-mono-label mt-5 text-[11px] uppercase tracking-[0.08em] text-[#7A7A73]">
                        Protected case study
                      </p>
                      <h2 className="font-display mt-2 text-[28px] font-medium leading-[1.15] tracking-[-0.025em]">
                        {project.title}
                      </h2>
                      <p className="mt-2.5 text-[14px] leading-[1.6] text-[#5C5C56]">
                        This project is under NDA. Enter the password to view the full process and outcomes.
                      </p>

                      <form onSubmit={handleUnlock} className="mt-6 space-y-3">
                        <input
                          type="password"
                          value={passwordInput}
                          onChange={(e) => {
                            setPasswordInput(e.target.value);
                            if (passwordError) setPasswordError(false);
                          }}
                          placeholder="Enter password"
                          autoFocus
                          className={`h-11 w-full border bg-[#FAF9F6] px-4 font-mono-label text-[13px] text-[#0A0A0A] outline-none transition-colors ${
                            passwordError
                              ? 'border-[#FF3C00]'
                              : 'border-[#D4D2C9] focus:border-[#0A0A0A]'
                          }`}
                        />
                        {passwordError && (
                          <p className="font-mono-label text-[11px] text-[#FF3C00]">
                            Incorrect password. Please try again.
                          </p>
                        )}
                        <motion.button
                          type="submit"
                          whileTap={{ scale: 0.98 }}
                          transition={SPRING_CRISP}
                          className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 border border-[#0A0A0A] bg-[#0A0A0A] px-5 text-[14px] font-medium text-white transition-colors hover:border-[#FF3C00] hover:bg-[#FF3C00]"
                        >
                          <Unlock className="h-4 w-4" strokeWidth={1.6} />
                          Unlock case study
                        </motion.button>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`content-${project.id}`}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                    >
                      <p className="font-mono-label text-[12px] text-[#7A7A73]">
                        {project.client} · {project.date}
                      </p>
                      <h2 className="font-display mt-3 text-[34px] font-medium leading-[1.1] tracking-[-0.025em] sm:text-[44px]">
                        {project.title}
                      </h2>
                      <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.6] text-[#55554F]">
                        {project.shortDescription}
                      </p>

                      {/* Metadata grid */}
                      <div className="mt-8 grid grid-cols-2 gap-6 border-y border-[#DDDBD3] py-6 sm:grid-cols-4">
                        <div>
                          <p className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#8A8A84]">
                            Role
                          </p>
                          <p className="mt-1.5 text-[13.5px] font-medium text-[#0A0A0A]">
                            {project.role}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#8A8A84]">
                            Timeline
                          </p>
                          <p className="mt-1.5 text-[13.5px] font-medium text-[#0A0A0A]">
                            {project.timeline}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#8A8A84]">
                            {isGalleryType ? 'Mediums' : 'Platform'}
                          </p>
                          <p className="mt-1.5 text-[13.5px] font-medium text-[#0A0A0A]">
                            {project.platform}
                          </p>
                        </div>
                        <div>
                          <p className="font-mono-label text-[10px] uppercase tracking-[0.08em] text-[#8A8A84]">
                            Tools
                          </p>
                          <p className="mt-1.5 text-[13.5px] font-medium text-[#0A0A0A]">
                            {project.tools?.join(', ')}
                          </p>
                        </div>
                      </div>

                      {/* Impact metrics */}
                      {project.metrics && project.metrics.length > 0 && (
                        <div className="mt-8 grid grid-cols-3 gap-4 border border-[#D9D7CE] bg-white p-5 sm:p-6">
                          {project.metrics.map((metric) => (
                            <div key={metric.label}>
                              <p className="font-display text-[26px] font-medium tracking-[-0.03em] text-[#FF3C00] sm:text-[32px]">
                                {metric.value}
                              </p>
                              <p className="mt-1 text-[12px] leading-[1.35] text-[#5C5C56]">
                                {metric.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Primary hero banner / mockup */}
                      {isGalleryType ? (
                        <div className="mt-8 border border-[#D9D7CE] bg-white p-2">
                          <div className="overflow-hidden bg-[#141413]">
                            <img
                              src={project.image}
                              alt={project.imageAlt || project.title}
                              className="h-auto w-full object-contain"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="mx-auto mt-8 max-w-[500px] border border-[#D9D7CE] bg-white p-2">
                          <div className="aspect-[3/4] w-full overflow-hidden bg-[#EAE9E4]">
                            <img
                              src={project.image}
                              alt={project.imageAlt || project.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>
                      )}

                      {/* Overview quote / narrative */}
                      <div className="mt-10 space-y-9">
                        <section>
                          <h3 className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#7D7D76]">
                            {isGalleryType ? 'Artist Note' : '01 / Context & Overview'}
                          </h3>
                          <p
                            className={`mt-3 ${
                              isGalleryType
                                ? 'font-display text-[21px] font-medium leading-[1.45] tracking-[-0.015em] text-[#141413] sm:text-[24px]'
                                : 'text-[15.5px] leading-[1.68] text-[#2A2A27]'
                            }`}
                          >
                            {isGalleryType ? `“${project.overview}”` : project.overview}
                          </p>
                        </section>

                        {/* Standard UX case study narrative sections */}
                        {!isGalleryType && project.challenge && (
                          <section>
                            <h3 className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#7D7D76]">
                              02 / The Challenge
                            </h3>
                            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#2A2A27]">
                              {project.challenge}
                            </p>
                          </section>
                        )}

                        {!isGalleryType && project.approach?.length > 0 && (
                          <section>
                            <h3 className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#7D7D76]">
                              03 / Design Approach
                            </h3>
                            <ul className="mt-3 space-y-3">
                              {project.approach.map((step, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#2A2A27]"
                                >
                                  <span className="font-mono-label mt-1 text-[11px] text-[#FF3C00]">
                                    0{i + 1}
                                  </span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ul>
                          </section>
                        )}

                        {!isGalleryType && project.outcome && (
                          <section className="border-t border-[#DDDBD3] pt-8">
                            <h3 className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#7D7D76]">
                              04 / Outcome & Impact
                            </h3>
                            <p className="mt-3 text-[16px] font-medium leading-[1.6] text-[#0A0A0A]">
                              {project.outcome}
                            </p>
                          </section>
                        )}

                        {/* Minimalist 2-column Masonry Gallery with hover zoom & click-to-enlarge */}
                        {filteredGallery.length > 0 && (
                          <section className="border-t border-[#DDDBD3] pt-9">
                            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                              <h3 className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-[#7D7D76]">
                                Selected Works ({String(filteredGallery.length).padStart(2, '0')})
                              </h3>

                              {categories.length > 0 && (
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {categories.map((cat) => {
                                    const active = activeCategory === cat;
                                    return (
                                      <button
                                        key={cat}
                                        type="button"
                                        onClick={() => setActiveCategory(cat)}
                                        className={`relative cursor-pointer border px-3 py-1 font-mono-label text-[10.5px] uppercase tracking-[0.06em] transition-colors ${
                                          active
                                            ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                                            : 'border-[#D9D7CE] bg-white text-[#5C5C56] hover:border-[#FF3C00] hover:text-[#FF3C00]'
                                        }`}
                                      >
                                        {cat}
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            </div>

                            <div className="columns-1 gap-4 space-y-4 sm:columns-2">
                              {filteredGallery.map((item, idx) => (
                                <motion.figure
                                  key={`${item.src}-${activeCategory}`}
                                  initial={{ opacity: 0, y: 18 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{
                                    duration: 0.45,
                                    delay: Math.min(idx * 0.035, 0.35),
                                    ease: EDITORIAL_EASE,
                                  }}
                                  onClick={() => setLightboxIndex(idx)}
                                  className="group/art mb-4 break-inside-avoid cursor-zoom-in border border-[#DDDBD3] bg-white p-2 transition-colors duration-300 hover:border-[#FF3C00]"
                                >
                                  <div className="relative overflow-hidden bg-[#EEEDE8]">
                                    <img
                                      src={item.src}
                                      alt={item.caption}
                                      loading="lazy"
                                      className="block h-auto w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/art:scale-[1.03]"
                                    />
                                    <span
                                      aria-hidden="true"
                                      className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center border border-white/25 bg-[#0A0A0A]/70 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/art:opacity-100"
                                    >
                                      <Expand className="h-3.5 w-3.5" strokeWidth={1.75} />
                                    </span>
                                  </div>
                                  <figcaption className="flex items-center justify-between gap-2 px-1.5 pt-3 pb-1">
                                    <span className="inline-flex items-center gap-2 font-mono-label text-[10.5px] uppercase tracking-[0.05em] text-[#4A4A44] transition-colors group-hover/art:text-[#FF3C00]">
                                      <span
                                        className="inline-block h-1.5 w-1.5 rotate-45 bg-[#FF3C00]"
                                        aria-hidden="true"
                                      />
                                      {item.caption}
                                    </span>
                                    <span className="font-mono-label text-[10px] text-[#9A9A93]">
                                      {String(idx + 1).padStart(2, '0')}
                                    </span>
                                  </figcaption>
                                </motion.figure>
                              ))}
                            </div>
                          </section>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer prev/next switcher */}
              <div className="sticky bottom-0 z-20 flex items-center justify-between border-t border-[#DDDBD3] bg-white px-6 py-4 sm:px-10">
                <motion.button
                  type="button"
                  whileHover={{ x: -3 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_CRISP}
                  onClick={() => onSelectProject(prevProject)}
                  className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#585852] transition-colors hover:text-[#FF3C00]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
                  <span className="hidden sm:inline">{prevProject?.client}</span>
                  <span className="sm:hidden">Previous</span>
                </motion.button>

                <span className="font-mono-label text-[11px] text-[#8A8A84]">
                  {project.index} / {String(allProjects.length).padStart(2, '0')}
                </span>

                <motion.button
                  type="button"
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_CRISP}
                  onClick={() => onSelectProject(nextProject)}
                  className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#0A0A0A] transition-colors hover:text-[#FF3C00]"
                >
                  <span className="hidden sm:inline">{nextProject?.client}</span>
                  <span className="sm:hidden">Next</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                </motion.button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Fullscreen Lightbox for Gallery Artworks */}
      <GalleryLightbox
        items={filteredGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
