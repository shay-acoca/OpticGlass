import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { products } from '@/shared/data/products';

// Scenes 07–09 of the home page: the real photographed frames on a 3D ring
// that turns as you scroll, the frame in front named with its demo price,
// then a way into the shop. One frame per brand first, then the others.
function pickFrames(count) {
  const byBrand = [];
  const seen = new Set();
  for (const p of products) if (!seen.has(p.brand)) (seen.add(p.brand), byBrand.push(p));
  const rest = products.filter((p) => !byBrand.includes(p));
  return [...byBrand, ...rest].slice(0, count);
}

function useRingSize() {
  const [size, setSize] = useState(() => (typeof window !== 'undefined' && window.innerWidth < 768 ? 'sm' : 'lg'));
  useEffect(() => {
    const onResize = () => setSize(window.innerWidth < 768 ? 'sm' : 'lg');
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return size === 'sm' ? { radius: 250, w: 150, h: 200, perspective: 900 } : { radius: 520, w: 230, h: 300, perspective: 1600 };
}

function RingCard({ product, angle, rotation, size }) {
  // How much this card faces the viewer: 1 in front, 0 on the sides, <0 behind.
  const facing = useTransform(rotation, (r) => Math.cos(((angle + r) * Math.PI) / 180));
  const opacity = useTransform(facing, [-1, 0, 1], [0.12, 0.45, 1]);
  const filter = useTransform(facing, [-1, 0.2, 1], ['blur(3px) brightness(0.5)', 'blur(1px) brightness(0.7)', 'blur(0px) brightness(1)']);
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 overflow-hidden rounded-2xl border border-white/15 bg-[#111] shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
      style={{
        width: size.w,
        height: size.h,
        marginLeft: -size.w / 2,
        marginTop: -size.h / 2,
        transform: `rotateY(${angle}deg) translateZ(${size.radius}px)`,
        opacity,
        filter,
      }}
    >
      <img src={product.thumb || product.images[0]} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3">
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#d4af37]">{product.brand}</p>
        <p className="mt-1 line-clamp-2 font-serif text-sm text-white">{product.name}</p>
      </div>
    </motion.div>
  );
}

function StaticCollection({ frames }) {
  return (
    <section className="bg-[#0a0a0a] px-4 py-20 text-white" aria-label="The collection" data-testid="collection-3d">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.35em] text-[#c9a227]">07 — The collection</p>
        <h2 className="mt-3 font-serif text-4xl">Real frames, real photos</h2>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {frames.map((p) => (
            <Link key={p._id} to={`/glasses/${p._id}`} className="group overflow-hidden rounded-xl border border-white/10">
              <img src={p.thumb || p.images[0]} alt="" loading="lazy" className="aspect-[3/4] w-full object-cover" />
              <p className="p-3 text-sm">{p.name}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Collection3D() {
  const reduce = useReducedMotion();
  const frames = useMemo(() => pickFrames(12), []);
  const size = useRingSize();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  const step = 360 / frames.length;
  // One full turn while the section scrolls, plus a slow drift on the tilt.
  const rotation = useTransform(p, [0.08, 0.82], [0, -360 + step]);
  const tilt = useTransform(p, [0, 0.5, 1], [14, 4, 10]);
  const scale = useTransform(p, [0, 0.12, 0.85, 1], [0.7, 1, 1, 0.82]);
  const ringOpacity = useTransform(p, [0, 0.08, 0.84, 0.96], [0, 1, 1, 0.18]);
  const ringY = useTransform(p, [0, 0.12, 0.84, 1], ['4vh', '-5vh', '-5vh', '-16vh']);
  const introOpacity = useTransform(p, [0, 0.06, 0.16], [1, 1, 0]);
  const introY = useTransform(p, [0, 0.16], [0, -40]);
  const outroOpacity = useTransform(p, [0.84, 0.94], [0, 1]);
  const outroY = useTransform(p, [0.84, 0.94], [30, 0]);
  const captionOpacity = useTransform(p, [0.1, 0.18, 0.8, 0.88], [0, 1, 1, 0]);
  const tiltX = useTransform(tilt, (t) => -t);

  // The frame in front of the viewer, named under the ring.
  const [front, setFront] = useState(0);
  useMotionValueEvent(rotation, 'change', (r) => {
    const i = ((Math.round(-r / step) % frames.length) + frames.length) % frames.length;
    setFront((f) => (f === i ? f : i));
  });

  if (reduce) return <StaticCollection frames={frames} />;
  const current = frames[front];

  return (
    <section
      ref={ref}
      className="relative h-[420vh] bg-[#050505] md:h-[480vh]"
      aria-label="The collection in 3D: real frames on a ring that turns as you scroll"
      data-testid="collection-3d"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,162,39,0.16),transparent_60%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />

        {/* 07 — intro */}
        <motion.div style={{ opacity: introOpacity, y: introY }} className="absolute top-24 z-10 px-6 text-center md:top-28">
          <p className="text-xs uppercase tracking-[0.35em] text-[#c9a227]">07 — The collection</p>
          <h2 className="mt-3 font-serif text-4xl text-white md:text-6xl">Real frames, real photos</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/60">Scroll to turn the ring. Every photo is credited on its product page.</p>
        </motion.div>

        {/* 08 — the ring */}
        <motion.div
          style={{ perspective: size.perspective, opacity: ringOpacity, scale, y: ringY }}
          className="relative h-full w-full"
          aria-hidden="true"
        >
          <motion.div
            className="absolute left-1/2 top-1/2 h-0 w-0"
            style={{ transformStyle: 'preserve-3d', rotateX: tiltX, rotateY: rotation }}
          >
            {frames.map((f, i) => (
              <RingCard key={f._id} product={f} angle={i * step} rotation={rotation} size={size} />
            ))}
          </motion.div>
        </motion.div>

        <motion.div style={{ opacity: captionOpacity }} className="absolute bottom-20 z-10 px-6 text-center md:bottom-12" aria-live="polite">
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37]">08 — {current.brand}</p>
          <Link
            to={`/glasses/${current._id}`}
            className="mt-2 inline-block min-h-[44px] font-serif text-2xl text-white underline-offset-4 hover:underline md:text-3xl"
            data-testid="collection-front"
          >
            {current.name}
          </Link>
          <p className="text-xs text-white/50">{current.price} ₪ · demo price · photo {current.photo?.author}</p>
        </motion.div>

        {/* 09 — shop the look */}
        <motion.div style={{ opacity: outroOpacity, y: outroY }} className="absolute inset-x-0 bottom-20 z-20 px-6 text-center md:bottom-24">
          <p className="text-xs uppercase tracking-[0.35em] text-[#c9a227]">09 — Shop the look</p>
          <h3 className="mt-3 font-serif text-3xl text-white md:text-5xl">Find yours in the collection</h3>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/glasses" className="inline-flex min-h-[48px] items-center rounded-full bg-[#c9a227] px-7 text-sm font-semibold text-black hover:bg-[#d4af37]">
              Browse all frames
            </Link>
            <Link to="/brands" className="inline-flex min-h-[48px] items-center rounded-full border border-white/25 px-7 text-sm text-white hover:border-[#c9a227] hover:text-[#d4af37]">
              The brands
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
