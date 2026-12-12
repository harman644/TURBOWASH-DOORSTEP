import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND } from '../data/detailingData';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Excellence', href: '#excellence' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Location', href: '#location' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/12 bg-[#050505]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Single-line Brand Identity */}
        <a
          href="#top"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <BrandLogo sizeClass="h-9 w-9" />
          <span className="font-display text-lg font-medium tracking-[0.16em] text-white sm:text-xl">
            {BRAND.name}
          </span>
        </a>

        {/* Zone 2: 5 Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 border-b border-transparent py-1 text-[15px] tracking-[0.1em] text-[#BFC0C2] transition-colors duration-200 hover:border-white/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#booking"
            className="hidden whitespace-nowrap shrink-0 border border-white bg-white px-5 py-2 text-sm tracking-[0.12em] text-[#050505] transition-colors duration-200 hover:bg-[#BFC0C2] hover:border-[#BFC0C2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:inline-flex"
          >
            Book Detailing
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-white lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/12 bg-[#050505] px-6 py-6 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="flex min-h-[44px] items-center border-b border-white/10 text-lg tracking-[0.08em] text-[#BFC0C2] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={closeMenu}
              className="mt-4 inline-flex min-h-[44px] items-center justify-center border border-white bg-white px-6 py-3 text-center text-sm tracking-[0.14em] text-[#050505] uppercase transition-colors hover:bg-[#BFC0C2]"
            >
              Book Detailing
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
