/** Product ID in the Google feed. Ad tracking sends the same ID, so Google can match a sale to its item. */
export function feedItemId(sku: string, variantId?: string, multi = Boolean(variantId)): string {
  return (multi && variantId ? `${sku}-${variantId}` : sku).slice(0, 50);
}
