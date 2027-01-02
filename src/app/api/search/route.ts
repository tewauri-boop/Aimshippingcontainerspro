import { apiHeaders, searchAll } from '../../../lib/agentCatalog';
import { liveCatalog } from '../../../lib/liveCatalog';

export const GET = async (req: Request) =>
  Response.json(searchAll((new URL(req.url).searchParams.get('q') || '').slice(0, 200), await liveCatalog()), { headers: apiHeaders });
