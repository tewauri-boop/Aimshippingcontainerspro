import { apiHeaders, CORS, getProduct } from '../../../../lib/agentCatalog';
import { liveCatalog } from '../../../../lib/liveCatalog';

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug, await liveCatalog());
  return product
    ? Response.json(product, { headers: apiHeaders })
    : Response.json({ error: 'Product not found' }, { status: 404, headers: CORS });
}
