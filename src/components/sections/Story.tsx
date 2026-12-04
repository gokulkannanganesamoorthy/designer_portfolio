'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Story.module.css';
import { about, profile, story, type Chapter } from '@/lib/data';
import TamilWord from '@/components/ui/TamilWord';

gsap.registerPlugin(ScrollTrigger);

const TOTAL = story.length;
const pad = (n: number) => String(n).padStart(2, '0');

// Cylinder geometry: each chapter sits this many degrees apart on the drum.
const STEP_DEG = 36;
const NUMBER_RADIUS_EM = 1.55; // ≈ 0.5em / tan(18°): faces meet edge to edge
const CHAPTER_RADIUS_PX = 420;

type LenisLike = { scrollTo: (target: number | string, o?: object) => void };

const scrollToY = (y: number, duration = 1) => {
  const lenis = (window as unknown as { lenis?: LenisLike }).lenis;
  if (lenis) lenis.scrollTo(y, { duration });
  else window.scrollTo({ top: y, behavior: 'smooth' });
};

// Line icons for each chapter. pathLength=1 lets CSS draw them in.
function ChapterIcon({ name }: { name: Chapter['icon'] }) {
  const p = { pathLength: 1 };
  const shapes: Record<Chapter['icon'], React.ReactNode> = {
    pen: (
      <>
        <path {...p} d="M12 19l7-7 3 3-7 7-3-3z" />
        <path {...p} d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path {...p} d="M2 2l7.6 7.6" />
        <circle {...p} cx="11" cy="11" r="2" />
      </>
    ),
    code: (
      <>
        <path {...p} d="M16 18l6-6-6-6" />
        <path {...p} d="M8 6l-6 6 6 6" />
        <path {...p} d="M14 4l-4 16" />
      </>
    ),
    shop: (
      <>
        <path {...p} d="M3 9l1.5-5h15L21 9" />
        <path {...p} d="M4 9v11h16V9" />
        <path {...p} d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
        <path {...p} d="M10 20v-5h4v5" />
      </>
    ),
    browser: (
      <>
        <rect {...p} x="3" y="4" width="18" height="16" rx="2" />
        <path {...p} d="M3 9h18" />
        <path {...p} d="M7 13h6M7 16h4" />
      </>
    ),
    mic: (
      <>
        <rect {...p} x="9" y="2" width="6" height="12" rx="3" />
        <path {...p} d="M5 10v1a7 7 0 0 0 14 0v-1" />
        <path {...p} d="M12 18v4M8 22h8" />
      </>
    ),
    compass: (
      <>
        <circle {...p} cx="12" cy="5" r="2" />
        <path {...p} d="M11 7L5 21" />
        <path {...p} d="M13 7l6 14" />
        <path {...p} d="M7.5 15.5h9" />
      </>
    ),
  };
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  );
}

export default function Story() {
  const stageRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const facesRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [seen, setSeen] = useState<number[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    const list = listRef.current;
    const faces = facesRef.current;
    if (!stage || !list || !faces) return;

    const mm = gsap.matchMedia();

    // Wide screens with motion: one screen, the story turns like a drum.
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      setPinned(true);
      const numberEls = Array.from(faces.children) as HTMLElement[];
      const chapterEls = Array.from(list.children) as HTMLElement[];

      // pos is a continuous chapter index: 2.4 = a bit past chapter three.
      const render = (pos: number) => {
        numberEls.forEach((el, i) => {
          const rel = i - pos;
          const a = Math.abs(rel);
          el.style.transform = `translateZ(-${NUMBER_RADIUS_EM}em) rotateX(${-rel * STEP_DEG}deg) translateZ(${NUMBER_RADIUS_EM}em)`;
          el.style.opacity = a > 2.4 ? '0' : String(Math.max(0, 1 - a * 0.78));
        });
        chapterEls.forEach((el, i) => {
          const rel = i - pos;
          const a = Math.abs(rel);
          el.style.transform = `translateZ(-${CHAPTER_RADIUS_PX}px) rotateX(${-rel * STEP_DEG}deg) translateZ(${CHAPTER_RADIUS_PX}px)`;
          el.style.opacity = String(Math.max(0, 1 - a * 1.7));
          el.style.visibility = a > 0.95 ? 'hidden' : 'visible';
          el.style.pointerEvents = a < 0.4 ? 'auto' : 'none';
        });
      };
      render(0);

      const st = ScrollTrigger.create({
        trigger: stage,
        pin: true,
        start: 'top top',
        end: () => `+=${window.innerHeight * 0.75 * (TOTAL - 1)}`,
        invalidateOnRefresh: true,
        snap: {
          snapTo: 1 / (TOTAL - 1),
          duration: { min: 0.25, max: 0.6 },
          delay: 0.05,
          ease: 'power3.inOut',
        },
        onUpdate: (self) => {
          const pos = self.progress * (TOTAL - 1);
          trackRef.current?.style.setProperty('--p', String(self.progress));
          render(pos);
          setActive(Math.round(pos));
        },
      });
      triggerRef.current = st;

      return () => {
        triggerRef.current = null;
        setPinned(false);
        [...numberEls, ...chapterEls].forEach((el) => el.removeAttribute('style'));
      };
    });

    // Narrow screens or reduced motion: chapters stack and reveal as they arrive.
    mm.add('(max-width: 899px), (prefers-reduced-motion: reduce)', () => {
      const items = list.querySelectorAll<HTMLElement>('[data-index]');
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const idx = Number((e.target as HTMLElement).dataset.index);
            setSeen((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
            io.unobserve(e.target);
          }),
        { threshold: 0.25 },
      );
      items.forEach((el) => io.observe(el));
      return () => {
        io.disconnect();
        setSeen([]);
      };
    });

    return () => mm.revert();
  }, []);

  const goTo = (idx: number) => {
    const st = triggerRef.current;
    if (!st) return;
    const target = Math.max(0, Math.min(TOTAL - 1, idx));
    scrollToY(st.start + (target / (TOTAL - 1)) * (st.end - st.start));
  };

  const goToContact = () => {
    const lenis = (window as unknown as { lenis?: LenisLike }).lenis;
    if (lenis) lenis.scrollTo('#contact', { duration: 1.4 });
    else document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const firstName = profile.name.split(' ')[0];
  const current = story[active];

  return (
    <section className={styles.about} id="about" aria-label={about.title}>
      <div ref={stageRef} className={styles.stage}>
        <header className={styles.header}>
          <h2 className={styles.wordmark}>
            <TamilWord name="about" />
            {about.title}
          </h2>
          <p className={styles.tagline}>
            {about.tagline.map((line, i) => (
              <span key={i}>
                {line}
                {i < about.tagline.length - 1 && <br />}
              </span>
            ))}
          </p>
        </header>

        <div className={styles.grid}>
          {/* The chapter number, on a drum that turns with the story */}
          <div className={styles.counter} aria-hidden="true">
            <div className={styles.drum}>
              <div ref={facesRef} className={styles.faces}>
                {story.map((_, i) => (
                  <span key={i} className={styles.face}>
                    {pad(i + 1)}
                  </span>
                ))}
              </div>
            </div>
            <p className={styles.counterMeta}>
              {current.when || about.chapterWord} · {pad(active + 1)} of {pad(TOTAL)}
            </p>
          </div>

          <ol ref={listRef} className={styles.chapters}>
            {story.map((c, i) => (
              <li
                key={c.title}
                data-index={i}
                className={`${styles.chapter} ${
                  !pinned && seen.includes(i) ? styles.isActive : ''
                }`}
                aria-current={pinned && i === active ? 'step' : undefined}
                aria-hidden={pinned && i !== active ? true : undefined}
              >
                <span className={styles.chapterMark}>
                  <ChapterIcon name={c.icon} />
                </span>
                <p className={styles.chapterMeta}>
                  <span>{pad(i + 1)}</span>
                  {c.when && <span>{c.when}</span>}
                </p>
                <h3 className={styles.chapterTitle}>{c.title}</h3>
                {c.quote && (
                  <blockquote className={styles.quote}>
                    <p lang="ta">{c.quote.text}</p>
                    <footer>
                      {c.quote.sound && <span lang="ta-Latn">{c.quote.sound} · </span>}
                      {c.quote.meaning}
                    </footer>
                  </blockquote>
                )}
                <p className={styles.chapterBody}>{c.body}</p>
                <ul className={styles.tags}>
                  {c.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {i === TOTAL - 1 && (
                  <button type="button" className={styles.next} onClick={goToContact}>
                    {about.cta.replace('{name}', firstName)}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </button>
                )}
              </li>
            ))}
          </ol>
        </div>

        {/* Progress: each chapter you pass turns black; the current one shows its name */}
        <nav className={styles.timeline} aria-label="Story chapters">
          <div ref={trackRef} className={styles.track} aria-hidden="true">
            <span className={styles.trackFill} />
            <span className={styles.trackHead} />
          </div>
          <ol className={styles.stops}>
            {story.map((c, i) => (
              <li
                key={c.title}
                className={styles.stopItem}
                style={{ left: `${(i / (TOTAL - 1)) * 100}%` }}
              >
                <button
                  type="button"
                  className={`${styles.stop} ${i < active ? styles.stopPassed : ''} ${
                    i === active ? styles.stopActive : ''
                  }`}
                  onClick={() => goTo(i)}
                  aria-current={i === active ? 'step' : undefined}
                  aria-label={`${about.chapterWord} ${i + 1}: ${c.title}`}
                >
                  <ChapterIcon name={c.icon} />
                  <span className={styles.stopLabel} aria-hidden="true">
                    {c.when || pad(i + 1)}
                    <em>{c.title}</em>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
