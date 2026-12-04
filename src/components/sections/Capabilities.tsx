'use client';

import styles from './Capabilities.module.css';
import TamilWord from '@/components/ui/TamilWord';

interface CapabilityItem {
  num: string;
  title: string;
  tagline: string;
  description: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    num: '01',
    title: 'Websites',
    tagline: 'Websites that sell the space before it’s built.',
    description:
      'For architects, developers and the brands around them. Strategy, design and development, from first sketch to launch.',
  },
  {
    num: '02',
    title: 'Sales systems',
    tagline: 'Leads, site visits and inventory in one place.',
    description:
      'A CRM shaped around how your sales team actually works: enquiries, follow-ups, site-visit bookings, unit availability and broker tracking. No generic dashboards. No unnecessary features.',
  },
];

const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
  const target = document.getElementById('contact');
  if (!target) return;
  e.preventDefault();
  const lenis = (window as unknown as {
    lenis?: { scrollTo: (t: HTMLElement, o: object) => void };
  }).lenis;
  if (lenis) lenis.scrollTo(target, { offset: -30, duration: 1.2 });
  else target.scrollIntoView({ behavior: 'smooth' });
};

export default function Capabilities() {
  return (
    <section className={styles.capabilitiesSection} id="capabilities">
      <div className={styles.capabilities}>
        <div className={styles.header}>
          <div className={styles.logoRow}>
            <h2 className={styles.wordmark}>
              <TamilWord name="capabilities" />
              What Gokul makes
            </h2>
            <p className={styles.tagline}>
              Two things I build for architects <br /> and real estate developers.
            </p>
          </div>
        </div>

        <div className={styles.grid}>
          {CAPABILITIES.map((item) => (
            <article key={item.num} className={styles.folioCard}>
              <div className={styles.cardHeader}>
                <span className={styles.largeIndex}>{item.num}</span>
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.disciplineTitle}>{item.title}</h3>
                <p className={styles.disciplineTagline}>{item.tagline}</p>
                <p className={styles.disciplineDesc}>{item.description}</p>
              </div>
            </article>
          ))}

          <article className={`${styles.folioCard} ${styles.ctaCard}`}>
            <div className={styles.cardHeader}>
              <span className={styles.largeIndex}>03</span>
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.disciplineTitle}>Something else?</h3>
              <p className={styles.disciplineTagline}>
                Bring me the idea.
              </p>
              <p className={styles.disciplineDesc}>
                I take on a few selected projects where thoughtful design and
                technology can make a real difference.
              </p>
            </div>
            <div className={styles.ctaFooter}>
              <a
                href="#contact"
                className={styles.ctaButton}
                onClick={scrollToContact}
              >
                <span>Plan your project</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
