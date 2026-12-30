import { CheckCircle2 } from 'lucide-react';

interface ProductApplicationsProps {
  applications: string[];
}

export function ProductApplications({ applications }: ProductApplicationsProps) {
  if (applications.length === 0) return null;

  return (
    <div data-reveal>
      <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#F12F38]">
        Industry Use Cases
      </span>
      <h2 className="mt-2 text-2xl font-bold text-[#1E2257] sm:text-3xl">Applications</h2>
      <div className="mt-3 h-1 w-12 rounded-full bg-[#F12F38]" />
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {applications.map((app) => (
          <div
            key={app}
            className="flex items-center gap-3 rounded-xl border border-[#dcdedd] bg-white px-4 py-3.5 text-sm font-medium text-[#1E2257] transition-colors hover:border-[#F12F38]"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F12F38]" />
            <span>{app}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
