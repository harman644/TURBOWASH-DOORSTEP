import { BRAND, STUDIO_IMAGES } from '../data/detailingData';
import { MonochromeImage } from './MonochromeImage';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-white/12 bg-[#0a0a0a] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative Column */}
          <div className="flex flex-col justify-between border border-white/12 bg-[#171717]/35 p-8 sm:p-12 lg:col-span-6">
            <div>
              <p className="text-xs tracking-[0.26em] text-[#BFC0C2] uppercase">
                About {BRAND.name}
              </p>
              <h2 className="font-display mt-4 text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] font-normal tracking-[0.05em] text-white">
                WE BRING THE DETAILING STUDIO TO YOU.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-[#E5E5E5]">
                TURBOWASH DOORSTEP brings professional automotive cleaning and detailing directly
                to your location. From interior cabin cleaning to exterior foam washing and
                polishing, our focus is on making your vehicle look clean, fresh and well cared
                for.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#BFC0C2]">
                Designed around discerning vehicle owners across Patiala, our doorstep model
                eliminates waiting queues and rushed automated washes—replacing them with calm,
                methodical care right outside your home.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/12 pt-8 sm:grid-cols-3">
              <div>
                <p className="text-xs tracking-[0.2em] text-[#BFC0C2] uppercase">Base</p>
                <p className="font-display mt-1.5 text-lg text-white">Patiala, Punjab</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.2em] text-[#BFC0C2] uppercase">Format</p>
                <p className="font-display mt-1.5 text-lg text-white">100% Mobile</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.2em] text-[#BFC0C2] uppercase">Ethos</p>
                <p className="font-display mt-1.5 text-lg text-white">Unhurried Craft</p>
              </div>
            </div>
          </div>

          {/* Right Matching-Height Monochrome Automotive Image */}
          <div className="relative min-h-[360px] overflow-hidden border border-white/15 bg-[#171717] lg:col-span-6 lg:min-h-0">
            <MonochromeImage
              src={STUDIO_IMAGES.bodyPolish}
              alt="Machine polishing black luxury bodywork with crisp white reflections"
              fallbackTitle="WE BRING THE DETAILING STUDIO TO YOU"
              className="h-full w-full lg:h-full"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between border-t border-white/20 pt-4 text-xs tracking-[0.18em] text-white/90 uppercase">
              <span>{BRAND.name}</span>
              <span>{BRAND.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
