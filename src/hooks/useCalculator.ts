/**
 * useCalculator hook - React integration for calculator state management
 * Wraps the calculator reducer with convenient action handlers
 */

import { useReducer, useCallback } from 'react';
import { calculatorReducer, getInitialState } from '../utils/calculatorReducer';
import type { Operator } from '../types/calculator';

/**
 * Custom hook for calculator functionality
 * Returns state and action handlers
 */
export function useCalculator() {
  const [state, dispatch] = useReducer(calculatorReducer, getInitialState());

  // Handler for digit button presses
  const handleDigit = useCallback((digit: string) => {
    dispatch({ type: 'DIGIT', payload: digit });
  }, []);

  // Handler for operator button presses
  const handleOperator = useCallback((operator: Operator) => {
    dispatch({ type: 'OPERATOR', payload: operator });
  }, []);

  // Handler for equals button press
  const handleEquals = useCallback(() => {
    dispatch({ type: 'EQUALS' });
  }, []);

  // Handler for clear button press
  const handleClear = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  // Handler for decimal button press
  const handleDecimal = useCallback(() => {
    dispatch({ type: 'DECIMAL' });
  }, []);

  return {
    display: state.display,
    handleDigit,
    handleOperator,
    handleEquals,
    handleClear,
    handleDecimal,
  };
}
