import { NextResponse } from 'next/server';
import { CAREERS_EMAIL } from '@/lib/data/site';
import { careersSchema, CV_TYPES, cvExtension, MAX_CV_BYTES } from '@/lib/forms';
import { sendFormEmail } from '@/lib/mail';

export const runtime = 'nodejs';
export const maxDuration = 30;

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const cv = form?.get('cv');
  const parsed = careersSchema.safeParse(form ? Object.fromEntries(form) : null);
  if (!parsed.success || form?.get('website') || !(cv instanceof File)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const extension = cvExtension(cv.name);
  const contentType = Object.hasOwn(CV_TYPES, extension) ? CV_TYPES[extension] : undefined;
  if (!contentType || cv.size === 0 || cv.size > MAX_CV_BYTES) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const { name, email, phone, position, experience, employer, message } = parsed.data;
  try {
    await sendFormEmail({
      to: CAREERS_EMAIL,
      replyTo: { name, address: email },
      subject: `Job application: ${position} - ${name}`,
      fields: [
        ['Name', name],
        ['Email', email],
        ['Phone', phone],
        ['Position', position],
        ['Years of experience', experience],
        ['Current employer', employer],
        ['Message', message],
      ],
      attachment: { filename: cv.name, content: Buffer.from(await cv.arrayBuffer()), contentType },
    });
  } catch (error) {
    console.error('Careers form email failed:', error);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
