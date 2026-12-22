import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Footer from '../components/Footer';
import Contact from '../pages/Contact';
import { CONTACT_EMAILS, PROFILE } from '../data/profile';

const { primaryEmail, alternateEmail } = PROFILE.contact;

describe('contact emails', () => {
  it('labels the primary and secondary email', () => {
    expect(CONTACT_EMAILS).toEqual([
      { label: 'Primary email', address: primaryEmail },
      { label: 'Secondary email', address: alternateEmail },
    ]);
  });

  it.each([
    ['Contact page', Contact],
    ['footer', Footer],
  ])('shows both emails with mail links and copy buttons in the %s', async (_name, Component) => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    const { container } = render(
      <MemoryRouter>
        <Component />
      </MemoryRouter>
    );
    for (const { label, address } of CONTACT_EMAILS) {
      expect(container.querySelector(`a[href="mailto:${address}"]`)).not.toBeNull();
      fireEvent.click(screen.getByRole('button', { name: `Copy ${label.toLowerCase()}` }));
      await waitFor(() => expect(writeText).toHaveBeenCalledWith(address));
    }
  });

  it('shows both emails when the message could not be sent', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));
    const { container } = render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>
    );
    const find = (selector: string) => container.querySelector(selector) as Element;
    fireEvent.change(find('input[name="name"]'), { target: { name: 'name', value: 'Test' } });
    fireEvent.change(find('input[name="email"]'), { target: { name: 'email', value: 't@example.com' } });
    fireEvent.submit(find('form'));
    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toContain(primaryEmail);
    expect(alert.textContent).toContain(alternateEmail);
    vi.unstubAllGlobals();
  });
});
