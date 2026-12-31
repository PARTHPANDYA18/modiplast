import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { COMPANY_INFO } from '../../data/company';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';

export function Footer() {
  const footerRef = useGsapSectionReveal<HTMLElement>();

  return (
    <footer
      ref={footerRef}
      className="bg-[#2b2266] text-white"
    >
      <div className="container-modiplast py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Company Name, Tagline & Badges (logo removed per request) */}
          <div className="lg:col-span-3" data-reveal>
            <Link to="/" className="inline-block">
              <span className="font-heading text-2xl font-extrabold tracking-tight text-white">
                ModiPlast
              </span>
              <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                Exim Pvt. Ltd.
              </span>
            </Link>
            <div className="mt-3 h-1 w-12 rounded-full bg-[#F12F38]" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/90 sm:text-base">
              {COMPANY_INFO.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <img
                src="/assets/logo/footer-badge.png"
                alt="Make in India"
                className="h-10 w-auto object-contain opacity-90"
                loading="lazy"
              />
              <img
                src="/assets/logo/make-in-india-badge.png"
                alt="ISO Certified, BIS IS 14643:1999, Premium Quality"
                className="h-10 w-auto object-contain opacity-90"
                loading="lazy"
              />
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2" data-reveal>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              Navigation
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm font-medium text-white/85 transition-colors hover:text-[#F12F38]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Manufacturing Units */}
          <div className="lg:col-span-4" data-reveal>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              Manufacturing Units
            </h3>
            <div className="mt-4 space-y-5 text-sm text-white/80">
              <div>
                <p className="flex items-center gap-1.5 font-semibold text-white">
                  <MapPin className="h-4 w-4 shrink-0 text-[#F12F38]" />
                  <span>UNIT 1</span>
                </p>
                <p className="mt-1 leading-relaxed">
                  ModiPlast Exim Pvt. Ltd., F-11, Phase 2 (Lane-4), Naroda GIDC Estate, Opp. Modern
                  Bakery, Naroda, Ahmedabad - 382330, Gujarat, India.
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 font-semibold text-white">
                  <MapPin className="h-4 w-4 shrink-0 text-[#F12F38]" />
                  <span>UNIT 2</span>
                </p>
                <p className="mt-1 leading-relaxed">
                  ModiPlast Exim Pvt. Ltd., B-330, Road No. 39, Near Minal Hotel, Opp. New Water Tank,
                  Chotalalni Chali Cross Road, Odhav, Ahmedabad - 382415, Gujarat, India.
                </p>
              </div>
            </div>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3" data-reveal>
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
              Contact
            </h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/85">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F12F38]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#F12F38]" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F12F38]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#F12F38]" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <p className="pt-2 text-xs text-white/65">{COMPANY_INFO.hours}</p>
            </div>
          </div>
        </div>

        {/* Copyright left & Powered by Techinite right */}
        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-xs text-white/80 sm:flex-row sm:text-sm">
          <p className="tracking-wide uppercase">ALL RIGHTS RESERVED TO MODIPLAST EXIM PVT. LTD.</p>
          <p className="text-white/75">
            Powered by{' '}
            <a
              href="https://www.techinite.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold uppercase tracking-wide text-white/90 transition-colors hover:text-[#F12F38]"
            >
              TECHINITE
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
