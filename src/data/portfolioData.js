/**
 * ─────────────────────────────────────────────────────────────────────────────
 * ANKUSH GUDIGAR — PORTFOLIO DATA (Single Source of Truth)
 * ─────────────────────────────────────────────────────────────────────────────
 * Edit any text, metric, link, experience entry, testimonial, or image path
 * here without touching any layout or component code.
 *
 * Image paths point to files inside `public/images/` (served as `/images/...`).
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const portfolioData = {
  // ── Site Identity & Meta ───────────────────────────────────────────────────
  site: {
    name: "Ankush Gudigar",
    shortMark: "Ankush",
    domain: "ankushgudigar.com",
    role: "UX Designer",
    location: "Bengaluru, India",
    email: "hello@ankushgudigar.com",
    availability: "Available for work",
    availabilityDetail: "Currently open for senior product design roles & select collaborations.",
    resumeUrl: "#", // Replace with a link to your PDF resume (e.g. "/ankush-gudigar-resume.pdf")
    year: "2026",
  },

  // ── Social Links ───────────────────────────────────────────────────────────
  socials: [
    { label: "LinkedIn", url: "https://linkedin.com", handle: "@ankushgudigar" },
    { label: "X / Twitter", url: "https://x.com", handle: "@ankushgudigar" },
    { label: "Read.cv", url: "https://read.cv", handle: "ankushgudigar" },
    { label: "Dribbble", url: "https://dribbble.com", handle: "@ankushgudigar" },
  ],

  // ── Hero Section ───────────────────────────────────────────────────────────
  hero: {
    frameLabel: "Intro",
    greeting: "Hey, I'm",
    name: "Ankush Gudigar",
    headline: "Designing clear, thoughtful digital products.",
    subtitle:
      "I partner with founders and product teams to turn complex workflows into calm, intuitive interfaces—grounded in research and craft.",
    cursorTag: "UX Designer",
    portrait: {
      src: "/images/portrait.jpg",
      alt: "Editorial black and white portrait of Ankush Gudigar",
    },
    primaryCta: { label: "View selected work", target: "#work" },
    secondaryCta: { label: "Let's talk", target: "#contact" },
  },

  // ── About / Bio Section (word-by-word scroll reveal) ──────────────────────
  about: {
    eyebrow: "More about me_",
    statement:
      "I'm a UX designer focused on clarity, systems thinking, and measurable outcomes. Over the past several years, I've led end-to-end design across fintech, SaaS, and consumer products—bridging user research, interaction design, and scalable front-end systems so teams ship with confidence.",
    ctaLabel: "Explore my background",
    highlights: [
      { value: "5+", label: "Years designing digital products" },
      { value: "24+", label: "Shipped features & systems" },
      { value: "3×", label: "Avg. onboarding lift" },
    ],
  },

  // ── Experience Timeline (easy to add / reorder / update) ───────────────────
  experience: {
    eyebrow: "Experience_",
    heading: "Where I've contributed",
    // Replace these starter entries with your actual roles and dates
    items: [
      {
        role: "Senior Product Designer",
        company: "Northstar Labs",
        period: "2024 — Present",
        location: "Bengaluru",
        summary:
          "Leading UX architecture and design systems for a B2B financial workflow suite serving mid-market finance teams.",
      },
      {
        role: "Product Designer",
        company: "Fieldwork Studio",
        period: "2022 — 2024",
        location: "Remote",
        summary:
          "Partnered with seed-to-Series B startups across fintech, health, and developer tools from discovery to production handoff.",
      },
      {
        role: "UX Designer",
        company: "Kanso Digital",
        period: "2021 — 2022",
        location: "Mumbai",
        summary:
          "Conducted usability research, wireframed multi-platform journeys, and built responsive component libraries in Figma.",
      },
    ],
  },

  // ── Selected Case Studies ──────────────────────────────────────────────────
  // Update titles, metrics, narrative paragraphs, and `/images/...` paths here.
  // Clicking any card opens the full editorial case study drawer.
  // Optional: add `locked: true, password: "yourcode"` to protect an NDA project.
  work: {
    eyebrow: "Featured projects_",
    heading: "Work I'm proud of",
    projects: [
      {
        id: "meridian-wealth",
        index: "01",
        label: "Project 1",
        client: "Meridian",
        date: "Jul 2026",
        title: "Meridian Wealth Analytics",
        shortDescription:
          "Reimagining portfolio reporting and cashflow forecasting into a quiet, high-clarity web workspace for independent advisors.",
        role: "Lead Product Designer",
        timeline: "12 weeks",
        platform: "Web App · Design System",
        tools: ["Figma", "Prototyping", "Maze", "Tokens"],
        image: "/images/project-01.jpg",
        imageAlt: "Meridian Wealth Analytics dashboard interface mockup",
        tags: ["Fintech", "Data Visualization", "UX Strategy"],
        // Metrics displayed inside the card & case study drawer
        metrics: [
          { value: "+38%", label: "Advisor task completion" },
          { value: "−42%", label: "Time to generate reports" },
          { value: "4.9/5", label: "Post-launch CSAT" },
        ],
        // Narrative shown in the Case Study Drawer
        overview:
          "Meridian's legacy reporting portal buried critical allocation shifts behind six nested tabs. Advisors were exporting CSVs into spreadsheets just to prepare for client calls.",
        challenge:
          "Consolidate multi-account performance, risk drift, and tax-lot summaries into a single scannable canvas—without overwhelming less technical clients during live screen-shares.",
        approach: [
          "Shadowed 14 financial advisors during real quarterly reviews to map decision bottlenecks and vocabulary.",
          "Replaced cluttered dashboard widgets with a progressive disclosure layout anchored by clear editorial hierarchy.",
          "Introduced a high-contrast monochrome chart language, reserving #FF3C00 strictly for threshold alerts and active selections.",
        ],
        outcome:
          "The redesigned workspace shipped to 1,800+ advisors in Q3, cutting weekly report prep from 45 minutes to under 25 minutes and lifting self-serve feature adoption by 38%.",
        // Optional extra screenshots shown at the bottom of the Case Study Drawer
        gallery: [],
      },
      {
        id: "kora-daily",
        index: "02",
        label: "Project 2",
        client: "Kora Health",
        date: "Mar 2026",
        title: "Kora Daily Companion",
        shortDescription:
          "A calm mobile habit and recovery experience designed to cut notification fatigue and make daily check-ins effortless.",
        role: "Product Designer",
        timeline: "10 weeks",
        platform: "iOS & Android",
        tools: ["Figma", "Framer Motion", "User Interviews"],
        image: "/images/project-02.jpg",
        imageAlt: "Kora Daily Companion mobile app mockup on dual screens",
        tags: ["Mobile UX", "Consumer", "Behavior Design"],
        metrics: [
          { value: "+27%", label: "30-day retention" },
          { value: "18s", label: "Median daily check-in" },
          { value: "−51%", label: "Onboarding drop-off" },
        ],
        overview:
          "Most wellness apps compete for attention with noisy streaks and gamified clutter. Kora wanted an understated daily companion that respects users' cognitive load.",
        challenge:
          "Design an onboarding and daily logging flow that feels rewarding in under 20 seconds while still surfacing meaningful long-term energy trends.",
        approach: [
          "Ran diary studies with 22 participants to understand why people abandon tracking apps after week two.",
          "Stripped onboarding down from 11 mandatory steps to a flexible 3-screen setup with smart defaults.",
          "Crafted tactile micro-interactions and a high-contrast Swiss visual grammar built for one-handed morning use.",
        ],
        outcome:
          "Onboarding completion nearly doubled post-release, median check-in time settled at 18 seconds, and Day-30 cohort retention increased by 27 percentage points.",
        gallery: [],
      },
      {
        id: "relay-system",
        index: "03",
        label: "Project 3",
        client: "Relay Ops",
        date: "Nov 2025",
        title: "Relay Design System",
        shortDescription:
          "Unifying four fragmented B2B tools under one token-driven component architecture and accessible documentation portal.",
        role: "Systems & UX Lead",
        timeline: "14 weeks",
        platform: "Design System · React",
        tools: ["Figma Variables", "Storybook", "WCAG AA"],
        image: "/images/project-03.jpg",
        imageAlt: "Relay Design System workspace and component library mockup",
        tags: ["Design Systems", "Accessibility", "B2B SaaS"],
        metrics: [
          { value: "120+", label: "Tokenized components" },
          { value: "2.4×", label: "Faster UI ship cycle" },
          { value: "98%", label: "Team adoption rate" },
        ],
        overview:
          "Following two product acquisitions, Relay shipped four apps with conflicting spacing, form behaviors, and keyboard accessibility—slowing down every cross-product launch.",
        challenge:
          "Establish a shared, scalable visual and interaction foundation without halting active engineering roadmaps across six squads.",
        approach: [
          "Audited every existing pattern to prune redundant variants by 60% before creating new primitives.",
          "Built semantic Figma Variables mapped 1:1 to CSS custom properties for frictionless design-to-code parity.",
          "Hosted bi-weekly office hours and shipped living guidelines covering focus order, states, and edge cases.",
        ],
        outcome:
          "Within two quarters, 98% of new pull requests pulled directly from Relay primitives, cutting UI QA regressions by half and accelerating design-to-dev handoff by 2.4×.",
        // Optional extra screenshots shown at the bottom of the Case Study Drawer
        gallery: [],
      },
      {
        id: "hobbies-creative-explorations",
        index: "04",
        label: "Exploration",
        type: "gallery",
        isLocked: false,
        client: "Between Art & Design",
        date: "Ongoing",
        title: "Hobbies & Creative Explorations",
        shortDescription:
          "Exploring creativity through traditional and visual arts—painting, sculpture, digital art, and photography.",
        role: "Fine Artist & Photographer",
        timeline: "Ongoing practice",
        platform: "Traditional & Digital Media",
        tools: ["Acrylic", "Stone & Clay", "Photography", "Watercolour"],
        image: "/images/hobbies/atOaG1Z2EQImgBhZ8idbM7RjxQ.avif",
        imageAlt: "Between Art & Design — Exploring creativity through traditional and visual arts",
        imageFit: "contain",
        tags: ["Fine Arts", "Photography", "Sculpture"],
        ctaLabel: "Explore gallery",
        metrics: [
          { value: "18", label: "Featured artworks" },
          { value: "8", label: "Creative mediums" },
          { value: "Ongoing", label: "Personal practice" },
        ],
        // Exact intro copy from ankushgudigar.framer.website/hobbys
        overview:
          "Born and brought up in a fine arts background, I have been surrounded by creativity since childhood. From painting and sculpture to photography, I grew up exploring different forms of artistic expression, which naturally shaped my path into the field of design. This foundation in art continues to influence my creative process, helping me bring depth, emotion, and a unique perspective into every project I take on.",
        // Exact artwork captions mapped 1:1 from ankushgudigar.framer.website/hobbys
        gallery: [
          {
            src: "/images/hobbies/IDcMOqbNzCsxVBAVCklf4sq56us.avif",
            caption: "Acrylic on Canvas",
            category: "Painting",
          },
          {
            src: "/images/hobbies/FhpNmsSnLBVxcN9nVdCPvgEvY.avif",
            caption: "Stone Sculpture",
            category: "Sculpture",
          },
          {
            src: "/images/hobbies/wJORZB53i6VOeINvcSxepqMGUHQ.avif",
            caption: "Terracotta Sculpture",
            category: "Sculpture",
          },
          {
            src: "/images/hobbies/mcPjjEZLCxH6FyhJcC4CQb0VVY.avif",
            caption: "Water colours on hand made sheets",
            category: "Painting",
          },
          {
            src: "/images/hobbies/tS5DqV3pfQ6v9LobXmyZHHlvAP4.avif",
            caption: "Water colours on hand made sheets",
            category: "Painting",
          },
          {
            src: "/images/hobbies/PLGeBJ16Wx3xz8hjwFj2NTHrYU.avif",
            caption: "Poster colour painting",
            category: "Painting",
          },
          {
            src: "/images/hobbies/0nGpttvs1rb7rnxqTMm5ArXHCYQ.avif",
            caption: "Silver foil Sculpture",
            category: "Sculpture",
          },
          {
            src: "/images/hobbies/qf05ZgE6CUTAixiLZCRR14RsyE.avif",
            caption: "Photography",
            category: "Photography",
          },
          {
            src: "/images/hobbies/pPqP7p9SalbDY7Fj0YOJk3Cs.avif",
            caption: "Photography",
            category: "Photography",
          },
          {
            src: "/images/hobbies/nswDlXSfQxrUSiMq9pNXbLdXHXc.avif",
            caption: "Photography",
            category: "Photography",
          },
          {
            src: "/images/hobbies/mSvSiViA3MBnJmdbWeTGADjM.webp",
            caption: "Photography",
            category: "Photography",
          },
          {
            src: "/images/hobbies/aNOtw1QmPk2xQYNJu3Q2JS6yvh8.avif",
            caption: "Digital Painting",
            category: "Painting",
          },
          {
            src: "/images/hobbies/GIvtmbChUqSTseAXDMUs7epQts.avif",
            caption: "Acrylic on canvas",
            category: "Painting",
          },
          {
            src: "/images/hobbies/prFCIhC28SvOAgQOJx3kEAJHNQU.webp",
            caption: "Acrylic on canvas",
            category: "Painting",
          },
          {
            src: "/images/hobbies/zMdWruik7HKvy0h114njbzATg.avif",
            caption: "Clay sculpture",
            category: "Sculpture",
          },
          {
            src: "/images/hobbies/TlkFKv8V7mwiwUye7LSPOrxk5c.webp",
            caption: "Stone sculpture",
            category: "Sculpture",
          },
          {
            src: "/images/hobbies/lwM1myeu4o3Zc5WrvNhydr9Ccg.webp",
            caption: "Water colours on hand made sheet",
            category: "Painting",
          },
          {
            src: "/images/hobbies/KKIMGjNuTxajYisw3quEPHyuuA.webp",
            caption: "Soap Sculpture",
            category: "Sculpture",
          },
        ],
      },
    ],
  },

  // ── Services / How I Can Help (scroll-fanned cards) ────────────────────────
  services: {
    eyebrow: "What I offer_",
    heading: "How I can help",
    // Cards fan out gently on scroll on desktop; restrained monochrome + #FF3C00 highlight
    items: [
      {
        index: "01",
        title: "Interaction design",
        description: "Clear flows, edge-case rigor, and crisp interfaces built for real workflows.",
        icon: "layers",
        theme: "dark", // "dark" | "accent" | "light" | "stone"
      },
      {
        index: "02",
        title: "User research",
        description: "Interviews, usability testing, and synthesis that de-risk product bets early.",
        icon: "compass",
        theme: "light",
      },
      {
        index: "03",
        title: "Design systems",
        description: "Scalable tokens, reusable components, and tight Figma-to-code alignment.",
        icon: "grid",
        theme: "accent",
      },
      {
        index: "04",
        title: "Prototyping & motion",
        description: "Tactile interactive prototypes and subtle micro-motion that validate intent.",
        icon: "sparkles",
        theme: "stone",
      },
    ],
  },

  // ── Testimonials Carousel ──────────────────────────────────────────────────
  testimonials: {
    eyebrow: "Testimonials_",
    heading: "What it's like to work with me",
    items: [
      {
        quote:
          "Ankush brings rare editorial clarity to messy product problems. He asks the sharp questions nobody else notices and hands off interfaces that engineers genuinely love building.",
        author: "Rohan Mehta",
        role: "VP of Product, Meridian",
        initials: "RM",
      },
      {
        quote:
          "Our onboarding rework went from debate to shipped impact in weeks. Ankush balanced user empathy with business metrics effortlessly at every review.",
        author: "Maya Nair",
        role: "Head of Design, Kora Health",
        initials: "MN",
      },
      {
        quote:
          "The Relay system transformed how our squads collaborate. What used to take days of back-and-forth QA now clicks into place straight out of Figma.",
        author: "Daniel Brooks",
        role: "Staff Frontend Engineer, Relay Ops",
        initials: "DB",
      },
    ],
  },

  // ── Footer / Contact CTA ───────────────────────────────────────────────────
  contact: {
    eyebrow: "Ready to collaborate?",
    headline: "Let's talk",
    availabilityTitle: "Currently open for work",
    availabilityCopy: "Available for senior UX roles, advisory, and select product engagements.",
    socialsTitle: "Connect online",
    copyright: "Designed & built with restraint.",
  },
};
