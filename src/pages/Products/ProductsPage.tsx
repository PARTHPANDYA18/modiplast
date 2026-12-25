import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PageSEO } from '../../components/SEO/PageSEO';
import { PRODUCTS, type ProductCategory } from '../../data/products';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';

export default function ProductsPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [activeModalProduct, setActiveModalProduct] = useState<ProductCategory | null>(null);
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

      {/* Page Hero */}
      <section className="relative overflow-hidden bg-[#01101c] py-16 text-white sm:py-24">
        <img
          src="/assets/hero/products-hero.png"
          alt="ModiPlast Industrial Tape Catalogue"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#01101c] via-[#01101c]/80 to-[#01101c]/45" />
        <div className="container-modiplast relative z-10">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-white/65">
            <Link to="/" className="hover:text-white">HOME</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">PRODUCTS</span>
          </nav>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
            Industrial Tape Catalogue
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
            Six core industrial tape categories engineered under Rio &amp; Elite brands for zero-leakage
            sealing, high-voltage insulation, and infrastructure protection.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="border-b border-[#dcdedd] bg-[#f5f5f5] py-4">
        <div className="container-modiplast flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedFilter('all')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              selectedFilter === 'all'
                ? 'bg-[#2762f5] text-white'
                : 'bg-white text-[#01101c] hover:bg-[#01101c] hover:text-white'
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
                  ? 'bg-[#2762f5] text-white'
                  : 'bg-white text-[#01101c] hover:bg-[#01101c] hover:text-white'
              }`}
            >
              {product.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Product Showcase List */}
      <section ref={catalogueRef} className="section-pad bg-white">
        <div className="container-modiplast space-y-10">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              id={product.slug}
              data-reveal
              className="group overflow-hidden rounded-2xl border border-[#dcdedd] bg-white shadow-[0_2px_14px_rgba(1,16,28,0.05)] transition-all duration-300 hover:border-[#2762f5] hover:shadow-[0_18px_40px_rgba(1,16,28,0.1)]"
            >
              <div className="relative aspect-[1920/596] w-full overflow-hidden bg-[#f5f5f5]">
                <img
                  src={product.bannerImage}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                {product.standardRef && (
                  <span className="font-mono-tech absolute left-4 top-4 rounded-md bg-[#01101c]/90 px-3 py-1.5 text-xs font-semibold text-white">
                    {product.standardRef}
                  </span>
                )}
              </div>

              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <h2 className="text-2xl font-bold text-[#01101c] sm:text-3xl">{product.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4a4a4ab3] sm:text-base">
                    {product.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {product.applications.map((app) => (
                      <span
                        key={app}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f5] px-3 py-1 text-xs font-medium text-[#01101c]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#2762f5]" />
                        {app}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveModalProduct(product)}
                    className="rounded-lg border border-[#dcdedd] px-5 py-3 text-sm font-semibold text-[#01101c] transition-colors hover:border-[#2762f5] hover:text-[#2762f5]"
                  >
                    View Details
                  </button>
                  <Link
                    to={`/contact?product=${encodeURIComponent(product.name)}#inquiry`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2762f5] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1470a8]"
                  >
                    <span>Inquiry</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {activeModalProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#01101c]/70 p-4 backdrop-blur-sm"
            onClick={() => setActiveModalProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#dcdedd] bg-white shadow-2xl"
            >
              <div className="relative aspect-[16/8] bg-[#f5f5f5]">
                <img
                  src={activeModalProduct.cardImage}
                  alt={activeModalProduct.name}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveModalProduct(null)}
                  aria-label="Close product details"
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#01101c] shadow hover:bg-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                {activeModalProduct.standardRef && (
                  <span className="font-mono-tech inline-block rounded bg-[#2762f5]/10 px-2.5 py-1 text-xs font-semibold text-[#2762f5]">
                    {activeModalProduct.standardRef}
                  </span>
                )}
                <h3 className="mt-3 text-2xl font-bold text-[#01101c]">{activeModalProduct.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4a4a4ab3]">
                  {activeModalProduct.description}
                </p>
                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#01101c]">
                    Key Applications
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {activeModalProduct.applications.map((a) => (
                      <li key={a} className="flex items-center gap-2 text-sm text-[#4a4a4ab3]">
                        <CheckCircle2 className="h-4 w-4 text-[#2762f5]" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex justify-end gap-3 border-t border-[#dcdedd] pt-5">
                  <button
                    type="button"
                    onClick={() => setActiveModalProduct(null)}
                    className="rounded-lg border border-[#dcdedd] px-4 py-2.5 text-sm font-semibold text-[#01101c]"
                  >
                    Close
                  </button>
                  <Link
                    to={`/contact?product=${encodeURIComponent(activeModalProduct.name)}#inquiry`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2762f5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1470a8]"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
