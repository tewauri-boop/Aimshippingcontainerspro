import { apiHeaders, CORS, findProducts } from '../../../lib/agentCatalog';
import { liveCatalog } from '../../../lib/liveCatalog';

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const products = findProducts({
    q: q.get('q') || undefined,
    category: q.get('category') || undefined,
    limit: Number(q.get('limit')) || undefined,
  }, await liveCatalog());
  return Response.json({ count: products.length, products }, { headers: apiHeaders });
}
export const OPTIONS = () => new Response(null, { status: 204, headers: CORS });
