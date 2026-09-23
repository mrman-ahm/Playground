import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DeveloperStudio } from '../DeveloperStudio';

describe('DeveloperStudio Component', () => {
  it('renders section title and SDK language tabs', () => {
    render(<DeveloperStudio />);
    expect(screen.getByText(/Developer Studio & API Hub/i)).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Python/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /TypeScript/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /^Go/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /cURL/i })).toBeInTheDocument();
  });

  it('switches language tabs and renders corresponding code snippet', () => {
    render(<DeveloperStudio />);
    const tsTab = screen.getByRole('tab', { name: /TypeScript/i });
    fireEvent.click(tsTab);
    expect(tsTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('quickstart.ts')).toBeInTheDocument();
  });

  it('allows executing a test API simulation call', () => {
    render(<DeveloperStudio />);
    const runApiBtn = screen.getByRole('button', { name: /Test Endpoint Simulation/i });
    expect(runApiBtn).toBeInTheDocument();

    fireEvent.click(runApiBtn);
    expect(screen.getByText(/200 OK/i)).toBeInTheDocument();
    expect(screen.getAllByText(/gemini-3.8-flash/i).length).toBeGreaterThan(0);
  });

  it('copies code snippet to clipboard', async () => {
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    });

    render(<DeveloperStudio />);
    const copyBtn = screen.getByRole('button', { name: /Copy Code/i });
    fireEvent.click(copyBtn);

    expect(navigator.clipboard.writeText).toHaveBeenCalled();
  });
});
