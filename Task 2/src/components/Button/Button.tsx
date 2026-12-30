import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style variant of the button. */
  variant?: ButtonVariant;
  /** Size preset controlling padding and font size. */
  size?: ButtonSize;
  /** Displays a loading spinner and disables interaction. */
  loading?: boolean;
  /** Expands the button to fill the width of its container. */
  fullWidth?: boolean;
  /** Optional element rendered before the label. */
  leftIcon?: ReactNode;
  /** Optional element rendered after the label. */
  rightIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      disabled = false,
      type = 'button',
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    const classes = [
      'rcl-btn',
      `rcl-btn--${variant}`,
      `rcl-btn--${size}`,
      fullWidth ? 'rcl-btn--full-width' : '',
      loading ? 'rcl-btn--loading' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading && <span className="rcl-btn__spinner" aria-hidden="true" />}
        {!loading && leftIcon && (
          <span className="rcl-btn__icon" aria-hidden="true">
            {leftIcon}
          </span>
        )}
        <span className="rcl-btn__label">{children}</span>
        {!loading && rightIcon && (
          <span className="rcl-btn__icon" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
