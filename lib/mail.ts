import nodemailer from 'nodemailer';

interface FormEmail {
  to: string;
  replyTo: { name: string; address: string };
  subject: string;
  fields: [label: string, value: string | number | undefined][];
  attachment?: { filename: string; content: Buffer; contentType: string };
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ');

/**
 * Sends a form submission through Zoho SMTP. Throws unless the server accepts
 * the message, so callers can only report success for mail that was really sent.
 */
export async function sendFormEmail({ to, replyTo, subject, fields, attachment }: FormEmail) {
  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) throw new Error('SMTP_USER and SMTP_PASS are not set');

  const port = Number(process.env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.zoho.com',
    port,
    secure: port === 465,
    requireTLS: true,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 25_000,
  });

  await transport.sendMail({
    // Zoho only accepts mail sent from the account that logged in.
    from: { name: 'Vonlan Website', address: SMTP_USER },
    to,
    replyTo: { name: oneLine(replyTo.name), address: replyTo.address },
    subject: oneLine(subject),
    text: fields.map(([label, value]) => `${label}: ${value === undefined || value === '' ? '-' : value}`).join('\n\n'),
    attachments: attachment ? [attachment] : [],
  });
}
