import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, ExternalLink, X } from 'lucide-react';
import {
  BRAND,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/detailingData';
import { MonochromeImage } from './MonochromeImage';

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Studies' },
  { id: 'exterior', label: 'Exterior & Foam' },
  { id: 'interior', label: 'Interior Care' },
  { id: 'finish', label: 'Polish & Wheels' },
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const currentIndex = selectedItem
    ? visibleItems.findIndex((item) => item.id === selectedItem.id)
    : -1;

  const showPrev = () => {
    if (visibleItems.length === 0 || currentIndex === -1) return;
    const prevIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    setSelectedItem(visibleItems[prevIndex]);
  };

  const showNext = () => {
    if (visibleItems.length === 0 || currentIndex === -1) return;
    const nextIndex = (currentIndex + 1) % visibleItems.length;
    setSelectedItem(visibleItems[nextIndex]);
  };

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  return (
    <section
      id="gallery"
      className="border-b border-white/12 bg-[#050505] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading + Filter Controls */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs tracking-[0.26em] text-[#BFC0C2] uppercase">
              Our Work &amp; Visual Discipline
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-normal tracking-[0.06em] text-white">
              DETAILING THAT SPEAKS FOR ITSELF.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#BFC0C2]">
              Illustrative monochrome studies of our detailing disciplines. View recent Patiala
              customer vehicles and live wash transformations on{' '}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-white/40 text-white transition-colors hover:border-white"
              >
                {BRAND.instagramHandle}
              </a>
              .
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter detailing gallery"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[40px] whitespace-nowrap shrink-0 border px-4 py-2 text-xs tracking-[0.14em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isActive
                      ? 'border-white bg-white text-[#050505]'
                      : 'border-white/20 bg-transparent text-[#BFC0C2] hover:border-white/60 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento / Masonry Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:auto-rows-[260px]">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className={`group relative overflow-hidden border border-white/12 bg-[#171717] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${item.aspectClass}`}
            >
              <MonochromeImage
                src={item.image}
                alt={item.imageAlt}
                fallbackTitle={item.title}
                focalClassName={item.focalClassName}
                className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/25 to-transparent transition-opacity duration-300"
                aria-hidden="true"
              />
              <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-white/25 bg-[#050505]/70 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs tracking-[0.18em] text-[#BFC0C2] uppercase">
                  {item.discipline}
                </p>
                <h3 className="font-display mt-1.5 text-xl font-normal tracking-[0.04em] text-white sm:text-2xl">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {/* Direct Link to Actual Customer Work on Instagram */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-white/12 bg-[#171717]/40 px-6 py-5 sm:flex-row sm:items-center">
          <p className="text-sm leading-relaxed text-[#BFC0C2] sm:text-base">
            Looking for recent customer SUVs, sedans, and foam-wash reels from around Patiala?
          </p>
          <a
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap border border-white/40 px-5 py-2 text-xs tracking-[0.16em] text-white uppercase transition-colors hover:border-white hover:bg-white hover:text-[#050505]"
          >
            <span>View Client Reels on Instagram</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Full-Screen Lightbox Viewer */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/95 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-5xl border border-white/20 bg-[#0d0d0d]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/12 px-5 py-4">
              <div>
                <p className="text-xs tracking-[0.2em] text-[#BFC0C2] uppercase">
                  {selectedItem.discipline}
                </p>
                <h3 className="font-display mt-0.5 text-xl tracking-[0.04em] text-white">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close full-screen viewer"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-white hover:bg-white hover:text-[#050505]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#050505]">
              <MonochromeImage
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                fallbackTitle={selectedItem.title}
                className="h-full w-full object-contain"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous gallery image"
                    className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 bg-[#050505]/80 text-white transition-colors hover:border-white hover:bg-white hover:text-[#050505]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next gallery image"
                    className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/25 bg-[#050505]/80 text-white transition-colors hover:border-white hover:bg-white hover:text-[#050505]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-white/12 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-sm text-[#BFC0C2]">{selectedItem.caption}</p>
              <span className="tabular-nums shrink-0 text-xs tracking-[0.2em] text-white/60">
                {currentIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
