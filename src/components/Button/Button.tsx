/**
 * Button component - Calculator button with variant styling
 */

import styles from './Button.module.css';

export type ButtonVariant = 'number' | 'operator' | 'function';

export interface ButtonProps {
  value: string;
  onClick: (value: string) => void;
  variant?: ButtonVariant;
}

/**
 * Calculator button component
 * Supports different visual styles based on button type
 */
export function Button({ value, onClick, variant = 'number' }: ButtonProps) {
  const handleClick = () => {
    onClick(value);
  };

  return (
    <button
      className={`${styles.button} ${styles[variant]}`}
      onClick={handleClick}
      type="button"
      aria-label={value}
    >
      {value}
    </button>
  );
}
