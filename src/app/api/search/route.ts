import { apiHeaders, searchAll } from '../../../lib/agentCatalog';

export const GET = (req: Request) =>
  Response.json(searchAll((new URL(req.url).searchParams.get('q') || '').slice(0, 200)), { headers: apiHeaders });
