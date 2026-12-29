import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ProductCategory } from '../../data/products';

interface ProductCardProps {
  product: ProductCategory;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  return (
    <article
      data-reveal
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#dcdedd] bg-white shadow-[0_2px_12px_rgba(1,16,28,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F12F38] hover:shadow-[0_18px_40px_rgba(1,16,28,0.12)]"
    >
      <Link
        to={`/products/${product.slug}`}
        className="relative aspect-[550/449] w-full overflow-hidden bg-[#f5f5f5]"
      >
        <img
          src={product.cardImage}
          alt={product.name}
          loading={index < 3 ? 'eager' : 'lazy'}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {product.standardRef && (
          <span className="font-mono-tech absolute left-3 top-3 rounded-md bg-[#1E2257]/92 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            {product.standardRef.split('(')[0].trim()}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <Link to={`/products/${product.slug}`}>
            <h3 className="text-lg font-bold text-[#1E2257] transition-colors group-hover:text-[#F12F38]">
              {product.name}
            </h3>
          </Link>
          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4a4a4ab3]">
            {product.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#dcdedd]/70 pt-4">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E2257] transition-colors hover:text-[#F12F38]"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            to={`/contact?product=${encodeURIComponent(product.name)}`}
            className="rounded-lg bg-[#f5f5f5] px-3.5 py-2 text-xs font-semibold text-[#1E2257] transition-colors hover:bg-[#F12F38] hover:text-white"
          >
            Inquire
          </Link>
        </div>
      </div>
    </article>
  );
}
