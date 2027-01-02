import nodemailer, { type Transporter } from 'nodemailer';

let transport: Transporter | null = null;

export const isMailConfigured = () =>
  Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

/** Sends an enquiry to the sales inbox. Returns { sent: false } when SMTP is not configured. */
export async function sendEnquiry(mail: { subject: string; text: string; replyTo: string }) {
  if (!isMailConfigured()) return { sent: false as const };
  if (!transport) {
    const port = Number(process.env.SMTP_PORT) || 587;
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
  }
  const inbox = process.env.CONTACT_TO || process.env.SMTP_USER;
  await transport.sendMail({ from: process.env.SMTP_FROM || process.env.SMTP_USER, to: inbox, ...mail });
  return { sent: true as const };
}
