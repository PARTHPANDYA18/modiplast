interface CityChipProps {
  name: string;
}

export function CityChip({ name }: CityChipProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#dcdedd]/80 bg-[#f5f5f5] px-3 py-1 text-xs font-medium text-[#1E2257] transition-colors duration-200 hover:border-[#F12F38]/40 hover:bg-[#F12F38]/8 hover:text-[#F12F38]">
      {name}
    </span>
  );
}
