import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { useInView, useTypewriter } from './hooks'

function Reveal({
  children,
  className = '',
  delay = 0,
  id,
}: {
  children: ReactNode
  className?: string
  delay?: 0 | 1 | 2 | 3
  id?: string
}) {
  const { ref, visible } = useInView<HTMLDivElement>()
  const delayClass =
    delay === 1
      ? 'reveal-delay-1'
      : delay === 2
        ? 'reveal-delay-2'
        : delay === 3
          ? 'reveal-delay-3'
          : ''

  return (
    <div
      id={id}
      ref={ref}
      className={`reveal ${delayClass} ${visible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </div>
  )
}

const NAV = [
  { href: '#about', label: 'About' },
  { href: '#practice', label: 'Practice' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#credentials', label: 'Credentials' },
] as const

const FILTERS = [
  { id: 'all', label: 'All GCC' },
  { id: 'uae', label: 'UAE' },
  { id: 'qatar', label: 'Qatar' },
  { id: 'ksa', label: 'Saudi Arabia' },
  { id: 'oman-bahrain', label: 'Oman & Bahrain' },
] as const

type FilterId = (typeof FILTERS)[number]['id']

const PROJECTS = [
  {
    market: 'uae',
    meta: 'UAE · ADIO · PPP',
    title: 'Khalifa University Accommodation',
    body: 'Pre-contract cost estimation and commercial structuring for Abu Dhabi Investment Office PPP student housing.',
  },
  {
    market: 'uae',
    meta: 'UAE · RTA · Dubai',
    title: 'RTA Cycle Tracks & Corridor Works',
    body: 'Packages R1089 and R1090 civil infrastructure, developer access roads, and urban mobility corridors.',
  },
  {
    market: 'uae',
    meta: 'UAE · DMT · Infrastructure',
    title: 'Khaleej Al Arabi & North RAK Bridges',
    body: 'Grade-separated underpasses, bridge structures, and arterial highway upgrades across Abu Dhabi and Ras Al Khaimah.',
  },
  {
    market: 'qatar',
    meta: 'Qatar · QatarEnergy · EPIC',
    title: 'New Port Control Tower & Halul STP',
    body: 'Marine port control tower at RLIC and centralized wastewater treatment plant on Halul Island.',
  },
  {
    market: 'ksa',
    meta: 'Saudi Arabia · JCDC · SEVEN',
    title: 'Jeddah Central & Obhur Works',
    body: 'Detailed master planning cost estimation for Jeddah Central Development and Saudi Entertainment Ventures.',
  },
  {
    market: 'oman-bahrain',
    meta: 'Oman & Bahrain · PPP · Aviation',
    title: '42 Schools PPP & Airport Access',
    body: 'Oman Ministry of Finance 42-school programme alongside Bahrain International Airport Stage 3 access works.',
  },
] as const

const CAREER = [
  {
    org: 'Parsons Corporation',
    role: 'Senior Estimator · Dubai, UAE',
    dates: 'Oct 2025 – Present',
  },
  {
    org: 'Alghanim International',
    role: 'Estimation Engineer & Sr QS · GCC',
    dates: 'Apr 2023 – Oct 2025',
  },
  {
    org: 'Tatweer Roads Contracting',
    role: 'Senior Quantity Surveyor · Sharjah (SRTA)',
    dates: 'Apr 2022 – Apr 2023',
  },
  {
    org: 'Friction Contracting & Rad International',
    role: 'Senior Quantity Surveyor · UAE',
    dates: 'May 2016 – Mar 2022',
  },
] as const

const CREDENTIALS = [
  {
    label: 'Master of Technology',
    title: 'M.Tech, Construction Management',
    detail: 'Hindustan University',
  },
  {
    label: 'Bachelor of Technology',
    title: 'B.Tech, Civil Engineering',
    detail: 'Vidya Academy of Science & Technology',
  },
  {
    label: 'Certifications',
    title: 'PMP® · Society of Engineers UAE',
    detail: 'Sound Contract Administration · RICS Module',
  },
] as const

function tabClass(active: boolean) {
  return active
    ? 'px-gutter-md py-gutter-xs rounded border border-dark-primary bg-dark-primary text-dark-on-primary font-label text-label-sm uppercase transition-colors duration-150 ease-out'
    : 'px-gutter-md py-gutter-xs rounded border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary font-label text-label-sm uppercase transition-colors duration-150 ease-out'
}

const NAME = 'Suraj R Sreedharan'

export default function App() {
  const [filter, setFilter] = useState<FilterId>('all')
  const [sent, setSent] = useState(false)
  const [heroStarted, setHeroStarted] = useState(false)
  const [showLeft, setShowLeft] = useState(false)
  const [showRight, setShowRight] = useState(false)
  const { displayed: typedName, done: typingDone } = useTypewriter(NAME, 65, 80)

  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce) {
      setHeroStarted(true)
      return
    }

    const id = window.requestAnimationFrame(() => setHeroStarted(true))
    return () => window.cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    if (!typingDone) {
      setShowLeft(false)
      setShowRight(false)
      return
    }

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce) {
      setShowLeft(true)
      setShowRight(true)
      return
    }

    const leftId = window.setTimeout(() => setShowLeft(true), 120)
    const rightId = window.setTimeout(() => setShowRight(true), 420)
    return () => {
      window.clearTimeout(leftId)
      window.clearTimeout(rightId)
    }
  }, [typingDone])

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
    e.currentTarget.reset()
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-dark-surface via-dark-surface-container-lowest to-dark-surface-container-low">
      <nav
        aria-label="Primary"
        className="sticky top-0 z-30 border-b border-dark-outline-variant bg-dark-surface/90 backdrop-blur-md animate-fade-in"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-lg">
          <a
            href="#top"
            className="font-label text-label-sm uppercase tracking-widest text-dark-on-surface"
          >
            SRS · PMP®
          </a>
          <div className="hidden md:flex items-center gap-gutter-xl">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-body text-label-lg text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-150 ease-out"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="font-label text-label-sm uppercase tracking-widest text-dark-on-surface border border-dark-outline-variant px-gutter-md py-gutter-xs rounded hover:border-dark-primary transition-colors duration-150 ease-out"
          >
            Contact
          </a>
        </div>
      </nav>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="min-h-screen flex flex-col justify-between pt-gutter-xl overflow-hidden border-b border-dark-outline-variant">
          <div className="w-full max-w-7xl mx-auto px-gutter-lg lg:px-page-margin pb-gutter-md flex flex-col items-center gap-gutter-xs animate-fade-up">
            <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline text-center">
              Civil Infrastructure · Commercial Leadership · MENA
            </span>
            <h1
              className="font-display text-display-lg-mobile lg:text-display-lg text-dark-on-surface text-center tracking-tight text-balance min-h-[1.1em]"
              aria-label={NAME}
            >
              <span aria-hidden="true">
                {typedName}
                <span
                  className={`typewriter-cursor ${typingDone ? 'is-done' : ''}`}
                />
              </span>
            </h1>
            <p className="font-body text-body-md text-dark-on-surface-variant text-center">
              Parsons Corporation · Ex-Alghanim International · Ex-Sobha
            </p>
          </div>

          <div className="flex-1 w-full max-w-7xl mx-auto px-gutter-lg lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 items-end gap-gutter-lg">
            <div
              className={`lg:col-span-3 self-center flex flex-col items-center lg:items-start text-center lg:text-left gap-gutter-lg py-gutter-lg hero-pop ${showLeft ? 'is-visible' : ''}`}
            >
              <div className="flex flex-col items-center lg:items-start gap-gutter-xs">
                <p className="font-title text-headline-md text-dark-on-surface">
                  Senior Estimate Eng
                </p>
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-display text-display-md-mobile lg:text-display-md text-dark-on-surface tabular-nums">
                    14
                  </span>
                  <span className="font-label text-label-md uppercase tracking-widest text-dark-outline">
                    Years · MENA
                  </span>
                </div>
                <p className="font-body text-body-md text-dark-on-surface-variant max-w-xs text-pretty">
                  CAPEX planning, CESMM4 quantification & pre-tender commercial
                  governance.
                </p>
              </div>

              <div className="w-full border-t border-dark-outline-variant pt-gutter-md flex flex-col items-center lg:items-start gap-gutter-sm">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline block">
                    Core Sectors
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface">
                    High-Rise · Highways · Bridges · Marine
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline block">
                    Authorities
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface">
                    DM · RTA · EMAAR · Ashghal · ADIO
                  </span>
                </div>
              </div>
            </div>

            <div
              className={`lg:col-span-6 flex justify-center items-end hero-image-pop ${heroStarted ? 'is-visible' : ''}`}
            >
              <div className="relative w-full max-w-xl">
                <img
                  src={`${import.meta.env.BASE_URL}portrait.png`}
                  alt="High-contrast monochrome studio portrait of Suraj R Sreedharan"
                  className="w-full h-auto max-h-[760px] object-cover object-top block mx-auto"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-dark-surface-container-low to-transparent" />
              </div>
            </div>

            <div
              className={`lg:col-span-3 self-center flex flex-col items-center lg:items-end text-center lg:text-right gap-gutter-lg py-gutter-lg hero-pop ${showRight ? 'is-visible' : ''}`}
            >
              <div className="flex flex-col items-center lg:items-end gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline">
                  Project Exposure
                </span>
                <span className="font-display text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface tabular-nums">
                  AED 10B+
                </span>
                <p className="font-body text-body-md text-dark-on-surface-variant max-w-xs text-pretty">
                  EPC, PPP & Design-Build delivery across UAE, Qatar, KSA, Oman
                  & Bahrain.
                </p>
              </div>

              <div className="w-full border-t border-dark-outline-variant pt-gutter-md flex flex-col items-center lg:items-end gap-gutter-md">
                <div className="flex flex-col items-center lg:items-end gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline">
                    Dubai, UAE
                  </span>
                  <span className="font-label text-label-sm uppercase tracking-widest text-dark-on-surface">
                    B.Tech · M.Tech (CEM) · PMP®
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-center lg:justify-end gap-gutter-sm">
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-150 ease-out"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden>
                      arrow_outward
                    </span>
                    <span className="font-body text-label-lg">Get in Touch</span>
                  </a>
                  <a
                    href="#work"
                    className="inline-flex items-center justify-center px-gutter-md py-gutter-md rounded border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary font-body text-label-lg transition-colors duration-150 ease-out"
                  >
                    Selected Work
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Metrics */}
        <section className="border-b border-dark-outline-variant bg-dark-surface-container-low">
          <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-gutter-xl grid grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
            {[
              ['AED 10B+', 'Mega-Project Exposure'],
              ['13+ Years', 'Civil & QS Leadership'],
              ['5 GCC', 'UAE · QA · KSA · OM · BH'],
              ['CESMM4', 'FIDIC · EPC · PPP'],
            ].map(([value, label], i) => (
              <Reveal key={label} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-display text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface tabular-nums">
                    {value}
                  </span>
                  <span className="font-label text-label-sm uppercase text-dark-outline">
                    {label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-b border-dark-outline-variant">
          <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <Reveal className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline">
                About
              </span>
              <h2 className="font-display text-display-md-mobile lg:text-display-md text-dark-on-surface text-balance">
                Engineering Rigor Meets Commercial Precision.
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Based in Dubai, UAE · Senior Estimator (Consultant) at Parsons
                Corporation · Certified PMP® & M.Tech in Construction
                Management.
              </p>
            </Reveal>
            <Reveal delay={2} className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <p className="font-body text-body-lg text-dark-on-surface max-w-prose text-pretty">
                  With over 13 years in civil engineering and quantity surveying
                  across the MENA region, I lead pre-contract cost estimation,
                  BOQ preparation (CESMM3 / CESMM4), and tendering for high-rise
                  developments, highways, bridges, and marine infrastructure.
                </p>
                <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose text-pretty">
                  My consultancy work supports government authorities and premier
                  developers—including Dubai Municipality, RTA, DHRE, EMAAR, and
                  PWD RAK—from pre-tender budgeting and value engineering through
                  tender floating, commercial bid evaluation, and Expected
                  Monetary Value (EMV) risk-based contingency modeling across
                  EPC, PPP, and Design-Build contracts.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pt-gutter-lg border-t border-dark-outline-variant">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline">
                    Core Stack & Standards
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface">
                    Candy · Planswift · Bluebeam · CESMM4 · FIDIC
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline">
                    Single-Project Valuations
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface tabular-nums">
                    UAE AED 1B · QA QAR 1B · KSA SAR 1B · OM OMR 100M+
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Practice */}
        <section id="practice" className="border-b border-dark-outline-variant">
          <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section">
            <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start mb-gutter-xl">
              <div className="lg:col-span-5">
                <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline block mb-gutter-sm">
                  Practice & Advisory
                </span>
                <h2 className="font-display text-display-md-mobile lg:text-display-md text-dark-on-surface text-balance">
                  Commercial Clarity from Concept to Tender.
                </h2>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
                  Consultancy support for government authorities and premier
                  regional developers—including Dubai Municipality, RTA, EMAAR,
                  DHRE, ADIO, Ashghal, and QatarEnergy—delivering defensible CAPEX
                  budgets and competitive bid strategies.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {[
                {
                  label: 'CAPEX & Pre-Tender',
                  title: 'Cost Estimation & Planning',
                  body: 'Conceptual, ballpark, pre-tender, and detailed cost estimates for high-rise buildings, highways, bridges, and marine works.',
                },
                {
                  label: 'Candy · Planswift · Bluebeam',
                  title: 'Quantification & BOQ',
                  body: 'Accurate quantity take-offs, market rate procurement, and BOQ preparation aligned with CESMM3 and CESMM4 standards.',
                },
                {
                  label: 'FIDIC · EPC · PPP',
                  title: 'Risk & Value Engineering',
                  body: 'Commercial bid evaluation, Expected Monetary Value (EMV) contingency modeling, and multidisciplinary value engineering.',
                },
              ].map((card, i) => (
                <Reveal key={card.title} delay={(i + 1) as 1 | 2 | 3} className="h-full">
                  <article className="h-full p-gutter-lg rounded bg-dark-surface-container border border-dark-outline-variant flex flex-col justify-between gap-gutter-md">
                    <header className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm uppercase text-dark-outline">
                        {card.label}
                      </span>
                      <h3 className="font-title text-title-lg text-dark-on-surface">
                        {card.title}
                      </h3>
                    </header>
                    <p className="font-body text-body-md text-dark-on-surface-variant">
                      {card.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Work */}
        <section
          id="work"
          className="border-b border-dark-outline-variant bg-dark-surface-container-low"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section">
            <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl">
              <div>
                <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline block mb-gutter-sm">
                  Selected Work
                </span>
                <h2 className="font-display text-display-md-mobile lg:text-display-md text-dark-on-surface text-balance">
                  GCC Mega-Projects & Infrastructure
                </h2>
              </div>
              <div
                role="tablist"
                aria-label="Filter projects by market"
                className="flex flex-wrap items-center gap-gutter-xs"
              >
                {FILTERS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab.id}
                    className={tabClass(filter === tab.id)}
                    onClick={() => setFilter(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {PROJECTS.filter(
                (p) => filter === 'all' || p.market === filter,
              ).map((project, i) => (
                <Reveal
                  key={project.title}
                  delay={(i % 3) as 0 | 1 | 2}
                  className="h-full"
                >
                  <article className="h-full p-gutter-lg rounded bg-dark-surface-container border border-dark-outline-variant flex flex-col justify-between gap-gutter-md">
                    <header className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm uppercase text-dark-outline">
                        {project.meta}
                      </span>
                      <h3 className="font-title text-title-md text-dark-on-surface">
                        {project.title}
                      </h3>
                    </header>
                    <p className="font-body text-body-md text-dark-on-surface-variant">
                      {project.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Experience & Credentials */}
        <section id="experience" className="border-b border-dark-outline-variant">
          <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            <Reveal className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div>
                <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline block mb-gutter-sm">
                  Career Progression
                </span>
                <h2 className="font-display text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
                  Leadership Across MENA
                </h2>
              </div>
              <div className="flex flex-col divide-y divide-dark-outline-variant border-t border-b border-dark-outline-variant">
                {CAREER.map((row) => (
                  <div
                    key={row.org}
                    className="py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm"
                  >
                    <div>
                      <h3 className="font-title text-title-md text-dark-on-surface">
                        {row.org}
                      </h3>
                      <p className="font-body text-body-md text-dark-on-surface-variant">
                        {row.role}
                      </p>
                    </div>
                    <span className="font-label text-label-sm uppercase text-dark-outline tabular-nums">
                      {row.dates}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={2} id="credentials" className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div>
                <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline block mb-gutter-sm">
                  Qualifications
                </span>
                <h2 className="font-display text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
                  Education & Licenses
                </h2>
              </div>
              <div className="flex flex-col gap-gutter-md">
                {CREDENTIALS.map((item) => (
                  <div
                    key={item.title}
                    className="p-gutter-lg rounded bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-gutter-xs"
                  >
                    <span className="font-label text-label-sm uppercase text-dark-outline">
                      {item.label}
                    </span>
                    <h3 className="font-title text-title-md text-dark-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-dark-on-surface-variant">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-dark-surface-container-low">
          <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <Reveal className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline">
                  Contact
                </span>
                <h2 className="font-display text-display-md-mobile lg:text-display-md text-dark-on-surface text-balance">
                  Discuss a Project or Mandate.
                </h2>
                <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
                  Available for pre-tender estimation leadership, independent cost
                  benchmarking, and commercial advisory across the GCC.
                </p>
              </div>
              <div className="flex flex-col divide-y divide-dark-outline-variant border-t border-b border-dark-outline-variant">
                <div className="py-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline">
                    Location
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface">
                    Dubai, United Arab Emirates · MENA Region
                  </span>
                </div>
                <div className="py-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline">
                    Current Role
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface">
                    Senior Estimator (Consultant) · Parsons Corporation
                  </span>
                </div>
                <div className="py-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-widest text-dark-outline">
                    Direct Profile
                  </span>
                  <span className="font-body text-body-md text-dark-on-surface">
                    LinkedIn · Suraj R Sreedharan, PMP®
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={2} className="lg:col-span-7 p-gutter-xl rounded bg-dark-surface-container border border-dark-outline-variant">
              <form className="flex flex-col gap-gutter-lg" onSubmit={onSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase tracking-wider text-dark-outline">
                      Full Name
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Tariq Al Mansoor"
                      className="w-full px-gutter-md py-gutter-sm rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline font-body text-body-md focus:outline-none focus:border-dark-primary focus-visible:ring-2 focus-visible:ring-dark-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase tracking-wider text-dark-outline">
                      Organization
                    </span>
                    <input
                      type="text"
                      name="organization"
                      placeholder="Authority, Developer, or Consultancy"
                      className="w-full px-gutter-md py-gutter-sm rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline font-body text-body-md focus:outline-none focus:border-dark-primary focus-visible:ring-2 focus-visible:ring-dark-primary"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase tracking-wider text-dark-outline">
                      Email Address
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="name@organization.ae"
                      className="w-full px-gutter-md py-gutter-sm rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline font-body text-body-md focus:outline-none focus:border-dark-primary focus-visible:ring-2 focus-visible:ring-dark-primary"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase tracking-wider text-dark-outline">
                      Market
                    </span>
                    <select
                      name="market"
                      className="w-full px-gutter-md py-gutter-sm rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface font-body text-body-md focus:outline-none focus:border-dark-primary focus-visible:ring-2 focus-visible:ring-dark-primary"
                    >
                      <option value="uae">United Arab Emirates</option>
                      <option value="qatar">Qatar</option>
                      <option value="ksa">Saudi Arabia</option>
                      <option value="oman">Oman</option>
                      <option value="bahrain">Bahrain</option>
                      <option value="mena">Other MENA</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-wider text-dark-outline">
                    Project Scope & Timeline
                  </span>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Share sector (infrastructure, high-rise, marine), delivery model (EPC, PPP, Design-Build), and target tender schedule."
                    className="w-full px-gutter-md py-gutter-sm rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline font-body text-body-md focus:outline-none focus:border-dark-primary focus-visible:ring-2 focus-visible:ring-dark-primary"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded bg-dark-primary text-dark-on-primary hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-150 ease-out"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden>
                      arrow_outward
                    </span>
                    <span className="font-body text-label-lg">Send Inquiry</span>
                  </button>
                  {sent && (
                    <span
                      role="status"
                      className="font-label text-label-sm uppercase tracking-wider text-dark-primary"
                    >
                      Inquiry recorded — thank you.
                    </span>
                  )}
                </div>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-dark-outline-variant bg-dark-surface">
        <div className="max-w-7xl mx-auto px-gutter-lg lg:px-page-margin py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm uppercase text-dark-outline">
            © 2026 Suraj R Sreedharan
          </span>
          <span className="font-label text-label-sm uppercase text-dark-outline">
            Senior Estimator · MENA Infrastructure
          </span>
        </div>
      </footer>
    </div>
  )
}
