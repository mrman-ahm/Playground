import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from '../App';

describe('App Integration', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue({
      clearRect: vi.fn(),
      beginPath: vi.fn(),
      arc: vi.fn(),
      fill: vi.fn(),
      stroke: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
    });
  });

  it('renders complete full page with all sections and skip-to-content accessibility link', () => {
    render(<App />);

    // Accessibility skip link
    const skipLink = screen.getByText(/Skip to main content/i);
    expect(skipLink).toBeInTheDocument();
    expect(skipLink).toHaveAttribute('href', '#main-content');

    // Key Sections
    expect(screen.getByText(/Sub-100ms Intelligence/i)).toBeInTheDocument();
    expect(screen.getByText(/Experience 265 tok\/s Frontier Throughput/i)).toBeInTheDocument();
    expect(screen.getByText(/Multimodal Sensory Matrix/i)).toBeInTheDocument();
    expect(screen.getByText(/Verified Frontier Performance/i)).toBeInTheDocument();
    expect(screen.getByText(/Developer Studio & API Hub/i)).toBeInTheDocument();
    expect(screen.getByText(/Enterprise Security & Cloud Economics/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Deploy Gemini 3.8 Flash in production today/i })
    ).toBeInTheDocument();
  });
});
