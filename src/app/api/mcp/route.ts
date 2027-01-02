import { SITE } from '../../../config/site';
import { callTool, CORS, MCP_TOOLS } from '../../../lib/agentCatalog';
import { liveCatalog } from '../../../lib/liveCatalog';

/** Stateless, read-only MCP server (Streamable HTTP, JSON responses only). */
const VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26'];
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: CORS });
const failure = (id: unknown, code: number, message: string, status = 200) =>
  reply({ jsonrpc: '2.0', id: id ?? null, error: { code, message } }, status);

export async function POST(req: Request) {
  let msg: { jsonrpc?: string; id?: unknown; method?: string; params?: Record<string, unknown> };
  try {
    msg = await req.json();
  } catch {
    return failure(null, -32700, 'Parse error', 400);
  }
  if (!msg || Array.isArray(msg) || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return failure(null, -32600, 'Invalid request', 400);
  }
  if (msg.id === undefined) return new Response(null, { status: 202, headers: CORS });

  const ok = (result: unknown) => reply({ jsonrpc: '2.0', id: msg.id, result });
  const params = msg.params || {};
  switch (msg.method) {
    case 'initialize': {
      const wanted = String(params.protocolVersion || '');
      return ok({
        protocolVersion: VERSIONS.includes(wanted) ? wanted : VERSIONS[0],
        capabilities: { tools: {} },
        serverInfo: { name: SITE.name, version: '1.0.0' },
      });
    }
    case 'ping':
      return ok({});
    case 'tools/list':
      return ok({ tools: MCP_TOOLS });
    case 'tools/call': {
      const name = String(params.name || '');
      if (!MCP_TOOLS.some((t) => t.name === name)) return failure(msg.id, -32602, 'Unknown tool');
      try {
        const data = callTool(name, (params.arguments || {}) as Record<string, unknown>, await liveCatalog());
        return ok({ content: [{ type: 'text', text: JSON.stringify(data) }] });
      } catch (err) {
        const text = err instanceof Error ? err.message : 'Tool failed';
        return ok({ content: [{ type: 'text', text }], isError: true });
      }
    }
    default:
      return failure(msg.id, -32601, 'Method not found');
  }
}

export const GET = () => new Response(null, { status: 405, headers: { ...CORS, Allow: 'POST, OPTIONS' } });
export const OPTIONS = () => new Response(null, { status: 204, headers: CORS });
