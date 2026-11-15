import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';

import Index from '../pages/Index';
import About from '../pages/About';
import Experience from '../pages/Experience';
import Skills from '../pages/Skills';
import Projects from '../pages/Projects';
import Certifications from '../pages/Certifications';
import Education from '../pages/Education';
import Achievements from '../pages/Achievements';
import Activity from '../pages/Activity';
import Contact from '../pages/Contact';
import Privacy from '../pages/Privacy';
import Admin from '../pages/Admin';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
});

const renderWithProviders = (ui: React.ReactElement) => {
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>{ui}</BrowserRouter>
    </QueryClientProvider>
  );
};

describe('All Pages Render Check', () => {
  it('renders Index page without crashing', () => {
    const { container } = renderWithProviders(<Index />);
    expect(container).toBeTruthy();
  });

  it('renders About page without crashing', () => {
    const { container } = renderWithProviders(<About />);
    expect(container).toBeTruthy();
  });

  it('renders Experience page without crashing', () => {
    const { container } = renderWithProviders(<Experience />);
    expect(container).toBeTruthy();
  });

  it('renders Skills page without crashing', () => {
    const { container } = renderWithProviders(<Skills />);
    expect(container).toBeTruthy();
  });

  it('renders Projects page without crashing', () => {
    const { container } = renderWithProviders(<Projects />);
    expect(container).toBeTruthy();
  });

  it('renders Certifications page without crashing', () => {
    const { container } = renderWithProviders(<Certifications />);
    expect(container).toBeTruthy();
  });

  it('renders Education page without crashing', () => {
    const { container } = renderWithProviders(<Education />);
    expect(container).toBeTruthy();
  });

  it('renders Achievements page without crashing', () => {
    const { container } = renderWithProviders(<Achievements />);
    expect(container).toBeTruthy();
  });

  it('renders Activity page without crashing', () => {
    const { container } = renderWithProviders(<Activity />);
    expect(container).toBeTruthy();
  });

  it('renders Contact page without crashing', () => {
    const { container } = renderWithProviders(<Contact />);
    expect(container).toBeTruthy();
  });

  it('renders Privacy page without crashing', () => {
    const { container } = renderWithProviders(<Privacy />);
    expect(container).toBeTruthy();
  });

  it('renders Admin page without crashing', () => {
    const { container } = renderWithProviders(<Admin />);
    expect(container).toBeTruthy();
  });
});
