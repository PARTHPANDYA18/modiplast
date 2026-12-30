import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, Search, ShieldCheck } from 'lucide-react';
import { PageSEO } from '../../components/SEO/PageSEO';
import { PRODUCT_CATEGORIES } from '../../data/products';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const catalogueRef = useGsapSectionReveal<HTMLElement>();

  const query = searchQuery.trim().toLowerCase();
  const visibleProducts = PRODUCT_CATEGORIES.filter((cat) => {
    const matchesCategory = selectedCategory === 'all' || cat.id === selectedCategory;
    if (!matchesCategory) return false;
    if (!query) return true;
    const inCategory =
      cat.name.toLowerCase().includes(query) ||
      cat.description.toLowerCase().includes(query) ||
      cat.applications.some((a) => a.toLowerCase().includes(query));
    const inVariants = cat.variants.some(
      (v) =>
        v.name.toLowerCase().includes(query) ||
        (v.code && v.code.toLowerCase().includes(query)) ||
        v.description.toLowerCase().includes(query)
    );
    return inCategory || inVariants;
  });

  const totalVariants = PRODUCT_CATEGORIES.reduce((sum, c) => sum + c.variants.length, 0);

  return (
    <>
      <PageSEO
        title="Products Catalogue — Complete Industrial Tape Range"
        description="Explore ModiPlast Exim Pvt. Ltd. complete catalogue: 6 core categories and 18 industrial tape variants across PTFE Thread Seal, PVC Insulation, Bitumen, Cushion Compound Rubber, Butyl, and Drywall Fiberglass Mesh Tapes."
        path="/products"
      />

      {/* Page Header */}
      <section className="bg-[#1E2257] py-12 text-white sm:py-16">
        <div className="container-modiplast">
          <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-white/75">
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
            {PRODUCT_CATEGORIES.length} core product categories and {totalVariants} engineered
            variants under our <strong className="text-white">Rio</strong> &amp;{' '}
            <strong className="text-white">Elite</strong> brands.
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

      {/* Category Filter + Search Bar */}
      <div className="mt-8 border-y border-[#dcdedd] bg-[#f5f5f5] py-4">
        <div className="container-modiplast flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:pb-0">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#F12F38] text-white'
                  : 'bg-white text-[#1E2257] hover:bg-[#1E2257] hover:text-white'
              }`}
            >
              All Categories ({PRODUCT_CATEGORIES.length})
            </button>
            {PRODUCT_CATEGORIES.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => setSelectedCategory(product.id)}
                className={`shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedCategory === product.id
                    ? 'bg-[#F12F38] text-white'
                    : 'bg-white text-[#1E2257] hover:bg-[#1E2257] hover:text-white'
                }`}
              >
                {product.shortName} ({product.variants.length})
              </button>
            ))}
          </div>

          <div className="relative w-full shrink-0 lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8f8f8f]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search category or variant..."
              aria-label="Search products and variants"
              className="w-full rounded-lg border border-[#dcdedd] bg-white py-2 pl-9 pr-3 text-sm text-[#01101c] outline-none transition-colors focus:border-[#F12F38]"
            />
          </div>
        </div>
      </div>

      {/* Alternating Side-by-Side Image & Text Product Categories */}
      <section ref={catalogueRef} className="section-pad bg-white">
        <div className="container-modiplast space-y-12">
          {visibleProducts.length === 0 && (
            <div className="rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-12 text-center">
              <p className="text-base font-semibold text-[#1E2257]">
                No product categories or variants match &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-4 rounded-lg bg-[#F12F38] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d42029]"
              >
                Reset Filters
              </button>
            </div>
          )}

          {visibleProducts.map((product, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={product.id}
                id={product.slug}
                data-reveal
                className="group overflow-hidden rounded-2xl border border-[#dcdedd] bg-white shadow-[0_2px_14px_rgba(1,16,28,0.05)] transition-all duration-300 hover:border-[#F12F38] hover:shadow-[0_18px_40px_rgba(1,16,28,0.1)]"
              >
                <div className="grid grid-cols-1 items-center gap-0 lg:grid-cols-12">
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
                    <span className="font-mono-tech absolute bottom-4 right-4 rounded-md bg-[#F12F38] px-3 py-1 text-xs font-bold text-white shadow">
                      {product.variants.length}{' '}
                      {product.variants.length === 1 ? 'Product' : 'Variants'}
                    </span>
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

                    {/* Variant Quick Pills */}
                    <div className="mt-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#8f8f8f]">
                        Available Variants:
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {product.variants.map((variant) => (
                          <Link
                            key={variant.id}
                            to={`/products/${product.slug}#${variant.id}`}
                            className="rounded-md border border-[#dcdedd] bg-[#f8f9fb] px-3 py-1 text-xs font-semibold text-[#1E2257] transition-colors hover:border-[#F12F38] hover:text-[#F12F38]"
                          >
                            {variant.code || variant.name}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2">
                      {product.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-[#01101c]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F12F38]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#dcdedd]/70 pt-5">
                      <Link
                        to={`/products/${product.slug}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#1E2257] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F12F38]"
                      >
                        <span>View Products</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        to={`/contact?product=${encodeURIComponent(product.name)}`}
                        className="rounded-lg border border-[#F12F38] px-5 py-2.5 text-sm font-semibold text-[#F12F38] transition-colors hover:bg-[#F12F38] hover:text-white"
                      >
                        Request Quote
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
