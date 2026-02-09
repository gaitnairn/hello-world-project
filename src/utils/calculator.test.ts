/**
 * Unit tests for calculator utility functions
 */

import { calculate, formatDisplay } from './calculator';

describe('calculate', () => {
  describe('addition', () => {
    it('should add two positive numbers', () => {
      expect(calculate(2, '+', 3)).toBe(5);
    });

    it('should add negative numbers', () => {
      expect(calculate(-5, '+', -3)).toBe(-8);
    });

    it('should add positive and negative numbers', () => {
      expect(calculate(10, '+', -3)).toBe(7);
    });

    it('should handle zero', () => {
      expect(calculate(0, '+', 5)).toBe(5);
      expect(calculate(5, '+', 0)).toBe(5);
    });

    it('should handle decimal numbers', () => {
      expect(calculate(1.5, '+', 2.3)).toBeCloseTo(3.8);
    });
  });

  describe('subtraction', () => {
    it('should subtract two positive numbers', () => {
      expect(calculate(5, '-', 3)).toBe(2);
    });

    it('should subtract resulting in negative', () => {
      expect(calculate(3, '-', 5)).toBe(-2);
    });

    it('should subtract negative numbers', () => {
      expect(calculate(-5, '-', -3)).toBe(-2);
    });

    it('should handle zero', () => {
      expect(calculate(5, '-', 0)).toBe(5);
      expect(calculate(0, '-', 5)).toBe(-5);
    });

    it('should handle decimal numbers', () => {
      expect(calculate(5.5, '-', 2.3)).toBeCloseTo(3.2);
    });
  });

  describe('multiplication', () => {
    it('should multiply two positive numbers', () => {
      expect(calculate(4, '*', 3)).toBe(12);
    });

    it('should multiply negative numbers', () => {
      expect(calculate(-4, '*', -3)).toBe(12);
      expect(calculate(-4, '*', 3)).toBe(-12);
    });

    it('should handle zero', () => {
      expect(calculate(0, '*', 5)).toBe(0);
      expect(calculate(5, '*', 0)).toBe(0);
    });

    it('should handle decimal numbers', () => {
      expect(calculate(2.5, '*', 4)).toBe(10);
    });

    it('should handle large numbers', () => {
      expect(calculate(1000000, '*', 1000)).toBe(1000000000);
    });
  });

  describe('division', () => {
    it('should divide two positive numbers', () => {
      expect(calculate(10, '/', 2)).toBe(5);
    });

    it('should handle decimal results', () => {
      expect(calculate(5, '/', 2)).toBe(2.5);
    });

    it('should divide negative numbers', () => {
      expect(calculate(-10, '/', 2)).toBe(-5);
      expect(calculate(10, '/', -2)).toBe(-5);
      expect(calculate(-10, '/', -2)).toBe(5);
    });

    it('should return Error for division by zero', () => {
      expect(calculate(10, '/', 0)).toBe('Error');
      expect(calculate(0, '/', 0)).toBe('Error');
      expect(calculate(-5, '/', 0)).toBe('Error');
    });

    it('should handle zero dividend', () => {
      expect(calculate(0, '/', 5)).toBe(0);
    });

    it('should handle decimal numbers', () => {
      expect(calculate(7.5, '/', 2.5)).toBe(3);
    });
  });
});

describe('formatDisplay', () => {
  describe('basic number formatting', () => {
    it('should format integers', () => {
      expect(formatDisplay(42)).toBe('42');
      expect(formatDisplay(0)).toBe('0');
      expect(formatDisplay(-5)).toBe('-5');
    });

    it('should format decimal numbers', () => {
      expect(formatDisplay(3.14)).toBe('3.14');
      expect(formatDisplay(2.5)).toBe('2.5');
    });

    it('should format negative decimals', () => {
      expect(formatDisplay(-3.14)).toBe('-3.14');
    });
  });

  describe('error state', () => {
    it('should handle Error string', () => {
      expect(formatDisplay('Error')).toBe('Error');
    });
  });

  describe('string input', () => {
    it('should pass through string values', () => {
      expect(formatDisplay('123')).toBe('123');
      expect(formatDisplay('0')).toBe('0');
      expect(formatDisplay('45.67')).toBe('45.67');
    });
  });

  describe('large numbers', () => {
    it('should use scientific notation for very large numbers', () => {
      const result = formatDisplay(12345678901);
      expect(result).toMatch(/^1\.234568e\+10$/);
    });

    it('should use scientific notation for very small numbers', () => {
      const result = formatDisplay(0.0000001);
      expect(result).toMatch(/^1\.000000e-7$/);
    });

    it('should not use scientific notation for reasonable numbers', () => {
      expect(formatDisplay(999999999)).toBe('999999999');
      expect(formatDisplay(0.000001)).toBe('0.000001');
    });
  });

  describe('display length limits', () => {
    it('should handle numbers near the display limit', () => {
      const result = formatDisplay(123456789.123);
      // Should be formatted, either rounded or in scientific notation
      expect(result.length).toBeLessThanOrEqual(15);
    });

    it('should handle very long decimal numbers', () => {
      const result = formatDisplay(1.123456789012345);
      // Should be truncated or formatted
      expect(result.length).toBeLessThanOrEqual(15);
    });

    it('should use scientific notation when integer part exceeds display limit', () => {
      const result = formatDisplay(12345678901234.5);
      // Integer part is 14 digits, exceeds max length of 12
      // Should fall back to scientific notation
      expect(result).toMatch(/e\+/);
    });
  });

  describe('edge cases', () => {
    it('should handle zero', () => {
      expect(formatDisplay(0)).toBe('0');
      expect(formatDisplay(-0)).toBe('0');
    });

    it('should handle negative zero in string form', () => {
      expect(formatDisplay('-0')).toBe('-0');
    });

    it('should handle infinity', () => {
      const result = formatDisplay(Infinity);
      expect(result).toBe('Infinity');
    });

    it('should handle negative infinity', () => {
      const result = formatDisplay(-Infinity);
      expect(result).toBe('-Infinity');
    });
  });
});
