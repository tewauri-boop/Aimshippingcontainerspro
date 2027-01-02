import { apiHeaders, listCategories } from '../../../lib/agentCatalog';

export const GET = () => Response.json({ categories: listCategories() }, { headers: apiHeaders });
