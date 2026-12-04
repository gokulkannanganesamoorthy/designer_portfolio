'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Work.module.css';
import TamilWord from '@/components/ui/TamilWord';

gsap.registerPlugin(ScrollTrigger);

interface ProjectItem {
  id: string;
  index: string;
  name: string;
  year: string;
  category: string;
  // The case-study copy. Architecture and real estate work goes first.
  brief: string;
  scope: string[];
  outcome?: string;
  image: string;
  liveUrl: string;
  liveLabel: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'orrayson',
    index: '01',
    name: 'Orrayson',
    year: '2025',
    category: 'Spatial architecture',
    brief:
      'A multidisciplinary architecture firm wanted its website to feel like walking through its spaces, not scrolling past them.',
    scope: ['Strategy', 'UX', 'WebGL'],
    outcome: '', // A real result, e.g. 'Launched in 6 weeks'. Empty = hidden.
    image: '/assets/works/orrayson.webp',
    liveUrl: 'https://www.orrayson.com',
    liveLabel: 'orrayson.com',
  },
  {
    id: 'castella',
    index: '02',
    name: 'Castella',
    year: '2025',
    category: 'Architectural hardware',
    brief:
      'An architectural hardware company needed a brand and a website that feel as considered as the products they make.',
    scope: ['Brand identity', 'Website', 'Art direction'],
    outcome: '', // A real result, e.g. 'Launched in 6 weeks'. Empty = hidden.
    image: '/assets/works/castella.webp',
    liveUrl: 'https://castella.design',
    liveLabel: 'castella.design',
  },
  {
    id: 'luminary',
    index: '03',
    name: 'Luminary',
    year: '2024',
    category: 'Editorial photography',
    brief:
      'A photography portfolio reframed as an editorial experience, letting the images set the pace.',
    scope: ['Art direction', 'Design', 'Development'],
    outcome: '', // A real result, e.g. 'Launched in 6 weeks'. Empty = hidden.
    image: '/assets/works/luminary.webp',
    liveUrl: 'https://gokul-photography-site.vercel.app',
    liveLabel: 'Live site',
  },
  {
    id: 'tat',
    index: '04',
    name: 'TAT Mobility',
    year: '2024',
    category: 'Modern mobility',
    brief:
      'A modern mobility brand needed a product story and motion language that make the service feel effortless.',
    scope: ['Product design', 'Motion'],
    outcome: '', // A real result, e.g. 'Launched in 6 weeks'. Empty = hidden.
    image: '/assets/works/tat2.webp',
    liveUrl: 'https://tat-mobility.com',
    liveLabel: 'tat-mobility.com',
  },
];

const TOTAL = PROJECTS.length;
const pad = (n: number) => String(n).padStart(2, '0');

type LenisLike = { scrollTo: (y: number, o?: object) => void };

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [pinned, setPinned] = useState(false);
  // Stacked layout: slides stay revealed once seen.
  const [seen, setSeen] = useState<number[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    const mm = gsap.matchMedia();

    // Full-screen horizontal case studies only where it helps: wide screens, motion allowed.
    mm.add(
      '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
      () => {
        setPinned(true);
        const distance = () => track.scrollWidth - window.innerWidth;

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            pin: true,
            scrub: 0.6,
            start: 'top top',
            end: () => `+=${distance()}`,
            invalidateOnRefresh: true,
            snap: {
              snapTo: 1 / (TOTAL - 1),
              duration: { min: 0.25, max: 0.6 },
              delay: 0.08,
              ease: 'power2.inOut',
            },
            onUpdate: (self) => {
              setProgress(self.progress);
              setActive(Math.round(self.progress * (TOTAL - 1)));
            },
          },
        });
        triggerRef.current = tween.scrollTrigger ?? null;

        // Images drift against the scroll so each frame feels deep, not flat.
        track
          .querySelectorAll<HTMLElement>(`.${styles.image}`)
          .forEach((img) => {
            gsap.fromTo(
              img,
              { xPercent: -7 },
              {
                xPercent: 7,
                ease: 'none',
                scrollTrigger: {
                  trigger: img.closest(`.${styles.slide}`),
                  containerAnimation: tween,
                  start: 'left right',
                  end: 'right left',
                  scrub: true,
                },
              },
            );
          });

        return () => {
          triggerRef.current = null;
          setPinned(false);
        };
      },
    );

    // Stacked layout: mark slides active as they come into view.
    mm.add(
      '(max-width: 899px), (prefers-reduced-motion: reduce)',
      () => {
        const slides = track.querySelectorAll<HTMLElement>(`.${styles.slide}`);
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (!e.isIntersecting) return;
              const idx = Number((e.target as HTMLElement).dataset.index);
              setActive(idx);
              setSeen((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
              observer.unobserve(e.target);
            });
          },
          { threshold: 0.2 },
        );
        slides.forEach((s) => observer.observe(s));
        return () => {
          observer.disconnect();
          setSeen([]);
        };
      },
    );

    return () => mm.revert();
  }, []);

  const goTo = (idx: number) => {
    const target = Math.max(0, Math.min(TOTAL - 1, idx));
    const st = triggerRef.current;
    const lenis = (window as unknown as { lenis?: LenisLike }).lenis;

    if (st) {
      const y = st.start + (target / (TOTAL - 1)) * (st.end - st.start);
      if (lenis) lenis.scrollTo(y, { duration: 1.1 });
      else window.scrollTo({ top: y, behavior: 'smooth' });
      return;
    }
    const slide = trackRef.current?.children[target] as HTMLElement | undefined;
    slide?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Arrow keys move between case studies while the stage is pinned on screen.
  useEffect(() => {
    if (!pinned) return;
    const onKey = (e: KeyboardEvent) => {
      const st = triggerRef.current;
      if (!st || !st.isActive) return;
      const el = document.activeElement;
      if (el && ['INPUT', 'TEXTAREA'].includes(el.tagName)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goTo(active + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goTo(active - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pinned, active]);

  return (
    <section
      ref={sectionRef}
      className={styles.workSection}
      id="work"
      aria-roledescription="carousel"
      aria-label="Selected work"
    >
      <div className={styles.headerWrap}>
        <header className={styles.header}>
          <div className={styles.logoRow}>
            <h2 className={styles.wordmark}>
              <TamilWord name="work" />
              Selected work
            </h2>
            <p className={styles.tagline}>
              Things I’ve built, <br /> shaped and shipped.
            </p>
          </div>
        </header>
      </div>

      <div
        ref={stageRef}
        className={styles.stage}
      >
        <div ref={trackRef} className={styles.track}>
          {PROJECTS.map((p, idx) => (
            <article
              key={p.id}
              data-index={idx}
              className={`${styles.slide} ${
                active === idx || seen.includes(idx) ? styles.slideActive : ''
              }`}
              aria-roledescription="slide"
              aria-label={`${p.index} of ${pad(TOTAL)}: ${p.name}`}
            >
              <div className={styles.story}>
                <div className={styles.meta}>
                  <span>{p.index}</span>
                  <span className={styles.metaRule} aria-hidden="true" />
                  <span>{p.year}</span>
                </div>

                <h3 className={styles.title}>{p.name}</h3>
                <p className={styles.category}>{p.category}</p>

                <dl className={styles.facts}>
                  <div className={styles.fact}>
                    <dt>The brief</dt>
                    <dd>{p.brief}</dd>
                  </div>
                  <div className={styles.fact}>
                    <dt>What I did</dt>
                    <dd>
                      <ul className={styles.scope}>
                        {p.scope.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  {p.outcome && (
                    <div className={styles.fact}>
                      <dt>Outcome</dt>
                      <dd>{p.outcome}</dd>
                    </div>
                  )}
                </dl>

                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.liveLink}
                >
                  <span>{p.liveLabel}</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="8 7 17 7 17 16" />
                  </svg>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>

              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.frame}
                tabIndex={-1}
                aria-hidden="true"
              >
                <div className={styles.media}>
                  <img
                    src={p.image}
                    alt=""
                    width={1600}
                    height={1000}
                    className={styles.image}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                </div>
                <span className={styles.visit}>View live</span>
              </a>
            </article>
          ))}
        </div>

        {/* Project rail: where you are, and a way to jump */}
        <nav className={styles.rail} aria-label="Case studies">
          <button
            type="button"
            className={styles.arrow}
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous project"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>

          <ol className={styles.railList}>
            {PROJECTS.map((p, idx) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={`${styles.railItem} ${active === idx ? styles.railItemActive : ''}`}
                  onClick={() => goTo(idx)}
                  aria-current={active === idx ? 'true' : undefined}
                >
                  <span className={styles.railNum}>{p.index}</span>
                  <span className={styles.railName}>{p.name}</span>
                </button>
              </li>
            ))}
          </ol>

          <button
            type="button"
            className={styles.arrow}
            onClick={() => goTo(active + 1)}
            disabled={active === TOTAL - 1}
            aria-label="Next project"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>

          <div className={styles.progressTrack} aria-hidden="true">
            <div
              className={styles.progressFill}
              style={{ transform: `scaleX(${pinned ? progress : (active + 1) / TOTAL})` }}
            />
          </div>
        </nav>
      </div>
    </section>
  );
}
