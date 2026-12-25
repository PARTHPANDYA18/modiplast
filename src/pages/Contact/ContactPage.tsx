import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PageSEO } from '../../components/SEO/PageSEO';
import { InquiryForm } from '../../components/InquiryForm/InquiryForm';
import { COMPANY_INFO } from '../../data/company';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get('product') || '';
  const contactRef = useGsapSectionReveal<HTMLElement>();

  return (
    <>
      <PageSEO
        title="Contact Us"
        description="Contact ModiPlast Exim Pvt. Ltd. at Unit-1 Naroda GIDC or Unit-2 Odhav GIDC in Ahmedabad, Gujarat. Call +91 9924982498 or email sales@modiplast.in."
        path="/contact"
      />

      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#01101c] py-16 text-white sm:py-24">
        <img
          src="/assets/hero/about-contact-hero.png"
          alt="Contact ModiPlast Exim Pvt. Ltd."
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#01101c] via-[#01101c]/85 to-[#01101c]/50" />
        <div className="container-modiplast relative z-10">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-white/65">
            <Link to="/" className="hover:text-white">HOME</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">CONTACT</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">Contact Us</h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Reach our manufacturing units in Naroda &amp; Odhav, Ahmedabad for bulk industrial tape
            inquiries, OEM supply, and technical specifications.
          </p>
        </div>
      </section>

      {/* Contact Details + Inquiry Form */}
      <section ref={contactRef} className="section-pad bg-[#f5f5f5]">
        <div className="container-modiplast">
          {/* Quick Contact Strip */}
          <div data-reveal className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            <a
              href={COMPANY_INFO.phoneHref}
              className="flex items-center gap-4 rounded-2xl border border-[#dcdedd] bg-white p-5 transition-all hover:border-[#2762f5]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2762f5]/10 text-[#2762f5]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8f8f8f]">Phone</p>
                <p className="mt-0.5 text-base font-bold text-[#01101c]">{COMPANY_INFO.phoneDisplay}</p>
              </div>
            </a>

            <a
              href={COMPANY_INFO.emailHref}
              className="flex items-center gap-4 rounded-2xl border border-[#dcdedd] bg-white p-5 transition-all hover:border-[#2762f5]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2762f5]/10 text-[#2762f5]">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8f8f8f]">Email</p>
                <p className="mt-0.5 text-base font-bold text-[#01101c]">{COMPANY_INFO.email}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-[#dcdedd] bg-white p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#2762f5]/10 text-[#2762f5]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8f8f8f]">Business Hours</p>
                <p className="mt-0.5 text-base font-bold text-[#01101c]">{COMPANY_INFO.hours}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Inquiry Form */}
            <div className="lg:col-span-7" data-reveal>
              <InquiryForm initialProduct={initialProduct} />
            </div>

            {/* Both Units */}
            <div className="space-y-6 lg:col-span-5" data-reveal>
              {COMPANY_INFO.units.map((unit) => (
                <div
                  key={unit.id}
                  className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-white shadow-[0_2px_12px_rgba(1,16,28,0.05)]"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#2762f5]">
                          {unit.shortLabel}
                        </span>
                        <h2 className="mt-1 text-xl font-bold text-[#01101c]">{unit.companyName}</h2>
                      </div>
                      <MapPin className="h-5 w-5 shrink-0 text-[#2762f5]" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#4a4a4ab3]">{unit.fullAddress}</p>
                    <a
                      href={unit.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2762f5] hover:text-[#1470a8]"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <div className="h-52 w-full border-t border-[#dcdedd] bg-[#f5f5f5]">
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
        </div>
      </section>
    </>
  );
}
