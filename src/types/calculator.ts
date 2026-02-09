/**
 * Calculator type definitions
 */

/**
 * Supported mathematical operators
 */
export type Operator = '+' | '-' | '*' | '/';

/**
 * Calculator state interface
 * Used by the calculator reducer to manage state
 */
export interface CalculatorState {
  display: string; // What user sees on the display
  previousValue: number | null; // Left operand for operations
  operator: Operator | null; // Current operator selected
  waitingForOperand: boolean; // Should next digit start a new number?
}

/**
 * Calculator action types
 */
export type CalculatorAction =
  | { type: 'DIGIT'; payload: string }
  | { type: 'OPERATOR'; payload: Operator }
  | { type: 'EQUALS' }
  | { type: 'CLEAR' }
  | { type: 'DECIMAL' };
