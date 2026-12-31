import { MapPin } from 'lucide-react';
import type { NetworkRegion } from '../../data/network';
import { CityChip } from './CityChip';

interface NetworkCardProps {
  region: NetworkRegion;
}

export function NetworkCard({ region }: NetworkCardProps) {
  return (
    <article
      data-reveal
      className="group self-start rounded-2xl border border-[#dcdedd] bg-white p-6 shadow-[0_2px_12px_rgba(1,16,28,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F12F38]/50 hover:shadow-[0_14px_32px_rgba(1,16,28,0.09)]"
    >
      <div className="flex items-center gap-2.5 border-b border-[#dcdedd]/60 pb-3.5">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F12F38]/10 text-[#F12F38] transition-transform duration-300 group-hover:scale-110">
          <MapPin className="h-4 w-4" />
        </span>
        <h3 className="text-base font-bold text-[#1E2257] sm:text-lg">{region.state}</h3>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {region.cities.map((city) => (
          <CityChip key={`${region.state}-${city}`} name={city} />
        ))}
      </div>
    </article>
  );
}
