import { ArrowUpRight, Instagram } from 'lucide-react';
import { BRAND, INSTAGRAM_TILES } from '../data/detailingData';
import { MonochromeImage } from './MonochromeImage';

export function InstagramSection() {
  return (
    <section
      id="instagram"
      className="border-b border-white/12 bg-[#0a0a0a] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs tracking-[0.26em] text-[#BFC0C2] uppercase">
              {BRAND.instagramHandle}
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-normal tracking-[0.06em] text-white">
              FOLLOW THE DETAILING JOURNEY.
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#BFC0C2]">
              Explore real doorstep washes, luxury SUVs, and before-and-after reels directly on
              our official Instagram profile.
            </p>
          </div>

          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap border border-white bg-white px-7 py-3 text-xs tracking-[0.16em] text-[#050505] uppercase transition-colors hover:border-[#BFC0C2] hover:bg-[#BFC0C2]"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>Follow {BRAND.instagramHandle}</span>
          </a>
        </div>

        {/* 4-Tile Instagram Portal Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INSTAGRAM_TILES.map((tile) => (
            <a
              key={tile.id}
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden border border-white/12 bg-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MonochromeImage
                src={tile.image}
                alt={tile.imageAlt}
                fallbackTitle={tile.title}
                className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-white/25 bg-[#050505]/70 text-white transition-colors group-hover:border-white group-hover:bg-white group-hover:text-[#050505]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] tracking-[0.2em] text-[#BFC0C2] uppercase">
                  {tile.category}
                </p>
                <p className="font-display mt-1 text-xl font-normal tracking-[0.04em] text-white">
                  {tile.title}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
