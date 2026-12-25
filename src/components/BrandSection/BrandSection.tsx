import { COMPANY_INFO } from '../../data/company';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';

export function BrandSection() {
  const sectionRef = useGsapSectionReveal<HTMLElement>();

  return (
    <section ref={sectionRef} className="section-pad bg-[#f5f5f5]">
      <div className="container-modiplast">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#2762f5]">
            Trusted Industrial Identity
          </span>
          <h2 className="mt-2 text-3xl font-bold text-[#01101c] sm:text-4xl">Our Brands</h2>
          <p className="mt-3 text-sm text-[#4a4a4ab3] sm:text-base">
            Marketed under our premium &ldquo;Rio&rdquo; and &ldquo;Elite&rdquo; brands across electrical,
            packaging, logistics, and heavy infrastructure sectors.
          </p>
        </div>

        {/* Original Brand Logos */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mx-auto lg:max-w-3xl" data-reveal>
          <div className="flex items-center justify-center rounded-2xl border border-[#dcdedd] bg-white p-8 shadow-[0_2px_12px_rgba(1,16,28,0.04)] transition-all duration-300 hover:border-[#2762f5] hover:shadow-[0_12px_30px_rgba(1,16,28,0.08)]">
            <img
              src="/assets/brands/brand-1.png"
              alt="Rio Brand Logo"
              loading="lazy"
              className="h-24 w-auto object-contain sm:h-28"
            />
          </div>
          <div className="flex items-center justify-center rounded-2xl border border-[#dcdedd] bg-white p-8 shadow-[0_2px_12px_rgba(1,16,28,0.04)] transition-all duration-300 hover:border-[#2762f5] hover:shadow-[0_12px_30px_rgba(1,16,28,0.08)]">
            <img
              src="/assets/brands/brand-2.png"
              alt="Elite Brand Logo"
              loading="lazy"
              className="h-24 w-auto object-contain sm:h-28"
            />
          </div>
        </div>

        {/* Empanelled Clients Strip */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-[#dcdedd] bg-white py-5" data-reveal>
          <div className="animate-marquee items-center gap-12 px-6">
            {[...COMPANY_INFO.empanelledClients, ...COMPANY_INFO.empanelledClients].map((client, i) => (
              <span
                key={`${client}-${i}`}
                className="font-mono-tech whitespace-nowrap text-sm font-semibold tracking-wider text-[#01101c]/75"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
