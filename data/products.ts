import { businessConfig } from '@/businessConfig';

export type PriceType = 'market_estimate' | 'confirmed_selling_price';
export type RiceCategory = 'Beras Medium' | 'Beras Super';

export const RICE_CATEGORIES: readonly RiceCategory[] = [
  'Beras Medium',
  'Beras Super',
] as const;

export const PACKAGING_WEIGHTS_KG: readonly number[] =
  businessConfig.packagingWeightsKg;

export interface RiceProduct {
  id: string;
  slug: string;
  name: string;
  qualityLabel: string;
  category: RiceCategory;
  pricePerKg: number;
  priceType: PriceType;
  variety: string;
  textureNote: string;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const RICE_PRODUCTS: RiceProduct[] =
  businessConfig.products as RiceProduct[];

export function getPriceTypeLabel(priceType: PriceType): string {
  return businessConfig.priceTypeLabels[priceType];
}
