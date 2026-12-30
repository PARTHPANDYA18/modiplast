import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';

interface ProductInquiryProps {
  productName: string;
}

export function ProductInquiry({ productName }: ProductInquiryProps) {
  return (
    <div
      data-reveal
      className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#1E2257] p-8 text-white shadow-[0_14px_38px_rgba(30,34,87,0.18)] lg:flex-row lg:items-center"
    >
      <div>
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#ff6b72]">
          Business &amp; Bulk Inquiries
        </span>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Interested in {productName}?</h2>
        <p className="mt-2 max-w-2xl text-sm text-white/80 sm:text-base">
          Contact our Ahmedabad manufacturing team for bulk pricing, OEM / private label options,
          and technical data sheets.
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-3">
        <a
          href={COMPANY_INFO.phoneHref}
          className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
        >
          <Phone className="h-4 w-4" />
          <span>{COMPANY_INFO.phoneDisplay}</span>
        </a>
        <Link
          to={`/contact?product=${encodeURIComponent(productName)}`}
          className="inline-flex items-center gap-2 rounded-lg bg-[#F12F38] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#d42029]"
        >
          <span>REQUEST A QUOTE</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
