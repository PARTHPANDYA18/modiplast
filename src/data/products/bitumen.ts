import type { ProductCategory } from './types';

export const BITUMEN_CATEGORY: ProductCategory = {
  id: 'bitumen',
  slug: 'bitumen-tapes',
  legacySlugs: ['waterproofing-bitumen-tape'],
  name: 'Waterproofing Bitumen Tape',
  shortName: 'Waterproofing Bitumen Tape',
  subtitle: 'Heavy-Duty SBS Modified Bitumen Waterproofing Tapes',
  cardImage: '/assets/products/bitumen-tape-card.png',
  bannerImage: '/assets/products/bitumen-tape-banner.png',
  introduction:
    'Self-adhesive bitumen tapes are engineered with a high-tack rubberized asphalt compound. Featuring a UV-resistant aluminum foil backing, they provide instant, permanent watertight sealing across varying industrial, civil, and HVAC environments.',
  description:
    'Available in 1.0 mm Standard Waterproofing Tape, 1.2 mm Aluminum Foil Heavy-Duty Industrial Grade, and 1.5 mm Aluminum Foil Ultra-Heavy-Duty / Infrastructure Grade for dependable waterproofing and corrosion protection.',
  brands: ['Rio'],
  features: [
    'High-tack SBS-modified bitumen compound',
    'UV-resistant and tear-resistant aluminum foil backing options',
    'Instant, permanent watertight sealing across irregular surfaces',
    'High thermal stability and cold-weather flexibility',
  ],
  specifications: [
    { label: 'Compound', value: 'SBS-Modified Bitumen (High Tack)' },
    { label: 'Available Thicknesses', value: '1.0 mm, 1.2 mm, 1.5 mm' },
    { label: 'Backing Options', value: 'UV-Reflective / Reinforced Aluminum Foil' },
    { label: 'Brand', value: 'Rio' },
  ],
  applications: [
    'HVAC & Ventilation Duct Sealing',
    'Roofing, Canopies & Metal Roofing (PEBs)',
    'Civil Construction & Foundation Waterproofing',
    'Above-Ground & Underground Pipe Protection',
    'Transport, Automotive & Marine Sealing',
  ],
  variants: [
    {
      id: 'bitumen-1-0',
      code: '1.0 mm',
      name: '1.0 mm Standard Waterproofing Tape',
      subtitle: 'General Purpose Sealing',
      image: '/assets/products/bitumen/standard-1mm/bitumen-1.png',
      imageFit: 'cover',
      description:
        'A versatile, high-adhesion tape designed for rapid, permanent leak repair and joint sealing in light-to-medium industrial and residential applications.',
      specs: [
        { label: 'Thickness', value: '1.0 mm' },
        { label: 'Compound', value: 'SBS-Modified Bitumen (High Tack)' },
        { label: 'Thermal Stability', value: 'Withstands up to 80°C without vertical flow or sagging' },
        { label: 'Elongation & Flexibility', value: 'Excellent conformity to irregular surfaces and corners' },
      ],
      features: [
        'High-tack SBS-modified compound',
        'Thermal stability up to 80°C without sagging',
        'Excellent elongation and corner conformity',
        'Rapid, permanent leak repair',
      ],
      applications: [
        'HVAC & Ventilation: External air conditioning duct seams',
        'Roofing & Canopies: Fiberglass, asbestos & polycarbonate sheds',
        'Plumbing & Drain: Low-pressure PVC pipes & gutter joints',
        'Transport: Truck body & shipping container weatherproofing',
      ],
    },
    {
      id: 'bitumen-1-2',
      code: '1.2 mm',
      name: '1.2 mm Aluminum Foil Waterproofing Tape',
      subtitle: 'Heavy-Duty Industrial Grade',
      image: '/assets/products/bitumen/aluminium-foil-1-2mm/bitumen-2.png',
      imageFit: 'cover',
      description:
        'Heavy-duty industrial grade bitumen tape backed with UV-reflective aluminum foil, retaining aggressive tack and flexibility in cold weather down to -10°C.',
      specs: [
        { label: 'Thickness', value: '1.2 mm' },
        { label: 'Backing', value: 'Heavy-duty, UV-reflective Aluminum Foil' },
        { label: 'Cold Weather Performance', value: 'Retains aggressive tack & flexibility down to -10°C' },
      ],
      features: [
        'Heavy-duty UV-reflective aluminum foil backing',
        'Cold-weather flexibility down to -10°C',
        'Aggressive long-term adhesion',
        'Industrial anti-corrosion protection',
      ],
      applications: [
        'Civil Construction: Parapet walls, skylights & concrete expansion joints',
        'Metal Roofing: Overlapping joints in PEBs & industrial sheds',
        'Pipe Protection: Above-ground industrial fluid & gas pipelines',
        'Automotive & Marine: Hatch sealing & acoustic dampening',
      ],
    },
    {
      id: 'bitumen-1-5',
      code: '1.5 mm',
      name: '1.5 mm Aluminum Foil Waterproofing Tape',
      subtitle: 'Ultra-Heavy-Duty / Infrastructure Grade',
      image: '/assets/products/bitumen-tape-card.png',
      imageFit: 'cover',
      description:
        'Maximum-density waterproofing membrane in a tape format. Engineered for severe environments, underground applications, and high-stakes EPC infrastructure projects requiring decades of zero-leakage durability.',
      specs: [
        { label: 'Thickness', value: '1.5 mm (Maximum volume of modified bitumen)' },
        { label: 'Backing', value: 'Reinforced, tear-resistant Aluminum Foil' },
        { label: 'Puncture Resistance', value: 'Protection against mechanical damage, rocks & backfill' },
        { label: 'Hydrostatic Pressure', value: 'Withstands heavy water pooling & high moisture' },
      ],
      features: [
        'Deep surface penetration with maximum bitumen volume',
        'Reinforced, tear-resistant aluminum foil',
        'Superior puncture resistance',
        'Built for high hydrostatic pressure environments',
      ],
      applications: [
        'Underground Infrastructure: Buried oil, gas & water pipelines',
        'Foundation Waterproofing: Deep basement joints & retaining walls',
        'Marine & Sub-sea: Salt-water corrosive structures',
        'Heavy EPC Projects: Bridge decks, tunnel joints & highway culverts',
      ],
    },
  ],
  gallery: [
    { src: '/assets/products/bitumen/standard-1mm/bitumen-1.png', alt: '1.0 mm Standard Waterproofing Bitumen Tape' },
    { src: '/assets/products/bitumen/aluminium-foil-1-2mm/bitumen-2.png', alt: '1.2 mm Aluminum Foil Waterproofing Bitumen Tape' },
    { src: '/assets/products/bitumen-tape-card.png', alt: 'Heavy-Duty Bitumen Waterproofing Tape' },
  ],
};
