import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight, ShieldCheck } from 'lucide-react';
import type { ProductCategory } from '../../data/products/types';
import { MagneticButton } from '../Animation/MagneticButton';

interface ProductHeroProps {
  product: ProductCategory;
}

export function ProductHero({ product }: ProductHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#1E2257] py-14 text-white sm:py-20">
      <img
        src={product.bannerImage}
        alt={product.name}
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1E2257]/95 via-[#1E2257]/85 to-[#01101c]/70" />

      <div className="container-modiplast relative z-10">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-white/75">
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

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="font-mono-tech rounded-full bg-[#F12F38] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                {product.variants.length} {product.variants.length === 1 ? 'Product' : 'Variants'}
              </span>
              {product.standardRef && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-white/95 backdrop-blur-sm">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#F12F38]" />
                  {product.standardRef}
                </span>
              )}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{product.name}</h1>
            <div className="mt-4 h-1 w-16 rounded-full bg-[#F12F38]" />
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {product.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Link
                  to={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F12F38] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#d42029]"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>All Categories</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white p-2 shadow-2xl">
              <img
                src={product.cardImage}
                alt={product.name}
                className="aspect-[550/449] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
