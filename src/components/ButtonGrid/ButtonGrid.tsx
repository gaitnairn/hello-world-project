/**
 * ButtonGrid component - Grid layout for calculator buttons
 */

import { ReactNode } from 'react';
import styles from './ButtonGrid.module.css';

export interface ButtonGridProps {
  children: ReactNode;
}

/**
 * Calculator button grid layout
 * Uses CSS Grid to arrange buttons in a 4x4 grid
 */
export function ButtonGrid({ children }: ButtonGridProps) {
  return <div className={styles.grid}>{children}</div>;
}
