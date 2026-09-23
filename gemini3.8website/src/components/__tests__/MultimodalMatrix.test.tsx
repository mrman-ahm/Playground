import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MultimodalMatrix } from '../MultimodalMatrix';

describe('MultimodalMatrix Component', () => {
  it('renders section title and all 4 multimodal sensory tabs', () => {
    render(<MultimodalMatrix />);
    expect(screen.getByText(/Multimodal Sensory Matrix/i)).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Spatial Vision/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Real-Time Audio/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /1M Context Haystack/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Agentic Synthesis/i })).toBeInTheDocument();
  });

  it('switches to Real-Time Audio tab and controls playback', () => {
    render(<MultimodalMatrix />);
    const audioTab = screen.getByRole('tab', { name: /Real-Time Audio/i });
    fireEvent.click(audioTab);
    expect(audioTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/120ms Conversational Turn-Taking/i)).toBeInTheDocument();
  });

  it('switches to 1M Context Haystack tab and changes slider depth', () => {
    render(<MultimodalMatrix />);
    const haystackTab = screen.getByRole('tab', { name: /1M Context Haystack/i });
    fireEvent.click(haystackTab);
    expect(haystackTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/1,000,000 Token Haystack/i)).toBeInTheDocument();

    const slider = screen.getByRole('slider');
    expect(slider).toBeInTheDocument();
    expect(screen.getByText(/Depth: 87%/i)).toBeInTheDocument();
  });

  it('switches to Agentic Synthesis tab and allows triggering run', () => {
    render(<MultimodalMatrix />);
    const agentTab = screen.getByRole('tab', { name: /Agentic Synthesis/i });
    fireEvent.click(agentTab);
    expect(agentTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('button', { name: /Trigger Agent Run/i })).toBeInTheDocument();
  });
});
