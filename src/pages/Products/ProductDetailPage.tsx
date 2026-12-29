import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, ShieldCheck, Tag } from 'lucide-react';
import { PageSEO } from '../../components/SEO/PageSEO';
import { PRODUCTS } from '../../data/products';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { MagneticButton } from '../../components/Animation/MagneticButton';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const contentRef = useGsapSectionReveal<HTMLElement>();
  const relatedRef = useGsapSectionReveal<HTMLElement>();

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const relatedProducts = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <PageSEO
        title={product.name}
        description={product.description}
        path={`/products/${product.slug}`}
      />

      {/* Product Hero Banner */}
      <section className="relative overflow-hidden bg-[#1E2257] py-14 text-white sm:py-20">
        <img
          src={product.bannerImage}
          alt={product.name}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E2257]/94 via-[#1E2257]/84 to-[#01101c]/60" />

        <div className="container-modiplast relative z-10">
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-white/70">
            <Link to="/" className="hover:text-white">
              HOME
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/products" className="hover:text-white">
              PRODUCTS
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">{product.shortName.toUpperCase()}</span>
          </nav>

          {product.standardRef && (
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
              <ShieldCheck className="h-4 w-4 text-[#F12F38]" />
              <span className="font-mono-tech text-xs text-white/95">{product.standardRef}</span>
            </div>
          )}

          <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            {product.name}
          </h1>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#F12F38]" />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {product.introduction}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Link
                to={`/contact?product=${encodeURIComponent(product.name)}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#F12F38] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#d42029]"
              >
                <span>Inquire About This Product</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Products</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Product Details */}
      <section ref={contentRef} className="section-pad bg-white">
        <div className="container-modiplast">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Image Column */}
            <div className="lg:col-span-5" data-mask-reveal>
              <div className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-3 shadow-[0_12px_32px_rgba(1,16,28,0.06)]">
                <img
                  src={product.cardImage}
                  alt={product.name}
                  className="aspect-[550/449] w-full rounded-xl object-cover"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-[#dcdedd] bg-[#f5f5f5] p-4">
                <Tag className="h-4 w-4 text-[#F12F38]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#1E2257]">
                  Available Brands:
                </span>
                {product.brands.map((brand) => (
                  <span
                    key={brand}
                    className="rounded-md bg-white px-2.5 py-1 text-xs font-bold text-[#F12F38] shadow-sm"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Information Column */}
            <div className="space-y-8 lg:col-span-7">
              <div data-reveal>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]">
                  Product Overview
                </span>
                <h2 className="mt-2 text-2xl font-bold text-[#1E2257] sm:text-3xl">
                  Industrial Overview &amp; Performance
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#4a4a4ab3]">
                  {product.description}
                </p>
              </div>

              {/* Key Features */}
              <div data-reveal className="rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-6">
                <h3 className="text-lg font-bold text-[#1E2257]">Key Features</h3>
                <ul className="mt-4 space-y-3">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-[#01101c]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F12F38]" />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Verified Specifications */}
              <div data-reveal>
                <h3 className="text-lg font-bold text-[#1E2257]">Specifications &amp; Compliance</h3>
                <div className="mt-4 overflow-hidden rounded-xl border border-[#dcdedd]">
                  <dl className="divide-y divide-[#dcdedd]">
                    {product.specifications.map((spec) => (
                      <div
                        key={spec.label}
                        className="grid grid-cols-1 gap-1 bg-white px-5 py-3.5 sm:grid-cols-3 sm:gap-4"
                      >
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#8f8f8f]">
                          {spec.label}
                        </dt>
                        <dd className="text-sm font-semibold text-[#1E2257] sm:col-span-2">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Applications */}
              <div data-reveal>
                <h3 className="text-lg font-bold text-[#1E2257]">Primary Applications</h3>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {product.applications.map((app) => (
                    <span
                      key={app}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#dcdedd] bg-white px-4 py-2 text-xs font-semibold text-[#1E2257]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#F12F38]" />
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Inquiry Callout */}
              <div
                data-reveal
                className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#1E2257] p-6 text-white sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="text-lg font-bold">Need Bulk Pricing or Custom Supply?</h3>
                  <p className="mt-1 text-sm text-white/80">
                    Connect with our sales team regarding {product.shortName}.
                  </p>
                </div>
                <Link
                  to={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#F12F38] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#d42029]"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section ref={relatedRef} className="section-pad bg-[#f5f5f5]">
        <div className="container-modiplast">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end" data-reveal>
            <div>
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]">
                Explore More
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[#1E2257] sm:text-3xl">Related Products</h2>
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#F12F38] hover:text-[#1E2257]"
            >
              <span>View All 6 Categories</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((related, idx) => (
              <ProductCard key={related.id} product={related} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
