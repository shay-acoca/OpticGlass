import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import TintedScene, { EnvironmentPicker, TintPicker } from '@/features/lens/TintedScene';
import { DISCLAIMER, ENVIRONMENTS, TINTS, findEnv, findTint } from '@/features/lens/lens-data';

/** Lens studio: pick a place and a tint, compare with the clear view. */
export default function ThroughTheLensPage() {
  const [params, setParams] = useSearchParams();
  const env = ENVIRONMENTS.some((e) => e.id === params.get('env')) ? params.get('env') : 'beach';
  const tint = TINTS.some((t) => t.id === params.get('tint')) ? params.get('tint') : 'graphite';
  const [split, setSplit] = useState(50);

  useEffect(() => {
    document.title = 'Through the Lens — OpticGlass';
  }, []);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    next.set(key, value);
    setParams(next, { replace: true });
  };

  const chosen = findTint(tint);

  return (
    <main className="min-h-screen bg-[#070707] px-4 pb-16 pt-28 text-white md:px-8" data-testid="lens-studio">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.35em] text-[#c9a227]">Lens studio</p>
        <h1 className="mt-3 font-serif text-4xl md:text-6xl">
          Through the <span className="italic text-[#d4af37]">lens</span>
        </h1>
        <p className="mt-4 max-w-2xl text-white/70">
          Choose a place and a lens tint, then drag the line to compare the clear view (left) with the tinted view (right).
        </p>

        <div className="relative mt-8">
          <TintedScene env={findEnv(env)} tint={chosen} split={split} eager className="aspect-[4/5] rounded-3xl ring-1 ring-white/10 sm:aspect-[16/9]" />
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white/85 backdrop-blur">Clear</span>
          <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white/85 backdrop-blur">{chosen.label}</span>
          <label className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-full bg-black/55 px-4 py-2 text-xs text-white/80 backdrop-blur">
            <span className="shrink-0">Compare</span>
            <input
              type="range"
              min={0}
              max={100}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              className="w-full accent-[#c9a227]"
              aria-label="Position of the comparison line"
            />
          </label>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-3 text-sm uppercase tracking-[0.25em] text-white/60">Place</h2>
            <EnvironmentPicker value={env} onChange={(v) => update('env', v)} />
          </div>
          <div>
            <h2 className="mb-3 text-sm uppercase tracking-[0.25em] text-white/60">Tint</h2>
            <TintPicker tints={TINTS} value={tint} onChange={(v) => update('tint', v)} />
          </div>
        </div>

        {chosen.note && <p className="mt-6 text-sm text-white/70">{chosen.note}</p>}
        <p className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/60">{DISCLAIMER}</p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/sunglasses" className="inline-flex min-h-[44px] items-center rounded-full bg-gradient-to-r from-[#c9a227] to-[#d4af37] px-6 text-sm font-medium uppercase tracking-wider text-black">
            Shop sunglasses
          </Link>
          <Link to="/" className="inline-flex min-h-[44px] items-center rounded-full border border-white/20 px-6 text-sm text-white/80 hover:text-white">
            Back to the journey
          </Link>
        </div>
        <p className="mt-10 text-xs text-white/40">Landscape photos: Unsplash (Unsplash License).</p>
      </div>
    </main>
  );
}
