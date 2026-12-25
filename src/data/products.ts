export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  cardImage: string;
  bannerImage: string;
  description: string;
  standardRef?: string;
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
    description:
      'Manufactured under our ISO 9001 certified facility and compliant with BIS IS 14643:1999, engineered for dependable zero-leakage sealing across gas pipelines, plumbing, and high-pressure industrial networks.',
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
    description:
      'High-voltage electrical insulation tapes complying with BIS IS 7809, Part 3, Section 1. Tested for tensile strength, elongation, and dielectric breakdown under demanding electrical and EPC conditions.',
    applications: ['Electrical Wiring & Harnessing', 'High-Voltage Insulation', 'EPC & Panel Assembly'],
  },
  {
    id: 'bitumen',
    slug: 'waterproofing-bitumen-tape',
    name: 'Waterproofing Bitumen tape',
    shortName: 'Waterproofing Bitumen tape',
    cardImage: '/assets/products/bitumen-tape-card.png',
    bannerImage: '/assets/products/bitumen-tape-banner.png',
    description:
      'High-volume self-adhesive waterproofing bitumen tapes offering aggressive adhesion strength and weather resistance for heavy infrastructure, roofing, and pipeline protection.',
    applications: ['Roofing & Flashing', 'Pipeline Corrosion Protection', 'Heavy Infrastructure'],
  },
  {
    id: 'cushion-rubber',
    slug: 'cushion-compound-rubber-tapes',
    name: 'Cushion Compound Rubber Tapes',
    shortName: 'Cushion Compound Rubber Tapes',
    cardImage: '/assets/products/cushion-rubber-card.png',
    bannerImage: '/assets/products/cushion-rubber-banner.png',
    description:
      'Precision-manufactured cushion compound rubber tapes engineered for industrial sealing, electrical splicing, vibration damping, and moisture-proof insulation.',
    applications: ['Cable Jointing & Splicing', 'Industrial Sealing', 'Moisture Barrier'],
  },
  {
    id: 'butyl',
    slug: 'butyl-tapes',
    name: 'Butyl Tapes',
    shortName: 'Butyl Tapes',
    cardImage: '/assets/products/butyl-tape-card.png',
    bannerImage: '/assets/products/butyl-tape-banner.png',
    description:
      'High-tack synthetic rubber butyl tapes designed for airtight, watertight sealing across metal roofing, HVAC ducting, automotive, and infrastructure joints.',
    applications: ['Metal Building & Roofing', 'HVAC Duct Sealing', 'Watertight Joints'],
  },
  {
    id: 'drywall',
    slug: 'drywall-tapes',
    name: 'Adhesive & Non-Adhesive Fiberglass Mesh Tapes (Drywall Tapes)',
    shortName: 'Drywall Tapes',
    cardImage: '/assets/products/drywall-mesh-card.png',
    bannerImage: '/assets/products/drywall-mesh-banner.png',
    description:
      'High-strength adhesive and non-adhesive fiberglass mesh drywall tapes engineered for crack-resistant joint reinforcement in commercial and industrial construction.',
    applications: ['Drywall Joint Reinforcement', 'Plaster & Crack Repair', 'Commercial Construction'],
  },
];
