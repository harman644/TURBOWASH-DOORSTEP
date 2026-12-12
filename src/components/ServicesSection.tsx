import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/detailingData';
import { MonochromeImage } from './MonochromeImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-b border-white/12 bg-[#050505] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs tracking-[0.26em] text-[#BFC0C2] uppercase">
              Curated Detailing Disciplines
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-normal tracking-[0.06em] text-white">
              THE ART OF AUTOMOTIVE CARE
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-[#BFC0C2]">
            Eight dedicated interior and exterior treatments performed with care right where your
            vehicle is parked. Select any service below to request an appointment.
          </p>
        </div>

        {/* 8-Card Service Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between border border-white/12 bg-[#171717]/45 transition-colors duration-300 hover:border-white/35"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden border-b border-white/10 bg-[#0d0d0d]">
                  <MonochromeImage
                    src={service.image}
                    alt={service.imageAlt}
                    fallbackTitle={service.title}
                    focalClassName={service.focalClassName}
                    className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums absolute bottom-3 left-4 font-display text-sm tracking-[0.2em] text-white/90">
                    {service.index}
                  </span>
                </div>

                <div className="p-6 pb-4">
                  <h3 className="font-display text-lg leading-snug font-medium tracking-[0.08em] text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#BFC0C2]">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pt-2 pb-6">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex min-h-[42px] w-full items-center justify-between border border-white/30 bg-white px-4 py-2 text-xs tracking-[0.16em] text-[#050505] uppercase transition-colors duration-200 hover:border-[#BFC0C2] hover:bg-[#BFC0C2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="whitespace-nowrap">Request This Service</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
