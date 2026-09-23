import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Hero } from '../Hero';

describe('Hero Component', () => {
  it('renders flagship headline and positioning copy', () => {
    render(<Hero />);
    expect(screen.getByText(/Sub-100ms Intelligence/i)).toBeInTheDocument();
    expect(screen.getByText(/Frontier Reasoning at Flash Velocity/i)).toBeInTheDocument();
    expect(screen.getByText(/Google DeepMind · Official Frontier Release/i)).toBeInTheDocument();
  });

  it('renders primary and secondary CTA buttons with correct links', () => {
    render(<Hero />);
    const primaryBtn = screen.getByRole('link', { name: /Start Building with 3.8 Flash/i });
    const secondaryBtn = screen.getByRole('link', { name: /Run Live Speed Test/i });

    expect(primaryBtn).toBeInTheDocument();
    expect(secondaryBtn).toBeInTheDocument();
    expect(secondaryBtn).toHaveAttribute('href', '#speed-lab');
  });

  it('renders the 4 live telemetry benchmark metrics', () => {
    render(<Hero />);
    expect(screen.getByText(/98ms/i)).toBeInTheDocument();
    expect(screen.getByText(/Time-to-First-Token/i)).toBeInTheDocument();

    expect(screen.getByText(/265 tok\/s/i)).toBeInTheDocument();
    expect(screen.getByText(/Sustained Generation/i)).toBeInTheDocument();

    expect(screen.getByText(/1,048,576/i)).toBeInTheDocument();
    expect(screen.getByText(/Native Context Window/i)).toBeInTheDocument();

    expect(screen.getByText(/\$0\.075/i)).toBeInTheDocument();
    expect(screen.getByText(/Per 1M Input Tokens/i)).toBeInTheDocument();
  });
});
