import { isMailConfigured, sendEnquiry } from '../../../lib/mailer';

export const runtime = 'nodejs';

const line = (v: unknown, max: number) =>
  (typeof v === 'string' ? v : '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }
  // Honeypot: people never see this field, so a value means a bot filled it in.
  if (line(body?.website, 100)) return Response.json({ ok: true });

  const name = line(body?.name, 120);
  const email = line(body?.email, 200);
  const message = (typeof body?.message === 'string' ? body.message : '').trim().slice(0, 5000);
  if (!name || !message || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) {
    return Response.json({ ok: false, error: 'Name, a valid email and a message are required' }, { status: 400 });
  }
  if (!isMailConfigured()) {
    return Response.json({ ok: false, error: 'Email is not configured' }, { status: 503 });
  }

  const extra =
    body.metadata && typeof body.metadata === 'object'
      ? Object.entries(body.metadata).slice(0, 10).map(([k, v]) => `${line(k, 40)}: ${line(v, 300)}`)
      : [];
  try {
    await sendEnquiry({
      subject: line(body.subject, 200) || 'Website enquiry',
      replyTo: email,
      text: [`Name: ${name}`, `Email: ${email}`, `Phone: ${line(body.phone, 60)}`, ...extra, '', message].join('\n'),
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error('Enquiry email failed:', err instanceof Error ? err.message : err);
    return Response.json({ ok: false, error: 'Unable to send right now' }, { status: 502 });
  }
}
