import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from '@/App';

vi.mock('@/components/CanvasScrollSequence', () => ({
  default: () => <div data-testid="scroll-animation">Frame sequence</div>,
}));

vi.mock('@/components/ScrollReveal', () => ({
  default: ({ children }: { children: import('react').ReactNode }) => <>{children}</>,
}));

afterEach(cleanup);

describe('homepage-only experience', () => {
  it('shows only the scroll animation without unrelated sections or controls', () => {
    const { container } = render(<App />);

    expect(screen.getByTestId('scroll-animation')).toBeInTheDocument();
    expect(container.querySelectorAll('#about, #services, #contact')).toHaveLength(0);
    expect(container.querySelectorAll('header, footer, nav, a, button, form, input, select, textarea')).toHaveLength(0);
  });
});