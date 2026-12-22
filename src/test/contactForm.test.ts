import { describe, it, expect, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  CONTACT_FORM_ENDPOINT,
  CONTACT_FORM_NAME,
  CONTACT_HONEYPOT_FIELD,
  encodeContactForm,
  submitContactForm,
} from '@/lib/contactForm';

const fields = {
  name: 'Alex Morgan',
  email: 'alex@example.com',
  intent: 'hiring',
  message: 'Hello Ankur, we have a role for you.',
};

const fakeResponse = (status: number) =>
  ({ ok: status >= 200 && status < 300, status }) as Response;

describe('contact form (Netlify Forms)', () => {
  it('sends a URL-encoded body with the form name, honeypot and every field', () => {
    const body = new URLSearchParams(encodeContactForm(fields));
    expect(body.get('form-name')).toBe(CONTACT_FORM_NAME);
    expect(body.get(CONTACT_HONEYPOT_FIELD)).toBe('');
    expect(body.get('name')).toBe(fields.name);
    expect(body.get('email')).toBe(fields.email);
    expect(body.get('intent')).toBe(fields.intent);
    expect(body.get('message')).toBe(fields.message);
  });

  it('resolves only on a 2xx response', async () => {
    const fetchMock = vi.fn().mockResolvedValue(fakeResponse(200));
    await expect(submitContactForm(fields, fetchMock)).resolves.toBeUndefined();
    expect(fetchMock).toHaveBeenCalledWith(
      CONTACT_FORM_ENDPOINT,
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      }),
    );
  });

  it.each([404, 405, 500])('rejects when Netlify answers %i', async (status) => {
    const fetchMock = vi.fn().mockResolvedValue(fakeResponse(status));
    await expect(submitContactForm(fields, fetchMock)).rejects.toThrow(String(status));
  });

  it('rejects on a network error', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(submitContactForm(fields, fetchMock)).rejects.toThrow('Failed to fetch');
  });

  it('matches the static skeleton form Netlify detects at deploy time', () => {
    const html = fs.readFileSync(path.resolve(__dirname, '../../public/__forms.html'), 'utf-8');
    expect(html).toContain(`name="${CONTACT_FORM_NAME}"`);
    expect(html).toContain('data-netlify="true"');
    expect(html).toContain(`netlify-honeypot="${CONTACT_HONEYPOT_FIELD}"`);
    const submitted = [...new URLSearchParams(encodeContactForm(fields)).keys()];
    for (const field of submitted) {
      expect(html, `field "${field}" missing from __forms.html`).toContain(`name="${field}"`);
    }
  });
});
