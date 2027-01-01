import type { ReactNode } from 'react';
import { CONTACT, telHref } from '@/lib/data/site';

/** Shared field shell: label, required marker, error text. */
export function Field({
  label,
  htmlFor,
  required,
  error,
  hint,
  dark,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  hint?: string;
  /** Use light label text on dark form surfaces (e.g. the homepage contact form). */
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className={`mb-1.5 block text-sm font-medium ${dark ? 'text-white' : 'text-brand-dark'}`}
      >
        {label}
        {required && <span className="text-brand-green"> *</span>}
        {!required && (
          <span className={`ml-1 text-xs font-normal ${dark ? 'text-white/50' : 'text-brand-muted'}`}>
            (optional)
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className={`mt-1 text-xs ${dark ? 'text-white/50' : 'text-brand-muted'}`}>{hint}</p>}
      {error && <p className={`mt-1 text-xs font-medium ${dark ? 'text-red-300' : 'text-red-600'}`}>{error}</p>}
    </div>
  );
}

export const inputClass =
  'w-full rounded-lg border border-brand-stone bg-white px-3.5 py-2.5 text-sm text-brand-dark placeholder:text-brand-muted/60 transition-colors focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20';

/** Hidden from people; bots that fill it in are rejected by the API routes. */
export function Honeypot() {
  return (
    <div className="hidden" aria-hidden>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-label="Leave this empty" />
    </div>
  );
}

/** Reads the honeypot from the submitted form element. */
export const honeypotValue = (form: EventTarget | null | undefined) =>
  form instanceof HTMLFormElement ? String(new FormData(form).get('website') ?? '') : '';

/** Shown when a submission could not be emailed, with other ways to get in touch. */
export function SendError({ dark }: { dark?: boolean }) {
  const email = CONTACT.supportEmail;
  const phone = CONTACT.phones[0];
  return (
    <p role="alert" className={`mt-5 text-sm font-medium ${dark ? 'text-red-300' : 'text-red-600'}`}>
      Sorry, this could not be sent. Please try again, call{' '}
      <a className="underline" href={telHref(phone)}>{phone}</a> or email{' '}
      <a className="underline" href={`mailto:${email}`}>{email}</a>.
    </p>
  );
}
