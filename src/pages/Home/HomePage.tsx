import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageSEO } from '../../components/SEO/PageSEO';
import { HomeHero } from '../../components/Hero/HomeHero';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { NetworkSection } from '../../components/Network/NetworkSection';
import { StatisticsSection } from '../../components/Statistics/StatisticsSection';
import { BrandSection } from '../../components/BrandSection/BrandSection';
import { MagneticButton } from '../../components/Animation/MagneticButton';
import { PRODUCTS } from '../../data/products';
import { COMPANY_INFO } from '../../data/company';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';

export default function HomePage() {
  const productsRef = useGsapSectionReveal<HTMLElement>();
  const welcomeRef = useGsapSectionReveal<HTMLElement>();
  const whyRef = useGsapSectionReveal<HTMLElement>();

  return (
    <>
      <PageSEO
        title="Home — Industrial Tape Manufacturing Partner"
        description={COMPANY_INFO.heroIntro}
        path="/"
      />

      {/* Homepage Hero Video */}
      <HomeHero />

      {/* Core Products */}
      <section ref={productsRef} className="section-pad bg-white">
        <div className="container-modiplast">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end" data-reveal>
            <div>
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]">
                Our Craft
              </span>
              <h2 className="mt-2 text-3xl font-bold text-[#1E2257] sm:text-4xl">Core Products</h2>
              <div className="mt-3 h-1 w-14 rounded-full bg-[#F12F38]" />
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#F12F38] transition-colors hover:text-[#1E2257]"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Dark Industrial Company Introduction Section (Tape Manufacturing Collage Background) */}
      <section
        ref={welcomeRef}
        className="relative overflow-hidden bg-[#1E2257] py-20 text-white sm:py-28"
      >
        <img
          src="/assets/company/client-logos-strip.png"
          alt="ModiPlast industrial adhesive tape manufacturing and tape rolls"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#01101c]/90 via-[#1E2257]/82 to-[#01101c]/88" />

        <div className="container-modiplast relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <div data-reveal className="mx-auto mb-5 h-1 w-16 rounded-full bg-[#F12F38]" />
            <h2
              data-reveal
              className="text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              WELCOME TO MODIPLAST EXIM PVT. LTD.
            </h2>
            <p
              data-reveal
              className="mt-3 font-mono-tech text-sm font-semibold uppercase tracking-[0.16em] text-[#ff6b72]"
            >
              Based in Ahmedabad, Gujarat
            </p>
            <p
              data-reveal
              className="mt-6 text-base leading-relaxed text-white/90 sm:text-lg"
            >
              ModiPlast Exim Pvt. Ltd. is India&apos;s trusted industrial tape manufacturing partner,
              engineering BIS-certified sealing solutions for the world&apos;s most demanding
              infrastructure networks.
            </p>
            <p
              data-reveal
              className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg"
            >
              As an officially empanelled vendor for national energy corporations, our high-tonnage
              manufacturing guarantees uninterrupted supply for global OEM and EPC partners.
            </p>

            <div data-reveal className="mt-8 flex justify-center">
              <MagneticButton>
                <Link
                  to="/about-us"
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#F12F38] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#d42029]"
                >
                  <span>Read More</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Our Presence — Redesigned Network Card Grid */}
      <NetworkSection />

      {/* Statistics */}
      <StatisticsSection />

      {/* Why Choose Us */}
      <section ref={whyRef} className="section-pad bg-white">
        <div className="container-modiplast">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#1E2257]">
              Manufacturing Advantage
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#F12F38] sm:text-4xl">
              Why Choose Us?
            </h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#F12F38]" />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_INFO.whyChooseUs.map((item) => (
              <div
                key={item.number}
                data-reveal
                className="group rounded-2xl border border-[#dcdedd] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F12F38] hover:shadow-[0_14px_32px_rgba(1,16,28,0.08)]"
              >
                <span className="font-mono-tech inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F12F38]/10 text-sm font-bold text-[#F12F38] transition-colors group-hover:bg-[#F12F38] group-hover:text-white">
                  {item.number}
                </span>
                <h3 className="mt-5 text-lg font-bold text-[#1E2257]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4a4a4ab3]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Brands (Blue CTA banner intentionally removed per customer requirement) */}
      <BrandSection />
    </>
  );
}
