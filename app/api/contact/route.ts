import { NextResponse } from 'next/server';
import { CONTACT } from '@/lib/data/site';
import { contactSchema } from '@/lib/forms';
import { sendFormEmail } from '@/lib/mail';

export const runtime = 'nodejs';
export const maxDuration = 30;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);
  // "website" is a hidden field that only bots fill in.
  if (!parsed.success || body.website) return NextResponse.json({ ok: false }, { status: 400 });

  const { name, email, phone, projectType, message } = parsed.data;
  try {
    await sendFormEmail({
      to: CONTACT.email,
      replyTo: { name, address: email },
      subject: `Website enquiry: ${projectType} - ${name}`,
      fields: [
        ['Name', name],
        ['Email', email],
        ['Phone', phone],
        ['Project type', projectType],
        ['Message', message],
      ],
    });
  } catch (error) {
    console.error('Contact form email failed:', error);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
