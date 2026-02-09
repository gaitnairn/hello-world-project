/**
 * Display component - Shows calculator display value
 */

import styles from './Display.module.css';

export interface DisplayProps {
  value: string;
}

/**
 * Calculator display component
 * Shows the current number, result, or error message
 */
export function Display({ value }: DisplayProps) {
  return (
    <div className={styles.display} role="status" aria-live="polite" aria-label="Calculator display">
      <div className={styles.value}>{value}</div>
    </div>
  );
}
