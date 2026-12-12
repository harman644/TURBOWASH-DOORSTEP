import { CalendarCheck2, CarFront, Sparkles } from 'lucide-react';
import { PROCESS_STEPS } from '../data/detailingData';

const STEP_ICONS = [CalendarCheck2, CarFront, Sparkles];

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-white/12 bg-[#050505] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 max-w-2xl">
          <p className="text-xs tracking-[0.26em] text-[#BFC0C2] uppercase">How It Works</p>
          <h2 className="font-display mt-3 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-normal tracking-[0.06em] text-white">
            THREE STEPS TO A RENEWED DRIVE.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index];
            return (
              <div
                key={step.stepNumber}
                className="flex flex-col justify-between border border-white/12 bg-[#171717]/35 p-8 transition-colors duration-200 hover:border-white/30 sm:p-10"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/12 pb-6">
                    <span className="tabular-nums font-display text-sm tracking-[0.22em] text-[#BFC0C2]">
                      {step.stepNumber}
                    </span>
                    <Icon className="h-5 w-5 stroke-[1.25] text-white/80" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-7 text-2xl font-normal tracking-[0.05em] text-white">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-4 text-base leading-relaxed text-[#BFC0C2]">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
