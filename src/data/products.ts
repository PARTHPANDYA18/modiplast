export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  cardImage: string;
  bannerImage: string;
  introduction: string;
  description: string;
  standardRef?: string;
  brands: string[];
  features: string[];
  specifications: ProductSpec[];
  applications: string[];
}

export const PRODUCTS: ProductCategory[] = [
  {
    id: 'ptfe',
    slug: 'ptfe-thread-seal-tapes',
    name: 'PTFE Thread Seal Tapes',
    shortName: 'PTFE Thread Seal Tapes',
    cardImage: '/assets/products/ptfe-thread-seal-card.png',
    bannerImage: '/assets/products/ptfe-thread-seal-banner.png',
    standardRef: 'BIS IS 14643:1999 (CM/L-7200290412)',
    introduction:
      'BIS-certified PTFE Thread Seal Tapes manufactured at our ISO 9001 certified Ahmedabad facility for reliable zero-leakage sealing in demanding gas, plumbing, and industrial piping networks.',
    description:
      'Manufactured under our ISO 9001 certified facility and compliant with BIS IS 14643:1999, engineered for dependable zero-leakage sealing across gas pipelines, plumbing, and high-pressure industrial networks.',
    brands: ['Rio', 'Elite'],
    features: [
      'Complies with BIS IS 14643:1999 (CM/L-7200290412)',
      'Tested in-house for pressure and chemical resistance',
      'Designed for zero-leakage thread sealing performance',
      'Uniform density maintained through continuous in-process monitoring',
    ],
    specifications: [
      { label: 'Standard Compliance', value: 'BIS IS 14643:1999' },
      { label: 'BIS License No.', value: 'CM/L-7200290412' },
      { label: 'Quality System', value: 'ISO 9001 Certified (QMS & QAP)' },
      { label: 'Available Brands', value: 'Rio, Elite' },
    ],
    applications: ['City Gas & LPG Networks', 'Chemical & Process Piping', 'Industrial Plumbing'],
  },
  {
    id: 'pvc',
    slug: 'pvc-insulation-tapes',
    name: 'PVC Insulation Tapes',
    shortName: 'PVC Insulation Tapes',
    cardImage: '/assets/products/pvc-insulation-card.png',
    bannerImage: '/assets/products/pvc-insulation-banner.png',
    standardRef: 'BIS IS 7809 Part 3 Sec 1 (CM/L-7200072503)',
    introduction:
      'High-voltage electrical insulation tapes engineered under strict Quality Assurance Plan (QAP) testing for EPC, panel assembly, and industrial wiring applications.',
    description:
      'High-voltage electrical insulation tapes complying with BIS IS 7809, Part 3, Section 1. Tested for tensile strength, elongation, and dielectric breakdown under demanding electrical and EPC conditions.',
    brands: ['Rio', 'Elite'],
    features: [
      'Complies with BIS IS 7809, Part 3, Section 1 (CM/L-7200072503)',
      'Batch-tested for tensile strength, elongation, and dielectric breakdown',
      'Consistent adhesive coating thickness verified during slitting and rewinding',
      'Built for reliable performance across electrical and heavy infrastructure networks',
    ],
    specifications: [
      { label: 'Standard Compliance', value: 'BIS IS 7809, Part 3, Section 1' },
      { label: 'BIS License No.', value: 'CM/L-7200072503' },
      { label: 'Quality System', value: 'ISO 9001 Certified (QMS & QAP)' },
      { label: 'Available Brands', value: 'Rio, Elite' },
    ],
    applications: ['Electrical Wiring & Harnessing', 'High-Voltage Insulation', 'EPC & Panel Assembly'],
  },
  {
    id: 'bitumen',
    slug: 'waterproofing-bitumen-tape',
    name: 'Waterproofing Bitumen tape',
    shortName: 'Waterproofing Bitumen tape',
    cardImage: '/assets/products/bitumen-tape-card.png',
    bannerImage: '/assets/products/bitumen-tape-banner.png',
    introduction:
      'High-volume self-adhesive waterproofing bitumen tapes (Damar Patta) offering strong adhesion and weather protection for roofing, flashing, and infrastructure sealing.',
    description:
      'High-volume self-adhesive waterproofing bitumen tapes offering aggressive adhesion strength and weather resistance for heavy infrastructure, roofing, and pipeline protection.',
    brands: ['Rio', 'Elite'],
    features: [
      'Aggressive adhesion strength for durable waterproofing seals',
      'Suitable for emergency repair, flashing, and pipeline protection',
      'Designed for demanding outdoor and heavy infrastructure conditions',
      'Supplied in high volumes for industrial, OEM, and EPC requirements',
    ],
    specifications: [
      { label: 'Product Type', value: 'Self-Adhesive Waterproofing Bitumen Tape' },
      { label: 'Quality System', value: 'ISO 9001 Certified Facility' },
      { label: 'Available Brands', value: 'Rio, Elite' },
    ],
    applications: ['Roofing & Flashing', 'Pipeline Corrosion Protection', 'Heavy Infrastructure'],
  },
  {
    id: 'cushion-rubber',
    slug: 'cushion-compound-rubber-tapes',
    name: 'Cushion Compound Rubber Tapes',
    shortName: 'Cushion Compound Rubber Tapes',
    cardImage: '/assets/products/cushion-rubber-card.png',
    bannerImage: '/assets/products/cushion-rubber-banner.png',
    introduction:
      'Precision-manufactured cushion compound rubber tapes developed in-house for electrical splicing, industrial sealing, and moisture-barrier protection.',
    description:
      'Precision-manufactured cushion compound rubber tapes engineered for industrial sealing, electrical splicing, vibration damping, and moisture-proof insulation.',
    brands: ['Rio', 'Elite'],
    features: [
      'Manufactured in-house at ModiPlast Exim Pvt. Ltd., Ahmedabad',
      'Engineered for electrical cable jointing, splicing, and moisture protection',
      'Quality monitored under ISO 9001 Certified QMS & QAP procedures',
      'Reliable performance across industrial and infrastructure environments',
    ],
    specifications: [
      { label: 'Product Type', value: 'Cushion Compound Rubber Tape' },
      { label: 'Quality System', value: 'ISO 9001 Certified (QMS & QAP)' },
      { label: 'Available Brands', value: 'Rio, Elite' },
    ],
    applications: ['Cable Jointing & Splicing', 'Industrial Sealing', 'Moisture Barrier'],
  },
  {
    id: 'butyl',
    slug: 'butyl-tapes',
    name: 'Butyl Tapes',
    shortName: 'Butyl Tapes',
    cardImage: '/assets/products/butyl-tape-card.png',
    bannerImage: '/assets/products/butyl-tape-banner.png',
    introduction:
      'High-tack butyl tapes engineered for dependable airtight and watertight sealing across roofing, HVAC ducting, and industrial infrastructure joints.',
    description:
      'High-tack synthetic rubber butyl tapes designed for airtight, watertight sealing across metal roofing, HVAC ducting, automotive, and infrastructure joints.',
    brands: ['Rio', 'Elite'],
    features: [
      'Aggressive adhesion for watertight and airtight joint sealing',
      'Suitable for metal building, roofing, and HVAC duct applications',
      'Supplied in high volumes for commercial and industrial projects',
      'Backed by ModiPlast quality assurance and reliable dispatch',
    ],
    specifications: [
      { label: 'Product Type', value: 'Synthetic Rubber Butyl Sealing Tape' },
      { label: 'Quality System', value: 'ISO 9001 Certified Facility' },
      { label: 'Available Brands', value: 'Rio, Elite' },
    ],
    applications: ['Metal Building & Roofing', 'HVAC Duct Sealing', 'Watertight Joints'],
  },
  {
    id: 'drywall',
    slug: 'drywall-tapes',
    name: 'Adhesive & Non-Adhesive Fiberglass Mesh Tapes (Drywall Tapes)',
    shortName: 'Drywall Tapes',
    cardImage: '/assets/products/drywall-mesh-card.png',
    bannerImage: '/assets/products/drywall-mesh-banner.png',
    introduction:
      'High-strength adhesive and non-adhesive fiberglass mesh drywall tapes for crack-resistant joint reinforcement in commercial and industrial construction.',
    description:
      'High-strength adhesive and non-adhesive fiberglass mesh drywall tapes engineered for crack-resistant joint reinforcement in commercial and industrial construction.',
    brands: ['Rio', 'Elite'],
    features: [
      'Available in adhesive and non-adhesive fiberglass mesh formats',
      'Engineered for crack-resistant drywall and plaster joint reinforcement',
      'High-volume supply availability for construction and infrastructure projects',
      'Consistent roll quality supported by ISO 9001 quality standards',
    ],
    specifications: [
      { label: 'Product Type', value: 'Fiberglass Mesh Drywall Tape (Adhesive & Non-Adhesive)' },
      { label: 'Quality System', value: 'ISO 9001 Certified Facility' },
      { label: 'Available Brands', value: 'Rio, Elite' },
    ],
    applications: ['Drywall Joint Reinforcement', 'Plaster & Crack Repair', 'Commercial Construction'],
  },
];
