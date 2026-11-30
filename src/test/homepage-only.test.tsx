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
  it('keeps the scroll animation and page sections without clickable controls', () => {
    const { container } = render(<App />);

    expect(screen.getByTestId('scroll-animation')).toBeInTheDocument();
    expect(container.querySelector('#about')).toBeInTheDocument();
    expect(container.querySelector('#services')).toBeInTheDocument();
    expect(container.querySelector('#contact')).toBeInTheDocument();
    expect(container.querySelectorAll('button:not(:disabled), a')).toHaveLength(0);
    expect(container.querySelectorAll('button')).toHaveLength(1);
    expect(container.querySelector('button')).toBeDisabled();
    expect(container.querySelectorAll('input:not(:disabled), select:not(:disabled), textarea:not(:disabled)')).toHaveLength(0);
  });
});