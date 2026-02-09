/**
 * Unit tests for calculator reducer
 */

import { calculatorReducer, getInitialState } from './calculatorReducer';
import type { CalculatorState } from '../types/calculator';

describe('calculatorReducer', () => {
  describe('getInitialState', () => {
    it('should return correct initial state', () => {
      const state = getInitialState();
      expect(state).toEqual({
        display: '0',
        previousValue: null,
        operator: null,
        waitingForOperand: false,
      });
    });
  });

  describe('DIGIT action', () => {
    it('should replace display when starting fresh', () => {
      const state = getInitialState();
      const newState = calculatorReducer(state, { type: 'DIGIT', payload: '5' });
      expect(newState.display).toBe('5');
    });

    it('should append digit to existing display', () => {
      const state: CalculatorState = {
        display: '12',
        previousValue: null,
        operator: null,
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'DIGIT', payload: '3' });
      expect(newState.display).toBe('123');
    });

    it('should replace display when waiting for operand', () => {
      const state: CalculatorState = {
        display: '5',
        previousValue: 5,
        operator: '+',
        waitingForOperand: true,
      };
      const newState = calculatorReducer(state, { type: 'DIGIT', payload: '3' });
      expect(newState.display).toBe('3');
      expect(newState.waitingForOperand).toBe(false);
    });

    it('should clear error state and start fresh with digit', () => {
      const state: CalculatorState = {
        display: 'Error',
        previousValue: null,
        operator: null,
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'DIGIT', payload: '7' });
      expect(newState.display).toBe('7');
      expect(newState.previousValue).toBe(null);
      expect(newState.operator).toBe(null);
    });

    it('should replace leading zero with digit', () => {
      const state = getInitialState();
      const newState = calculatorReducer(state, { type: 'DIGIT', payload: '8' });
      expect(newState.display).toBe('8');
    });

    it('should allow multiple zeros', () => {
      const state: CalculatorState = {
        display: '10',
        previousValue: null,
        operator: null,
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'DIGIT', payload: '0' });
      expect(newState.display).toBe('100');
    });
  });

  describe('OPERATOR action', () => {
    it('should store operator and previous value', () => {
      const state: CalculatorState = {
        display: '5',
        previousValue: null,
        operator: null,
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'OPERATOR', payload: '+' });
      expect(newState.previousValue).toBe(5);
      expect(newState.operator).toBe('+');
      expect(newState.waitingForOperand).toBe(true);
    });

    it('should calculate pending operation before storing new operator (operator chaining)', () => {
      const state: CalculatorState = {
        display: '3',
        previousValue: 5,
        operator: '+',
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'OPERATOR', payload: '-' });
      expect(newState.display).toBe('8');
      expect(newState.previousValue).toBe(8);
      expect(newState.operator).toBe('-');
      expect(newState.waitingForOperand).toBe(true);
    });

    it('should not calculate when waiting for operand', () => {
      const state: CalculatorState = {
        display: '5',
        previousValue: 5,
        operator: '+',
        waitingForOperand: true,
      };
      const newState = calculatorReducer(state, { type: 'OPERATOR', payload: '-' });
      expect(newState.display).toBe('5');
      expect(newState.previousValue).toBe(5);
      expect(newState.operator).toBe('-');
    });

    it('should handle operator chaining with multiplication', () => {
      const state: CalculatorState = {
        display: '4',
        previousValue: 10,
        operator: '*',
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'OPERATOR', payload: '/' });
      expect(newState.display).toBe('40');
      expect(newState.previousValue).toBe(40);
      expect(newState.operator).toBe('/');
    });

    it('should clear error state and reset', () => {
      const state: CalculatorState = {
        display: 'Error',
        previousValue: null,
        operator: null,
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'OPERATOR', payload: '+' });
      expect(newState).toEqual(getInitialState());
    });

    it('should handle division by zero in operator chaining', () => {
      const state: CalculatorState = {
        display: '0',
        previousValue: 10,
        operator: '/',
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'OPERATOR', payload: '+' });
      expect(newState.display).toBe('Error');
      expect(newState.previousValue).toBe(null);
      expect(newState.operator).toBe(null);
    });
  });

  describe('EQUALS action', () => {
    it('should calculate result and reset operator', () => {
      const state: CalculatorState = {
        display: '3',
        previousValue: 5,
        operator: '+',
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'EQUALS' });
      expect(newState.display).toBe('8');
      expect(newState.previousValue).toBe(null);
      expect(newState.operator).toBe(null);
      expect(newState.waitingForOperand).toBe(true);
    });

    it('should do nothing when no operator (empty operation)', () => {
      const state: CalculatorState = {
        display: '5',
        previousValue: null,
        operator: null,
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'EQUALS' });
      expect(newState).toEqual(state);
    });

    it('should do nothing when no previous value', () => {
      const state: CalculatorState = {
        display: '5',
        previousValue: null,
        operator: '+',
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'EQUALS' });
      expect(newState).toEqual(state);
    });

    it('should handle division by zero', () => {
      const state: CalculatorState = {
        display: '0',
        previousValue: 10,
        operator: '/',
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'EQUALS' });
      expect(newState.display).toBe('Error');
      expect(newState.previousValue).toBe(null);
      expect(newState.operator).toBe(null);
    });

    it('should do nothing when in error state', () => {
      const state: CalculatorState = {
        display: 'Error',
        previousValue: null,
        operator: null,
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'EQUALS' });
      expect(newState).toEqual(state);
    });

    it('should calculate subtraction', () => {
      const state: CalculatorState = {
        display: '3',
        previousValue: 10,
        operator: '-',
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'EQUALS' });
      expect(newState.display).toBe('7');
    });

    it('should calculate multiplication', () => {
      const state: CalculatorState = {
        display: '4',
        previousValue: 5,
        operator: '*',
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'EQUALS' });
      expect(newState.display).toBe('20');
    });

    it('should calculate division', () => {
      const state: CalculatorState = {
        display: '2',
        previousValue: 10,
        operator: '/',
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'EQUALS' });
      expect(newState.display).toBe('5');
    });
  });

  describe('DECIMAL action', () => {
    it('should append decimal point to display', () => {
      const state: CalculatorState = {
        display: '5',
        previousValue: null,
        operator: null,
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'DECIMAL' });
      expect(newState.display).toBe('5.');
    });

    it('should start new number with "0." when waiting for operand', () => {
      const state: CalculatorState = {
        display: '5',
        previousValue: 5,
        operator: '+',
        waitingForOperand: true,
      };
      const newState = calculatorReducer(state, { type: 'DECIMAL' });
      expect(newState.display).toBe('0.');
      expect(newState.waitingForOperand).toBe(false);
    });

    it('should prevent multiple decimals', () => {
      const state: CalculatorState = {
        display: '5.3',
        previousValue: null,
        operator: null,
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'DECIMAL' });
      expect(newState.display).toBe('5.3');
    });

    it('should clear error state and start with "0."', () => {
      const state: CalculatorState = {
        display: 'Error',
        previousValue: null,
        operator: null,
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'DECIMAL' });
      expect(newState.display).toBe('0.');
    });

    it('should append decimal to "0"', () => {
      const state = getInitialState();
      const newState = calculatorReducer(state, { type: 'DECIMAL' });
      expect(newState.display).toBe('0.');
    });
  });

  describe('CLEAR action', () => {
    it('should reset to initial state', () => {
      const state: CalculatorState = {
        display: '123',
        previousValue: 456,
        operator: '+',
        waitingForOperand: true,
      };
      const newState = calculatorReducer(state, { type: 'CLEAR' });
      expect(newState).toEqual(getInitialState());
    });

    it('should clear error state', () => {
      const state: CalculatorState = {
        display: 'Error',
        previousValue: null,
        operator: null,
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'CLEAR' });
      expect(newState).toEqual(getInitialState());
    });

    it('should clear pending operations', () => {
      const state: CalculatorState = {
        display: '5',
        previousValue: 10,
        operator: '*',
        waitingForOperand: false,
      };
      const newState = calculatorReducer(state, { type: 'CLEAR' });
      expect(newState.display).toBe('0');
      expect(newState.previousValue).toBe(null);
      expect(newState.operator).toBe(null);
    });
  });

  describe('complex user flows', () => {
    it('should handle complete calculation flow: 5 + 3 = 8', () => {
      let state = getInitialState();

      // Type 5
      state = calculatorReducer(state, { type: 'DIGIT', payload: '5' });
      expect(state.display).toBe('5');

      // Press +
      state = calculatorReducer(state, { type: 'OPERATOR', payload: '+' });
      expect(state.previousValue).toBe(5);
      expect(state.operator).toBe('+');

      // Type 3
      state = calculatorReducer(state, { type: 'DIGIT', payload: '3' });
      expect(state.display).toBe('3');

      // Press =
      state = calculatorReducer(state, { type: 'EQUALS' });
      expect(state.display).toBe('8');
      expect(state.operator).toBe(null);
    });

    it('should handle operator chaining: 5 + 3 - 2 = 6', () => {
      let state = getInitialState();

      state = calculatorReducer(state, { type: 'DIGIT', payload: '5' });
      state = calculatorReducer(state, { type: 'OPERATOR', payload: '+' });
      state = calculatorReducer(state, { type: 'DIGIT', payload: '3' });
      state = calculatorReducer(state, { type: 'OPERATOR', payload: '-' });

      // Should show 8 after operator chaining
      expect(state.display).toBe('8');

      state = calculatorReducer(state, { type: 'DIGIT', payload: '2' });
      state = calculatorReducer(state, { type: 'EQUALS' });

      expect(state.display).toBe('6');
    });

    it('should handle decimal input: 1.5 + 2.3 = 3.8', () => {
      let state = getInitialState();

      state = calculatorReducer(state, { type: 'DIGIT', payload: '1' });
      state = calculatorReducer(state, { type: 'DECIMAL' });
      state = calculatorReducer(state, { type: 'DIGIT', payload: '5' });
      expect(state.display).toBe('1.5');

      state = calculatorReducer(state, { type: 'OPERATOR', payload: '+' });
      state = calculatorReducer(state, { type: 'DIGIT', payload: '2' });
      state = calculatorReducer(state, { type: 'DECIMAL' });
      state = calculatorReducer(state, { type: 'DIGIT', payload: '3' });
      state = calculatorReducer(state, { type: 'EQUALS' });

      expect(state.display).toBe('3.8');
    });

    it('should handle starting with decimal: . becomes 0.5', () => {
      let state = getInitialState();

      state = calculatorReducer(state, { type: 'DECIMAL' });
      expect(state.display).toBe('0.');

      state = calculatorReducer(state, { type: 'DIGIT', payload: '5' });
      expect(state.display).toBe('0.5');
    });

    it('should recover from error state', () => {
      let state: CalculatorState = {
        display: 'Error',
        previousValue: null,
        operator: null,
        waitingForOperand: false,
      };

      // Typing digit should clear error and start fresh
      state = calculatorReducer(state, { type: 'DIGIT', payload: '5' });
      expect(state.display).toBe('5');
      expect(state.previousValue).toBe(null);
      expect(state.operator).toBe(null);
    });

    it('should handle multiple operator presses', () => {
      let state = getInitialState();

      state = calculatorReducer(state, { type: 'DIGIT', payload: '5' });
      state = calculatorReducer(state, { type: 'OPERATOR', payload: '+' });
      state = calculatorReducer(state, { type: 'OPERATOR', payload: '-' });

      // Second operator should replace first without calculating
      expect(state.operator).toBe('-');
      expect(state.previousValue).toBe(5);
    });
  });
});
