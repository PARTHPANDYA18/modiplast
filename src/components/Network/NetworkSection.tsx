import { MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../../data/company';
import { networkData } from '../../data/network';
import { useGsapSectionReveal } from '../../hooks/useGsapReveal';
import { NetworkCard } from './NetworkCard';

export function NetworkSection() {
  const sectionRef = useGsapSectionReveal<HTMLElement>();

  return (
    <section ref={sectionRef} className="section-pad relative overflow-hidden bg-[#f8f9fb]">
      <div className="container-modiplast">
        {/* Top intro + India map */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span
              data-reveal
              className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]"
            >
              OUR PRESENCE
            </span>
            <h2
              data-reveal
              className="mt-2 text-3xl font-extrabold tracking-tight text-[#1E2257] sm:text-4xl"
            >
              Our Network Across India
            </h2>
            <div data-reveal className="mt-3 h-1 w-14 rounded-full bg-[#F12F38]" />
            <p data-reveal className="mt-4 text-base leading-relaxed text-[#4a4a4ab3]">
              Connecting industries and customers through our growing distribution network.
            </p>
            <p data-reveal className="mt-3 text-sm leading-relaxed text-[#4a4a4ab3]">
              As an officially empanelled vendor, we actively secure the supply chains of national
              energy and industrial giants including {COMPANY_INFO.empanelledClients.join(', ')}.
            </p>

            <div
              data-reveal
              className="mt-6 flex items-center gap-3 rounded-xl border border-[#dcdedd] bg-white p-4 shadow-[0_2px_10px_rgba(1,16,28,0.03)]"
            >
              <img
                src="/assets/icons/network-pin.png"
                alt="Network Hub"
                className="h-10 w-10 object-contain"
                loading="lazy"
              />
              <div>
                <p className="text-sm font-bold text-[#1E2257]">Ahmedabad Manufacturing Hubs</p>
                <p className="text-xs text-[#4a4a4ab3]">Unit-1 Naroda GIDC &amp; Unit-2 Odhav GIDC</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7" data-mask-reveal>
            <div className="group relative overflow-hidden rounded-2xl border border-[#dcdedd] bg-white p-3 shadow-[0_4px_18px_rgba(1,16,28,0.05)] sm:p-4">
              <img
                src="/assets/infrastructure/network-bg.jpg"
                alt="ModiPlast India Supply & Distribution Network Map"
                loading="lazy"
                className="w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#dcdedd] pt-3 text-xs text-[#4a4a4ab3]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#1E2257]">
                  <MapPin className="h-3.5 w-3.5 text-[#F12F38]" />
                  Pan-India &amp; Global Export Supply Chain
                </span>
                <span className="font-mono-tech">EPC · OEM · Energy</span>
              </div>
            </div>
          </div>
        </div>

        {/* 14 State/Region Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {networkData.map((region) => (
            <NetworkCard key={region.state} region={region} />
          ))}
        </div>
      </div>
    </section>
  );
}
