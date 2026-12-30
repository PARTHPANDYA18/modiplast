import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ProductCategory } from '../../data/products/types';
import { ProductCard } from '../ProductCard/ProductCard';

interface RelatedProductsProps {
  products: ProductCategory[];
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  return (
    <section className="section-pad bg-[#f5f5f5]">
      <div className="container-modiplast">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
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
          {products.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
