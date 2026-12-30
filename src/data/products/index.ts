import { PTFE_CATEGORY } from './ptfe';
import { PVC_CATEGORY } from './pvc';
import { BITUMEN_CATEGORY } from './bitumen';
import { CUSHION_COMPOUND_CATEGORY } from './cushionCompound';
import { BUTYL_CATEGORY } from './butyl';
import { DRYWALL_CATEGORY } from './drywall';
import type { ProductCategory } from './types';

export type { ProductCategory, ProductVariant, ProductSpec } from './types';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  PTFE_CATEGORY,
  PVC_CATEGORY,
  BITUMEN_CATEGORY,
  CUSHION_COMPOUND_CATEGORY,
  BUTYL_CATEGORY,
  DRYWALL_CATEGORY,
];

export const PRODUCTS = PRODUCT_CATEGORIES;

export function getProductBySlug(slug: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find(
    (p) => p.slug === slug || p.legacySlugs?.includes(slug)
  );
}
