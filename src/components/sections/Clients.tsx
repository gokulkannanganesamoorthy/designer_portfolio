'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import styles from './Clients.module.css';
import { clientSectors, testimonials } from '@/lib/data';
import TamilWord from '@/components/ui/TamilWord';

const CLIENTS = [
  'Symphozen Labs',
  'TAT',
  'Village Woods',
  'Javulli',
  'GRE',
  'Alumade',
  'Castella',
  'CNG',
];

export default function Clients() {
  const [drawingCell, setDrawingCell] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nameRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const stringPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const charRefs = useRef<Map<string, HTMLSpanElement>>(new Map());

  // Omnidirectional 360° archery / slingshot state
  const bowStateRef = useRef<{
    activeCell: number | null;
    pointerId: number | null;
    isDrawing: boolean;
    pullDx: number; // 2D offset from cell center/baseline
    pullDy: number;
  }>({
    activeCell: null,
    pointerId: null,
    isDrawing: false,
    pullDx: 0,
    pullDy: 0,
  });

  // Release cooldown timestamp per cell (prevents ambient hover from immediately re-pulling the string down)
  const lastReleaseTimeRef = useRef<number[]>(CLIENTS.map(() => 0));

  // Pointer tracking relative to section
  const pointerRef = useRef<{
    x: number;
    y: number;
    prevX: number;
    prevY: number;
    vx: number;
    vy: number;
    active: boolean;
  }>({
    x: -9999,
    y: -9999,
    prevX: -9999,
    prevY: -9999,
    vx: 0,
    vy: 0,
    active: false,
  });

  // Cached cell geometry relative to section
  const cellMetricsRef = useRef<
    {
      left: number;
      top: number;
      width: number;
      height: number;
      centerX: number;
      centerY: number;
      bottomY: number;
    }[]
  >([]);

  // Per-character kinetic state (scatter & return)
  const charMetricsRef = useRef<
    {
      key: string;
      clientIdx: number;
      charIdx: number;
      normX: number; // 0..1 across word
      homeX: number;
      homeY: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      rot: number;
      vRot: number;
    }[]
  >([]);

  // Per-cell elastic string & magnetic word state
  const stringsStateRef = useRef<
    {
      cx: number;
      cy: number;
      vy: number;
      nameX: number;
      nameY: number;
      nameVx: number;
      nameVy: number;
    }[]
  >(
    CLIENTS.map(() => ({
      cx: 0.5,
      cy: 28,
      vy: 0,
      nameX: 0,
      nameY: 0,
      nameVx: 0,
      nameVy: 0,
    })),
  );

  // Measure cells and character homes without layout thrashing inside RAF
  const measureGeometry = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    const sRect = section.getBoundingClientRect();

    const newCellMetrics = CLIENTS.map((_, i) => {
      const cell = cellRefs.current[i];
      if (!cell) {
        return {
          left: 0,
          top: 0,
          width: 200,
          height: 80,
          centerX: 100,
          centerY: 40,
          bottomY: 80,
        };
      }
      const cRect = cell.getBoundingClientRect();
      const left = cRect.left - sRect.left;
      const top = cRect.top - sRect.top;
      return {
        left,
        top,
        width: cRect.width,
        height: cRect.height,
        centerX: left + cRect.width / 2,
        centerY: top + cRect.height / 2,
        bottomY: top + cRect.height,
      };
    });
    cellMetricsRef.current = newCellMetrics;

    const prevMap = new Map(charMetricsRef.current.map((c) => [c.key, c]));
    const nextChars: typeof charMetricsRef.current = [];

    CLIENTS.forEach((client, clientIdx) => {
      const cellMetric = newCellMetrics[clientIdx];
      const totalChars = client.length;
      const approxCharWidth = Math.min(
        18,
        Math.max(10, cellMetric.width / (totalChars + 2)),
      );

      Array.from(client).forEach((ch, charIdx) => {
        if (ch === ' ') return;
        const key = `${clientIdx}-${charIdx}`;
        const existing = prevMap.get(key);
        const offsetFromCenter =
          (charIdx - (totalChars - 1) / 2) * approxCharWidth;
        const homeX = cellMetric.centerX + offsetFromCenter;
        const homeY = cellMetric.centerY;

        nextChars.push({
          key,
          clientIdx,
          charIdx,
          normX: totalChars > 1 ? charIdx / (totalChars - 1) : 0.5,
          homeX,
          homeY,
          x: existing ? existing.x : 0,
          y: existing ? existing.y : 0,
          vx: existing ? existing.vx : 0,
          vy: existing ? existing.vy : 0,
          rot: existing ? existing.rot : 0,
          vRot: existing ? existing.vRot : 0,
        });
      });
    });

    charMetricsRef.current = nextChars;
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ro = new ResizeObserver(() => {
      measureGeometry();
    });
    ro.observe(section);

    measureGeometry();
    window.addEventListener('scroll', measureGeometry, { passive: true });
    window.addEventListener('resize', measureGeometry);

    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', measureGeometry);
      window.removeEventListener('resize', measureGeometry);
    };
  }, [measureGeometry]);

  // Unified 60fps physics loop: Omnidirectional Archery Bow + Zero-G Kinetic Dispersion
  useEffect(() => {
    let rafId: number;

    const tick = () => {
      const ptr = pointerRef.current;
      const cells = cellMetricsRef.current;
      const chars = charMetricsRef.current;
      const bow = bowStateRef.current;
      const now = performance.now();

      if (cells.length === CLIENTS.length) {
        for (let idx = 0; idx < cells.length; idx++) {
          const cell = cells[idx];
          const st = stringsStateRef.current[idx];
          const pathEl = stringPathRefs.current[idx];
          const nameEl = nameRefs.current[idx];
          const isThisCellDrawn = bow.isDrawing && bow.activeCell === idx;
          const timeSinceRelease = now - (lastReleaseTimeRef.current[idx] || 0);

          if (isThisCellDrawn) {
            // ─── 1. OMNIDIRECTIONAL BOW DRAW IN PROGRESS ───
            const dx = bow.pullDx;
            const dy = bow.pullDy;
            const dist = Math.hypot(dx, dy);
            const angle = Math.atan2(dy, dx);
            const tension = Math.min(1, dist / 110);

            const w = cell.width;
            const nockX = w * 0.5 + dx;
            const nockY = 28 + dy;

            st.cx = w > 0 ? nockX / w : 0.5;
            st.cy = nockY;
            st.vy = 0;

            // Letters align into the drawn nock with tension tremor
            for (let cIdx = 0; cIdx < chars.length; cIdx++) {
              const ch = chars[cIdx];
              if (ch.clientIdx === idx) {
                const perpAngle = angle + Math.PI / 2;
                const spreadOffset =
                  (ch.normX - 0.5) * (14 * (1 - tension * 0.42));
                const tremorX = (Math.random() - 0.5) * (tension * 2.2);
                const tremorY = (Math.random() - 0.5) * (tension * 2.2);
                const tremorRot = (Math.random() - 0.5) * (tension * 3.5);

                ch.x = dx * 0.76 + Math.cos(perpAngle) * spreadOffset + tremorX;
                ch.y = dy * 0.76 + Math.sin(perpAngle) * spreadOffset + tremorY;
                ch.rot = (angle * 180) / Math.PI - 90 + tremorRot;
                ch.vx = 0;
                ch.vy = 0;
                ch.vRot = 0;
              }
            }

            if (pathEl) {
              const midLeftX = (nockX * 0.5).toFixed(1);
              const midLeftY = (28 + dy * 0.18).toFixed(1);
              const midRightX = (nockX + (w - nockX) * 0.5).toFixed(1);
              const midRightY = (28 + dy * 0.18).toFixed(1);

              pathEl.setAttribute(
                'd',
                `M 0 28 Q ${midLeftX} ${midLeftY} ${nockX.toFixed(1)} ${nockY.toFixed(1)} Q ${midRightX} ${midRightY} ${w.toFixed(1)} 28`,
              );
              pathEl.classList.add(styles.stringPathDrawing);
            }

            nameEl?.classList.add(styles.clientNameActive);
          } else {
            // ─── 2. FREE OSCILLATING STRING STATE ───
            // Ambient hover flex ONLY if not drawing AND at least 700ms has elapsed since release
            if (ptr.active && !bow.isDrawing && timeSinceRelease > 700) {
              const withinX =
                ptr.x >= cell.left - 10 && ptr.x <= cell.left + cell.width + 10;
              const distToBottom = ptr.y - cell.bottomY;

              if (withinX && Math.abs(distToBottom) < 30) {
                const relX = Math.max(
                  0.15,
                  Math.min(0.85, (ptr.x - cell.left) / cell.width),
                );
                st.cx = relX;
                const pull = Math.max(-14, Math.min(14, distToBottom * 0.35));
                st.cy = 28 + pull;
                st.vy += ptr.vy * 0.06;
              }

              // Gentle magnetic word pull
              const dx = ptr.x - cell.centerX;
              const dy = ptr.y - cell.centerY;
              const dist = Math.hypot(dx, dy);
              const radius = Math.max(cell.width * 0.7, 120);
              if (dist < radius) {
                const factor = (1 - dist / radius) * 0.14;
                st.nameVx += (dx * factor - st.nameX) * 0.14;
                st.nameVy += (dy * factor - st.nameY) * 0.14;
              } else {
                st.nameVx += (0 - st.nameX) * 0.1;
                st.nameVy += (0 - st.nameY) * 0.1;
              }
            } else {
              st.nameVx += (0 - st.nameX) * 0.1;
              st.nameVy += (0 - st.nameY) * 0.1;
            }

            // High-frequency harmonic oscillation (twang!)
            const forceY = (28 - st.cy) * 0.32;
            st.vy = (st.vy + forceY) * 0.86;
            st.cy += st.vy;
            st.cx += (0.5 - st.cx) * 0.08;

            // Safety check: prevent NaN and snap cleanly when settling
            if (Number.isNaN(st.cy) || Number.isNaN(st.vy)) {
              st.cy = 28;
              st.vy = 0;
              st.cx = 0.5;
            } else if (
              Math.abs(st.cy - 28) < 0.25 &&
              Math.abs(st.vy) < 0.3 &&
              timeSinceRelease > 400
            ) {
              st.cy = 28;
              st.vy = 0;
              st.cx = 0.5;
            }

            st.nameVx *= 0.82;
            st.nameVy *= 0.82;
            st.nameX += st.nameVx;
            st.nameY += st.nameVy;

            if (pathEl) {
              const w = cell.width;
              const qx = (st.cx * w).toFixed(1);
              const qy = st.cy.toFixed(1);
              pathEl.setAttribute('d', `M 0 28 Q ${qx} ${qy} ${w.toFixed(1)} 28`);
              pathEl.classList.remove(styles.stringPathDrawing);

              if (Math.abs(st.cy - 28) > 1.8) {
                pathEl.classList.add(styles.stringPathActive);
                nameEl?.classList.add(styles.clientNameActive);
              } else {
                pathEl.classList.remove(styles.stringPathActive);
                nameEl?.classList.remove(styles.clientNameActive);
              }
            }

            if (nameEl) {
              const stringBounceY = (st.cy - 28) * 0.22;
              if (
                Math.abs(st.nameX) < 0.05 &&
                Math.abs(st.nameY + stringBounceY) < 0.05
              ) {
                nameEl.style.transform = '';
              } else {
                nameEl.style.transform = `translate3d(${st.nameX.toFixed(2)}px, ${(st.nameY + stringBounceY).toFixed(2)}px, 0)`;
              }
            }
          }
        }
      }

      // ─── 3. PER-CHARACTER FLIGHT & DISPERSION PHYSICS ───
      const repelRadius = 85;
      for (let i = 0; i < chars.length; i++) {
        const c = chars[i];
        const isDrawnCell = bow.isDrawing && bow.activeCell === c.clientIdx;

        // Skip while held in bow nock
        if (isDrawnCell) {
          const el = charRefs.current.get(c.key);
          if (el) {
            el.style.transform = `translate3d(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px, 0) rotate(${c.rot.toFixed(1)}deg)`;
          }
          continue;
        }

        // Safety check against NaN
        if (
          Number.isNaN(c.x) ||
          Number.isNaN(c.y) ||
          Number.isNaN(c.vx) ||
          Number.isNaN(c.vy)
        ) {
          c.x = 0;
          c.y = 0;
          c.vx = 0;
          c.vy = 0;
          c.rot = 0;
          c.vRot = 0;
        }

        // Ambient pointer repulsion when hovering
        if (ptr.active && !bow.isDrawing) {
          const worldX = c.homeX + c.x;
          const worldY = c.homeY + c.y;
          const dx = worldX - ptr.x;
          const dy = worldY - ptr.y;
          const dist = Math.hypot(dx, dy);

          if (dist < repelRadius && dist > 0.1) {
            const falloff = (repelRadius - dist) / repelRadius;
            const strength = falloff * 2.2;
            c.vx += (dx / dist) * strength + ptr.vx * 0.04;
            c.vy += (dy / dist) * strength + ptr.vy * 0.04;
            c.vRot += (dx > 0 ? 1 : -1) * falloff * 1.8;
          }
        }

        // Dynamic ballistic flight vs home snap:
        const speed = Math.hypot(c.vx, c.vy);
        if (speed > 4) {
          // Zero-gravity ballistic flight: low friction lets letters disperse far across screen
          c.vx *= 0.95;
          c.vy *= 0.95;
          c.vRot *= 0.96;
          // Very light return pull during peak flight
          c.vx -= c.x * 0.025;
          c.vy -= c.y * 0.025;
          c.vRot -= c.rot * 0.03;
        } else {
          // Settling phase: Hookean spring smoothly guides letters home
          c.vx = (c.vx - c.x * 0.1) * 0.83;
          c.vy = (c.vy - c.y * 0.1) * 0.83;
          c.vRot = (c.vRot - c.rot * 0.12) * 0.82;
        }

        c.x += c.vx;
        c.y += c.vy;
        c.rot += c.vRot;

        const el = charRefs.current.get(c.key);
        if (el) {
          if (
            Math.abs(c.x) < 0.1 &&
            Math.abs(c.y) < 0.1 &&
            Math.abs(c.rot) < 0.1 &&
            speed < 0.2
          ) {
            c.x = 0;
            c.y = 0;
            c.vx = 0;
            c.vy = 0;
            c.rot = 0;
            c.vRot = 0;
            el.style.transform = '';
          } else {
            el.style.transform = `translate3d(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px, 0) rotate(${c.rot.toFixed(1)}deg)`;
          }
        }
      }

      ptr.vx *= 0.85;
      ptr.vy *= 0.85;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const updatePointer = useCallback(
    (e: React.PointerEvent<HTMLElement> | PointerEvent) => {
      const section = sectionRef.current;
      if (!section) return;
      const sRect = section.getBoundingClientRect();
      const x = e.clientX - sRect.left;
      const y = e.clientY - sRect.top;
      const ptr = pointerRef.current;

      if (ptr.active && ptr.prevX !== -9999) {
        ptr.vx = x - ptr.prevX;
        ptr.vy = y - ptr.prevY;
      }
      ptr.prevX = x;
      ptr.prevY = y;
      ptr.x = x;
      ptr.y = y;
      ptr.active = true;
    },
    [],
  );

  // ─── RELEASE BOW FUNCTION (ALWAYS GUARANTEED TO FIRE) ───
  const releaseBow = useCallback(() => {
    const bow = bowStateRef.current;
    if (!bow.isDrawing || bow.activeCell === null) return;

    const index = bow.activeCell;
    const dx = bow.pullDx;
    const dy = bow.pullDy;
    const dist = Math.hypot(dx, dy);
    const cell = cellMetricsRef.current[index];
    const st = stringsStateRef.current[index];

    // Mark cooldown so ambient hover doesn't hijack the string right after release!
    lastReleaseTimeRef.current[index] = performance.now();

    if (dist > 6 && cell) {
      // 360° Reverse Slingshot Launch
      const dirX = dist > 0.001 ? -dx / dist : 0;
      const dirY = dist > 0.001 ? -dy / dist : -1;
      const power = Math.max(10, Math.min(280, dist));
      const powerRatio = power / 100;

      // Upward/directional string snap
      if (st) {
        st.cx = 0.5 + Math.max(-0.45, Math.min(0.45, (dx / cell.width) * 0.4));
        st.cy = 28 + Math.max(-120, Math.min(120, dy));
        st.vy = dirY * power * 1.5;
      }

      const launchSpeed = 22 + powerRatio * 32;
      const perpX = -dirY;
      const perpY = dirX;

      charMetricsRef.current.forEach((c) => {
        if (c.clientIdx === index) {
          // Radial fan-out along perpendicular to shot direction
          const fanOut = (c.normX - 0.5) * (20 + powerRatio * 35);
          const turbX = (Math.random() - 0.5) * 10;
          const turbY = (Math.random() - 0.5) * 10;

          c.vx = dirX * launchSpeed + perpX * fanOut + turbX;
          c.vy = dirY * launchSpeed + perpY * fanOut + turbY;
          c.vRot =
            (c.normX - 0.5) * (60 + powerRatio * 60) +
            (Math.random() - 0.5) * 45;
        }
      });
    } else {
      // Quick tap / tiny drag without deep pull: crisp mini-pop
      if (st) {
        st.vy = -18;
        st.cy = 28;
        st.cx = 0.5;
      }
      charMetricsRef.current.forEach((c) => {
        if (c.clientIdx === index) {
          c.vx = (c.normX - 0.5) * 14 + (Math.random() - 0.5) * 8;
          c.vy = -16 - Math.random() * 8;
          c.vRot = (Math.random() - 0.5) * 30;
        }
      });
    }

    bow.isDrawing = false;
    bow.activeCell = null;
    bow.pointerId = null;
    bow.pullDx = 0;
    bow.pullDy = 0;
    setDrawingCell(null);
  }, []);

  // ─── GLOBAL POINTER LISTENERS: GUARANTEES DRAG & RELEASE ARE NEVER MISSED ───
  useEffect(() => {
    if (drawingCell === null) return;

    const onGlobalPointerMove = (e: PointerEvent) => {
      updatePointer(e);
      const bow = bowStateRef.current;
      if (bow.isDrawing && bow.activeCell !== null) {
        const cell = cellMetricsRef.current[bow.activeCell];
        const section = sectionRef.current;
        if (cell && section) {
          const sRect = section.getBoundingClientRect();
          const ptrX = e.clientX - sRect.left;
          const ptrY = e.clientY - sRect.top;
          bow.pullDx = ptrX - cell.centerX;
          bow.pullDy = ptrY - cell.bottomY;
        }
      }
    };

    const onGlobalPointerUp = () => {
      releaseBow();
    };

    window.addEventListener('pointermove', onGlobalPointerMove, {
      passive: true,
    });
    window.addEventListener('pointerup', onGlobalPointerUp);
    window.addEventListener('pointercancel', onGlobalPointerUp);

    return () => {
      window.removeEventListener('pointermove', onGlobalPointerMove);
      window.removeEventListener('pointerup', onGlobalPointerUp);
      window.removeEventListener('pointercancel', onGlobalPointerUp);
    };
  }, [drawingCell, updatePointer, releaseBow]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    updatePointer(e);
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    pointerRef.current.prevX = -9999;
    pointerRef.current.prevY = -9999;
  };

  // ─── 1. CLICK / TOUCH ANYWHERE: NOCK THE BOW ───
  const handleCellPointerDown = (
    index: number,
    e: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    measureGeometry();
    updatePointer(e);

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Fallback: window-level pointer listeners will handle tracking
    }

    const cell = cellMetricsRef.current[index];
    const ptr = pointerRef.current;

    const initialDx = cell ? ptr.x - cell.centerX : 0;
    const initialDy = cell ? ptr.y - cell.bottomY : 0;

    bowStateRef.current = {
      activeCell: index,
      pointerId: e.pointerId,
      isDrawing: true,
      pullDx: initialDx,
      pullDy: initialDy,
    };

    setDrawingCell(index);
  };

  // ─── 2. LOCAL RELEASE HANDLERS ───
  const handleCellPointerUp = (
    index: number,
    e: React.PointerEvent<HTMLDivElement>,
  ) => {
    releaseBow();
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore capture errors on release
    }
  };

  const handleCellPointerCancel = (
    index: number,
    e: React.PointerEvent<HTMLDivElement>,
  ) => {
    handleCellPointerUp(index, e);
  };

  return (
    <section
      ref={sectionRef}
      className={styles.clients}
      id="clients"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={styles.container}>
        <div className={styles.logoRow}>
          <h2 className={styles.wordmark}>
            <TamilWord name="clients" />
            Brands I’ve worked with
          </h2>
          <p className={styles.tagline}>
            A few partners I&apos;ve
            <br /> worked with.
          </p>
        </div>

        <div className={styles.grid}>
          {CLIENTS.map((client, index) => {
            const isDrawingThis = drawingCell === index;

            return (
              <div
                key={client}
                ref={(el) => {
                  cellRefs.current[index] = el;
                }}
                className={`${styles.clientItem} ${
                  isDrawingThis ? styles.clientItemDrawing : ''
                }`}
                onPointerDown={(e) => handleCellPointerDown(index, e)}
                onPointerUp={(e) => handleCellPointerUp(index, e)}
                onPointerCancel={(e) => handleCellPointerCancel(index, e)}
                onLostPointerCapture={() => releaseBow()}
                title="Drag a name and let go"
              >
                <span className="sr-only">{client}</span>
                <span
                  ref={(el) => {
                    nameRefs.current[index] = el;
                  }}
                  className={styles.clientName}
                  aria-hidden="true"
                >
                  {Array.from(client).map((ch, charIdx) => {
                    if (ch === ' ') {
                      return (
                        <span key={`sp-${charIdx}`} className={styles.charSpace}>
                          &nbsp;
                        </span>
                      );
                    }
                    const key = `${index}-${charIdx}`;
                    return (
                      <span
                        key={key}
                        ref={(el) => {
                          if (el) charRefs.current.set(key, el);
                          else charRefs.current.delete(key);
                        }}
                        className={styles.charSpan}
                      >
                        {ch}
                      </span>
                    );
                  })}
                </span>

                {clientSectors[client] && (
                  <span className={styles.sector}>{clientSectors[client]}</span>
                )}

                <svg className={styles.stringSvg} aria-hidden="true">
                  <path
                    ref={(el) => {
                      stringPathRefs.current[index] = el;
                    }}
                    className={styles.stringPath}
                    d="M 0 28 Q 100 28 200 28"
                  />
                </svg>
              </div>
            );
          })}
        </div>

        {testimonials.length > 0 && (
          <div className={styles.testimonials}>
            {testimonials.map((t) => (
              <figure key={t.name} className={styles.testimonial}>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  {t.name} <span>— {t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
