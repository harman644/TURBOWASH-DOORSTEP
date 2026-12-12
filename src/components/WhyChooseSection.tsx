import { EXCELLENCE_PILLARS } from '../data/detailingData';

export function WhyChooseSection() {
  return (
    <section
      id="excellence"
      className="border-b border-white/12 bg-[#0a0a0a] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Editorial Left Column */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.26em] text-[#BFC0C2] uppercase">
              Why Choose Turbowash
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-normal tracking-[0.06em] text-white">
              EXCELLENCE AT YOUR DOORSTEP.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#BFC0C2] sm:text-lg">
              Luxury automotive care should adapt to your schedule, not disrupt it. Our mobile
              detailing approach brings dedicated tools, foam chemistry, and careful finishing
              directly to your driveway or chosen location in Patiala.
            </p>
          </div>

          {/* 2x2 Architectural Hairline Feature Grid */}
          <div className="grid grid-cols-1 border-t border-l border-white/15 sm:grid-cols-2 lg:col-span-7">
            {EXCELLENCE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="flex flex-col justify-between border-r border-b border-white/15 bg-[#171717]/30 p-7 transition-colors duration-200 hover:bg-[#171717]/65 sm:p-9"
              >
                <div>
                  <span className="tabular-nums font-display text-sm tracking-[0.22em] text-[#BFC0C2]">
                    {pillar.index}
                  </span>
                  <h3 className="font-display mt-4 text-2xl font-normal tracking-[0.04em] text-white">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-[#BFC0C2]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
