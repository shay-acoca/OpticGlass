import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import TintedScene, { EnvironmentPicker, TintPicker } from './TintedScene';
import { DISCLAIMER, TINTS, findEnv, findTint } from './lens-data';

// Glasses drawn in a 1000 × 600 box. The left lens is the one we fly into.
const LEFT = { x: 225, y: 210, width: 270, height: 190, rx: 86 };
const RIGHT = { x: 505, y: 210, width: 270, height: 190, rx: 86 };
const CX = LEFT.x + LEFT.width / 2;
const CY = LEFT.y + LEFT.height / 2;

function Glasses({ zoom, glare, rotateY, rotateX }) {
  // SVG transform attribute, written directly: zoom towards the left lens.
  const group = useRef(null);
  const apply = (s) => group.current?.setAttribute('transform', `translate(${CX} ${CY}) scale(${s}) translate(${-CX} ${-CY})`);
  useMotionValueEvent(zoom, 'change', apply);
  useEffect(() => apply(zoom.get()));
  return (
    <motion.svg
      // A 200-unit margin around the 1000 × 600 drawing and an element 32 %
      // larger than the screen: the small 3D turn never shows the plane's edges.
      viewBox="-200 -120 1400 840"
      preserveAspectRatio="xMidYMid meet"
      className="absolute"
      style={{ rotateY, rotateX, left: '-16%', top: '-16%', width: '132%', height: '132%' }}
      aria-hidden
    >
      <defs>
        <linearGradient id="og-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7a5a14" />
          <stop offset="0.35" stopColor="#f3d27a" />
          <stop offset="0.55" stopColor="#a8821f" />
          <stop offset="0.8" stopColor="#f7e3a3" />
          <stop offset="1" stopColor="#6b4e10" />
        </linearGradient>
        <linearGradient id="og-glare" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.35" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="og-studio" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0" stopColor="#1c1a14" />
          <stop offset="0.6" stopColor="#0d0c0a" />
          <stop offset="1" stopColor="#050505" />
        </radialGradient>
        <mask id="og-holes">
          <rect x="-20000" y="-20000" width="40000" height="40000" fill="white" />
          <rect {...LEFT} fill="black" />
          <rect {...RIGHT} fill="black" />
        </mask>
        <filter id="og-neon" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g ref={group}>
        {/* Studio backdrop with two lens-shaped windows onto the scene behind. */}
        <rect x="-20000" y="-20000" width="40000" height="40000" fill="url(#og-studio)" mask="url(#og-holes)" />
        {/* Temples, seen slightly from the front. */}
        <path d="M225 250 C 170 245, 130 238, 92 232" stroke="url(#og-metal)" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M775 250 C 830 245, 870 238, 908 232" stroke="url(#og-metal)" strokeWidth="10" fill="none" strokeLinecap="round" />
        {/* Frame with a soft gold glow. */}
        <g filter="url(#og-neon)">
          <rect {...LEFT} fill="none" stroke="url(#og-metal)" strokeWidth="13" />
          <rect {...RIGHT} fill="none" stroke="url(#og-metal)" strokeWidth="13" />
          <path d="M495 262 C 488 236, 512 236, 505 262" stroke="url(#og-metal)" strokeWidth="11" fill="none" strokeLinecap="round" />
        </g>
        {/* Reflections on the lenses, fading as we go through. */}
        <motion.g style={{ opacity: glare }}>
          <rect {...LEFT} fill="url(#og-glare)" />
          <rect {...RIGHT} fill="url(#og-glare)" />
          <path d="M250 245 Q 300 222 360 224" stroke="#fff" strokeOpacity="0.7" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M530 245 Q 580 222 640 224" stroke="#fff" strokeOpacity="0.7" strokeWidth="4" fill="none" strokeLinecap="round" />
        </motion.g>
      </g>
    </motion.svg>
  );
}

const Caption = ({ opacity, y, eyebrow, title, children }) => (
  <motion.div style={{ opacity, y }} className="pointer-events-none absolute inset-x-0 top-[12vh] px-6 text-center">
    <p className="text-xs uppercase tracking-[0.35em] text-[#c9a227]">{eyebrow}</p>
    <h2 className="mt-3 font-serif text-4xl text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.6)] md:text-6xl">{title}</h2>
    {children && <p className="mx-auto mt-4 max-w-xl text-sm text-white/80 md:text-base">{children}</p>}
  </motion.div>
);

/** Static version for reduced motion: the tint explorer without the flight. */
function StaticExplorer({ env, setEnv, tint, setTint }) {
  return (
    <section className="bg-[#0a0a0a] px-4 py-16" aria-labelledby="lens-title">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.35em] text-[#c9a227]">Through the lens</p>
        <h2 id="lens-title" className="mt-3 font-serif text-4xl text-white">A different perspective</h2>
        <TintedScene env={findEnv(env)} tint={findTint(tint)} className="mt-8 aspect-[16/9] rounded-2xl" />
        <div className="mt-6 space-y-5">
          <EnvironmentPicker value={env} onChange={setEnv} />
          <TintPicker tints={TINTS} value={tint} onChange={setTint} />
          <p className="text-xs text-white/50">{DISCLAIMER}</p>
        </div>
      </div>
    </section>
  );
}

/**
 * Home scenes 3-6: The Object → Into the Frame → Through the Lens →
 * A Different Perspective. Scroll-driven and reversible; the page keeps
 * scrolling normally. Phones get a shorter journey without the 3D turn.
 */
export default function LensJourney() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [env, setEnv] = useState('mediterranean');
  const [tint, setTint] = useState('graphite');
  const [interactive, setInteractive] = useState(false);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const zoom = useTransform(p, [0.24, 0.56], [1, 16], { clamp: true });
  const glare = useTransform(p, [0.24, 0.42], [1, 0]);
  const rotateY = useTransform(p, [0, 0.22], [-9, 0]);
  const rotateX = useTransform(p, [0, 0.22], [4, 0]);
  const backdrop = useTransform(p, [0, 0.2], [1.12, 1]);
  const tintOn = useTransform(p, [0.5, 0.64], [0, 1]);

  const c1 = useTransform(p, [0.02, 0.08, 0.2, 0.26], [0, 1, 1, 0]);
  const c2 = useTransform(p, [0.28, 0.33, 0.44, 0.5], [0, 1, 1, 0]);
  const c3 = useTransform(p, [0.54, 0.6, 0.68, 0.73], [0, 1, 1, 0]);
  const panel = useTransform(p, [0.74, 0.8], [0, 1]);
  const lift = useTransform(p, [0.74, 0.8], [24, 0]);
  const y1 = useTransform(p, [0.02, 0.26], [20, -20]);
  const y2 = useTransform(p, [0.28, 0.5], [20, -20]);
  const y3 = useTransform(p, [0.54, 0.73], [20, -20]);

  useMotionValueEvent(p, 'change', (v) => setInteractive(v > 0.74));

  if (reduce) return <StaticExplorer env={env} setEnv={setEnv} tint={tint} setTint={setTint} />;

  const environment = findEnv(env);
  const chosen = findTint(tint);

  return (
    <section ref={ref} className="relative h-[300vh] bg-[#050505] md:h-[380vh]" aria-label="Through the lens: scroll to travel into the glasses">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* The scene behind the lenses: clear at first, tinted once we are through. */}
        <motion.div className="absolute inset-0" style={{ scale: backdrop }}>
          <TintedScene env={environment} tint={TINTS[0]} className="absolute inset-0" />
          <motion.div className="absolute inset-0" style={{ opacity: tintOn }}>
            <TintedScene env={environment} tint={chosen} className="absolute inset-0" />
          </motion.div>
        </motion.div>

        <div className="pointer-events-none absolute inset-0 [perspective:1400px]">
          <Glasses zoom={zoom} glare={glare} rotateY={rotateY} rotateX={rotateX} />
        </div>

        <Caption opacity={c1} y={y1} eyebrow="03 — The object" title="Crafted to be seen">
          Gold-toned metal, hand-finished edges, light caught on every curve.
        </Caption>
        <Caption opacity={c2} y={y2} eyebrow="04 — Into the frame" title="Come closer" />
        <Caption opacity={c3} y={y3} eyebrow="05 — Through the lens" title="See the world differently" />

        <motion.div
          style={{ opacity: panel, y: lift }}
          className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent px-4 pb-28 pt-16 md:px-10 md:pb-[max(1.5rem,env(safe-area-inset-bottom))] ${interactive ? '' : 'pointer-events-none'}`}
          aria-hidden={!interactive}
        >
          <div className="mx-auto max-w-5xl">
            <p className="text-xs uppercase tracking-[0.35em] text-[#c9a227]">06 — A different perspective</p>
            <h2 className="mt-2 font-serif text-3xl text-white md:text-4xl">Choose your tint</h2>
            <div className="mt-4 space-y-4">
              <EnvironmentPicker value={env} onChange={setEnv} />
              <TintPicker tints={TINTS} value={tint} onChange={setTint} />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="max-w-xl text-xs text-white/55">{chosen.note || DISCLAIMER}</p>
              <Link to={`/through-the-lens?env=${env}&tint=${tint}`} className="inline-flex min-h-[44px] items-center text-sm text-[#d4af37] underline-offset-4 hover:underline">
                Open the lens studio →
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
