import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('renders children with default primary variant, md size, and type="button"', () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole('button', { name: 'Click me' });

    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('rcl-btn', 'rcl-btn--primary', 'rcl-btn--md');
  });

  it.each(['primary', 'secondary', 'outline'] as const)(
    'applies the %s variant class',
    (variant) => {
      render(<Button variant={variant}>{variant}</Button>);
      expect(screen.getByRole('button', { name: variant })).toHaveClass(
        `rcl-btn--${variant}`
      );
    }
  );

  it.each(['sm', 'md', 'lg'] as const)('applies the %s size class', (size) => {
    render(<Button size={size}>Size {size}</Button>);
    expect(screen.getByRole('button', { name: `Size ${size}` })).toHaveClass(
      `rcl-btn--${size}`
    );
  });

  it('calls onClick handler when clicked', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Save</Button>);
    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not trigger onClick when disabled', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button disabled onClick={handleClick}>
        Disabled
      </Button>
    );
    const button = screen.getByRole('button', { name: 'Disabled' });

    expect(button).toBeDisabled();
    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('disables button, sets aria-busy, and renders spinner when loading', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button loading onClick={handleClick}>
        Loading
      </Button>
    );
    const button = screen.getByRole('button', { name: 'Loading' });

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button.querySelector('.rcl-btn__spinner')).toBeInTheDocument();

    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('forwards ref and merges custom className and native attributes', () => {
    const ref = createRef<HTMLButtonElement>();

    render(
      <Button ref={ref} type="submit" className="custom-class" data-testid="cta">
        Submit
      </Button>
    );

    const button = screen.getByTestId('cta');
    expect(ref.current).toBe(button);
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toHaveClass('rcl-btn', 'custom-class');
  });

  it('renders left and right icons when not loading, and hides them when loading', () => {
    const { rerender } = render(
      <Button
        leftIcon={<span data-testid="left-icon" />}
        rightIcon={<span data-testid="right-icon" />}
      >
        Action
      </Button>
    );

    expect(screen.getByTestId('left-icon')).toBeInTheDocument();
    expect(screen.getByTestId('right-icon')).toBeInTheDocument();

    rerender(
      <Button
        loading
        leftIcon={<span data-testid="left-icon" />}
        rightIcon={<span data-testid="right-icon" />}
      >
        Action
      </Button>
    );

    expect(screen.queryByTestId('left-icon')).not.toBeInTheDocument();
    expect(screen.queryByTestId('right-icon')).not.toBeInTheDocument();
  });
});
