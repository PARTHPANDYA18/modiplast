import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, ShieldCheck } from 'lucide-react';
import { PageSEO } from '../../components/SEO/PageSEO';
import { PRODUCTS } from '../../data/products';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';

export default function ProductsPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const catalogueRef = useGsapSectionReveal<HTMLElement>();

  const visibleProducts =
    selectedFilter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.id === selectedFilter);

  return (
    <>
      <PageSEO
        title="Products Catalogue"
        description="Explore ModiPlast Exim Pvt. Ltd. industrial tapes: PTFE Thread Seal Tapes, PVC Insulation Tapes, Waterproofing Bitumen Tape, Cushion Compound Rubber Tapes, Butyl Tapes, and Drywall Tapes."
        path="/products"
      />

      {/* Page Header */}
      <section className="bg-[#1E2257] py-12 text-white sm:py-16">
        <div className="container-modiplast">
          <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-white/70">
            <Link to="/" className="hover:text-white">
              HOME
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">PRODUCTS</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Industrial Tape Catalogue
          </h1>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#F12F38]" />
          <p className="mt-4 max-w-2xl text-base text-white/85 sm:text-lg">
            Six core industrial tape categories engineered under Rio &amp; Elite brands for
            zero-leakage sealing, high-voltage insulation, and infrastructure protection.
          </p>
        </div>
      </section>

      {/* Prominent Full-Width Product Hero Image */}
      <section className="bg-white pt-8 sm:pt-12">
        <div className="container-modiplast">
          <div className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] shadow-[0_12px_36px_rgba(1,16,28,0.08)]">
            <img
              src="/assets/hero/products-hero.png"
              alt="ModiPlast ISO 9001:2015 Certified Industrial Tape Product Range"
              className="w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Filter Bar (Red brand highlight) */}
      <div className="mt-8 border-y border-[#dcdedd] bg-[#f5f5f5] py-4">
        <div className="container-modiplast flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedFilter('all')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              selectedFilter === 'all'
                ? 'bg-[#F12F38] text-white'
                : 'bg-white text-[#1E2257] hover:bg-[#1E2257] hover:text-white'
            }`}
          >
            All Categories (6)
          </button>
          {PRODUCTS.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => setSelectedFilter(product.id)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                selectedFilter === product.id
                  ? 'bg-[#F12F38] text-white'
                  : 'bg-white text-[#1E2257] hover:bg-[#1E2257] hover:text-white'
              }`}
            >
              {product.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Alternating Side-by-Side Image & Text Product Showcase */}
      <section ref={catalogueRef} className="section-pad bg-white">
        <div className="container-modiplast space-y-12">
          {visibleProducts.map((product, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={product.id}
                id={product.slug}
                data-reveal
                className="group overflow-hidden rounded-2xl border border-[#dcdedd] bg-white shadow-[0_2px_14px_rgba(1,16,28,0.05)] transition-all duration-300 hover:border-[#F12F38] hover:shadow-[0_18px_40px_rgba(1,16,28,0.1)]"
              >
                <div
                  className={`grid grid-cols-1 items-center gap-0 lg:grid-cols-12 ${
                    isReversed ? 'lg:direction-rtl' : ''
                  }`}
                >
                  {/* Product Image Column */}
                  <Link
                    to={`/products/${product.slug}`}
                    className={`relative block overflow-hidden bg-[#f5f5f5] lg:col-span-5 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="aspect-[550/449] w-full overflow-hidden">
                      <img
                        src={product.cardImage}
                        alt={product.name}
                        loading={index < 2 ? 'eager' : 'lazy'}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    {product.standardRef && (
                      <span className="font-mono-tech absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-md bg-[#1E2257]/92 px-3 py-1.5 text-[11px] font-semibold text-white">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#F12F38]" />
                        {product.standardRef}
                      </span>
                    )}
                  </Link>

                  {/* Product Details Column */}
                  <div
                    className={`flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]">
                      Category 0{index + 1} · {product.brands.join(' & ')} Brands
                    </span>
                    <Link to={`/products/${product.slug}`}>
                      <h2 className="mt-2 text-2xl font-bold text-[#1E2257] transition-colors group-hover:text-[#F12F38] sm:text-3xl">
                        {product.name}
                      </h2>
                    </Link>
                    <p className="mt-3 text-sm leading-relaxed text-[#4a4a4ab3] sm:text-base">
                      {product.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {product.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-[#01101c]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F12F38]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {product.applications.map((app) => (
                        <span
                          key={app}
                          className="rounded-full border border-[#dcdedd] bg-[#f5f5f5] px-3 py-1 text-xs font-medium text-[#1E2257]"
                        >
                          {app}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#dcdedd]/70 pt-5">
                      <Link
                        to={`/products/${product.slug}`}
                        className="rounded-lg border border-[#1E2257] px-5 py-2.5 text-sm font-semibold text-[#1E2257] transition-colors hover:bg-[#1E2257] hover:text-white"
                      >
                        View Details
                      </Link>
                      <Link
                        to={`/contact?product=${encodeURIComponent(product.name)}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#F12F38] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d42029]"
                      >
                        <span>Inquiry</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
