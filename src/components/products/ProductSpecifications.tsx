import type { ProductSpec } from '../../data/products/types';

interface ProductSpecificationsProps {
  specs: ProductSpec[];
  title?: string;
}

export function ProductSpecifications({
  specs,
  title = 'Technical Specifications',
}: ProductSpecificationsProps) {
  if (specs.length === 0) return null;

  return (
    <div data-reveal className="overflow-hidden rounded-2xl border border-[#dcdedd] bg-white shadow-[0_2px_12px_rgba(1,16,28,0.04)]">
      <div className="border-b border-[#dcdedd] bg-[#1E2257] px-6 py-4 text-white">
        <h2 className="text-lg font-bold">{title}</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-left">
          <thead>
            <tr className="bg-[#f5f5f5] text-xs font-bold uppercase tracking-wider text-[#1E2257]">
              <th scope="col" className="w-[38%] border-b border-r border-[#dcdedd] px-6 py-3.5">
                Property
              </th>
              <th scope="col" className="border-b border-[#dcdedd] px-6 py-3.5">
                Specification
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dcdedd]">
            {specs.map((spec, idx) => (
              <tr key={spec.label} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#f8f9fb]'}>
                <td className="border-r border-[#dcdedd] px-6 py-3.5 text-sm font-semibold text-[#1E2257]">
                  {spec.label}
                </td>
                <td className="px-6 py-3.5 text-sm text-[#01101c]/85">{spec.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
