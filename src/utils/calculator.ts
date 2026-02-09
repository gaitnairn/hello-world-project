/**
 * Pure calculator logic functions
 * These functions are independent of React and UI state
 */

import type { Operator } from '../types/calculator';

/**
 * Performs a calculation between two numbers with the given operator
 * @param left - Left operand
 * @param operator - Mathematical operator
 * @param right - Right operand
 * @returns Result of the calculation, or "Error" for division by zero
 */
export function calculate(
  left: number,
  operator: Operator,
  right: number
): number | 'Error' {
  switch (operator) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '*':
      return left * right;
    case '/':
      // Handle division by zero
      if (right === 0) {
        return 'Error';
      }
      return left / right;
    default:
      // TypeScript ensures this is unreachable
      return 0;
  }
}

/**
 * Formats a value for display in the calculator
 * Handles numbers, error states, and display formatting
 * @param value - Value to format (number or string)
 * @returns Formatted string for display
 */
export function formatDisplay(value: number | string | 'Error'): string {
  // Handle error state
  if (value === 'Error') {
    return 'Error';
  }

  // Handle string input (already formatted)
  if (typeof value === 'string') {
    return value;
  }

  // Handle number formatting
  const num = value;

  // Check if number is too large or needs scientific notation
  const absNum = Math.abs(num);
  if (absNum >= 1e10 || (absNum < 1e-6 && absNum !== 0)) {
    return num.toExponential(6);
  }

  // Format with appropriate decimal places
  // Remove trailing zeros after decimal point
  const formatted = num.toString();

  // Limit display to reasonable length (prevent overflow)
  const maxLength = 12;
  if (formatted.length > maxLength) {
    // Try to round to fit
    const decimalIndex = formatted.indexOf('.');
    if (decimalIndex !== -1) {
      const integerPart = formatted.slice(0, decimalIndex);
      const remainingLength = maxLength - integerPart.length - 1; // -1 for decimal point
      if (remainingLength > 0) {
        return num.toFixed(remainingLength);
      }
    }
    // Fall back to scientific notation if still too long
    return num.toExponential(6);
  }

  return formatted;
}
