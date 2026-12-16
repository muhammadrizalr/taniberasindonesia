import type { RiceCategory, RiceProduct } from '@/data/products';

export type SortOption = 'default' | 'price-asc' | 'price-desc';

export interface CatalogFilterInput {
  category: RiceCategory | 'Semua';
  query: string;
  sort: SortOption;
}

export function formatRupiah(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(safeAmount)
    .replace(/\s+/g, '');
}

export function calculatePackagePrice(pricePerKg: number, weightKg: number): number {
  const safePrice = Number.isFinite(pricePerKg) ? Math.max(0, pricePerKg) : 0;
  const safeWeight = Number.isFinite(weightKg) ? Math.max(1, weightKg) : 5;
  return Math.round(safePrice * safeWeight);
}

export function filterAndSortProducts(
  products: readonly RiceProduct[],
  filter: CatalogFilterInput
): RiceProduct[] {
  const normalizedQuery = filter.query.trim().toLowerCase();

  const filtered = products.filter((item) => {
    const matchesCategory =
      filter.category === 'Semua' || item.category === filter.category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const searchable = [
      item.name,
      item.qualityLabel,
      item.variety,
      item.category,
      item.textureNote,
      item.description,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });

  if (filter.sort === 'price-asc') {
    return [...filtered].sort((a, b) => a.pricePerKg - b.pricePerKg);
  }
  if (filter.sort === 'price-desc') {
    return [...filtered].sort((a, b) => b.pricePerKg - a.pricePerKg);
  }
  return filtered;
}
