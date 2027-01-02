import { applyLiveProducts } from '../../../lib/catalogBridge';
import { fetchLiveProducts } from '../../../lib/liveCatalog';
import { buildMerchantFeed } from '../../../lib/merchantFeed';

/** Google Merchant Center feed. Refreshed every five minutes from the catalogue and Admin Dashboard prices. */
export const revalidate = 300;

export async function GET() {
  const live = await fetchLiveProducts().catch((err) => {
    // During a build there is no earlier feed to keep. Afterwards, throwing makes Next.js keep serving the last
    // good feed, so Google never receives out-of-date built-in prices.
    if (process.env.NEXT_PHASE === 'phase-production-build') return [];
    throw err;
  });
  return new Response(buildMerchantFeed(applyLiveProducts(live)), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
}
