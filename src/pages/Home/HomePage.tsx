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

      {/* Our Network (Map + Restored State/City Table) */}
      <section ref={networkRef} className="section-pad relative overflow-hidden bg-white">
        <div className="container-modiplast">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span
                data-reveal
                className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]"
              >
                Global &amp; Domestic Reach
              </span>
              <h2 data-reveal className="mt-2 text-3xl font-bold text-[#1E2257] sm:text-4xl">
                Our Network
              </h2>
              <div data-reveal className="mt-3 h-1 w-14 rounded-full bg-[#F12F38]" />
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
                  <p className="text-sm font-bold text-[#1E2257]">Ahmedabad Manufacturing Hubs</p>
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
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#1E2257]">
                    <MapPin className="h-3.5 w-3.5 text-[#F12F38]" />
                    Pan-India &amp; Global Export Supply Chain
                  </span>
                  <span className="font-mono-tech">EPC · OEM · Energy</span>
                </div>
              </div>
            </div>
          </div>

          {/* Restored Our Network Distribution Table */}
          <div data-reveal className="mt-12">
            <div className="overflow-x-auto rounded-xl border border-[#dcdedd] bg-white shadow-[0_4px_20px_rgba(1,16,28,0.06)]">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#F12F38] text-white">
                    <th
                      scope="col"
                      className="w-[34%] border-r border-white/25 px-6 py-4 text-sm font-bold uppercase tracking-wider sm:text-base"
                    >
                      STATE / REGION
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4 text-sm font-bold uppercase tracking-wider sm:text-base"
                    >
                      CITY
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dcdedd]">
                  {COMPANY_INFO.networkTable.map((row, idx) => (
                    <tr
                      key={row.state}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-[#f8f9fb]'}
                    >
                      <td className="border-r border-[#dcdedd] px-6 py-3.5 text-sm font-bold text-[#1E2257]">
                        {row.state}
                      </td>
                      <td className="px-6 py-3.5 text-sm leading-relaxed text-[#01101c]/85">
                        {row.cities}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
