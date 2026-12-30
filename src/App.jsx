import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Diamond,
  Lock,
} from 'lucide-react';
import { portfolioData } from './data/portfolioData.js';
import { CanvasFrame, SectionEyebrow } from './components/CanvasFrame.jsx';
import { ScrollRevealText } from './components/ScrollRevealText.jsx';
import { ServicesFan } from './components/ServicesFan.jsx';
import { FloatingDock } from './components/FloatingDock.jsx';
import {
  CursorTag,
  FooterDraftingCurves,
  HeroDraftingCurves,
} from './components/EditorialDecorations.jsx';
import {
  HeroSelectionOverlay,
  useHeroCanvasDrag,
} from './components/HeroCanvasSelector.jsx';
import { HeroIntroFrame } from './components/HeroIntroFrame.jsx';
import {
  EDITORIAL_EASE,
  HOVER_IMAGE_TRANSITION,
  MagneticNavLink,
  REVEAL_VIEWPORT,
  Reveal,
  heroStaggerContainer,
  heroStaggerItem,
} from './components/MotionPrimitives.jsx';

function MaskedLine({ children, delay = 0 }) {
  return (
    <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
      <motion.span
        className="block"
        initial={{ y: '108%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Horizontal split case study card closely matching affinitty.framer.website:
 * - Sharp 0px outer selection frame + 9x9px corner handles + Project pill badge
 * - 24-32px padding, 40px column gap, rounded-[8px] inner thumbnail container
 * - Subtle hover elevation (-3px), smooth scale: 1.05 zoom (0.6s, [0.16,1,0.3,1]),
 *   layered bottom-to-top CTA wipe, and crisp steady typography.
 */
function ProjectCard({ project, index, total }) {
  const [hovered, setHovered] = useState(false);
  const isLocked = Boolean(project.isLocked ?? project.locked);
  const useContain = project.imageFit === 'contain';
  const ctaText = project.ctaLabel || (isLocked ? 'Unlock case study' : 'View case study');

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: 0.85, delay: Math.min(index * 0.05, 0.15), ease: EDITORIAL_EASE }}
      whileHover={{ y: -3 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="will-change-transform"
    >
      <Link
        to={`/work/${project.id}`}
        aria-label={`${project.title} — ${ctaText}`}
        className="block no-underline"
      >
        <CanvasFrame
          interactive
          labelPill
          label={project.label}
          labelIcon={
            <Diamond
              className="h-3 w-3 text-[#FF3C00] transition-colors duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-white"
              strokeWidth={1.9}
            />
          }
          rightLabel={
            <span className="font-mono-label text-[11px] tracking-[0.06em] text-black/45 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-[#FF3C00]">
              {project.index} / {String(total).padStart(2, '0')}
            </span>
          }
          innerClassName="p-6 sm:p-7 md:p-8 transition-shadow duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,0.18)]"
        >
        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-12 md:gap-10">
          {/* Left editorial copy — crisp and steady on hover */}
          <div className="flex flex-col justify-between p-1 md:col-span-6 md:p-2">
            <div>
              <p className="font-mono-label text-[12px] text-[#06060699]">
                {project.client} · {project.date}
              </p>

              <h3 className="font-display mt-4 text-[29px] font-medium leading-[1.16] tracking-[-0.03em] text-black transition-colors duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-[#FF3C00] sm:text-[34px]">
                {project.title}
              </h3>

              <p className="mt-3.5 max-w-[42ch] text-[15.5px] leading-[1.52] text-[#06060699]">
                {project.shortDescription}
              </p>

              {project.tags && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-label rounded-[3px] border border-black/12 bg-[#FFF9F2] px-2.5 py-1 text-[10.5px] uppercase tracking-[0.05em] text-[#06060699]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-10 border-t border-black/10 pt-6">
              {project.metrics && project.metrics.length > 0 && (
                <div className="mb-7 grid grid-cols-3 gap-4">
                  {project.metrics.slice(0, 3).map((metric) => (
                    <div key={metric.label}>
                      <p className="font-display text-[21px] font-medium tracking-[-0.03em] text-black sm:text-[23px]">
                        {metric.value}
                      </p>
                      <p className="mt-0.5 text-[12px] leading-[1.35] text-[#06060699]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <span className="wipe-btn wipe-btn-group inline-flex h-11 items-center gap-2 border border-black bg-white px-5 text-[14.5px] font-medium text-black transition-colors duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]">
                <span>{ctaText}</span>
                {isLocked ? (
                  <Lock className="h-3.5 w-3.5" strokeWidth={1.8} />
                ) : (
                  <motion.span
                    animate={{ x: hovered ? 4 : 0 }}
                    transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    className="inline-flex"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                  </motion.span>
                )}
              </span>
            </div>
          </div>

          {/* Right thumbnail container — softly rounded-[8px] with smooth 1.05 zoom */}
          <div className="md:col-span-6">
            <div
              className={`relative flex h-full min-h-[340px] w-full items-center justify-center overflow-hidden rounded-[8px] border border-black/8 sm:min-h-[440px] ${
                useContain ? 'bg-[#141413]' : 'bg-[#F2EDE5]'
              }`}
            >
              <motion.img
                src={project.image}
                alt={project.imageAlt || project.title}
                animate={{ scale: hovered ? 1.05 : 1 }}
                transition={HOVER_IMAGE_TRANSITION}
                className={`h-full w-full will-change-transform ${
                  useContain ? 'object-contain p-3' : 'object-cover'
                }`}
              />
            </div>
          </div>
        </div>
        </CanvasFrame>
      </Link>
    </motion.div>
  );
}

export default function App() {
  const { site, socials, hero, about, experience, work, services, testimonials, contact } =
    portfolioData;

  const location = useLocation();
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const lenisRef = useRef(null);
  const heroSectionRef = useRef(null);
  const { frame: heroSelectionFrame, handlePointerDown: handleHeroPointerDown } =
    useHeroCanvasDrag(heroSectionRef);
  const activeTestimonial = testimonials.items[testimonialIdx];

  // Lenis weighted smooth inertia scrolling (lerp: 0.08)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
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

  // Restore page title and scroll cleanly to hash sections when returning from a case study page
  useEffect(() => {
    document.title = `${site.name} — ${site.role}`;
    if (!location.hash) return;
    const timer = window.setTimeout(() => {
      const target = document.querySelector(location.hash);
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -20, immediate: true });
      } else {
        target.scrollIntoView({ behavior: 'auto' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [location.hash, site.name, site.role]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToHash = (e, target) => {
    if (!target?.startsWith('#')) return;
    const el = document.querySelector(target);
    if (!el) return;
    e.preventDefault();
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -20 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const handlePrevTestimonial = () => {
    setTestimonialIdx((prev) => (prev - 1 + testimonials.items.length) % testimonials.items.length);
  };

  const handleNextTestimonial = () => {
    setTestimonialIdx((prev) => (prev + 1) % testimonials.items.length);
  };

  return (
      <div className="canvas-grid min-h-screen text-black">
        {/* ── Ultra-Minimal Top Brand Bar (fades to subtle glass on scroll) ── */}
        <header
          className={`sticky top-0 z-30 border-b transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled
              ? 'border-black/10 bg-[#FFF9F2]/82 backdrop-blur-md'
              : 'border-transparent bg-transparent'
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
            className="mx-auto flex max-w-[1160px] items-center justify-between px-6 py-4 sm:px-10"
          >
            <MagneticNavLink
              href="#home"
              underline={false}
              onClick={(e) => scrollToHash(e, '#home')}
              className="font-display gap-2 text-[17px] font-semibold tracking-[-0.03em] text-black transition-colors duration-300 hover:text-[#FF3C00]"
            >
              <span>{site.shortMark}</span>
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF3C00]"
                aria-hidden="true"
              />
            </MagneticNavLink>

            <div className="flex items-center gap-7">
              <MagneticNavLink
                href="#work"
                onClick={(e) => scrollToHash(e, '#work')}
                className="font-mono-label hidden text-[11px] uppercase tracking-[0.07em] text-[#06060699] transition-colors duration-300 hover:text-black sm:inline-flex"
              >
                Work
              </MagneticNavLink>
              <MagneticNavLink
                href="#about"
                onClick={(e) => scrollToHash(e, '#about')}
                className="font-mono-label hidden text-[11px] uppercase tracking-[0.07em] text-[#06060699] transition-colors duration-300 hover:text-black sm:inline-flex"
              >
                About
              </MagneticNavLink>
              <MagneticNavLink
                href="#contact"
                onClick={(e) => scrollToHash(e, '#contact')}
                className="font-mono-label gap-1.5 text-[11px] uppercase tracking-[0.07em] text-black transition-colors duration-300 hover:text-[#FF3C00]"
              >
                <span>Contact</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover/navlink:translate-x-0.5 group-hover/navlink:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </MagneticNavLink>
            </div>
          </motion.div>
        </header>

        <main>
          {/* ── Hero / Intro Artboard (matches Affinitty proportions) ──────── */}
          <section
            id="home"
            ref={heroSectionRef}
            onPointerDown={handleHeroPointerDown}
            className="relative cursor-crosshair px-6 pt-12 pb-28 sm:px-10 sm:pt-16 sm:pb-36"
          >
            <HeroDraftingCurves />
            <HeroSelectionOverlay frame={heroSelectionFrame} />

            <div className="relative z-10 mx-auto max-w-[900px]">
              <div data-no-drag="true" className="cursor-default">
                <HeroIntroFrame
                  label={hero.frameLabel}
                  rightLabel={
                    <span className="font-mono-label inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.06em] text-black/60">
                      <span className="relative flex h-2 w-2">
                        <span className="status-ping absolute inline-flex h-full w-full rounded-full bg-[#FF3C00]" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF3C00]" />
                      </span>
                      {site.availability}
                    </span>
                  }
                >
                  <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
                    {/* Step 2: Existing profile photo revealed via smooth clip-path mask */}
                    <div className="w-full shrink-0 md:w-[312px]">
                      <motion.div
                        initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.25 }}
                        animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                        transition={{ duration: 0.82, delay: 0.96, ease: EDITORIAL_EASE }}
                        className="relative aspect-[315/368] w-full overflow-hidden border border-black/10 bg-[#EAE6DE] will-change-[clip-path,opacity]"
                      >
                        <motion.img
                          src={hero.portrait.src}
                          alt={hero.portrait.alt}
                          initial={{ scale: 1.07 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.95, delay: 0.96, ease: EDITORIAL_EASE }}
                          className="h-full w-full object-cover object-top grayscale will-change-transform"
                        />
                      </motion.div>
                    </div>

                    {/* Step 3: Existing intro copy revealed in staggered slide-up sequence */}
                    <div className="flex-1">
                      <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.18, ease: EDITORIAL_EASE }}
                        className="font-mono-label text-[11.5px] uppercase tracking-[0.08em] text-[#06060699]"
                      >
                        {site.role} · {site.location}
                      </motion.p>

                      <h1 className="font-display mt-4 text-[40px] font-medium leading-[1.12] tracking-[-0.025em] text-black sm:text-[48px] lg:text-[52px]">
                        <MaskedLine delay={1.27}>{hero.greeting}</MaskedLine>
                        <MaskedLine delay={1.36}>
                          {hero.name}
                          <span className="text-[#FF3C00]">.</span>
                        </MaskedLine>
                      </h1>

                      <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.46, ease: EDITORIAL_EASE }}
                        className="font-display mt-4 text-[19px] font-medium leading-[1.35] tracking-[-0.015em] text-black/85 sm:text-[20px]"
                      >
                        {hero.headline}
                      </motion.p>

                      <motion.p
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.55, ease: EDITORIAL_EASE }}
                        className="mt-3 max-w-[44ch] text-[15.5px] leading-[1.58] text-[#06060699]"
                      >
                        {hero.subtitle}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 1.64, ease: EDITORIAL_EASE }}
                        className="mt-8 flex flex-wrap items-center gap-3"
                      >
                        <a
                          href={hero.primaryCta.target}
                          onClick={(e) => scrollToHash(e, hero.primaryCta.target)}
                          className="wipe-btn-solid group/btn inline-flex h-11 items-center gap-2 border border-black bg-black px-5 text-[14.5px] font-medium text-white transition-colors duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        >
                          {hero.primaryCta.label}
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-1"
                            strokeWidth={1.6}
                          />
                        </a>

                        <a
                          href={hero.secondaryCta.target}
                          onClick={(e) => scrollToHash(e, hero.secondaryCta.target)}
                          className="wipe-btn inline-flex h-11 items-center gap-2 border border-black/25 bg-white px-5 text-[14.5px] font-medium text-black transition-colors duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        >
                          {hero.secondaryCta.label}
                        </a>
                      </motion.div>
                    </div>
                  </div>
                </HeroIntroFrame>

                {/* Minimal cursor pill glides in after hero text finishes */}
                <div className="mt-3 flex justify-end pr-2 sm:-mt-2 sm:translate-x-5">
                  <CursorTag label={hero.cursorTag} delay={1.76} />
                </div>
              </div>
            </div>
          </section>

          {/* ── About / Bio (Word-by-word scroll reveal) ───────────────────── */}
          <section id="about" className="px-6 py-24 sm:px-10 sm:py-32">
            <div className="mx-auto max-w-[780px]">
              <Reveal className="mb-8 flex justify-center">
                <SectionEyebrow text={about.eyebrow} />
              </Reveal>

              <Reveal delay={0.08}>
                <CanvasFrame innerClassName="p-8 sm:p-12 md:p-14">
                  <ScrollRevealText
                    text={about.statement}
                    className="font-display text-[24px] font-medium leading-[1.32] tracking-[-0.02em] sm:text-[28px] md:text-[31px]"
                  />

                  <div className="mt-12 grid grid-cols-1 gap-6 border-t border-black/10 pt-8 sm:grid-cols-3">
                    {about.highlights.map((item, idx) => (
                      <Reveal key={item.label} delay={idx * 0.08} y={24} duration={0.8}>
                        <p className="font-display flex items-baseline gap-1.5 text-[30px] font-medium leading-none tracking-[-0.03em] text-black sm:text-[34px]">
                          {item.value}
                          <span
                            className="inline-block h-1.5 w-1.5 bg-[#FF3C00]"
                            aria-hidden="true"
                          />
                        </p>
                        <p className="mt-2 font-mono-label text-[11px] uppercase tracking-[0.05em] text-[#06060699]">
                          {item.label}
                        </p>
                      </Reveal>
                    ))}
                  </div>
                </CanvasFrame>
              </Reveal>

              <Reveal delay={0.12} className="mt-9 flex justify-center">
                <a
                  href="#experience"
                  onClick={(e) => scrollToHash(e, '#experience')}
                  className="wipe-btn group/btn inline-flex h-11 items-center gap-2 border border-black bg-white px-5 text-[14.5px] font-medium text-black transition-colors duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  {about.ctaLabel}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-1"
                    strokeWidth={1.6}
                  />
                </a>
              </Reveal>
            </div>
          </section>

          {/* ── Featured Case Studies & Showcases ──────────────────────────── */}
          <section id="work" className="px-6 py-24 sm:px-10 sm:py-36">
            <div className="mx-auto max-w-[980px]">
              <Reveal className="mb-16 text-center sm:mb-20">
                <SectionEyebrow text={work.eyebrow} />
                <h2 className="font-display mt-5 text-[36px] font-medium leading-[1.15] tracking-[-0.03em] text-black sm:text-[42px]">
                  {work.heading}
                </h2>
              </Reveal>

              <div className="space-y-20 sm:space-y-24">
                {work.projects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    total={work.projects.length}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* ── Experience Ledger ──────────────────────────────────────────── */}
          <section id="experience" className="px-6 py-24 sm:px-10 sm:py-32">
            <div className="mx-auto max-w-[900px]">
              <Reveal className="mb-14 text-center">
                <SectionEyebrow text={experience.eyebrow} />
                <h2 className="font-display mt-5 text-[34px] font-medium leading-[1.15] tracking-[-0.03em] sm:text-[40px]">
                  {experience.heading}
                </h2>
              </Reveal>

              <Reveal delay={0.08}>
                <CanvasFrame innerClassName="divide-y divide-black/10">
                  {experience.items.map((item, idx) => (
                    <motion.div
                      key={`${item.company}-${idx}`}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={REVEAL_VIEWPORT}
                      transition={{ duration: 0.85, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                      className="group/row relative grid grid-cols-1 gap-3 px-6 py-7 transition-colors duration-300 hover:bg-[#FFF9F2]/65 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-10 sm:py-8"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#FF3C00] opacity-0 transition-opacity duration-300 group-hover/row:opacity-100"
                      />
                      <div className="font-mono-label text-[11.5px] tracking-[0.04em] text-[#06060699] sm:col-span-3">
                        {item.period}
                      </div>
                      <div className="sm:col-span-7">
                        <h3 className="font-display text-[20px] font-medium tracking-[-0.025em] text-black">
                          {item.role}
                          <span className="text-black/35"> · </span>
                          <span className="transition-colors duration-300 group-hover/row:text-[#FF3C00]">
                            {item.company}
                          </span>
                        </h3>
                        <p className="mt-2 text-[14.5px] leading-[1.58] text-[#06060699]">
                          {item.summary}
                        </p>
                      </div>
                      <div className="font-mono-label text-[11px] uppercase tracking-[0.06em] text-black/45 sm:col-span-2 sm:text-right">
                        {item.location}
                      </div>
                    </motion.div>
                  ))}
                </CanvasFrame>
              </Reveal>
            </div>
          </section>

          {/* ── Services / Scroll-Fanned Cards ─────────────────────────────── */}
          <section id="services" className="px-6 py-24 sm:px-10 sm:py-36">
            <div className="mx-auto max-w-[1080px]">
              <Reveal className="mb-16 text-center sm:mb-20">
                <SectionEyebrow text={services.eyebrow} />
                <h2 className="font-display mt-5 text-[36px] font-medium leading-[1.15] tracking-[-0.03em] sm:text-[42px]">
                  {services.heading}
                </h2>
              </Reveal>

              <ServicesFan items={services.items} />
            </div>
          </section>

          {/* ── Testimonials Carousel ──────────────────────────────────────── */}
          <section id="testimonials" className="px-6 py-24 pb-36 sm:px-10 sm:py-32 sm:pb-44">
            <div className="mx-auto max-w-[540px]">
              <Reveal className="mb-12 text-center">
                <SectionEyebrow text={testimonials.eyebrow} />
                <h2 className="font-display mt-5 text-[32px] font-medium leading-[1.18] tracking-[-0.03em] sm:text-[40px]">
                  {testimonials.heading}
                </h2>
              </Reveal>

              <Reveal delay={0.08}>
                <CanvasFrame innerClassName="p-8 sm:p-10 min-h-[256px] flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={testimonialIdx}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="flex flex-1 flex-col justify-between gap-8"
                    >
                      <blockquote className="font-display text-[18.5px] font-medium leading-[1.5] tracking-[-0.015em] text-black sm:text-[20px]">
                        “{activeTestimonial.quote}”
                      </blockquote>

                      <div className="flex items-center gap-3.5 border-t border-black/10 pt-5">
                        <div className="font-mono-label flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] bg-black text-[12px] font-medium text-white">
                          {activeTestimonial.initials}
                        </div>
                        <div>
                          <p className="text-[14px] font-medium text-black">
                            {activeTestimonial.author}
                          </p>
                          <p className="text-[12.5px] text-[#06060699]">{activeTestimonial.role}</p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </CanvasFrame>

                {/* Zero-padded counter + hairline rule */}
                <div className="mt-6 flex items-center justify-between gap-4">
                  <div className="flex flex-1 items-center gap-4">
                    <span className="font-mono-label text-[12px] tracking-[0.04em] text-black">
                      {String(testimonialIdx + 1).padStart(2, '0')}{' '}
                      <span className="text-black/40">
                        / {String(testimonials.items.length).padStart(2, '0')}
                      </span>
                    </span>
                    <div className="relative h-[1px] flex-1 bg-black/15">
                      <motion.div
                        className="absolute inset-0 origin-left bg-[#FF3C00]"
                        animate={{
                          scaleX: (testimonialIdx + 1) / testimonials.items.length,
                        }}
                        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevTestimonial}
                      aria-label="Previous testimonial"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-black/20 bg-white text-black transition-colors duration-300 hover:border-[#FF3C00] hover:bg-[#FF3C00] hover:text-white"
                    >
                      <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextTestimonial}
                      aria-label="Next testimonial"
                      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-black/20 bg-white text-black transition-colors duration-300 hover:border-[#FF3C00] hover:bg-[#FF3C00] hover:text-white"
                    >
                      <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </main>

        {/* ── Full-Bleed Solid Black Footer / Contact ──────────────────────── */}
        <footer
          id="contact"
          className="relative overflow-hidden bg-black px-6 pt-28 pb-32 text-white sm:px-10 sm:pt-36 sm:pb-36"
        >
          <FooterDraftingCurves />

          <div className="relative z-10 mx-auto max-w-[880px]">
            <Reveal className="text-center">
              <p className="font-mono-label text-[11.5px] uppercase tracking-[0.1em] text-white/55">
                {contact.eyebrow}
              </p>
              <h2 className="font-display mt-4 whitespace-nowrap text-[clamp(62px,14vw,156px)] font-medium leading-[0.94] tracking-[-0.045em] text-white">
                {contact.headline}
                <span className="text-[#FF3C00]">.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <CanvasFrame
                tone="dark"
                className="mt-14 sm:mt-16"
                innerClassName="grid grid-cols-1 divide-y divide-white/10 md:grid-cols-2 md:divide-x md:divide-y-0"
              >
                <div className="p-7 sm:p-10">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF3C00]" aria-hidden="true" />
                    <h3 className="font-display text-[19px] font-medium tracking-[-0.015em] text-white">
                      {contact.availabilityTitle}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-white/60">
                    {contact.availabilityCopy}
                  </p>

                  {/* Framed email copy chip with miniature corner anchor handles (matches affinitty) */}
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`relative mt-6 flex w-full cursor-pointer items-center justify-between gap-3 border px-4 py-3 text-left transition-colors duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      copiedEmail
                        ? 'border-[#FF3C00] bg-[#FF3C00]/15 text-white'
                        : 'border-white/15 bg-white/[0.08] text-white hover:border-[#FF3C00]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-[3.5px] -left-[3.5px] h-[7px] w-[7px] border transition-colors ${
                        copiedEmail ? 'border-[#FF3C00] bg-[#FF3C00]' : 'border-[#555] bg-[#0A0A0A]'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-[3.5px] -right-[3.5px] h-[7px] w-[7px] border transition-colors ${
                        copiedEmail ? 'border-[#FF3C00] bg-[#FF3C00]' : 'border-[#555] bg-[#0A0A0A]'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-[3.5px] -left-[3.5px] h-[7px] w-[7px] border transition-colors ${
                        copiedEmail ? 'border-[#FF3C00] bg-[#FF3C00]' : 'border-[#555] bg-[#0A0A0A]'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-[3.5px] -right-[3.5px] h-[7px] w-[7px] border transition-colors ${
                        copiedEmail ? 'border-[#FF3C00] bg-[#FF3C00]' : 'border-[#555] bg-[#0A0A0A]'
                      }`}
                    />
                    <span className="font-mono-label truncate text-[12.5px] tracking-[0.02em]">
                      {site.email}
                    </span>
                    <AnimatePresence mode="wait" initial={false}>
                      {copiedEmail ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                          className="inline-flex shrink-0 items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.06em] text-[#FF3C00]"
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={2} />
                          Copied!
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                          className="inline-flex shrink-0 items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-[0.06em] text-white/60"
                        >
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                          Copy
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                <div className="p-7 sm:p-10">
                  <h3 className="font-display text-[19px] font-medium tracking-[-0.015em] text-white">
                    {contact.socialsTitle}
                  </h3>
                  <ul className="mt-4 divide-y divide-white/10">
                    {socials.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group/social flex items-center justify-between py-3 text-[14px] text-white/75 transition-colors duration-300 hover:text-[#FF3C00]"
                        >
                          <span>{social.label}</span>
                          <span className="inline-flex items-center gap-2">
                            <span className="font-mono-label hidden text-[11px] text-white/40 transition-colors duration-300 group-hover/social:text-[#FF3C00] sm:inline">
                              {social.handle}
                            </span>
                            <ArrowUpRight
                              className="h-4 w-4 text-white/45 transition-transform duration-300 group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 group-hover/social:text-[#FF3C00]"
                              strokeWidth={1.6}
                            />
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </CanvasFrame>
            </Reveal>

            <Reveal
              delay={0.14}
              y={20}
              className="mt-10 flex flex-col items-center justify-between gap-2 font-mono-label text-[11px] uppercase tracking-[0.06em] text-white/40 sm:flex-row"
            >
              <span>
                © {site.year} {site.name} · {site.domain}
              </span>
              <span>{contact.copyright}</span>
            </Reveal>
          </div>
        </footer>

        {/* ── Persistent Floating Dock ───────────────────────────────────────── */}
        <FloatingDock onNavigate={scrollToHash} />
      </div>
  );
}
