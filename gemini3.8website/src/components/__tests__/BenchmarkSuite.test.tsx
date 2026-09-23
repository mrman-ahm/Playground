import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BenchmarkSuite } from '../BenchmarkSuite';

describe('BenchmarkSuite Component', () => {
  it('renders section title, subtitle, and benchmark metrics', () => {
    render(<BenchmarkSuite />);
    expect(screen.getByText(/Verified Frontier Performance/i)).toBeInTheDocument();
    expect(screen.getByText(/SWE-bench Verified/i)).toBeInTheDocument();
    expect(screen.getByText(/MATH 500/i)).toBeInTheDocument();
    expect(screen.getByText(/GPQA Diamond/i)).toBeInTheDocument();
  });

  it('renders competitor names for comparison', () => {
    render(<BenchmarkSuite />);
    expect(screen.getAllByText(/Gemini 3.8 Flash/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/GPT-4o mini/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Claude 3.5 Haiku/i).length).toBeGreaterThan(0);
  });

  it('filters benchmarks by category', () => {
    render(<BenchmarkSuite />);
    const codingFilterBtn = screen.getByRole('button', { name: /Coding & Agents/i });
    fireEvent.click(codingFilterBtn);
    expect(screen.getByText(/SWE-bench Verified/i)).toBeInTheDocument();
  });

  it('switches to Cost or Latency metric mode', () => {
    render(<BenchmarkSuite />);
    const latencyBtn = screen.getByRole('button', { name: /Latency \(TTFT\)/i });
    fireEvent.click(latencyBtn);
    expect(screen.getByText(/Time-to-First-Token in milliseconds/i)).toBeInTheDocument();
  });
});
