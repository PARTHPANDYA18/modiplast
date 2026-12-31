import { Link } from 'react-router-dom';
import { Award, ChevronRight, Factory, ShieldCheck } from 'lucide-react';
import { PageSEO } from '../../components/SEO/PageSEO';
import { COMPANY_INFO } from '../../data/company';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';
import { BrandSection } from '../../components/BrandSection/BrandSection';

export default function AboutPage() {
  const profileRef = useGsapSectionReveal<HTMLElement>();
  const machineryRef = useGsapSectionReveal<HTMLElement>();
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
      <section className="relative overflow-hidden bg-[#1E2257] py-16 text-white sm:py-24">
        <img
          src="/assets/hero/about-contact-hero.png"
          alt="ModiPlast Exim Pvt. Ltd. About Us"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E2257]/80 via-[#1E2257]/45 to-[#1E2257]/15" />
        <div className="container-modiplast relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs font-medium text-white/90 drop-shadow-[0_1px_6px_rgba(1,16,28,0.65)]"
          >
            <Link to="/" className="hover:text-white">HOME</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">ABOUT US</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(1,16,28,0.65)] sm:text-5xl">
            About ModiPlast Exim Pvt. Ltd.
          </h1>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#F12F38] shadow-sm" />
          <p className="mt-4 max-w-2xl text-base font-medium text-white/95 drop-shadow-[0_1px_8px_rgba(1,16,28,0.65)] sm:text-lg">
            {COMPANY_INFO.locationTag} — {COMPANY_INFO.tagline}
          </p>
        </div>
      </section>

      {/* Company Profile + India's #1 PTFE Thread Seal Tape Manufacturer Showcase */}
      <section ref={profileRef} className="section-pad bg-white">
        <div className="container-modiplast">
          {/* Full-width prominent India's #1 BIS Approved PTFE Banner */}
          <div
            data-mask-reveal
            className="mb-12 overflow-hidden rounded-2xl border border-[#dcdedd] bg-[#2b2266] shadow-[0_14px_38px_rgba(30,34,87,0.16)]"
          >
            <img
              src="/assets/company/about-banner.png"
              alt="India's #1 BIS Approved PTFE Thread Seal Tape Manufacturer — ModiPlast Exim Pvt. Ltd."
              className="w-full object-cover"
            />
          </div>

          <div className="mx-auto max-w-4xl">
            <span
              data-reveal
              className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]"
            >
              Company Profile
            </span>
            <h2 data-reveal className="mt-2 text-3xl font-bold text-[#1E2257] sm:text-4xl">
              India&rsquo;s Trusted Industrial Tape Manufacturing Partner
            </h2>
            <div data-reveal className="mt-3 h-1 w-14 rounded-full bg-[#F12F38]" />
            <p data-reveal className="mt-6 text-base leading-relaxed text-[#4a4a4ab3]">
              {COMPANY_INFO.aboutSummary}
            </p>
            {COMPANY_INFO.aboutExtended.map((para, idx) => (
              <p key={idx} data-reveal className="mt-4 text-base leading-relaxed text-[#4a4a4ab3]">
                {para}
              </p>
            ))}
          </div>

          {/* Capabilities & Industry Applications */}
          <div data-reveal className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-6 transition-colors hover:border-[#F12F38]">
              <Factory className="h-7 w-7 text-[#F12F38]" />
              <h3 className="mt-4 text-lg font-bold text-[#1E2257]">High-Tonnage Manufacturing</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4a4a4ab3]">
                Two dedicated Ahmedabad units (Naroda GIDC &amp; Odhav GIDC) engineered for PTFE Thread Seal,
                PVC Insulation, Cushion Compound Rubber, Bitumen, Butyl, and Fiberglass Mesh tapes.
              </p>
            </div>
            <div className="rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-6 transition-colors hover:border-[#F12F38]">
              <ShieldCheck className="h-7 w-7 text-[#F12F38]" />
              <h3 className="mt-4 text-lg font-bold text-[#1E2257]">Statutory &amp; BIS Compliance</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4a4a4ab3]">
                ISO 9001 certified facility complying with BIS IS 14643:1999 (CM/L-7200290412) and BIS IS 7809
                Part 3 Section 1 (CM/L-7200072503), with approvals from LERC and CEIL.
              </p>
            </div>
            <div className="rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-6 transition-colors hover:border-[#F12F38]">
              <Award className="h-7 w-7 text-[#F12F38]" />
              <h3 className="mt-4 text-lg font-bold text-[#1E2257]">Empanelled Energy Vendor</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4a4a4ab3]">
                Trusted supplier for BPCL, IOCL, HPCL, Adani Gas, Gujarat Gas, BHEL, and NMDC across electrical,
                packaging, logistics, and heavy infrastructure sectors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Large Full-Width Factory & Machinery Showcase */}
      <section ref={machineryRef} className="section-pad bg-[#f5f5f5]">
        <div className="container-modiplast">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]">
              Infrastructure &amp; Production
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#1E2257] sm:text-4xl">
              Manufacturing Facility &amp; Machinery
            </h2>
            <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#F12F38]" />
          </div>

          <div
            data-mask-reveal
            className="mt-10 overflow-hidden rounded-2xl border border-[#dcdedd] bg-white p-2 shadow-[0_12px_32px_rgba(1,16,28,0.08)] sm:p-3"
          >
            <img
              src="/assets/company/client-logos-strip.png"
              alt="ModiPlast industrial tape production lines, winding machinery, and quality operations"
              loading="lazy"
              className="w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* Recognition & Achievements */}
      <section ref={awardsRef} className="section-pad bg-white">
        <div className="container-modiplast">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]">
              Achievements &amp; Empanelment
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#1E2257] sm:text-4xl">
              National Recognition &amp; Honors
            </h2>
            <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#F12F38]" />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2" data-mask-reveal>
            <div className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-3">
              <img
                src="/assets/awards/bis-award-1.png"
                alt="BIS 1st Position Award"
                loading="lazy"
                className="w-full rounded-xl object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-3">
              <img
                src="/assets/awards/bis-award-2.png"
                alt="MSME & BIS Recognition"
                loading="lazy"
                className="w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Government & Industry Engagement */}
      <section ref={eventsRef} className="section-pad bg-[#f5f5f5]">
        <div className="container-modiplast">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]">
              Compliance &amp; Participation
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#1E2257] sm:text-4xl">
              Government &amp; Industry Engagement
            </h2>
            <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#F12F38]" />
            <p className="mt-4 text-sm leading-relaxed text-[#4a4a4ab3] sm:text-base">
              Active participation across statutory quality forums, regional government platforms,
              and industry recognition programmes.
            </p>
          </div>

          {/* Subsection 1: Government & Institutional Associations */}
          <div className="mt-12">
            <div className="mb-6 flex items-center gap-3" data-reveal>
              <span className="h-6 w-1 rounded-full bg-[#F12F38]" aria-hidden="true" />
              <h3 className="text-xl font-bold text-[#1E2257] sm:text-2xl">
                Government &amp; Institutional Associations
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {COMPANY_INFO.governmentAssociations.map((item) => (
                <article
                  key={item.title}
                  data-reveal
                  className="group overflow-hidden rounded-2xl border border-[#dcdedd] bg-white shadow-[0_2px_12px_rgba(1,16,28,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F12F38] hover:shadow-[0_14px_32px_rgba(1,16,28,0.09)]"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#f8f9fb]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F12F38]">
                      {item.subtitle}
                    </span>
                    <h4 className="mt-1.5 text-lg font-bold text-[#1E2257]">{item.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#4a4a4ab3]">{item.caption}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Subsection 2: Industry Exhibitions & Events */}
          <div className="mt-14">
            <div className="mb-6 flex items-center gap-3" data-reveal>
              <span className="h-6 w-1 rounded-full bg-[#1E2257]" aria-hidden="true" />
              <h3 className="text-xl font-bold text-[#1E2257] sm:text-2xl">
                Industry Exhibitions &amp; Events
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {COMPANY_INFO.industryEvents.map((item) => (
                <article
                  key={item.title}
                  data-reveal
                  className="group overflow-hidden rounded-2xl border border-[#dcdedd] bg-white shadow-[0_2px_12px_rgba(1,16,28,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F12F38] hover:shadow-[0_14px_32px_rgba(1,16,28,0.09)]"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#f8f9fb]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F12F38]">
                      {item.subtitle}
                    </span>
                    <h4 className="mt-1.5 text-lg font-bold text-[#1E2257]">{item.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#4a4a4ab3]">{item.caption}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BrandSection />
    </>
  );
}
