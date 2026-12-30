import { Award, CheckCircle2 } from 'lucide-react';

interface ProductFeaturesProps {
  features: string[];
  whyChooseRio?: string[];
}

export function ProductFeatures({ features, whyChooseRio }: ProductFeaturesProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div
        data-reveal
        className={`rounded-2xl border border-[#dcdedd] bg-[#f5f5f5] p-6 sm:p-7 ${
          whyChooseRio && whyChooseRio.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
        }`}
      >
        <h2 className="text-xl font-bold text-[#1E2257]">Key Features</h2>
        <div className="mt-2 h-1 w-12 rounded-full bg-[#F12F38]" />
        <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 rounded-xl border border-[#dcdedd] bg-white p-3.5 text-sm text-[#01101c]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F12F38]" />
              <span className="leading-snug">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {whyChooseRio && whyChooseRio.length > 0 && (
        <div
          data-reveal
          className="rounded-2xl bg-[#1E2257] p-6 text-white sm:p-7 lg:col-span-5"
        >
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F12F38]">
            <Award className="h-5 w-5 text-white" />
          </div>
          <h2 className="mt-4 text-xl font-bold">Why Choose RIO?</h2>
          <ul className="mt-4 space-y-2.5">
            {whyChooseRio.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F12F38]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
