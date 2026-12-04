'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './WorkStack.module.css';
import { projects } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, '0');

// Same condition as the pinned block in WorkStack.module.css.
const SLIDE = '(min-width: 900px) and (prefers-reduced-motion: no-preference)';

// Full-screen cards: the screenshot fills the frame, the name and brief sit
// at the bottom left and centre, the link at the bottom right.
export default function WorkStack() {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;
    const mm = gsap.matchMedia();

    // Wide screens: the section pins and full-screen cards slide in from the
    // right as you scroll down. Phones: cards simply stack (see the CSS).
    mm.add(SLIDE, () => {
      const distance = () => track.scrollWidth - root.clientWidth;

      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => '+=' + distance(),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className={styles.stack}>
      <div ref={trackRef} className={styles.track}>
      {projects.map((p, i) => (
        <article
          key={p.id}
          className={styles.card}
          aria-label={`${pad(i + 1)} of ${pad(projects.length)}: ${p.name}`}
        >
          <div className={styles.inner}>
            <div className={styles.top}>
              <span>
                {pad(i + 1)} / {pad(projects.length)}
              </span>
              <span>{p.year}</span>
            </div>

            <a
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.media}
              tabIndex={-1}
              aria-hidden="true"
            >
              <img
                src={p.image}
                alt=""
                className={styles.image}
                width={1600}
                height={1000}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </a>

            <div className={styles.bottom}>
              <h3 className={styles.name}>{p.name}</h3>
              <div className={styles.story}>
                {p.outcome && <p className={styles.outcome}>{p.outcome}</p>}
                <p className={styles.brief}>{p.brief}</p>
              </div>
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.visit}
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
  );
}
