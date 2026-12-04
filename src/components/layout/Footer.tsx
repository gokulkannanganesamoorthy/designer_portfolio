'use client';

import { useEffect, useState } from 'react';
import styles from './Footer.module.css';

function formatIST(date: Date) {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  });
}

// Rendered only in the browser so the server HTML and the first client render match.
function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatIST(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className={styles.time} suppressHydrationWarning>
      {time ?? '--:--'} IST
    </p>
  );
}

export default function Footer() {
  return (
    <footer className={styles.footer} id="footer">
      <div className={styles.container}>
        <div className={styles.top}>
          <p className={styles.kicker}>Prefer email?</p>
          <a href="mailto:hello@gokulmakes.in" className={styles.email}>
            hello@gokulmakes.in
          </a>
        </div>

        <div className={styles.bottom}>
          <div className={styles.col}>
            <span>Social</span>
            <div className={styles.links}>
              <a
                href="https://instagram.com/gokulmakes"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className={styles.col}>
            <span>Local Time</span>
            <LocalTime />
          </div>

          <div className={styles.colRight}>
            <p>© {new Date().getFullYear()} Gokul Makes</p>
            <p>Designed & engineered from scratch.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
