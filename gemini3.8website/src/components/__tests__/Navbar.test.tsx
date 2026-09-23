import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Navbar } from '../Navbar';

describe('Navbar', () => {
  it('renders brand identity and live status pill', () => {
    render(<Navbar />);
    expect(screen.getByText(/Gemini 3.8 Flash/i)).toBeInTheDocument();
    expect(screen.getByText(/v3.8 Stable/i)).toBeInTheDocument();
  });

  it('renders desktop navigation links', () => {
    render(<Navbar />);
    expect(screen.getByText('Speed Lab')).toBeInTheDocument();
    expect(screen.getByText('Multimodal')).toBeInTheDocument();
    expect(screen.getByText('Benchmarks')).toBeInTheDocument();
    expect(screen.getByText('API Studio')).toBeInTheDocument();
  });

  it('renders CTA action buttons', () => {
    render(<Navbar />);
    expect(screen.getByRole('link', { name: /Docs/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Get API Key/i })).toBeInTheDocument();
  });

  it('toggles mobile menu on button click', () => {
    render(<Navbar />);
    const menuButton = screen.getByLabelText(/Toggle Menu/i);
    expect(menuButton).toBeInTheDocument();

    // Mobile menu starts closed or hidden
    expect(screen.queryByTestId('mobile-menu')).not.toBeInTheDocument();

    // Click to open
    fireEvent.click(menuButton);
    expect(screen.getByTestId('mobile-menu')).toBeInTheDocument();

    // Click again to close
    fireEvent.click(menuButton);
    expect(screen.queryByTestId('mobile-menu')).not.toBeInTheDocument();
  });
});
