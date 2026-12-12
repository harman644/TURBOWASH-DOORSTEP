import { MapPin, Navigation, Phone } from 'lucide-react';
import { BRAND } from '../data/detailingData';

export function LocationSection() {
  const whatsappLocationHref = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    `Hello ${BRAND.name}, I would like to share my Patiala doorstep location for a car detailing service.`
  )}`;

  return (
    <section
      id="location"
      className="border-b border-white/12 bg-[#050505] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          {/* Left Location Details */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs tracking-[0.26em] text-[#BFC0C2] uppercase">
                Service Territory
              </p>
              <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-normal tracking-[0.06em] text-white">
                WE COME TO YOU.
              </h2>
              <p className="font-display mt-4 text-2xl font-normal text-white">
                {BRAND.location}.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#BFC0C2] sm:text-lg">
                TURBOWASH DOORSTEP operates exclusively as a mobile service. Instead of driving to
                a fixed workshop, share your residential driveway, office parking, or preferred spot
                across Patiala and we dispatch directly to you.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={BRAND.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap border border-white bg-white px-6 py-3 text-xs tracking-[0.16em] text-[#050505] uppercase transition-colors hover:border-[#BFC0C2] hover:bg-[#BFC0C2]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Search Patiala on Google Maps</span>
              </a>

              <a
                href={whatsappLocationHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap border border-white/35 px-6 py-3 text-xs tracking-[0.16em] text-white uppercase transition-colors hover:border-white hover:bg-white/10"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Share Location via WhatsApp</span>
              </a>

              <a
                href={BRAND.telHref}
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap border border-white/20 px-6 py-3 text-xs tracking-[0.16em] text-[#BFC0C2] uppercase transition-colors hover:border-white hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Contact {BRAND.phoneRaw}</span>
              </a>
            </div>
          </div>

          {/* Right Minimalist Doorstep Coverage Graphic */}
          <div className="relative flex min-h-[320px] flex-col justify-between overflow-hidden border border-white/15 bg-[#171717]/40 p-8 sm:p-10 lg:col-span-6">
            <svg
              viewBox="0 0 600 340"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
              aria-hidden="true"
            >
              <g stroke="#BFC0C2" strokeWidth="0.6" fill="none">
                <circle cx="300" cy="170" r="45" />
                <circle cx="300" cy="170" r="95" strokeDasharray="4 6" />
                <circle cx="300" cy="170" r="145" />
                <circle cx="300" cy="170" r="205" strokeDasharray="2 8" />
                <line x1="0" y1="170" x2="600" y2="170" />
                <line x1="300" y1="0" x2="300" y2="340" />
                <line x1="80" y1="30" x2="520" y2="310" strokeOpacity="0.4" />
                <line x1="520" y1="30" x2="80" y2="310" strokeOpacity="0.4" />
              </g>
            </svg>

            <div className="relative z-10 flex items-center justify-between border-b border-white/12 pb-4 text-xs tracking-[0.2em] text-[#BFC0C2] uppercase">
              <span>Doorstep Dispatch Radius</span>
              <span>Mobile Only</span>
            </div>

            <div className="relative z-10 my-auto py-8 text-center">
              <p className="font-display text-3xl font-normal tracking-[0.14em] text-white sm:text-4xl">
                PATIALA, PUNJAB
              </p>
              <p className="mt-2 text-sm tracking-[0.16em] text-[#BFC0C2] uppercase">
                At-Home &amp; On-Location Automotive Care
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-4 text-xs tracking-[0.16em] text-[#BFC0C2]">
              <span>No Workshop Drop-Off Required</span>
              <span className="tabular-nums text-white">{BRAND.phoneDisplay}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
