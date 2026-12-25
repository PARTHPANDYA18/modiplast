import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';
import { COMPANY_INFO } from '../../data/company';

export function Footer() {
  return (
    <footer className="bg-[#01101c] text-white">
      <div className="container-modiplast py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Tagline */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <img
                src="/assets/logo/modiplast-logo.png"
                alt="ModiPlast Exim Pvt. Ltd."
                className="h-11 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="mt-4 max-w-sm text-base font-medium text-white/90">
              {COMPANY_INFO.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <img
                src="/assets/logo/footer-badge.png"
                alt="ModiPlast Mark"
                className="h-12 w-auto object-contain"
                loading="lazy"
              />
              <img
                src="/assets/logo/make-in-india-badge.png"
                alt="Make in India"
                className="h-12 w-auto object-contain"
                loading="lazy"
              />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
              Navigation
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm font-medium text-white/80 transition-colors hover:text-[#4277fc]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Unit 1 & Unit 2 */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
              Manufacturing Units
            </h3>
            <div className="mt-4 space-y-5 text-sm text-white/75">
              <div>
                <p className="flex items-center gap-1.5 font-semibold text-white">
                  <MapPin className="h-4 w-4 text-[#4277fc]" />
                  Unit-1 (Naroda)
                </p>
                <p className="mt-1 leading-relaxed">
                  F-11, Phase 2 (Lane-4), Naroda GIDC Estate, Opp. Modern Bakery, Naroda,
                  Ahmedabad - 382330, Gujarat, India.
                </p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 font-semibold text-white">
                  <MapPin className="h-4 w-4 text-[#4277fc]" />
                  Unit-2 (Odhav)
                </p>
                <p className="mt-1 leading-relaxed">
                  B-330, Road No. 39, Nr. Minal Hotel, Opp. New Water Tank, Chotalala Ni Chali
                  Cross Road, Odhav, Ahmedabad - 382415, Gujarat, India.
                </p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
              Contact
            </h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/80">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-[#4277fc]"
              >
                <Phone className="h-4 w-4 text-[#4277fc]" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="inline-flex items-center gap-2.5 transition-colors hover:text-[#4277fc]"
              >
                <Mail className="h-4 w-4 text-[#4277fc]" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <p className="pt-2 text-xs text-white/55">{COMPANY_INFO.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ModiPlast Exim Pvt. Ltd. All rights reserved.</p>
          <p className="font-mono-tech">ISO 9001 Certified · BIS Compliant Manufacturing</p>
        </div>
      </div>
    </footer>
  );
}
