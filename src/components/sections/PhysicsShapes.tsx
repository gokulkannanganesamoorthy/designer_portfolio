'use client';

import React, { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';

// The shapes tell the story: design tools, code, the places architects
// design, a little of Tamil Nadu, and Tamil letters. Every icon is a wireframe
// with the same stroke, so they read as one set.
type IconProps = { children: React.ReactNode; viewBox?: string };
const Icon = ({ children, viewBox = '0 0 24 24' }: IconProps) => (
  <svg width="100%" height="100%" viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

// ─── Design: where it started (Figma, at fifteen) ───
const CursorSVG = () => (
  <Icon>
    <path d="M5 3l13 6.5-5.5 1.8L10.7 17z" />
    <path d="M12.5 11.3l5 5" />
  </Icon>
);

const PenToolSVG = () => (
  <Icon>
    <path d="M12 3l5 9-5 9-5-9z" />
    <circle cx="12" cy="11" r="1.5" />
    <path d="M12 3v6.5" />
  </Icon>
);

const BezierSVG = () => (
  <Icon>
    <path d="M3 18C7 6 17 6 21 18" />
    <path d="M3 18L8 8M21 18L16 8" />
    <rect x="6.8" y="6.8" width="2.4" height="2.4" />
    <rect x="14.8" y="6.8" width="2.4" height="2.4" />
    <circle cx="3" cy="18" r="1.2" />
    <circle cx="21" cy="18" r="1.2" />
  </Icon>
);

const FrameToolSVG = () => (
  <Icon>
    <path d="M8 3v18M16 3v18M3 8h18M3 16h18" />
  </Icon>
);

const GoldenSpiralSVG = () => (
  <Icon>
    <rect x="3" y="6" width="18" height="12" />
    <path d="M15 6v12M15 10h6M18 10v2" />
    <path d="M15 18A9 9 0 0 1 3 9.6 3.6 3.6 0 0 1 9 6a6 6 0 0 1 6 6 3 3 0 0 1 3-2" />
  </Icon>
);

// ─── Code: frames turned into code ───
const CodeTagSVG = () => (
  <Icon>
    <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
  </Icon>
);

const BracesSVG = () => (
  <Icon>
    <path d="M8 4c-2 0-3 1-3 3v2c0 1.5-1 2-2 2 1 0 2 .5 2 2v2c0 2 1 3 3 3" />
    <path d="M16 4c2 0 3 1 3 3v2c0 1.5 1 2 2 2-1 0-2 .5-2 2v2c0 2-1 3-3 3" />
  </Icon>
);

const TerminalSVG = () => (
  <Icon>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
    <path d="M6.5 10l3 2.5-3 2.5M12 15.5h5" />
  </Icon>
);

const SparkleSVG = () => (
  <Icon>
    <path d="M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z" />
    <path d="M19 15.5c.2 1.4.8 2 2.2 2.2-1.4.2-2 .8-2.2 2.2-.2-1.4-.8-2-2.2-2.2 1.4-.2 2-.8 2.2-2.2z" />
  </Icon>
);

// ─── Places: designing the experience of a space ───
const FloorPlanSVG = () => (
  <Icon>
    <rect x="3" y="3" width="18" height="18" />
    <path d="M3 12h7M14 12h7M12 3v5M12 12v9" />
    <path d="M10 12a4 4 0 0 1 4-4" />
  </Icon>
);

const HouseSVG = () => (
  <Icon>
    <path d="M3 11l9-7 9 7" />
    <path d="M5.5 9v11h13V9" />
    <path d="M10 20v-5.5h4V20" />
  </Icon>
);

const ArchSVG = () => (
  <Icon>
    <path d="M4 21V10a8 8 0 0 1 16 0v11" />
    <path d="M8 21V11a4 4 0 0 1 8 0v10" />
    <path d="M2.5 21h19" />
  </Icon>
);

const StairsSVG = () => (
  <Icon>
    <path d="M3 20h4v-4h4v-4h4V8h4V4h2" />
    <path d="M3 20h18V4" />
  </Icon>
);

const CompassSVG = () => (
  <Icon>
    <circle cx="12" cy="4.5" r="1.5" />
    <path d="M11.3 5.8L6 20M12.7 5.8L18 20" />
    <path d="M7.6 15.5a9 9 0 0 0 8.8 0" />
  </Icon>
);

const SetSquareSVG = () => (
  <Icon>
    <path d="M4 4v16h16z" />
    <path d="M8 11.5V16h4.5z" />
  </Icon>
);

const ColumnSVG = () => (
  <Icon>
    <path d="M5 4h14M6.5 6.5h11M5 20h14M6.5 17.5h11" />
    <path d="M8 6.5v11M12 6.5v11M16 6.5v11" />
  </Icon>
);

const WindowSVG = () => (
  <Icon>
    <path d="M5 21V10a7 7 0 0 1 14 0v11z" />
    <path d="M12 3v18M5 13h14" />
  </Icon>
);

// ─── Tamil Nadu ───
// Gopuram: the stepped temple tower.
const GopuramSVG = () => (
  <Icon>
    <path d="M5 21h14M6 21l1-4h10l1 4M7.5 17l1-4h7l1 4M9 13l1-4h4l1 4M10.5 9l.5-3h2l.5 3" />
    <path d="M11 6l1-3 1 3M10.8 21v-2.5h2.4V21" />
  </Icon>
);

// Kolam: dots with a line looping round them.
const KolamSVG = () => (
  <Icon>
    <circle cx="8" cy="8" r=".6" />
    <circle cx="16" cy="8" r=".6" />
    <circle cx="8" cy="16" r=".6" />
    <circle cx="16" cy="16" r=".6" />
    <circle cx="12" cy="12" r=".6" />
    <path d="M12 4c3 3 5 5 8 8-3 3-5 5-8 8-3-3-5-5-8-8 3-3 5-5 8-8z" />
    <path d="M8 4.5a3.5 3.5 0 1 0 0 7M16 4.5a3.5 3.5 0 1 1 0 7M8 12.5a3.5 3.5 0 1 0 0 7M16 12.5a3.5 3.5 0 1 1 0 7" />
  </Icon>
);

// Nungu: the palm fruit from நோகாம நொங்கு திங்கணும்.
const NunguSVG = () => (
  <Icon>
    <circle cx="12" cy="12.5" r="8" />
    <path d="M12 4.5c-1-1.5-2.5-2-4-1.5" />
    <ellipse cx="12" cy="9.5" rx="2.2" ry="2.6" />
    <ellipse cx="9" cy="15" rx="2.2" ry="2.6" />
    <ellipse cx="15" cy="15" rx="2.2" ry="2.6" />
  </Icon>
);

// ─── Pull, not push ───
const MagnetSVG = () => (
  <Icon>
    <path d="M6 3v9a6 6 0 0 0 12 0V3h-4v9a2 2 0 0 1-4 0V3z" />
    <path d="M6 7h4M14 7h4" />
  </Icon>
);

// Luno: the moon.
const MoonSVG = () => (
  <Icon>
    <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
  </Icon>
);

const EyeSVG = () => (
  <Icon>
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </Icon>
);

// ─── Tamil letters, drawn as outlines in the Tamil face ───
const tamil = (text: string, w: number, size: number) => {
  const TamilText = () => (
    <svg width="100%" height="100%" viewBox={`0 0 ${w} 24`} fill="none" stroke="currentColor" strokeWidth="0.55" strokeLinejoin="round">
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={size}
        style={{ fontFamily: 'var(--ff-tamil)', fontWeight: 500 }}
      >
        {text}
      </text>
    </svg>
  );
  TamilText.displayName = `Tamil(${text})`;
  return TamilText;
};

const TamilGo = tamil('கோ', 30, 17);
const TamilZha = tamil('ழ', 24, 20);
const TamilA = tamil('அ', 24, 20);
const TamilAytham = tamil('ஃ', 24, 20);
const TamilKalai = tamil('கலை', 44, 14);
const TamilVadivam = tamil('வடிவம்', 60, 13);

type ShapeConfig = {
  id: string;
  component: () => React.ReactElement;
  size: number;
  shape: 'circle' | 'rectangle';
  width?: number;
  height?: number;
};

const SHAPES_CONFIG: ShapeConfig[] = [
  // Design
  { id: 'cursor', component: CursorSVG, size: 80, shape: 'circle' },
  { id: 'pen', component: PenToolSVG, size: 85, shape: 'rectangle', width: 70, height: 85 },
  { id: 'bezier', component: BezierSVG, size: 90, shape: 'rectangle', width: 95, height: 75 },
  { id: 'frame', component: FrameToolSVG, size: 80, shape: 'rectangle' },
  { id: 'golden', component: GoldenSpiralSVG, size: 95, shape: 'rectangle', width: 100, height: 70 },
  // Code
  { id: 'code', component: CodeTagSVG, size: 85, shape: 'rectangle', width: 90, height: 70 },
  { id: 'braces', component: BracesSVG, size: 80, shape: 'rectangle', width: 85, height: 70 },
  { id: 'terminal', component: TerminalSVG, size: 85, shape: 'rectangle', width: 90, height: 72 },
  { id: 'sparkle', component: SparkleSVG, size: 85, shape: 'circle' },
  // Places
  { id: 'plan', component: FloorPlanSVG, size: 85, shape: 'rectangle' },
  { id: 'house', component: HouseSVG, size: 85, shape: 'rectangle' },
  { id: 'arch', component: ArchSVG, size: 90, shape: 'rectangle', width: 85, height: 90 },
  { id: 'stairs', component: StairsSVG, size: 85, shape: 'rectangle' },
  { id: 'compass', component: CompassSVG, size: 90, shape: 'rectangle', width: 75, height: 90 },
  { id: 'setsquare', component: SetSquareSVG, size: 85, shape: 'rectangle' },
  { id: 'column', component: ColumnSVG, size: 85, shape: 'rectangle', width: 80, height: 90 },
  { id: 'window', component: WindowSVG, size: 85, shape: 'rectangle', width: 70, height: 90 },
  // Tamil Nadu
  { id: 'gopuram', component: GopuramSVG, size: 95, shape: 'rectangle', width: 85, height: 100 },
  { id: 'kolam', component: KolamSVG, size: 90, shape: 'circle' },
  { id: 'nungu', component: NunguSVG, size: 85, shape: 'circle' },
  // Pull, not push · Luno · experience
  { id: 'magnet', component: MagnetSVG, size: 85, shape: 'rectangle', width: 75, height: 85 },
  { id: 'moon', component: MoonSVG, size: 80, shape: 'circle' },
  { id: 'eye', component: EyeSVG, size: 85, shape: 'rectangle', width: 95, height: 65 },
  // Tamil letters
  { id: 'ta-go', component: TamilGo, size: 85, shape: 'rectangle', width: 105, height: 85 },
  { id: 'ta-zha', component: TamilZha, size: 85, shape: 'circle' },
  { id: 'ta-a', component: TamilA, size: 85, shape: 'circle' },
  { id: 'ta-aytham', component: TamilAytham, size: 75, shape: 'circle' },
  { id: 'ta-kalai', component: TamilKalai, size: 80, shape: 'rectangle', width: 150, height: 80 },
  { id: 'ta-vadivam', component: TamilVadivam, size: 80, shape: 'rectangle', width: 190, height: 75 },
];

export default function PhysicsShapes() {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef(Matter.Engine.create());
  const elementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const bodiesRef = useRef<Matter.Body[]>([]);
  const [isInView, setIsInView] = useState(false);
  const simulationStarted = useRef(false);

  // Setup intersection observer to start simulation only when in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || simulationStarted.current || !containerRef.current) return;
    simulationStarted.current = true;

    const engine = engineRef.current;
    const world = engine.world;
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // Create boundaries (walls + floor + ceiling)
    const wallOptions = { isStatic: true, render: { visible: false } };
    
    // We raise the floor (y = height - 50) so elements rest completely above the container bottom border
    const floor = Matter.Bodies.rectangle(width / 2, height - 50, width * 2, 100, wallOptions);
    // Ceiling with bottom edge at y = 10 so elements bounce right beneath the top border of the section
    const ceiling = Matter.Bodies.rectangle(width / 2, -40, width * 2, 100, wallOptions);
    const leftWall = Matter.Bodies.rectangle(-50, height / 2 - 300, 100, height * 4, wallOptions);
    const rightWall = Matter.Bodies.rectangle(width + 50, height / 2 - 300, 100, height * 4, wallOptions);
    Matter.World.add(world, [floor, leftWall, rightWall]);

    // Create bodies
    const slotWidth = width / SHAPES_CONFIG.length;
    const newBodies = SHAPES_CONFIG.map((config, index) => {
      // Spread across viewport width evenly with slight organic jitter
      const x = Math.max(
        40,
        Math.min(width - 40, slotWidth * (index + 0.5) + (Math.random() - 0.5) * (slotWidth * 0.8))
      );
      // Stagger drop heights rhythmically so they shower down gracefully into the room
      const y = -100 - (index % 6) * 70 - Math.random() * 500;
      
      let body;
      const options = {
        restitution: 0.6, // Bounciness
        friction: 0.1,
        frictionAir: 0.01,
        angle: Math.random() * Math.PI * 2,
      };

      if (config.shape === 'circle') {
        body = Matter.Bodies.circle(x, y, config.size / 2.2, options);
      } else {
        const w = config.width || config.size;
        const h = config.height || config.size;
        body = Matter.Bodies.rectangle(x, y, w, h, options);
      }
      return body;
    });

    bodiesRef.current = newBodies;
    Matter.World.add(world, newBodies);

    // Track which bodies have dropped into the room (y > 60)
    const hasEntered = new Array(newBodies.length).fill(false);
    let ceilingAdded = false;

    const addCeiling = () => {
      if (ceilingAdded) return;
      ceilingAdded = true;
      Matter.World.add(world, ceiling);
    };

    // Safety net: after 1.8s, ensure all bodies are inside the room and seal the ceiling
    const ceilingTimeout = setTimeout(() => {
      if (!ceilingAdded) {
        bodiesRef.current.forEach((body, idx) => {
          hasEntered[idx] = true;
          if (body.position.y < 60) {
            Matter.Body.setPosition(body, { x: body.position.x, y: 70 });
            Matter.Body.setVelocity(body, { x: body.velocity.x, y: Math.max(3, body.velocity.y) });
          }
        });
        addCeiling();
      }
    }, 1800);

    // Mouse Interaction
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const mousePos = { x: mouseX, y: mouseY };

      bodiesRef.current.forEach((body) => {
        const dist = Matter.Vector.magnitude(Matter.Vector.sub(body.position, mousePos));
        if (dist < 200) {
          const forceDir = Matter.Vector.normalise(Matter.Vector.sub(body.position, mousePos));
          const forceMag = (200 - dist) * 0.0004 * body.mass;
          Matter.Body.applyForce(body, body.position, Matter.Vector.mult(forceDir, forceMag));
        }
      });
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Handle viewport resize to keep room boundaries in place
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      Matter.Body.setPosition(floor, { x: w / 2, y: h - 50 });
      Matter.Body.setPosition(ceiling, { x: w / 2, y: -40 });
      Matter.Body.setPosition(rightWall, { x: w + 50, y: h / 2 });
      Matter.Body.setPosition(leftWall, { x: -50, y: h / 2 });
    };
    window.addEventListener('resize', handleResize);

    // Run Engine & Sync to DOM
    let animationFrameId: number;
    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);

    const updateDOM = () => {
      bodiesRef.current.forEach((body, index) => {
        const el = elementsRef.current[index];
        if (el) {
          el.style.transform = `translate(${body.position.x}px, ${body.position.y}px) rotate(${body.angle}rad)`;
        }

        // Once a body drops past y = 60, mark it as entered
        if (body.position.y > 60) {
          hasEntered[index] = true;
        }

        // Enforce top ceiling containment: if any entered body tries to fly above the ceiling, bounce it back down
        if (hasEntered[index] && body.position.y < 50 && body.velocity.y < 0) {
          Matter.Body.setPosition(body, { x: body.position.x, y: 50 });
          Matter.Body.setVelocity(body, { x: body.velocity.x, y: Math.abs(body.velocity.y) * 0.5 });
        }
      });

      // When all bodies have fallen into the room, permanently seal the physical ceiling
      if (!ceilingAdded && hasEntered.every(Boolean)) {
        addCeiling();
      }

      animationFrameId = requestAnimationFrame(updateDOM);
    };
    updateDOM();

    return () => {
      clearTimeout(ceilingTimeout);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      Matter.Runner.stop(runner);
      Matter.Engine.clear(engine);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isInView]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      {SHAPES_CONFIG.map((config, index) => {
        const w = config.width || config.size;
        const h = config.height || config.size;
        const Component = config.component;
        return (
          <div
            key={config.id}
            ref={(el) => { elementsRef.current[index] = el; }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              marginLeft: -w / 2,
              marginTop: -h / 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              willChange: 'transform',
              color: 'var(--fg)',
              opacity: 0.65,
              width: w,
              height: h,
            }}
          >
            <div style={{ width: '100%', height: '100%' }}>
              <Component />
            </div>
          </div>
        );
      })}
    </div>
  );
}
