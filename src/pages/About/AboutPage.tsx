import { Link } from 'react-router-dom';
import { Award, ChevronRight, Factory, ShieldCheck } from 'lucide-react';
import { PageSEO } from '../../components/SEO/PageSEO';
import { COMPANY_INFO } from '../../data/company';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';
import { BrandSection } from '../../components/BrandSection/BrandSection';

export default function AboutPage() {
  const profileRef = useGsapSectionReveal<HTMLElement>();
  const awardsRef = useGsapSectionReveal<HTMLElement>();
  const eventsRef = useGsapSectionReveal<HTMLElement>();

  return (
    <>
      <PageSEO
        title="About Us"
        description={COMPANY_INFO.aboutSummary}
        path="/about-us"
      />

      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#01101c] py-16 text-white sm:py-24">
        <img
          src="/assets/hero/about-contact-hero.png"
          alt="ModiPlast Exim Pvt. Ltd. About Us"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#01101c] via-[#01101c]/85 to-[#01101c]/50" />
        <div className="container-modiplast relative z-10">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-white/65">
            <Link to="/" className="hover:text-white">HOME</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">ABOUT US</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            About ModiPlast Exim Pvt. Ltd.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            {COMPANY_INFO.locationTag} — {COMPANY_INFO.tagline}
          </p>
        </div>
      </section>

      {/* Company Profile & Manufacturing Capabilities */}
      <section ref={profileRef} className="section-pad bg-white">
        <div className="container-modiplast">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <span data-reveal className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#2762f5]">
                Company Profile
              </span>
              <h2 data-reveal className="mt-2 text-3xl font-bold text-[#01101c] sm:text-4xl">
                India&rsquo;s Trusted Industrial Tape Manufacturing Partner
              </h2>
              <p data-reveal className="mt-5 text-base leading-relaxed text-[#4a4a4ab3]">
                {COMPANY_INFO.aboutSummary}
              </p>
              {COMPANY_INFO.aboutExtended.map((para, idx) => (
                <p key={idx} data-reveal className="mt-4 text-base leading-relaxed text-[#4a4a4ab3]">
                  {para}
                </p>
              ))}
            </div>

            <div className="space-y-6 lg:col-span-6">
              <div data-mask-reveal className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-2">
                <img
                  src="/assets/company/manufacturing-facility.webp"
                  alt="ModiPlast Manufacturing Facility"
                  className="aspect-[3/2] w-full rounded-xl object-cover"
                />
              </div>
              <div data-mask-reveal className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-2">
                <img
                  src="/assets/company/about-banner.png"
                  alt="ModiPlast Industrial Tape Production"
                  loading="lazy"
                  className="w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>

          {/* Capabilities & Industry Applications */}
          <div data-reveal className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-6">
              <Factory className="h-7 w-7 text-[#2762f5]" />
              <h3 className="mt-4 text-lg font-bold text-[#01101c]">High-Tonnage Manufacturing</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4a4a4ab3]">
                Two dedicated Ahmedabad units (Naroda GIDC &amp; Odhav GIDC) engineered for PTFE Thread Seal,
                PVC Insulation, Cushion Compound Rubber, Bitumen, Butyl, and Fiberglass Mesh tapes.
              </p>
            </div>
            <div className="rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-6">
              <ShieldCheck className="h-7 w-7 text-[#2762f5]" />
              <h3 className="mt-4 text-lg font-bold text-[#01101c]">Statutory &amp; BIS Compliance</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4a4a4ab3]">
                ISO 9001 certified facility complying with BIS IS 14643:1999 (CM/L-7200290412) and BIS IS 7809
                Part 3 Section 1 (CM/L-7200072503), with approvals from LERC and CEIL.
              </p>
            </div>
            <div className="rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-6">
              <Award className="h-7 w-7 text-[#2762f5]" />
              <h3 className="mt-4 text-lg font-bold text-[#01101c]">Empanelled Energy Vendor</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4a4a4ab3]">
                Trusted supplier for BPCL, IOCL, HPCL, Adani Gas, Gujarat Gas, BHEL, and NMDC across electrical,
                packaging, logistics, and heavy infrastructure sectors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recognition & Certifications Visuals */}
      <section ref={awardsRef} className="section-pad bg-[#f5f5f5]">
        <div className="container-modiplast">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#2762f5]">
              Achievements &amp; Empanelment
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#01101c] sm:text-4xl">
              National Recognition &amp; Key Clients
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2" data-mask-reveal>
            <div className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-white p-3">
              <img
                src="/assets/awards/bis-award-1.png"
                alt="BIS 1st Position Award"
                loading="lazy"
                className="w-full rounded-xl object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-white p-3">
              <img
                src="/assets/awards/bis-award-2.png"
                alt="MSME & BIS Recognition"
                loading="lazy"
                className="w-full rounded-xl object-cover"
              />
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#dcdedd] bg-white p-6" data-reveal>
            <img
              src="/assets/company/client-logos-strip.png"
              alt="Empanelled National Energy & Industrial Clients"
              loading="lazy"
              className="mx-auto max-h-36 w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* Government Platforms & Events */}
      <section ref={eventsRef} className="section-pad bg-white">
        <div className="container-modiplast">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#2762f5]">
              Engagement &amp; Compliance
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#01101c] sm:text-4xl">
              Government Platforms &amp; Industry Events
            </h2>
            <p className="mt-3 text-sm text-[#4a4a4ab3] sm:text-base">
              Engagement with government platforms, reinforcing our commitment to quality and compliance.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_INFO.events.map((ev, idx) => (
              <div
                key={`${ev.title}-${idx}`}
                data-reveal
                className="group overflow-hidden rounded-2xl border border-[#dcdedd] bg-white shadow-[0_2px_12px_rgba(1,16,28,0.04)] transition-all hover:border-[#2762f5]"
              >
                <div className="aspect-[16/11] overflow-hidden bg-[#f5f5f5]">
                  <img
                    src={ev.image}
                    alt={ev.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold text-[#01101c]">{ev.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4a4a4ab3]">{ev.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BrandSection />
    </>
  );
}
