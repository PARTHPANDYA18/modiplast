import type { ProductCategory } from './types';

export const CUSHION_COMPOUND_CATEGORY: ProductCategory = {
  id: 'cushion-rubber',
  slug: 'cushion-compound-rubber-tapes',
  name: 'Cushion Compound Rubber Tapes',
  shortName: 'Cushion Compound Rubber Tapes',
  subtitle: 'Waterproof Cushion Compound Rubber Tape for Cable Joint Protection',
  cardImage: '/assets/products/cushion-rubber-card.png',
  bannerImage: '/assets/products/cushion-rubber-banner.png',
  introduction:
    'RIO Cushion Compound Rubber Tape is specially designed for waterproof sealing, cushioning, and insulation of electrical cable joints. Manufactured from high-quality rubber compound with natural resin, it protects against moisture, dust, vibration, and mechanical damage.',
  description:
    'Widely used by submersible pump manufacturers, ensuring long-lasting performance in underwater and harsh operating conditions.',
  brands: ['Rio'],
  features: [
    'High-quality rubber compound',
    'Excellent waterproof sealing',
    'Shock-proof cushioning',
    'Superior electrical insulation',
    'Soft, flexible & stretchable',
    'Moisture and dust resistant',
    'Long-lasting performance',
    'Easy to apply',
    'Ideal for submerged cable joints',
  ],
  specifications: [
    { label: 'Product Type', value: 'Cushion Compound Rubber Tape' },
    { label: 'Adhesive Type', value: 'Natural Resin' },
    { label: 'Thickness', value: '0.8 mm' },
    { label: 'Available Sizes', value: '15 mm × 1 Meter | 8 Inch × 4.5 Meter (1 Kg Roll)' },
    { label: 'Available Colors', value: 'White & Yellow' },
    { label: 'Brand', value: 'Rio' },
  ],
  applications: [
    'Submersible pump cable joints',
    'Underwater electrical cable joints',
    'Waterproof cable sealing',
    'Industrial cable joint protection',
    'Power cable insulation',
    'Electrical maintenance',
    'Shock-proof cable cushioning',
  ],
  whyChooseRio: [
    'Excellent waterproof protection',
    'Reliable electrical insulation',
    'Superior cushioning performance',
    'Flexible and easy to install',
    'Designed for long-term underwater applications',
    'OEM & Private Label Manufacturing Available',
  ],
  variants: [
    {
      id: 'rio-cushion-rubber',
      code: 'RIO',
      name: 'RIO Cushion Compound Rubber Tape',
      subtitle: 'Waterproof Cushion Compound Rubber Tape for Cable Joint Protection',
      image: '/assets/products/cushion-compound/rio/rio-cushion-rubber.jpg',
      imageFit: 'cover',
      description:
        'Manufactured from high-quality rubber compound with natural resin for waterproof sealing, shock-proof cushioning, and electrical insulation of submersible and industrial cable joints.',
      specs: [
        { label: 'Product Type', value: 'Cushion Compound Rubber Tape' },
        { label: 'Adhesive Type', value: 'Natural Resin' },
        { label: 'Thickness', value: '0.8 mm' },
        { label: 'Size Option 1', value: '15 mm × 1 Meter' },
        { label: 'Size Option 2', value: '8 Inch × 4.5 Meter (1 Kg Roll)' },
      ],
      availableColors: ['White', 'Yellow'],
      features: [
        'Excellent waterproof sealing',
        'Shock-proof cushioning',
        'Soft, flexible & stretchable',
        'Ideal for submerged cable joints',
      ],
      applications: [
        'Submersible pump cable joints',
        'Underwater electrical cable joints',
        'Industrial cable joint protection',
        'Power cable insulation',
      ],
    },
  ],
  gallery: [
    { src: '/assets/products/cushion-compound/rio/rio-cushion-rubber.jpg', alt: 'RIO Cushion Compound Rubber Tape' },
    { src: '/assets/products/cushion-rubber-card.png', alt: 'Cushion Compound Rubber Tape Rolls' },
  ],
};
