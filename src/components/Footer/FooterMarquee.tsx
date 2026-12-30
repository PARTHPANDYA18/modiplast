const TAGLINE = 'YOUR TRUSTED TAPE PARTNER FOR EVERY INDUSTRY.';

const ITEMS = Array.from({ length: 6 }, (_, i) => i);

export function FooterMarquee() {
  return (
    <div
      className="w-full overflow-hidden bg-[#F12F38] py-3.5 text-white select-none"
      aria-label="Your Trusted Tape Partner For Every Industry."
    >
      <div className="animate-footer-marquee flex w-max items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
            {ITEMS.map((i) => (
              <span
                key={`${dup}-${i}`}
                className="flex shrink-0 items-center whitespace-nowrap font-heading text-sm font-extrabold uppercase tracking-[0.14em] sm:text-base lg:text-lg"
              >
                <span className="px-6 sm:px-8">{TAGLINE}</span>
                <span className="h-2 w-2 rounded-full bg-white/80" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
