import type { StoreProduct } from '../types/store';

/** GST contained in a GST-inclusive amount (one eleventh), to the cent. */
export const gstIn = (amountIncGst: number) => Math.round((amountIncGst / 11) * 100) / 100;

export function getEffectivePrice(product: Pick<StoreProduct, 'price' | 'sale_price'>): number {
  if (
    typeof product.sale_price === 'number' &&
    product.sale_price > 0 &&
    product.sale_price < product.price
  ) {
    return product.sale_price;
  }
  return product.price;
}
