import { Link } from 'react-router-dom';
import { Award, CheckCircle2, ChevronRight, FlaskConical, ShieldCheck } from 'lucide-react';
import { PageSEO } from '../../components/SEO/PageSEO';
import { COMPANY_INFO } from '../../data/company';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';

export default function QualityPage() {
  const qmsRef = useGsapSectionReveal<HTMLElement>();
  const certsRef = useGsapSectionReveal<HTMLElement>();
  const { quality } = COMPANY_INFO;

  return (
    <>
      <PageSEO
        title="Quality Standards"
        description="ISO 9001 Certified Quality Management System (QMS), Quality Assurance Plan (QAP), BIS IS 14643:1999, BIS IS 7809, LERC, CEIL, and ERDA approvals at ModiPlast Exim Pvt. Ltd."
        path="/quality-standerds"
      />

      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#01101c] py-16 text-white sm:py-24">
        <img
          src="/assets/quality/quality-hero.png"
          alt="ModiPlast Quality Standards"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#01101c] via-[#01101c]/85 to-[#01101c]/50" />
        <div className="container-modiplast relative z-10">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-white/65">
            <Link to="/" className="hover:text-white">HOME</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">QUALITY STANDARDS</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">QUALITY STANDARDS</h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            {quality.heading}
          </p>
        </div>
      </section>

      {/* QMS & QAP */}
      <section ref={qmsRef} className="section-pad bg-white">
        <div className="container-modiplast">
          <div className="mx-auto max-w-4xl">
            <span data-reveal className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#2762f5]">
              Zero-Leakage &amp; High-Voltage Safety
            </span>
            <h2 data-reveal className="mt-2 text-3xl font-bold text-[#01101c] sm:text-4xl">
              {quality.heading}
            </h2>
            {quality.intro.map((paragraph, i) => (
              <p key={i} data-reveal className="mt-5 text-base leading-relaxed text-[#4a4a4ab3]">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-14">
            <h3 data-reveal className="text-xl font-bold text-[#01101c] sm:text-2xl">
              {quality.stagesTitle}
            </h3>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {quality.stages.map((stage) => (
                <div
                  key={stage.step}
                  data-reveal
                  className="group relative overflow-hidden rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#2762f5] hover:bg-white hover:shadow-[0_16px_36px_rgba(1,16,28,0.08)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-sm font-bold text-[#2762f5]">
                      STAGE {stage.step}
                    </span>
                    <FlaskConical className="h-5 w-5 text-[#1470a8]" />
                  </div>
                  <h4 className="mt-4 text-xl font-bold text-[#01101c]">{stage.title}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#4a4a4ab3]">{stage.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Statutory Approvals */}
      <section ref={certsRef} className="section-pad bg-[#f5f5f5]">
        <div className="container-modiplast">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#2762f5]">
              Verified Compliance
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#01101c] sm:text-4xl">
              Certifications, BIS Licenses &amp; Statutory Approvals
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {quality.certifications.map((cert) => (
              <div
                key={cert.label}
                data-reveal
                className="flex flex-col justify-between rounded-2xl border border-[#dcdedd] bg-white p-6 shadow-[0_2px_12px_rgba(1,16,28,0.04)] transition-all hover:border-[#2762f5]"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#2762f5]/10 text-[#2762f5]">
                    {cert.label.includes('Recognition') ? (
                      <Award className="h-5 w-5" />
                    ) : (
                      <ShieldCheck className="h-5 w-5" />
                    )}
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#01101c]">{cert.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a4a4ab3]">{cert.detail}</p>
                </div>
                <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#1470a8]">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Active &amp; Verified</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2" data-mask-reveal>
            <div className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-white p-3">
              <img
                src="/assets/awards/bis-award-1.png"
                alt="BIS All India 1st License & Award"
                loading="lazy"
                className="w-full rounded-xl object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-white p-3">
              <img
                src="/assets/awards/bis-award-2.png"
                alt="BIS Compliance & Recognition"
                loading="lazy"
                className="w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
