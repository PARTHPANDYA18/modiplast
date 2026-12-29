import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  FlaskConical,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { PageSEO } from '../../components/SEO/PageSEO';
import { COMPANY_INFO } from '../../data/company';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';

const QUALITY_PILLARS = [
  {
    icon: ClipboardCheck,
    title: 'Incoming Material Verification',
    points: [
      'Incoming polymers, PVC resins, and compounds are checked against internal acceptance parameters before production entry.',
      'Lot-level identification supports raw material traceability across extrusion, coating, and converting batches.',
    ],
  },
  {
    icon: Layers,
    title: 'In-Process Quality Control',
    points: [
      'Continuous monitoring during extrusion, coating, slitting, and rewinding stages helps maintain dimensional accuracy.',
      'Uniform density and consistent adhesive thickness are tracked to reduce batch-to-batch variation.',
    ],
  },
  {
    icon: FlaskConical,
    title: 'Inspection & Testing Procedures',
    points: [
      'Final lots undergo mechanical and electrical checks for tensile strength, elongation, dielectric breakdown, chemical resistance, and pressure thresholds.',
      'Only batches meeting internal and applicable BIS criteria advance to packaging and dispatch.',
    ],
  },
  {
    icon: FileCheck2,
    title: 'Quality Documentation & Consistency',
    points: [
      'Structured ISO 9001 QMS records support process repeatability, traceability, and continuous improvement.',
      'Consistent manufacturing standards help deliver dependable performance for OEM, EPC, and industrial buyers.',
    ],
  },
];

export default function QualityPage() {
  const certShowcaseRef = useGsapSectionReveal<HTMLElement>();
  const qmsRef = useGsapSectionReveal<HTMLElement>();
  const pillarsRef = useGsapSectionReveal<HTMLElement>();
  const certsRef = useGsapSectionReveal<HTMLElement>();
  const { quality } = COMPANY_INFO;

  return (
    <>
      <PageSEO
        title="Quality Standards"
        description="ISO 9001 Certified Quality Management System (QMS), Quality Assurance Plan (QAP), BIS IS 14643:1999, BIS IS 7809, LERC, CEIL, and ERDA approvals at ModiPlast Exim Pvt. Ltd."
        path="/quality-standerds"
      />

      {/* Page Header */}
      <section className="bg-[#1E2257] py-14 text-white sm:py-20">
        <div className="container-modiplast">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-white/70">
            <Link to="/" className="hover:text-white">
              HOME
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">QUALITY STANDARDS</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">QUALITY STANDARDS</h1>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#F12F38]" />
          <p className="mt-4 max-w-3xl text-base text-white/85 sm:text-lg">{quality.heading}</p>
        </div>
      </section>

      {/* Prominent Full-Color Certification Showcase Image (LERC, ERDA, CEIL, BIS, ISO 9001:2015) */}
      <section ref={certShowcaseRef} className="bg-[#f5f5f5] py-10 sm:py-14">
        <div className="container-modiplast">
          <div
            data-mask-reveal
            className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-white p-3 shadow-[0_12px_34px_rgba(1,16,28,0.08)] sm:p-5"
          >
            <img
              src="/assets/quality/quality-hero.png"
              alt="ModiPlast Quality Certifications — LERC, ERDA North Gurgaon, CEIL, BIS IS 14643:1999 (CM/L-7200290412), BIS IS 7809 Part 3 Section 1 (CM/L-7200072503), ISO 9001:2015 Certified Company"
              className="mx-auto w-full rounded-xl object-contain"
            />
          </div>
        </div>
      </section>

      {/* QMS & QAP Core Overview */}
      <section ref={qmsRef} className="section-pad bg-white">
        <div className="container-modiplast">
          <div className="mx-auto max-w-4xl">
            <span
              data-reveal
              className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]"
            >
              Zero-Leakage &amp; High-Voltage Safety
            </span>
            <h2 data-reveal className="mt-2 text-3xl font-bold text-[#1E2257] sm:text-4xl">
              {quality.heading}
            </h2>
            <div data-reveal className="mt-3 h-1 w-14 rounded-full bg-[#F12F38]" />
            {quality.intro.map((paragraph, i) => (
              <p key={i} data-reveal className="mt-5 text-base leading-relaxed text-[#4a4a4ab3]">
                {paragraph}
              </p>
            ))}
          </div>

          {/* 3-Stage QAP */}
          <div className="mt-14">
            <h3 data-reveal className="text-xl font-bold text-[#1E2257] sm:text-2xl">
              {quality.stagesTitle}
            </h3>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {quality.stages.map((stage) => (
                <div
                  key={stage.step}
                  data-reveal
                  className="group relative overflow-hidden rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#F12F38] hover:bg-white hover:shadow-[0_16px_36px_rgba(1,16,28,0.08)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-sm font-bold text-[#F12F38]">
                      STAGE {stage.step}
                    </span>
                    <FlaskConical className="h-5 w-5 text-[#1E2257]" />
                  </div>
                  <h4 className="mt-4 text-xl font-bold text-[#1E2257]">{stage.title}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#4a4a4ab3]">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expanded Quality Processes & Manufacturing Standards */}
      <section ref={pillarsRef} className="section-pad bg-[#f5f5f5]">
        <div className="container-modiplast">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]">
              Structured Controls
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#1E2257] sm:text-4xl">
              Manufacturing Standards &amp; Verification Process
            </h2>
            <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#F12F38]" />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {QUALITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  data-reveal
                  className="rounded-2xl border border-[#dcdedd] bg-white p-7 shadow-[0_2px_12px_rgba(1,16,28,0.04)] transition-all hover:border-[#F12F38]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F12F38]/10 text-[#F12F38]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#1E2257]">{pillar.title}</h3>
                  <ul className="mt-3 space-y-2.5">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-[#4a4a4ab3]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F12F38]" />
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications & Statutory Approvals */}
      <section ref={certsRef} className="section-pad bg-white">
        <div className="container-modiplast">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]">
              Verified Compliance
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#1E2257] sm:text-4xl">
              Certifications, BIS Licenses &amp; Statutory Approvals
            </h2>
            <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#F12F38]" />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {quality.certifications.map((cert) => (
              <div
                key={cert.label}
                data-reveal
                className="flex flex-col justify-between rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-6 transition-all hover:border-[#F12F38] hover:bg-white hover:shadow-[0_12px_28px_rgba(1,16,28,0.06)]"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F12F38]/10 text-[#F12F38]">
                    {cert.label.includes('Recognition') ? (
                      <Award className="h-5 w-5" />
                    ) : (
                      <ShieldCheck className="h-5 w-5" />
                    )}
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#1E2257]">{cert.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a4a4ab3]">{cert.detail}</p>
                </div>
                <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#1E2257]">
                  <CheckCircle2 className="h-4 w-4 text-[#F12F38]" />
                  <span>Verified Standard</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2" data-mask-reveal>
            <div className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-3">
              <img
                src="/assets/awards/bis-award-1.png"
                alt="BIS All India 1st License & Award"
                loading="lazy"
                className="w-full rounded-xl object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-3">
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
