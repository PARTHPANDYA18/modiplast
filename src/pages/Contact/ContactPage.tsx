import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PageSEO } from '../../components/SEO/PageSEO';
import { COMPANY_INFO } from '../../data/company';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const selectedProduct = searchParams.get('product') || '';
  const contactRef = useGsapSectionReveal<HTMLElement>();

  const mailtoSubject = selectedProduct
    ? `Business Inquiry: ${selectedProduct}`
    : 'Business Inquiry — ModiPlast Exim Pvt. Ltd.';
  const mailtoHref = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(mailtoSubject)}`;

  return (
    <>
      <PageSEO
        title="Contact Us"
        description="Contact ModiPlast Exim Pvt. Ltd. at Unit-1 Naroda GIDC or Unit-2 Odhav GIDC in Ahmedabad, Gujarat. Call +91 9924982498 or email sales@modiplast.in."
        path="/contact"
      />

      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#1E2257] py-16 text-white sm:py-24">
        <img
          src="/assets/hero/about-contact-hero.png"
          alt="Contact ModiPlast Exim Pvt. Ltd."
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E2257]/92 via-[#1E2257]/82 to-[#01101c]/55" />
        <div className="container-modiplast relative z-10">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-white/70">
            <Link to="/" className="hover:text-white">
              HOME
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">CONTACT</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Contact Us</h1>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#F12F38]" />
          <p className="mt-4 max-w-2xl text-base text-white/85 sm:text-lg">
            Reach ModiPlast Exim Pvt. Ltd. directly at our Naroda &amp; Odhav manufacturing units in
            Ahmedabad, Gujarat.
          </p>
        </div>
      </section>

      {/* Clean, Straightforward Contact Layout */}
      <section ref={contactRef} className="section-pad bg-[#f5f5f5]">
        <div className="container-modiplast">
          {/* Quick Direct Contact Cards */}
          <div data-reveal className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <a
              href={COMPANY_INFO.phoneHref}
              className="flex items-center gap-4 rounded-2xl border border-[#dcdedd] bg-white p-6 shadow-[0_2px_12px_rgba(1,16,28,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#F12F38]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F12F38]/10 text-[#F12F38]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8f8f8f]">
                  Call Us
                </p>
                <p className="mt-0.5 text-lg font-bold text-[#1E2257]">
                  {COMPANY_INFO.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={mailtoHref}
              className="flex items-center gap-4 rounded-2xl border border-[#dcdedd] bg-white p-6 shadow-[0_2px_12px_rgba(1,16,28,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#F12F38]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F12F38]/10 text-[#F12F38]">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8f8f8f]">
                  Email Sales
                </p>
                <p className="mt-0.5 text-lg font-bold text-[#1E2257]">{COMPANY_INFO.email}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-[#dcdedd] bg-white p-6 shadow-[0_2px_12px_rgba(1,16,28,0.04)]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1E2257]/10 text-[#1E2257]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8f8f8f]">
                  Business Hours
                </p>
                <p className="mt-0.5 text-base font-bold text-[#1E2257]">{COMPANY_INFO.hours}</p>
              </div>
            </div>
          </div>

          {/* Direct Inquiry Banner (replaces unwanted multi-field chart/form) */}
          <div
            data-reveal
            id="inquiry"
            className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#dcdedd] bg-white p-6 shadow-[0_2px_12px_rgba(1,16,28,0.04)] sm:flex-row sm:items-center sm:p-8"
          >
            <div>
              <h2 className="text-xl font-bold text-[#1E2257] sm:text-2xl">
                {selectedProduct ? `Inquiry: ${selectedProduct}` : COMPANY_INFO.name}
              </h2>
              <p className="mt-1.5 text-sm text-[#4a4a4ab3]">
                For bulk orders, OEM partnerships, or product specifications, contact our sales team
                directly by phone or email.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[#F12F38] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d42029]"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-lg border border-[#1E2257] px-5 py-3 text-sm font-semibold text-[#1E2257] transition-colors hover:bg-[#1E2257] hover:text-white"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          {/* Manufacturing Units Side-by-Side with Maps */}
          <div data-reveal className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {COMPANY_INFO.units.map((unit) => (
              <div
                key={unit.id}
                className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-white shadow-[0_2px_12px_rgba(1,16,28,0.05)]"
              >
                <div className="p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#F12F38]">
                        {unit.shortLabel}
                      </span>
                      <h3 className="mt-1 text-xl font-bold text-[#1E2257]">{unit.companyName}</h3>
                    </div>
                    <MapPin className="h-5 w-5 shrink-0 text-[#F12F38]" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#4a4a4ab3]">{unit.fullAddress}</p>
                  <a
                    href={unit.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F12F38] hover:text-[#1E2257]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <div className="h-64 w-full border-t border-[#dcdedd] bg-[#f5f5f5]">
                  <iframe
                    title={unit.name}
                    src={unit.mapEmbedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
