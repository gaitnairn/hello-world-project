/**
 * Integration tests for useCalculator hook
 */

import { renderHook, act } from '@testing-library/react';
import { useCalculator } from './useCalculator';

describe('useCalculator', () => {
  describe('initialization', () => {
    it('should initialize with display showing "0"', () => {
      const { result } = renderHook(() => useCalculator());
      expect(result.current.display).toBe('0');
    });

    it('should provide all handler functions', () => {
      const { result } = renderHook(() => useCalculator());
      expect(typeof result.current.handleDigit).toBe('function');
      expect(typeof result.current.handleOperator).toBe('function');
      expect(typeof result.current.handleEquals).toBe('function');
      expect(typeof result.current.handleClear).toBe('function');
      expect(typeof result.current.handleDecimal).toBe('function');
    });
  });

  describe('handleDigit', () => {
    it('should update display when digit is pressed', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('5');
      });

      expect(result.current.display).toBe('5');
    });

    it('should append multiple digits', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('1');
        result.current.handleDigit('2');
        result.current.handleDigit('3');
      });

      expect(result.current.display).toBe('123');
    });
  });

  describe('handleOperator', () => {
    it('should prepare for next operand', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('5');
        result.current.handleOperator('+');
      });

      // Display should still show 5
      expect(result.current.display).toBe('5');

      // Next digit should start new number
      act(() => {
        result.current.handleDigit('3');
      });

      expect(result.current.display).toBe('3');
    });

    it('should handle operator chaining', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('5');
        result.current.handleOperator('+');
        result.current.handleDigit('3');
        result.current.handleOperator('-');
      });

      // Should show result of 5 + 3 = 8
      expect(result.current.display).toBe('8');
    });
  });

  describe('handleEquals', () => {
    it('should calculate result', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('5');
        result.current.handleOperator('+');
        result.current.handleDigit('3');
        result.current.handleEquals();
      });

      expect(result.current.display).toBe('8');
    });

    it('should handle subtraction', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('1');
        result.current.handleDigit('0');
        result.current.handleOperator('-');
        result.current.handleDigit('3');
        result.current.handleEquals();
      });

      expect(result.current.display).toBe('7');
    });

    it('should handle multiplication', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('4');
        result.current.handleOperator('*');
        result.current.handleDigit('5');
        result.current.handleEquals();
      });

      expect(result.current.display).toBe('20');
    });

    it('should handle division', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('1');
        result.current.handleDigit('0');
        result.current.handleOperator('/');
        result.current.handleDigit('2');
        result.current.handleEquals();
      });

      expect(result.current.display).toBe('5');
    });

    it('should handle division by zero', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('1');
        result.current.handleDigit('0');
        result.current.handleOperator('/');
        result.current.handleDigit('0');
        result.current.handleEquals();
      });

      expect(result.current.display).toBe('Error');
    });
  });

  describe('handleDecimal', () => {
    it('should add decimal point to number', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('5');
        result.current.handleDecimal();
      });

      expect(result.current.display).toBe('5.');
    });

    it('should start with "0." when pressed first', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDecimal();
      });

      expect(result.current.display).toBe('0.');
    });

    it('should prevent multiple decimals', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('5');
        result.current.handleDecimal();
        result.current.handleDigit('3');
        result.current.handleDecimal(); // Should be ignored
      });

      expect(result.current.display).toBe('5.3');
    });

    it('should allow decimal in new number after operator', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('5');
        result.current.handleDecimal();
        result.current.handleDigit('5');
        result.current.handleOperator('+');
        result.current.handleDecimal();
      });

      expect(result.current.display).toBe('0.');
    });
  });

  describe('handleClear', () => {
    it('should reset to initial state', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('5');
        result.current.handleOperator('+');
        result.current.handleDigit('3');
        result.current.handleClear();
      });

      expect(result.current.display).toBe('0');
    });

    it('should clear error state', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('5');
        result.current.handleOperator('/');
        result.current.handleDigit('0');
        result.current.handleEquals();
      });

      expect(result.current.display).toBe('Error');

      act(() => {
        result.current.handleClear();
      });

      expect(result.current.display).toBe('0');
    });
  });

  describe('complete user flows', () => {
    it('should handle complete calculation: 1.5 + 2.3 = 3.8', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('1');
        result.current.handleDecimal();
        result.current.handleDigit('5');
        result.current.handleOperator('+');
        result.current.handleDigit('2');
        result.current.handleDecimal();
        result.current.handleDigit('3');
        result.current.handleEquals();
      });

      expect(result.current.display).toBe('3.8');
    });

    it('should handle chained operations: 10 - 3 * 2 = 14', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('1');
        result.current.handleDigit('0');
        result.current.handleOperator('-');
        result.current.handleDigit('3');
        result.current.handleOperator('*');
      });

      // After second operator, should show 10 - 3 = 7
      expect(result.current.display).toBe('7');

      act(() => {
        result.current.handleDigit('2');
        result.current.handleEquals();
      });

      expect(result.current.display).toBe('14');
    });

    it('should handle error recovery', () => {
      const { result } = renderHook(() => useCalculator());

      // Create error
      act(() => {
        result.current.handleDigit('5');
        result.current.handleOperator('/');
        result.current.handleDigit('0');
        result.current.handleEquals();
      });

      expect(result.current.display).toBe('Error');

      // Typing new digit should recover
      act(() => {
        result.current.handleDigit('7');
      });

      expect(result.current.display).toBe('7');
    });

    it('should handle consecutive calculations', () => {
      const { result } = renderHook(() => useCalculator());

      // First calculation: 5 + 3 = 8
      act(() => {
        result.current.handleDigit('5');
        result.current.handleOperator('+');
        result.current.handleDigit('3');
        result.current.handleEquals();
      });

      expect(result.current.display).toBe('8');

      // Continue with result: 8 * 2 = 16
      act(() => {
        result.current.handleOperator('*');
        result.current.handleDigit('2');
        result.current.handleEquals();
      });

      expect(result.current.display).toBe('16');
    });

    it('should handle clear and new calculation', () => {
      const { result } = renderHook(() => useCalculator());

      act(() => {
        result.current.handleDigit('5');
        result.current.handleOperator('+');
        result.current.handleDigit('3');
        result.current.handleClear();
      });

      expect(result.current.display).toBe('0');

      // Start new calculation
      act(() => {
        result.current.handleDigit('7');
        result.current.handleOperator('-');
        result.current.handleDigit('2');
        result.current.handleEquals();
      });

      expect(result.current.display).toBe('5');
    });
  });

  describe('handler stability', () => {
    it('should have stable handler references', () => {
      const { result, rerender } = renderHook(() => useCalculator());

      const initialHandlers = {
        handleDigit: result.current.handleDigit,
        handleOperator: result.current.handleOperator,
        handleEquals: result.current.handleEquals,
        handleClear: result.current.handleClear,
        handleDecimal: result.current.handleDecimal,
      };

      // Trigger state change
      act(() => {
        result.current.handleDigit('5');
      });

      rerender();

      // Handlers should be the same references (useCallback)
      expect(result.current.handleDigit).toBe(initialHandlers.handleDigit);
      expect(result.current.handleOperator).toBe(initialHandlers.handleOperator);
      expect(result.current.handleEquals).toBe(initialHandlers.handleEquals);
      expect(result.current.handleClear).toBe(initialHandlers.handleClear);
      expect(result.current.handleDecimal).toBe(initialHandlers.handleDecimal);
    });
  });
});
