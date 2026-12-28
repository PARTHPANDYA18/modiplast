import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { PageSEO } from '../../components/SEO/PageSEO';
import { HomeHero } from '../../components/Hero/HomeHero';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { StatisticsSection } from '../../components/Statistics/StatisticsSection';
import { BrandSection } from '../../components/BrandSection/BrandSection';
import { MagneticButton } from '../../components/Animation/MagneticButton';
import { PRODUCTS } from '../../data/products';
import { COMPANY_INFO } from '../../data/company';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';

export default function HomePage() {
  const productsRef = useGsapSectionReveal<HTMLElement>();
  const welcomeRef = useGsapSectionReveal<HTMLElement>();
  const networkRef = useGsapSectionReveal<HTMLElement>();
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
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#2762f5]">
                Our Craft
              </span>
              <h2 className="mt-2 text-3xl font-bold text-[#01101c] sm:text-4xl">Core Products</h2>
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#2762f5] transition-colors hover:text-[#1470a8]"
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

      {/* Dark Industrial Company Introduction Section */}
      <section
        ref={welcomeRef}
        className="relative overflow-hidden bg-[#01101c] py-20 text-white sm:py-28"
      >
        <img
          src="/assets/hero/home-hero-banner.png"
          alt="ModiPlast industrial manufacturing machinery"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#01101c]/90 via-[#01101c]/80 to-[#01101c]/70" />

        <div className="container-modiplast relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              data-reveal
              className="text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              WELCOME TO MODIPLAST EXIM PVT. LTD.
            </h2>
            <p
              data-reveal
              className="mt-3 font-mono-tech text-sm font-semibold uppercase tracking-[0.16em] text-[#4277fc]"
            >
              Based in Ahmedabad, Gujarat
            </p>
            <p
              data-reveal
              className="mt-6 text-base leading-relaxed text-white/85 sm:text-lg"
            >
              ModiPlast Exim Pvt. Ltd. is India&apos;s trusted industrial tape manufacturing partner,
              engineering BIS-certified sealing solutions for the world&apos;s most demanding
              infrastructure networks.
            </p>
            <p
              data-reveal
              className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg"
            >
              As an officially empanelled vendor for national energy corporations, our high-tonnage
              manufacturing guarantees uninterrupted supply for global OEM and EPC partners.
            </p>

            <div data-reveal className="mt-8 flex justify-center">
              <MagneticButton>
                <Link
                  to="/about-us"
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#2762f5] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#4277fc]"
                >
                  <span>Read More</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Our Network */}
      <section ref={networkRef} className="section-pad relative overflow-hidden bg-white">
        <div className="container-modiplast">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span
                data-reveal
                className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#2762f5]"
              >
                Global &amp; Domestic Reach
              </span>
              <h2 data-reveal className="mt-2 text-3xl font-bold text-[#01101c] sm:text-4xl">
                Our Network
              </h2>
              <p data-reveal className="mt-4 text-base leading-relaxed text-[#4a4a4ab3]">
                As an officially empanelled vendor, we actively secure the supply chains of national energy
                and industrial giants including {COMPANY_INFO.empanelledClients.join(', ')}, while scaling
                high-tonnage deliveries for global EPC and OEM partners.
              </p>

              <div data-reveal className="mt-6 flex items-center gap-3 rounded-xl border border-[#dcdedd] bg-[#f5f5f5] p-4">
                <img
                  src="/assets/icons/network-pin.png"
                  alt="Network Hub"
                  className="h-10 w-10 object-contain"
                  loading="lazy"
                />
                <div>
                  <p className="text-sm font-bold text-[#01101c]">Ahmedabad Manufacturing Hubs</p>
                  <p className="text-xs text-[#4a4a4ab3]">Unit-1 Naroda GIDC &amp; Unit-2 Odhav GIDC</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7" data-mask-reveal>
              <div className="group relative overflow-hidden rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-3 sm:p-4">
                <img
                  src="/assets/infrastructure/network-bg.jpg"
                  alt="ModiPlast India Supply & Distribution Network Map"
                  loading="lazy"
                  className="w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#dcdedd] pt-3 text-xs text-[#4a4a4ab3]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#01101c]">
                    <MapPin className="h-3.5 w-3.5 text-[#2762f5]" />
                    Pan-India &amp; Global Export Supply Chain
                  </span>
                  <span className="font-mono-tech">EPC · OEM · Energy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <StatisticsSection />

      {/* Why Choose Us */}
      <section ref={whyRef} className="section-pad bg-white">
        <div className="container-modiplast">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#2762f5]">
              Manufacturing Advantage
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#01101c] sm:text-4xl">Why Choose Us?</h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_INFO.whyChooseUs.map((item) => (
              <div
                key={item.number}
                data-reveal
                className="group rounded-2xl border border-[#dcdedd] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#2762f5] hover:shadow-[0_14px_32px_rgba(1,16,28,0.08)]"
              >
                <span className="font-mono-tech inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#f5f5f5] text-sm font-bold text-[#2762f5] transition-colors group-hover:bg-[#2762f5] group-hover:text-white">
                  {item.number}
                </span>
                <h3 className="mt-5 text-lg font-bold text-[#01101c]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4a4a4ab3]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Brands */}
      <BrandSection />

      {/* Business Inquiry CTA */}
      <section className="bg-[#1470a8] py-14 text-white sm:py-16">
        <div className="container-modiplast flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Need High-Tonnage Industrial Tape Supply?
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-white/85 sm:text-base">
              Connect with our Ahmedabad manufacturing team for BIS-certified PTFE, PVC, Bitumen, Butyl,
              Rubber, and Drywall tapes under Rio &amp; Elite brands.
            </p>
          </div>
          <MagneticButton>
            <Link
              to="/contact#inquiry"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#01101c] transition-all hover:bg-[#01101c] hover:text-white"
            >
              <span>Send Business Inquiry</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </MagneticButton>
        </div>
      </section>
    </>
  );
}
