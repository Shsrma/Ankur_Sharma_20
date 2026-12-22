/**
 * Contact form submission through Netlify Forms.
 *
 * Netlify detects forms in the built HTML at deploy time, so a static copy of this
 * form lives in public/__forms.html. Its name and field names must match the ones
 * submitted here exactly, or Netlify rejects the submission.
 */

export const CONTACT_FORM_NAME = 'contact';
export const CONTACT_HONEYPOT_FIELD = 'bot-field';

/** POST target: the static skeleton file, so the SPA fallback never handles the request. */
export const CONTACT_FORM_ENDPOINT = '/__forms.html';

export interface ContactFormFields {
  name: string;
  email: string;
  intent: string;
  message: string;
  /** Honeypot: real visitors never see or fill it. Netlify rejects submissions where it has a value. */
  [CONTACT_HONEYPOT_FIELD]?: string;
}

export function encodeContactForm(fields: ContactFormFields): string {
  const params = new URLSearchParams();
  params.set('form-name', CONTACT_FORM_NAME);
  params.set(CONTACT_HONEYPOT_FIELD, fields[CONTACT_HONEYPOT_FIELD] ?? '');
  params.set('name', fields.name);
  params.set('email', fields.email);
  params.set('intent', fields.intent);
  params.set('message', fields.message);
  return params.toString();
}

/**
 * Sends the form. Resolves only when Netlify answers with a 2xx status;
 * throws on any other status or on a network error, so the caller never shows
 * "sent" for a message that was not accepted.
 */
export async function submitContactForm(
  fields: ContactFormFields,
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  const response = await fetchImpl(CONTACT_FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: encodeContactForm(fields),
  });

  if (!response.ok) {
    throw new Error(`Form submission failed with status ${response.status}`);
  }
}
