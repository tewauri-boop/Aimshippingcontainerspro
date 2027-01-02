import { apiHeaders, CORS, getProduct } from '../../../../lib/agentCatalog';

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  return product
    ? Response.json(product, { headers: apiHeaders })
    : Response.json({ error: 'Product not found' }, { status: 404, headers: CORS });
}
