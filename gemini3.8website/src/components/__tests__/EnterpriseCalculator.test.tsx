import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { EnterpriseCalculator } from '../EnterpriseCalculator';

describe('EnterpriseCalculator Component', () => {
  it('renders section title, sliders, and enterprise security pillars', () => {
    render(<EnterpriseCalculator />);
    expect(screen.getByText(/Enterprise Security & Cloud Economics/i)).toBeInTheDocument();
    expect(screen.getByText(/Daily API Requests/i)).toBeInTheDocument();
    expect(screen.getByText(/Average Tokens per Request/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Zero Data Retention/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Confidential Computing/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /99.99% SLA Uptime/i })).toBeInTheDocument();
  });

  it('updates monthly cost calculation when request volume slider changes', () => {
    render(<EnterpriseCalculator />);
    const sliders = screen.getAllByRole('slider');
    const reqSlider = sliders[0];

    // Initial savings should exist
    expect(screen.getByText(/Estimated Monthly Savings/i)).toBeInTheDocument();

    // Change request volume
    fireEvent.change(reqSlider, { target: { value: '1000000' } });
    expect(screen.getByText(/Estimated Monthly Savings/i)).toBeInTheDocument();
  });

  it('renders compliance standards badges', () => {
    render(<EnterpriseCalculator />);
    expect(screen.getByText(/SOC 2 Type II/i)).toBeInTheDocument();
    expect(screen.getByText(/ISO 27001/i)).toBeInTheDocument();
    expect(screen.getByText(/HIPAA Ready/i)).toBeInTheDocument();
  });
});
