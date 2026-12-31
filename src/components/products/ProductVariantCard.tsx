import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { ProductVariant } from '../../data/products/types';

interface ProductVariantCardProps {
  variant: ProductVariant;
  categoryName: string;
  index: number;
}

export function ProductVariantCard({ variant, categoryName, index }: ProductVariantCardProps) {
  const isReversed = index % 2 === 1;
  const inquiryLabel = `${categoryName} — ${variant.name}`;

  return (
    <article
      id={variant.id}
      data-reveal
      className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-white shadow-[0_2px_16px_rgba(1,16,28,0.05)] transition-all duration-300 hover:border-[#F12F38] hover:shadow-[0_16px_38px_rgba(1,16,28,0.09)]"
    >
      <div className="grid grid-cols-1 items-center lg:grid-cols-12">
        {/* Image Column */}
        <div
          className={`flex items-center justify-center bg-[#f8f9fb] p-5 sm:p-8 lg:col-span-5 ${
            isReversed ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div className="w-full overflow-hidden rounded-xl bg-white p-2 shadow-sm">
            <img
              src={variant.image}
              alt={variant.name}
              loading={index < 2 ? 'eager' : 'lazy'}
              className={`max-h-[340px] w-full rounded-lg ${
                variant.imageFit === 'contain' ? 'object-contain' : 'object-cover'
              }`}
            />
          </div>
        </div>

        {/* Details Column */}
        <div
          className={`flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2">
            {variant.code && (
              <span
                className={`font-mono-tech rounded-md px-2.5 py-1 text-xs font-bold uppercase tracking-wider ${
                  variant.badgeClass || 'bg-[#F12F38] text-white'
                }`}
              >
                {variant.code}
              </span>
            )}
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#1E2257]">
              Variant {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <h3 className="mt-3 text-2xl font-bold text-[#1E2257]">{variant.name}</h3>
          {variant.subtitle && (
            <p className="mt-1 text-sm font-semibold text-[#F12F38]">{variant.subtitle}</p>
          )}
          <p className="mt-3 text-sm leading-relaxed text-[#4a4a4ab3]">{variant.description}</p>

          {/* Compact Specification Table */}
          {variant.specs.length > 0 && (
            <div className="mt-5 overflow-hidden rounded-xl border border-[#dcdedd]">
              <table className="w-full border-collapse text-left text-sm">
                <tbody className="divide-y divide-[#dcdedd]">
                  {variant.specs.map((spec) => (
                    <tr key={spec.label} className="bg-white even:bg-[#f8f9fb]">
                      <th
                        scope="row"
                        className="w-[40%] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#8f8f8f]"
                      >
                        {spec.label}
                      </th>
                      <td className="px-4 py-2.5 text-sm font-semibold text-[#1E2257]">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Colors */}
          {variant.availableColors && variant.availableColors.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8f8f8f]">
                Available Colours:
              </span>
              {variant.availableColors.map((color) => (
                <span
                  key={color}
                  className="rounded-full border border-[#dcdedd] bg-[#f5f5f5] px-3 py-0.5 text-xs font-medium text-[#1E2257]"
                >
                  {color}
                </span>
              ))}
            </div>
          )}

          {/* Key Features */}
          {variant.features.length > 0 && (
            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {variant.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2 text-xs text-[#01101c] sm:text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F12F38]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#dcdedd]/70 pt-5">
            <Link
              to={`/contact?product=${encodeURIComponent(inquiryLabel)}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#F12F38] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d42029]"
            >
              <span>{variant.inquiryButtonLabel || `Inquire for ${variant.code || variant.name}`}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
