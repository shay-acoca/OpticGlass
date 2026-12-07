import { Link } from 'react-router-dom';
import { photoCredits } from '@/shared/data/photoCredits';

// Every product photo, its author, source and licence. Creative Commons
// licences ask for this attribution; the Unsplash License does not, but the
// photographers are named anyway.
const PhotoCreditsPage = () => (
  <div className="min-h-screen bg-[#0a0a0a] px-4 pb-20 pt-28 text-white">
    <div className="mx-auto max-w-5xl">
      <p className="text-xs uppercase tracking-[0.3em] text-[#c9a227]">Photo credits</p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl">The photographers</h1>
      <p className="mt-4 max-w-2xl text-white/60">
        The product photos come from Wikimedia Commons and Unsplash, under free licences, and are resized for this site.
        Brand names identify the frames shown; trademarks belong to their owners. OpticGlass is a portfolio demo and is
        not affiliated with these brands.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2" data-testid="credits-list">
        {photoCredits.map((c) => (
          <li key={c.image} className="flex min-w-0 gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <img src={c.image} alt="" loading="lazy" className="h-20 w-28 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 text-sm">
              <p className="truncate font-medium">{c.product}</p>
              <p className="mt-1 text-white/60">
                <a href={c.page} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#d4af37]">
                  {c.author}
                </a>{' '}
                · {c.source}
              </p>
              <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-white/45 underline underline-offset-2 hover:text-[#d4af37]">
                {c.license}
              </a>
            </div>
          </li>
        ))}
      </ul>
      <Link to="/glasses" className="mt-12 inline-flex min-h-[44px] items-center rounded-full bg-[#c9a227] px-6 text-sm font-medium text-black hover:bg-[#d4af37]">
        Back to the collection
      </Link>
    </div>
  </div>
);

export default PhotoCreditsPage;
