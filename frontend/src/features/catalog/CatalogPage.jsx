import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import Glass3DCard from '@/entities/product/ui/Glass3DCard';
import { useCatalog } from './useCatalog';
import { SORTS, SWATCH } from './catalog';

const pill = (on) =>
  `inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm transition ${
    on
      ? 'border-[#c9a227] bg-[#c9a227] text-black'
      : 'border-white/15 text-white/80 hover:border-[#c9a227]/60 hover:text-white'
  }`;

const Count = ({ n }) => <span className="text-xs opacity-60">{n}</span>;

function Group({ title, children }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 text-xs uppercase tracking-[0.25em] text-[#c9a227]">{title}</legend>
      <div className="flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

/**
 * The demo catalogue with real filters: type, gender, shape, material,
 * colour, house, price and a search. Used by /glasses and /sunglasses.
 */
export default function CatalogPage({ preset = {}, eyebrow, title, intro, image, testId = 'catalog' }) {
  const { results, options, filters, sort, setFilter, toggleFilter, reset, active, bounds, status } = useCatalog(preset);
  const [open, setOpen] = useState(false);
  const label = (key, id) => options[key]?.find((o) => o.id === id)?.label || id;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const chipText = (k) =>
    k === 'min' ? `From ${filters.min} ₪` : k === 'max' ? `Up to ${filters.max} ₪` : k === 'q' ? `“${filters.q}”` : label(k, filters[k]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] pt-20 text-white" data-testid={testId}>
      {/* Hero */}
      <section className="relative flex min-h-[300px] items-end overflow-hidden md:min-h-[380px]">
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-black/30" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[#c9a227]">{eyebrow}</p>
          <h1 className="font-serif text-4xl leading-tight sm:text-5xl md:text-6xl">{title}</h1>
          <p className="mt-4 max-w-xl text-base text-white/70 sm:text-lg">{intro}</p>
        </div>
      </section>

      {/* Toolbar */}
      <div className="z-30 border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur md:sticky md:top-20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {!preset.type && (
            <div className="flex gap-1 rounded-full border border-white/10 p-1" role="group" aria-label="Frame type">
              <button type="button" className={pill(!filters.type)} onClick={() => setFilter('type', '')} aria-pressed={!filters.type}>
                All
              </button>
              {options.type.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={pill(filters.type === t.id)}
                  onClick={() => setFilter('type', t.id)}
                  aria-pressed={filters.type === t.id}
                  data-testid={`type-${t.id}`}
                >
                  {t.label} <Count n={t.n} />
                </button>
              ))}
            </div>
          )}

          <label className="relative min-w-[180px] flex-1">
            <span className="sr-only">Search frames</span>
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="search"
              value={filters.q}
              onChange={(e) => setFilter('q', e.target.value)}
              placeholder="Search a frame or a house"
              className="min-h-[44px] w-full rounded-full border border-white/15 bg-white/5 pl-9 pr-4 text-sm placeholder-white/40 focus:border-[#c9a227] focus:outline-none"
              data-testid="catalog-search"
            />
          </label>

          <label className="flex items-center gap-2 text-sm">
            <span className="sr-only sm:not-sr-only sm:text-white/50">Sort</span>
            <select
              value={sort}
              onChange={(e) => setFilter('sort', e.target.value === 'featured' ? '' : e.target.value)}
              className="min-h-[44px] rounded-full border border-white/15 bg-[#111] px-4 text-sm focus:border-[#c9a227] focus:outline-none"
              data-testid="catalog-sort"
            >
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="catalog-filters"
            className={pill(open)}
            data-testid="catalog-filters-toggle"
          >
            <SlidersHorizontal size={16} /> Filters
            {active.length > 0 && (
              <span className="rounded-full bg-black/80 px-2 text-xs text-[#c9a227]">{active.length}</span>
            )}
          </button>
        </div>

        {/* Shapes: the quickest filter, always visible */}
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 pb-3 sm:px-6 lg:px-8 [scrollbar-width:none]">
          <div className="flex gap-2" role="group" aria-label="Frame shape">
            {options.shape.map((o) => (
              <button
                key={o.id}
                type="button"
                className={pill(filters.shape === o.id)}
                onClick={() => toggleFilter('shape', o.id)}
                aria-pressed={filters.shape === o.id}
                disabled={!o.n && filters.shape !== o.id}
                data-testid={`shape-${o.id}`}
              >
                {o.label} <Count n={o.n} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Filters: a bottom sheet on phones, a panel on larger screens */}
      {open && (
        <button
          type="button"
          aria-label="Close filters"
          className="fixed inset-0 z-[55] bg-black/60 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      <section
        id="catalog-filters"
        hidden={!open}
        aria-label="Filters"
        className="fixed inset-x-0 bottom-0 z-[60] max-h-[85dvh] overflow-y-auto rounded-t-2xl border-t border-white/10 bg-[#111] p-5 pb-8 md:static md:z-auto md:mx-auto md:mt-6 md:max-h-none md:max-w-7xl md:rounded-2xl md:border md:p-6"
        data-testid="catalog-filters"
      >
        <div className="mb-5 flex items-center justify-between md:hidden">
          <p className="font-serif text-xl">Filters</p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close filters"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15"
          >
            <X size={18} />
          </button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Group title="For">
            {options.gender.map((o) => (
              <button
                key={o.id}
                type="button"
                className={pill(filters.gender === o.id)}
                onClick={() => toggleFilter('gender', o.id)}
                aria-pressed={filters.gender === o.id}
                disabled={!o.n && filters.gender !== o.id}
                data-testid={`gender-${o.id}`}
              >
                {o.label} <Count n={o.n} />
              </button>
            ))}
          </Group>
          <Group title="Material">
            {options.material.map((o) => (
              <button
                key={o.id}
                type="button"
                className={pill(filters.material === o.id)}
                onClick={() => toggleFilter('material', o.id)}
                aria-pressed={filters.material === o.id}
                data-testid={`material-${o.id}`}
              >
                {o.label} <Count n={o.n} />
              </button>
            ))}
          </Group>
          <Group title="Price (₪)">
            <div className="grid w-full grid-cols-2 gap-2">
              {['min', 'max'].map((k) => (
                <label key={k} className="text-xs text-white/50">
                  {k === 'min' ? 'From' : 'Up to'}
                  <input
                    type="number"
                    inputMode="numeric"
                    min={bounds.min}
                    max={bounds.max}
                    step={10}
                    value={filters[k]}
                    placeholder={String(k === 'min' ? bounds.min : bounds.max)}
                    onChange={(e) => setFilter(k, e.target.value)}
                    className="mt-1 min-h-[44px] w-full rounded-lg border border-white/15 bg-white/5 px-3 text-sm text-white focus:border-[#c9a227] focus:outline-none"
                    data-testid={`price-${k}`}
                  />
                </label>
              ))}
            </div>
          </Group>
          <Group title="House">
            <select
              value={filters.house}
              onChange={(e) => setFilter('house', e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0a0a0a] px-3 text-sm focus:border-[#c9a227] focus:outline-none"
              data-testid="house-select"
            >
              <option value="">All houses</option>
              {options.house.map((o) => (
                <option key={o.id} value={o.id} disabled={!o.n}>
                  {o.label} ({o.n})
                </option>
              ))}
            </select>
          </Group>
          <div className="md:col-span-2 lg:col-span-4">
            <Group title="Colour">
              {options.color.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => toggleFilter('color', o.id)}
                  aria-pressed={filters.color === o.id}
                  aria-label={`${o.label} (${o.n})`}
                  title={o.label}
                  className={`flex min-h-[40px] items-center gap-2 rounded-full border px-3 text-sm transition ${
                    filters.color === o.id ? 'border-[#c9a227] text-white' : 'border-white/15 text-white/70 hover:border-white/40'
                  }`}
                  data-testid={`color-${o.id.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  <span className="h-5 w-5 rounded-full border border-white/30" style={{ background: SWATCH[o.id] || '#888' }} />
                  <span className="hidden sm:inline">{o.label}</span>
                  <Count n={o.n} />
                </button>
              ))}
            </Group>
          </div>
        </div>
        <div className="mt-6 flex justify-between gap-3 md:hidden">
          <button type="button" onClick={reset} className={pill(false)}>
            Clear all
          </button>
          <button type="button" onClick={() => setOpen(false)} className={pill(true)}>
            Show {results.length} frames
          </button>
        </div>
      </section>

      {/* Results */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <p className="mr-2 text-sm text-white/60" aria-live="polite" data-testid="catalog-count">
            {status === 'loading' ? 'Loading the collection…' : `${results.length} ${results.length === 1 ? 'frame' : 'frames'}`}
          </p>
          {active.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k, '')}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#c9a227]/40 bg-[#c9a227]/10 px-3 text-xs text-[#e5c04a]"
              aria-label={`Remove filter ${chipText(k)}`}
            >
              {chipText(k)} <X size={12} />
            </button>
          ))}
          {active.length > 0 && (
            <button type="button" onClick={reset} className="inline-flex min-h-[36px] items-center gap-1 px-2 text-xs text-white/60 hover:text-white">
              <RotateCcw size={12} /> Clear all
            </button>
          )}
        </div>

        {status === 'offline' && (
          <p className="mb-6 rounded-lg border border-white/10 bg-white/5 p-3 text-xs text-white/60" role="status">
            The API is waking up (free hosting): showing the copy of the catalogue bundled with the site.
          </p>
        )}

        {status === 'loading' ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4" aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="aspect-[4/5] animate-pulse rounded-lg bg-white/5" />
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="py-20 text-center" data-testid="catalog-empty">
            <p className="font-serif text-2xl">No frame matches these filters</p>
            <p className="mt-2 text-white/60">Remove a filter or start again.</p>
            <button type="button" onClick={reset} className={`${pill(true)} mt-6`}>
              Clear all filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4" data-testid="catalog-grid">
            {results.map((p) => (
              <Glass3DCard key={p._id} product={p} />
            ))}
          </motion.div>
        )}

        <div className="mt-16 rounded-2xl border border-white/10 bg-gradient-to-r from-[#c9a227]/10 via-transparent to-[#c9a227]/10 p-6 text-center sm:p-10">
          <p className="text-xs uppercase tracking-[0.3em] text-[#c9a227]">Lens studio</p>
          <p className="mt-3 font-serif text-2xl sm:text-3xl">See the world through each tint before choosing</p>
          <Link to="/through-the-lens" className={`${pill(true)} mt-6`}>
            Open Through the Lens
          </Link>
        </div>
      </main>
    </div>
  );
}
