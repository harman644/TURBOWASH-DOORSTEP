import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { BRAND, STUDIO_IMAGES } from '../data/detailingData';
import { BrandLogo } from './BrandLogo';
import { MonochromeImage } from './MonochromeImage';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-4rem)] items-end overflow-hidden border-b border-white/12 bg-[#050505]"
    >
      {/* Background Cinematic Photography */}
      <div className="absolute inset-0">
        <MonochromeImage
          src={STUDIO_IMAGES.heroSuv}
          alt="Black luxury SUV receiving a precision wash with suspended mist and water droplets"
          loading="eager"
          className="h-full w-full scale-[1.02] opacity-85"
          focalClassName="object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/65 to-[#050505]/50"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-[#050505]/45 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Foreground Editorial Composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-20 pb-14 sm:px-8 sm:pt-28 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-9"
          >
            {/* Quiet Unboxed Location & Brand Kicker */}
            <div className="mb-6 flex flex-wrap items-center gap-3 text-xs tracking-[0.24em] text-[#BFC0C2] uppercase sm:text-sm">
              <span>Patiala, Punjab</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span>Mobile Automotive Detailing</span>
            </div>

            <h1 className="font-display max-w-4xl text-[clamp(2.35rem,4.8vw,4.5rem)] leading-[1.04] font-normal tracking-[0.04em] text-white text-balance">
              YOUR CAR. OUR PASSION. OUR PERFECTION.
            </h1>

            <p className="font-display mt-6 max-w-2xl text-xl leading-snug font-normal tracking-[0.02em] text-[#E5E5E5] sm:text-2xl">
              Premium Mobile Car Detailing, Delivered To Your Doorstep.
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#BFC0C2] sm:text-lg">
              Experience professional vehicle cleaning and detailing without leaving your home.
              We bring premium car care directly to you.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#booking"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap shrink-0 border border-white bg-white px-7 py-3 text-sm tracking-[0.16em] text-[#050505] uppercase transition-colors duration-200 hover:border-[#BFC0C2] hover:bg-[#BFC0C2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>BOOK YOUR DETAILING</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#services"
                className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap shrink-0 border border-white/35 bg-[#050505]/40 px-7 py-3 text-sm tracking-[0.16em] text-white uppercase backdrop-blur-xs transition-colors duration-200 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                EXPLORE OUR SERVICES
              </a>
            </div>
          </motion.div>

          {/* Right Brand Emblem Anchor */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="hidden flex-col items-end justify-end lg:col-span-3 lg:flex"
          >
            <div className="flex flex-col items-center border border-white/15 bg-[#050505]/70 p-6 backdrop-blur-sm">
              <BrandLogo sizeClass="h-28 w-28" className="border-white/30" />
              <p className="font-display mt-4 text-center text-xs tracking-[0.22em] text-[#BFC0C2]">
                {BRAND.tagline}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Bottom Editorial Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/15 pt-6 text-sm tracking-[0.12em] text-[#BFC0C2] sm:grid-cols-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 sm:border-b-0 sm:pb-0">
            <span className="text-white/60 uppercase">Service Format</span>
            <span className="text-white">Doorstep Mobile Studio</span>
          </div>
          <div className="flex items-center justify-between border-b border-white/10 pb-3 sm:border-b-0 sm:border-x sm:border-white/12 sm:px-6 sm:pb-0">
            <span className="text-white/60 uppercase">Region</span>
            <span className="text-white">{BRAND.location}</span>
          </div>
          <div className="flex items-center justify-between sm:pl-2">
            <span className="text-white/60 uppercase">Direct Line</span>
            <a
              href={BRAND.telHref}
              className="tabular-nums text-white transition-colors hover:text-[#BFC0C2]"
            >
              {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
