import { Navigate, useParams } from 'react-router-dom';
import { PageSEO } from '../../components/SEO/PageSEO';
import { PRODUCT_CATEGORIES, getProductBySlug } from '../../data/products';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';
import { ProductHero } from '../../components/products/ProductHero';
import { ProductVariantCard } from '../../components/products/ProductVariantCard';
import { ProductSpecifications } from '../../components/products/ProductSpecifications';
import { ProductFeatures } from '../../components/products/ProductFeatures';
import { ProductApplications } from '../../components/products/ProductApplications';
import { ProductGallery } from '../../components/products/ProductGallery';
import { ProductInquiry } from '../../components/products/ProductInquiry';
import { RelatedProducts } from '../../components/products/RelatedProducts';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const variantsRef = useGsapSectionReveal<HTMLElement>();
  const overviewRef = useGsapSectionReveal<HTMLElement>();

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const relatedProducts = PRODUCT_CATEGORIES.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <>
      <PageSEO
        title={product.name}
        description={product.introduction}
        path={`/products/${product.slug}`}
      />

      {/* Section 1: Product Hero */}
      <ProductHero product={product} />

      {/* Section 2: Product Variants */}
      <section ref={variantsRef} className="section-pad bg-[#f5f5f5]">
        <div className="container-modiplast">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]">
              Product Lineup
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#1E2257] sm:text-4xl">
              {product.variants.length > 1
                ? `Available Variants (${product.variants.length})`
                : 'Product Details & Specifications'}
            </h2>
            <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#F12F38]" />
          </div>

          <div className="mt-10 space-y-8">
            {product.variants.map((variant, index) => (
              <ProductVariantCard
                key={variant.id}
                variant={variant}
                categoryName={product.name}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Sections 3–8: Overview, Specifications, Features, Applications, Gallery, Inquiry */}
      <section ref={overviewRef} className="section-pad bg-white">
        <div className="container-modiplast space-y-14">
          {/* Overview */}
          <div className="mx-auto max-w-4xl text-center" data-reveal>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]">
              Product Overview
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#1E2257] sm:text-3xl">
              Engineered for Reliability &amp; Performance
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4a4a4ab3] sm:text-lg">
              {product.introduction}
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#4a4a4ab3]">{product.description}</p>
          </div>

          {/* Technical Specifications */}
          <ProductSpecifications
            specs={product.specifications}
            title={`${product.shortName} — Technical Overview`}
          />

          {/* Key Features + Why Choose RIO */}
          <ProductFeatures features={product.features} whyChooseRio={product.whyChooseRio} />

          {/* Applications */}
          <ProductApplications applications={product.applications} />

          {/* Gallery */}
          <ProductGallery items={product.gallery} />

          {/* Business Inquiry CTA */}
          <ProductInquiry productName={product.name} />
        </div>
      </section>

      {/* Section 9: Related Products */}
      <RelatedProducts products={relatedProducts} />
    </>
  );
}
