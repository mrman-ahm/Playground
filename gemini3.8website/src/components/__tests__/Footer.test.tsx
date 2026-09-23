import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Footer } from '../Footer';

describe('Footer Component', () => {
  it('renders conversion finale CTA and buttons', () => {
    render(<Footer />);
    expect(
      screen.getByRole('heading', { name: /Deploy Gemini 3.8 Flash in production today/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Get API Key Instantly/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Read Documentation/i })).toBeInTheDocument();
  });

  it('renders all ecosystem footer columns and links', () => {
    render(<Footer />);
    expect(screen.getByText(/Models & Infrastructure/i)).toBeInTheDocument();
    expect(screen.getByText(/Developer Ecosystem/i)).toBeInTheDocument();
    expect(screen.getByText(/Trust & Responsible AI/i)).toBeInTheDocument();
    expect(screen.getByText(/Enterprise & Legal/i)).toBeInTheDocument();
  });

  it('renders live TPU mesh operational status badge', () => {
    render(<Footer />);
    expect(screen.getByText(/All Systems Operational/i)).toBeInTheDocument();
    expect(screen.getByText(/Google Global TPU Mesh/i)).toBeInTheDocument();
  });
});
