import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND, SERVICES } from '../data/detailingData';
import { BrandLogo } from './BrandLogo';

const QUICK_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Why Turbowash', href: '#excellence' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About Us', href: '#about' },
  { label: 'Book Appointment', href: '#booking' },
  { label: 'Location', href: '#location' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] pt-16 pb-12 text-white sm:pt-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-white/12 pb-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-4">
              <BrandLogo sizeClass="h-16 w-16" />
              <div>
                <p className="font-display text-xl font-medium tracking-[0.16em] text-white">
                  {BRAND.name}
                </p>
                <p className="mt-1 text-xs tracking-[0.18em] text-[#BFC0C2] uppercase">
                  {BRAND.location}
                </p>
              </div>
            </a>
            <p className="font-display mt-6 max-w-xs text-lg tracking-[0.08em] text-[#E5E5E5]">
              {BRAND.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs tracking-[0.24em] text-[#BFC0C2] uppercase">Quick Links</h3>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#E5E5E5] transition-colors hover:text-white hover:underline hover:underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs tracking-[0.24em] text-[#BFC0C2] uppercase">Services</h3>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[#BFC0C2] transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="lg:col-span-3">
            <h3 className="text-xs tracking-[0.24em] text-[#BFC0C2] uppercase">Contact</h3>
            <ul className="mt-5 space-y-4 text-[15px] text-[#E5E5E5]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#BFC0C2]" aria-hidden="true" />
                <span>{BRAND.location} (Mobile Doorstep Service)</span>
              </li>
              <li>
                <a
                  href={BRAND.telHref}
                  className="inline-flex items-center gap-3 tabular-nums transition-colors hover:text-[#BFC0C2]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#BFC0C2]" aria-hidden="true" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition-colors hover:text-[#BFC0C2]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#BFC0C2]" aria-hidden="true" />
                  <span>WhatsApp Booking</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition-colors hover:text-[#BFC0C2]"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-[#BFC0C2]" aria-hidden="true" />
                  <span>{BRAND.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col justify-between gap-4 pt-8 text-xs tracking-[0.16em] text-[#BFC0C2] sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © {year} {BRAND.name}. All rights reserved.
          </p>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
