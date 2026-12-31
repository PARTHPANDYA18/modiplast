export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  code?: string;
  badgeClass?: string;
  inquiryButtonLabel?: string;
  name: string;
  subtitle?: string;
  image: string;
  imageFit?: 'contain' | 'cover';
  description: string;
  specs: ProductSpec[];
  features: string[];
  applications: string[];
  availableColors?: string[];
}

export interface ProductCategory {
  id: string;
  slug: string;
  legacySlugs?: string[];
  name: string;
  shortName: string;
  subtitle: string;
  cardImage: string;
  bannerImage: string;
  introduction: string;
  description: string;
  standardRef?: string;
  brands: string[];
  variants: ProductVariant[];
  features: string[];
  specifications: ProductSpec[];
  applications: string[];
  whyChooseRio?: string[];
  gallery: { src: string; alt: string }[];
}
