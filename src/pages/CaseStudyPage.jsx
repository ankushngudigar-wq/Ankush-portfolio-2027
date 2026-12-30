import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Lock, Unlock } from 'lucide-react';
import { portfolioData } from '../data/portfolioData.js';
import { CanvasFrame, SectionEyebrow } from '../components/CanvasFrame.jsx';
import { GalleryLightbox } from '../components/GalleryLightbox.jsx';
import { EDITORIAL_EASE, Reveal } from '../components/MotionPrimitives.jsx';

/**
 * Dedicated full-page case study / showcase view rendered at `/work/:slug`.
 * Preserves the exact portfolio design language, drafting-paper canvas, optional NDA gate,
 * 2-column masonry gallery + lightbox, and Previous/Next project navigation.
 */
export function CaseStudyPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { site, work, contact } = portfolioData;
  const allProjects = work.projects;

  const projectIndex = allProjects.findIndex((p) => p.id === slug);
  const project = projectIndex >= 0 ? allProjects[projectIndex] : null;
  const prevProject =
    projectIndex >= 0
      ? allProjects[(projectIndex - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    projectIndex >= 0 ? allProjects[(projectIndex + 1) % allProjects.length] : null;

  const [unlockedIds, setUnlockedIds] = useState(() => new Set());
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const lenisRef = useRef(null);

  // Smooth Lenis scrolling on dedicated case study pages
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true, wheelMultiplier: 0.95 });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause background scroll while lightbox is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (lightboxIndex !== null) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lightboxIndex]);

  // Scroll to top & reset per-project state when switching routes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
    setPasswordInput('');
    setPasswordError(false);
    setActiveCategory('All');
    setLightboxIndex(null);

    if (project) {
      document.title = `${project.title} — ${site.name}`;
    } else {
      document.title = `Project Not Found — ${site.name}`;
    }
  }, [slug, project, site.name]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    <div className="canvas-grid min-h-screen text-black">
      {/* Sticky Minimal Top Navigation */}
      <header
        className={`sticky top-0 z-30 border-b transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? 'border-black/10 bg-[#FFF9F2]/85 backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1160px] items-center justify-between px-6 py-4 sm:px-10">
          <div className="flex items-center gap-5 sm:gap-7">
            <Link
              to="/"
              className="font-display inline-flex items-center gap-2 text-[17px] font-semibold tracking-[-0.03em] text-black transition-colors duration-300 hover:text-[#FF3C00]"
            >
              <span>{site.shortMark}</span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF3C00]" aria-hidden="true" />
            </Link>

            <span className="hidden h-4 w-[1px] bg-black/15 sm:inline-block" aria-hidden="true" />

            <Link
              to="/#work"
              className="group/back inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.06em] text-[#06060699] transition-colors duration-300 hover:text-[#FF3C00]"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover/back:-translate-x-1"
                strokeWidth={1.75}
              />
              Back to Projects
            </Link>
          </div>

          <Link
            to="/#contact"
            className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.07em] text-black transition-colors duration-300 hover:text-[#FF3C00]"
          >
            Contact
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
          </Link>
        </div>
      </header>

      <main className="px-6 pt-10 pb-28 sm:px-10 sm:pt-14 sm:pb-36">
        <div className="mx-auto max-w-[960px]">
          <AnimatePresence mode="wait">
            {!project ? (
              <motion.div
                key="not-found"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                className="py-20 text-center"
              >
                <SectionEyebrow text="404_" />
                <h1 className="font-display mt-5 text-[38px] font-medium tracking-[-0.03em] sm:text-[48px]">
                  Project not found
                </h1>
                <p className="mx-auto mt-3 max-w-[42ch] text-[15.5px] text-[#06060699]">
                  This case study URL doesn't match any project in the portfolio.
                </p>
                <Link
                  to="/#work"
                  className="wipe-btn mt-8 inline-flex h-11 items-center gap-2 border border-black bg-white px-5 text-[14.5px] font-medium text-black transition-colors duration-400"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
                  Back to Home / Projects
                </Link>
              </motion.div>
            ) : isLocked ? (
              <motion.div
                key={`gate-${project.id}`}
                initial={{ opacity: 0, y: 24 }}
                animate={
                  passwordError
                    ? { opacity: 1, y: 0, x: [0, -8, 8, -6, 6, 0] }
                    : { opacity: 1, y: 0, x: 0 }
                }
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                className="mx-auto my-12 max-w-[460px]"
              >
                <CanvasFrame label="Protected case study" innerClassName="p-8 sm:p-10">
                  <div className="flex h-11 w-11 items-center justify-center border border-black/15 bg-[#FFF9F2] text-[#FF3C00]">
                    <Lock className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <h1 className="font-display mt-5 text-[30px] font-medium leading-[1.15] tracking-[-0.03em]">
                    {project.title}
                  </h1>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#06060699]">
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
                      className={`h-11 w-full border bg-[#FFF9F2] px-4 font-mono-label text-[13px] text-black outline-none transition-colors ${
                        passwordError
                          ? 'border-[#FF3C00]'
                          : 'border-black/20 focus:border-black'
                      }`}
                    />
                    {passwordError && (
                      <p className="font-mono-label text-[11px] text-[#FF3C00]">
                        Incorrect password. Please try again.
                      </p>
                    )}
                    <button
                      type="submit"
                      className="wipe-btn-solid inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 border border-black bg-black px-5 text-[14.5px] font-medium text-white transition-colors"
                    >
                      <Unlock className="h-4 w-4" strokeWidth={1.6} />
                      Unlock case study
                    </button>
                  </form>
                </CanvasFrame>
              </motion.div>
            ) : (
              <motion.article
                key={`page-${project.id}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              >
                {/* Breadcrumb / Top Header */}
                <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
                  <SectionEyebrow
                    text={`${isGalleryType ? 'Showcase' : 'Case study'} ${project.index}_`}
                  />
                  <span className="font-mono-label text-[11.5px] uppercase tracking-[0.06em] text-[#06060699]">
                    {project.client} · {project.date}
                  </span>
                </div>

                {/* Title & Intro */}
                <h1 className="font-display max-w-[18ch] text-[40px] font-medium leading-[1.06] tracking-[-0.035em] text-black sm:text-[54px] lg:text-[62px]">
                  {project.title}
                </h1>
                <p className="mt-5 max-w-[58ch] text-[17px] leading-[1.6] text-[#06060699] sm:text-[18.5px]">
                  {project.shortDescription}
                </p>

                {/* Tags */}
                {project.tags && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-label rounded-[3px] border border-black/14 bg-white px-3 py-1 text-[11px] uppercase tracking-[0.06em] text-[#06060699]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Metadata Grid */}
                <div className="mt-10 grid grid-cols-2 gap-6 border-y border-black/14 py-7 sm:grid-cols-4">
                  <div>
                    <p className="font-mono-label text-[10.5px] uppercase tracking-[0.08em] text-black/45">
                      Role
                    </p>
                    <p className="mt-1.5 text-[14px] font-medium text-black">{project.role}</p>
                  </div>
                  <div>
                    <p className="font-mono-label text-[10.5px] uppercase tracking-[0.08em] text-black/45">
                      Timeline
                    </p>
                    <p className="mt-1.5 text-[14px] font-medium text-black">{project.timeline}</p>
                  </div>
                  <div>
                    <p className="font-mono-label text-[10.5px] uppercase tracking-[0.08em] text-black/45">
                      {isGalleryType ? 'Mediums' : 'Platform'}
                    </p>
                    <p className="mt-1.5 text-[14px] font-medium text-black">{project.platform}</p>
                  </div>
                  <div>
                    <p className="font-mono-label text-[10.5px] uppercase tracking-[0.08em] text-black/45">
                      Tools
                    </p>
                    <p className="mt-1.5 text-[14px] font-medium text-black">
                      {project.tools?.join(', ')}
                    </p>
                  </div>
                </div>

                {/* Primary Hero Banner / Mockup inside framed artboard */}
                <Reveal delay={0.08} className="mt-10">
                  <CanvasFrame
                    innerClassName={isGalleryType ? 'p-3 sm:p-4 bg-[#141413]' : 'p-3 sm:p-5'}
                  >
                    {isGalleryType ? (
                      <div className="overflow-hidden bg-[#141413]">
                        <img
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          className="h-auto w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="mx-auto max-w-[680px] overflow-hidden rounded-[6px] bg-[#F2EDE5]">
                        <img
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          className="h-auto w-full object-cover"
                        />
                      </div>
                    )}
                  </CanvasFrame>
                </Reveal>

                {/* Metrics Strip */}
                {project.metrics && project.metrics.length > 0 && (
                  <Reveal delay={0.1} className="mt-10">
                    <div className="grid grid-cols-1 gap-6 border border-black/14 bg-white p-6 sm:grid-cols-3 sm:p-8">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p className="font-display text-[32px] font-medium leading-none tracking-[-0.03em] text-[#FF3C00] sm:text-[38px]">
                            {metric.value}
                          </p>
                          <p className="mt-2 font-mono-label text-[11px] uppercase tracking-[0.05em] text-[#06060699]">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                )}

                {/* Overview / Artist Note & Case Study Narrative */}
                <div className="mt-14 space-y-12">
                  <Reveal>
                    <section className="max-w-[740px]">
                      <h2 className="font-mono-label text-[11.5px] uppercase tracking-[0.08em] text-black/45">
                        {isGalleryType ? 'Artist Note' : '01 / Context & Overview'}
                      </h2>
                      <p
                        className={`mt-4 ${
                          isGalleryType
                            ? 'font-display text-[23px] font-medium leading-[1.42] tracking-[-0.02em] text-black sm:text-[28px]'
                            : 'text-[16.5px] leading-[1.72] text-black/80'
                        }`}
                      >
                        {isGalleryType ? `“${project.overview}”` : project.overview}
                      </p>
                    </section>
                  </Reveal>

                  {!isGalleryType && project.challenge && (
                    <Reveal>
                      <section className="max-w-[740px]">
                        <h2 className="font-mono-label text-[11.5px] uppercase tracking-[0.08em] text-black/45">
                          02 / The Challenge
                        </h2>
                        <p className="mt-4 text-[16.5px] leading-[1.72] text-black/80">
                          {project.challenge}
                        </p>
                      </section>
                    </Reveal>
                  )}

                  {!isGalleryType && project.approach?.length > 0 && (
                    <Reveal>
                      <section className="max-w-[740px]">
                        <h2 className="font-mono-label text-[11.5px] uppercase tracking-[0.08em] text-black/45">
                          03 / Design Approach
                        </h2>
                        <ul className="mt-5 space-y-4">
                          {project.approach.map((step, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-4 border-b border-black/10 pb-4 text-[16px] leading-[1.65] text-black/85 last:border-b-0"
                            >
                              <span className="font-mono-label mt-1 text-[11.5px] text-[#FF3C00]">
                                0{i + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </section>
                    </Reveal>
                  )}

                  {!isGalleryType && project.outcome && (
                    <Reveal>
                      <section className="max-w-[740px] border-t border-black/14 pt-10">
                        <h2 className="font-mono-label text-[11.5px] uppercase tracking-[0.08em] text-black/45">
                          04 / Outcome & Impact
                        </h2>
                        <p className="font-display mt-4 text-[21px] font-medium leading-[1.45] tracking-[-0.015em] text-black sm:text-[24px]">
                          {project.outcome}
                        </p>
                      </section>
                    </Reveal>
                  )}

                  {/* Minimalist 2-column Masonry Gallery for Hobbies & extra case study shots */}
                  {filteredGallery.length > 0 && (
                    <section className="border-t border-black/14 pt-12">
                      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                        <h2 className="font-mono-label text-[11.5px] uppercase tracking-[0.08em] text-black/55">
                          Selected Works ({String(filteredGallery.length).padStart(2, '0')})
                        </h2>

                        {categories.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2">
                            {categories.map((cat) => {
                              const active = activeCategory === cat;
                              return (
                                <button
                                  key={cat}
                                  type="button"
                                  onClick={() => setActiveCategory(cat)}
                                  className={`cursor-pointer border px-3.5 py-1.5 font-mono-label text-[11px] uppercase tracking-[0.06em] transition-colors duration-300 ${
                                    active
                                      ? 'border-black bg-black text-white'
                                      : 'border-black/15 bg-white text-[#06060699] hover:border-[#FF3C00] hover:text-[#FF3C00]'
                                  }`}
                                >
                                  {cat}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <div className="columns-1 gap-5 space-y-5 sm:columns-2">
                        {filteredGallery.map((item, idx) => (
                          <motion.figure
                            key={`${item.src}-${activeCategory}`}
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.12 }}
                            transition={{
                              duration: 0.7,
                              delay: Math.min((idx % 4) * 0.05, 0.2),
                              ease: EDITORIAL_EASE,
                            }}
                            onClick={() => setLightboxIndex(idx)}
                            className="group/art mb-5 break-inside-avoid cursor-zoom-in border border-black/14 bg-white p-2.5 transition-colors duration-400 hover:border-[#FF3C00]"
                          >
                            <div className="relative overflow-hidden bg-[#EEEDE8]">
                              <img
                                src={item.src}
                                alt={item.caption}
                                loading="lazy"
                                className="block h-auto w-full object-cover transition-transform duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/art:scale-[1.03]"
                              />
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center border border-white/25 bg-black/70 text-white opacity-0 backdrop-blur-sm transition-opacity duration-250 group-hover/art:opacity-100"
                              >
                                <Expand className="h-3.5 w-3.5" strokeWidth={1.75} />
                              </span>
                            </div>
                            <figcaption className="flex items-center justify-between gap-2 px-1.5 pt-3 pb-1">
                              <span className="inline-flex items-center gap-2 font-mono-label text-[10.5px] uppercase tracking-[0.05em] text-black/70 transition-colors group-hover/art:text-[#FF3C00]">
                                <span
                                  className="inline-block h-1.5 w-1.5 rotate-45 bg-[#FF3C00]"
                                  aria-hidden="true"
                                />
                                {item.caption}
                              </span>
                              <span className="font-mono-label text-[10px] text-black/35">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                            </figcaption>
                          </motion.figure>
                        ))}
                      </div>
                    </section>
                  )}
                </div>

                {/* Previous / Next Project Navigation */}
                <nav
                  aria-label="Case study pagination"
                  className="mt-20 grid grid-cols-1 gap-5 border-t border-black/14 pt-12 sm:grid-cols-2"
                >
                  <Link
                    to={`/work/${prevProject.id}`}
                    className="group/pag border border-black/14 bg-white p-6 transition-colors duration-400 hover:border-[#FF3C00]"
                  >
                    <span className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.06em] text-black/45 transition-colors group-hover/pag:text-[#FF3C00]">
                      <ArrowLeft
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover/pag:-translate-x-1"
                        strokeWidth={1.7}
                      />
                      Previous project
                    </span>
                    <p className="font-display mt-3 text-[22px] font-medium tracking-[-0.025em] text-black transition-colors group-hover/pag:text-[#FF3C00]">
                      {prevProject.title}
                    </p>
                  </Link>

                  <Link
                    to={`/work/${nextProject.id}`}
                    className="group/pag border border-black/14 bg-white p-6 text-left transition-colors duration-400 hover:border-[#FF3C00] sm:text-right"
                  >
                    <span className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.06em] text-black/45 transition-colors group-hover/pag:text-[#FF3C00]">
                      Next project
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover/pag:translate-x-1"
                        strokeWidth={1.7}
                      />
                    </span>
                    <p className="font-display mt-3 text-[22px] font-medium tracking-[-0.025em] text-black transition-colors group-hover/pag:text-[#FF3C00]">
                      {nextProject.title}
                    </p>
                  </Link>
                </nav>

                {/* Bottom Back to Home Link */}
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() => navigate('/#work')}
                    className="wipe-btn inline-flex h-11 cursor-pointer items-center gap-2 border border-black bg-white px-6 text-[14.5px] font-medium text-black transition-colors duration-400"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
                    Back to Home / Projects
                  </button>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Minimal Dark Footer */}
      <footer className="bg-black px-6 py-10 text-white sm:px-10">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-3 font-mono-label text-[11px] uppercase tracking-[0.06em] text-white/45 sm:flex-row">
          <span>
            © {site.year} {site.name} · {site.domain}
          </span>
          <span>{contact.copyright}</span>
        </div>
      </footer>

      {/* Fullscreen Lightbox for Gallery Artworks */}
      <GalleryLightbox
        items={filteredGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
