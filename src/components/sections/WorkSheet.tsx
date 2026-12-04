'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './WorkSheet.module.css';
import { profile, projects } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, '0');

// Same condition as the pinned block in WorkSheet.module.css.
const PINNED = '(min-width: 900px) and (prefers-reduced-motion: no-preference)';

// A drawing set. The register on the left lists every project; the plates on
// the right slide in from the right as you scroll down, one sheet at a time.
// On phones (and with reduced motion) the plates simply stack.
export default function WorkSheet() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const total = projects.length;

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!wrap || !track || !viewport || total < 2) return;

    const mm = gsap.matchMedia();
    mm.add(PINNED, () => {
      const distance = () => track.scrollWidth - viewport.clientWidth;

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => '+=' + distance(),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / (total - 1),
            duration: { min: 0.2, max: 0.6 },
            ease: 'power2.inOut',
          },
          onUpdate: (self) => setActive(Math.round(self.progress * (total - 1))),
        },
      });
      stRef.current = tween.scrollTrigger ?? null;

      return () => {
        stRef.current = null;
        setActive(0);
      };
    });

    return () => mm.revert();
  }, [total]);

  // Clicking a register entry scrolls to its sheet.
  const goTo = (i: number) => {
    const st = stRef.current;
    if (st) {
      const y = st.start + (i / (total - 1)) * (st.end - st.start);
      const lenis = (window as unknown as { lenis?: { scrollTo: (y: number) => void } }).lenis;
      if (lenis) lenis.scrollTo(y);
      else window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      document.getElementById(`work-plate-${projects[i].id}`)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <div className={styles.sheet}>
        {/* Register: the drawing list */}
        <nav className={styles.register} aria-label="Projects">
          <div className={styles.regHead} aria-hidden="true">
            <span>No.</span>
            <span>Project</span>
            <span>Year</span>
          </div>
          <ol className={styles.regList}>
            {projects.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={`${styles.regRow} ${active === i ? styles.regActive : ''}`}
                  aria-current={active === i ? 'true' : undefined}
                  onClick={() => goTo(i)}
                >
                  <span className={styles.no}>{pad(i + 1)}</span>
                  <span className={styles.regName}>{p.name}</span>
                  <span className={styles.no}>{p.year}</span>
                </button>
              </li>
            ))}
          </ol>

          {/* Title block, as in the corner of a drawing */}
          <div className={styles.titleBlock} aria-hidden="true">
            <div>
              <span>Drawn by</span>
              {profile.name}
            </div>
            <div>
              <span>Sheet</span>
              {pad(active + 1)} / {pad(total)}
            </div>
          </div>
        </nav>

        {/* Plates */}
        <div ref={viewportRef} className={styles.viewport}>
          <div ref={trackRef} className={styles.track}>
            {projects.map((p, i) => (
              <article
                key={p.id}
                id={`work-plate-${p.id}`}
                className={styles.plateSheet}
                aria-label={p.name}
              >
                <header className={styles.plateHead}>
                  <h3 className={styles.name}>{p.name}</h3>
                  <span className={styles.no}>
                    {p.category} · {p.year}
                  </span>
                </header>

                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.plate}
                  aria-label={`Open ${p.liveLabel} in a new tab`}
                >
                  <img
                    src={p.image}
                    alt=""
                    width={1600}
                    height={1000}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <span className={`${styles.mark} ${styles.tl}`} />
                  <span className={`${styles.mark} ${styles.tr}`} />
                  <span className={`${styles.mark} ${styles.bl}`} />
                  <span className={`${styles.mark} ${styles.br}`} />
                </a>

                {/* Dimension line under the plate */}
                <div className={styles.dimension} aria-hidden="true">
                  <span className={styles.dimLine} />
                  <span>{p.liveLabel}</span>
                  <span className={styles.dimLine} />
                </div>

                <div className={styles.notes}>
                  <p className={styles.brief}>{p.brief}</p>
                  <div className={styles.meta}>
                    <span className={styles.no}>{p.scope.join(' · ')}</span>
                    {p.outcome && <span className={styles.outcome}>{p.outcome}</span>}
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.live}
                    >
                      Visit {p.liveLabel}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
                        <path d="M7 17L17 7M8 7h9v9" />
                      </svg>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
