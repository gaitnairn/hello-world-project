/**
 * Calculator reducer - manages calculator state transitions
 * Handles all calculator actions and edge cases
 */

import type { CalculatorState, CalculatorAction } from '../types/calculator';
import { calculate, formatDisplay } from './calculator';

/**
 * Creates the initial state for the calculator
 */
export function getInitialState(): CalculatorState {
  return {
    display: '0',
    previousValue: null,
    operator: null,
    waitingForOperand: false,
  };
}

/**
 * Calculator reducer function
 * Handles state transitions based on user actions
 */
export function calculatorReducer(
  state: CalculatorState,
  action: CalculatorAction
): CalculatorState {
  switch (action.type) {
    case 'DIGIT': {
      const digit = action.payload;

      // If in error state, clear and start fresh
      if (state.display === 'Error') {
        return {
          ...getInitialState(),
          display: digit,
        };
      }

      // If waiting for operand, start new number
      if (state.waitingForOperand) {
        return {
          ...state,
          display: digit,
          waitingForOperand: false,
        };
      }

      // Handle leading zero replacement
      if (state.display === '0') {
        return {
          ...state,
          display: digit,
        };
      }

      // Append digit to display
      return {
        ...state,
        display: state.display + digit,
      };
    }

    case 'OPERATOR': {
      const newOperator = action.payload;
      const currentValue = parseFloat(state.display);

      // If in error state, clear and start fresh
      if (state.display === 'Error') {
        return getInitialState();
      }

      // If we have a pending operation, calculate it first (operator chaining)
      if (state.previousValue !== null && state.operator && !state.waitingForOperand) {
        const result = calculate(state.previousValue, state.operator, currentValue);

        return {
          display: typeof result === 'number' ? formatDisplay(result) : result,
          previousValue: typeof result === 'number' ? result : null,
          operator: typeof result === 'number' ? newOperator : null,
          waitingForOperand: true,
        };
      }

      // Store current value and operator
      return {
        ...state,
        previousValue: currentValue,
        operator: newOperator,
        waitingForOperand: true,
      };
    }

    case 'EQUALS': {
      const currentValue = parseFloat(state.display);

      // If in error state, do nothing
      if (state.display === 'Error') {
        return state;
      }

      // If no operator or no previous value, do nothing (empty operation)
      if (state.operator === null || state.previousValue === null) {
        return state;
      }

      // Calculate result
      const result = calculate(state.previousValue, state.operator, currentValue);

      return {
        display: typeof result === 'number' ? formatDisplay(result) : result,
        previousValue: null,
        operator: null,
        waitingForOperand: true,
      };
    }

    case 'DECIMAL': {
      // If in error state, start fresh with "0."
      if (state.display === 'Error') {
        return {
          ...getInitialState(),
          display: '0.',
        };
      }

      // If waiting for operand, start new number with "0."
      if (state.waitingForOperand) {
        return {
          ...state,
          display: '0.',
          waitingForOperand: false,
        };
      }

      // If display already contains decimal, do nothing (prevent multiple decimals)
      if (state.display.includes('.')) {
        return state;
      }

      // Append decimal point
      return {
        ...state,
        display: state.display + '.',
      };
    }

    case 'CLEAR': {
      // Reset to initial state
      return getInitialState();
    }

    default:
      return state;
  }
}
