'use client';

import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Work.module.css';
import TamilWord from '@/components/ui/TamilWord';
import { workLayout } from '@/lib/data';
import WorkStack from './WorkStack';
import WorkSheet from './WorkSheet';

export default function Work() {
  const [layout, setLayout] = useState<'stack' | 'sheet'>(workLayout);

  // ?work=stack or ?work=sheet previews a layout without editing data.ts.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('work');
    if (q === 'stack' || q === 'sheet') setLayout(q);
  }, []);

  // Page height changes with the layout; let pinned sections re-measure.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [layout]);

  return (
    <section className={styles.workSection} id="work" aria-label="Selected work">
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

      {layout === 'stack' ? <WorkStack /> : <WorkSheet />}
    </section>
  );
}
