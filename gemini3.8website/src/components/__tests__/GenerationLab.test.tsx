import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GenerationLab } from '../GenerationLab';

describe('GenerationLab Component', () => {
  it('renders section title, subtitle, and speed comparison controls', () => {
    render(<GenerationLab />);
    expect(screen.getByText(/Interactive Speed Lab/i)).toBeInTheDocument();
    expect(screen.getByText(/Experience 265 tok\/s Frontier Throughput/i)).toBeInTheDocument();
    expect(screen.getByText(/Gemini 3.8 Flash \(265 tok\/s\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Legacy LLM \(55 tok\/s\)/i)).toBeInTheDocument();
  });

  it('renders all 4 preset technical prompts', () => {
    render(<GenerationLab />);
    expect(screen.getByRole('tab', { name: /Rust Raft Consensus/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Quantitative Arbitrage/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /4K Drone Telemetry/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Agent Tool Execution/i })).toBeInTheDocument();
  });

  it('allows switching prompts and resets state', () => {
    render(<GenerationLab />);
    const quantPromptBtn = screen.getByRole('tab', { name: /Quantitative Arbitrage/i });
    fireEvent.click(quantPromptBtn);
    expect(quantPromptBtn).toHaveAttribute('aria-selected', 'true');
  });

  it('provides stream execution button and instant mode execution', () => {
    render(<GenerationLab />);
    const instantBtn = screen.getByText(/Instant Burst/i);
    fireEvent.click(instantBtn);

    const runBtn = screen.getByRole('button', { name: /Run Prompt/i });
    fireEvent.click(runBtn);

    // In instant mode, full response is rendered immediately
    expect(screen.getByText(/Generated Tokens:/i)).toBeInTheDocument();
  });

  it('copies generated output to clipboard', async () => {
    Object.assign(navigator, {
      clipboard: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    });

    render(<GenerationLab />);
    const instantBtn = screen.getByText(/Instant Burst/i);
    fireEvent.click(instantBtn);
    const runBtn = screen.getByRole('button', { name: /Run Prompt/i });
    fireEvent.click(runBtn);

    const copyBtn = screen.getByRole('button', { name: /Copy/i });
    fireEvent.click(copyBtn);

    expect(navigator.clipboard.writeText).toHaveBeenCalled();
  });
});
