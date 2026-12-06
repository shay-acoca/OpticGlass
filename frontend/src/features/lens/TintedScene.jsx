import { ENVIRONMENTS } from './lens-data';

/**
 * A photo seen through a tinted lens. The tint is a multiplied colour layer
 * plus a light CSS filter; both transition smoothly when the tint changes.
 * `split` (0-100) shows the clear view on the left and the tinted view on the
 * right, for side-by-side comparison.
 */
export default function TintedScene({ env, tint, split = null, className = '', eager = false }) {
  const clip = split == null ? undefined : `inset(0 0 0 ${split}%)`;
  return (
    <div className={`${/\babsolute\b/.test(className) ? '' : 'relative '}overflow-hidden bg-[#0a0a0a] ${className}`}>
      {/* Clear view underneath (only needed for the comparison). */}
      {split != null && (
        <img src={env.src} srcSet={`${env.small} 800w, ${env.src} 1600w`} sizes="100vw" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
      )}
      <div className="absolute inset-0" style={{ clipPath: clip }}>
        <img
          src={env.src}
          srcSet={`${env.small} 800w, ${env.src} 1600w`}
          sizes="100vw"
          alt={`${env.label} seen through a ${tint.label.toLowerCase()} lens (simulation)`}
          loading={eager ? 'eager' : 'lazy'}
          className="absolute inset-0 h-full w-full object-cover transition-[filter] duration-700"
          style={{ filter: tint.filter }}
        />
        <div
          aria-hidden
          className="absolute inset-0 transition-[background-color,opacity] duration-700"
          style={{ backgroundColor: tint.overlay, opacity: tint.opacity, mixBlendMode: 'multiply' }}
        />
        <div
          aria-hidden
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background: 'linear-gradient(to bottom, rgba(38,40,46,0.72), rgba(38,40,46,0.25) 45%, rgba(38,40,46,0) 75%)',
            mixBlendMode: 'multiply',
            opacity: tint.gradient ? 1 : 0,
          }}
        />
      </div>
      {split != null && (
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-white/80 shadow-[0_0_12px_rgba(255,255,255,0.8)]" style={{ left: `${split}%` }} />
      )}
    </div>
  );
}

export function EnvironmentPicker({ value, onChange, dark = true }) {
  return (
    <div role="radiogroup" aria-label="Environment" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
      {ENVIRONMENTS.map((e) => {
        const on = e.id === value;
        return (
          <button
            key={e.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(e.id)}
            data-testid={`env-${e.id}`}
            className={`min-h-[44px] shrink-0 rounded-full border px-4 text-sm backdrop-blur transition ${
              on
                ? 'border-[#c9a227] bg-[#c9a227]/20 text-white'
                : dark
                  ? 'border-white/20 bg-black/30 text-white/75 hover:text-white'
                  : 'border-black/15 bg-white/70 text-gray-700 hover:text-black'
            }`}
          >
            {e.label}
          </button>
        );
      })}
    </div>
  );
}

export function TintPicker({ tints, value, onChange, dark = true }) {
  return (
    <div role="radiogroup" aria-label="Lens tint" className="flex flex-wrap gap-3">
      {tints.map((t) => {
        const on = t.id === value;
        return (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(t.id)}
            data-testid={`tint-${t.id}`}
            className="group flex min-w-[52px] flex-col items-center gap-1.5"
          >
            <span
              className={`h-10 w-10 rounded-full ring-offset-2 transition ${on ? 'ring-2 ring-[#c9a227]' : 'ring-1 ring-white/30 group-hover:ring-white/70'} ${dark ? 'ring-offset-black' : 'ring-offset-white'}`}
              style={{ background: t.swatch, boxShadow: 'inset 0 2px 6px rgba(255,255,255,0.35), inset 0 -4px 8px rgba(0,0,0,0.25)' }}
            />
            <span className={`text-xs ${on ? (dark ? 'text-white' : 'text-black') : dark ? 'text-white/65' : 'text-gray-600'}`}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
