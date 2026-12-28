import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COMPANY_INFO } from '../../data/company';

gsap.registerPlugin(ScrollTrigger);

export function StatisticsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const counters = el.querySelectorAll<HTMLElement>('[data-counter]');
      counters.forEach((counter) => {
        const target = Number(counter.dataset.target || '0');
        const obj = { val: 0 };
        counter.textContent = '0';
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
          onUpdate: () => {
            counter.textContent = Math.round(obj.val).toString();
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#01101c] py-16 text-white sm:py-20">
      <img
        src="/assets/hero/stats-banner.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="container-modiplast relative z-10">
        <div className="grid grid-cols-1 gap-8 divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {COMPANY_INFO.statistics.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center pt-6 text-center first:pt-0 md:px-6 md:pt-0">
              <div className="font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                <span data-counter data-target={stat.value}>
                  {stat.value}
                </span>
                {stat.suffix && <span className="text-[#4277fc]">{stat.suffix}</span>}
              </div>
              <p className="mt-2 text-base font-medium text-white/80 sm:text-lg">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
