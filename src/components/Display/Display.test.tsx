/**
 * Tests for Display component
 */

import { render, screen } from '@testing-library/react';
import { Display } from './Display';

describe('Display', () => {
  describe('rendering', () => {
    it('should render with value', () => {
      render(<Display value="123" />);
      expect(screen.getByText('123')).toBeInTheDocument();
    });

    it('should render zero', () => {
      render(<Display value="0" />);
      expect(screen.getByText('0')).toBeInTheDocument();
    });

    it('should render decimal numbers', () => {
      render(<Display value="3.14159" />);
      expect(screen.getByText('3.14159')).toBeInTheDocument();
    });

    it('should render negative numbers', () => {
      render(<Display value="-42" />);
      expect(screen.getByText('-42')).toBeInTheDocument();
    });

    it('should render error message', () => {
      render(<Display value="Error" />);
      expect(screen.getByText('Error')).toBeInTheDocument();
    });

    it('should render very long numbers', () => {
      const longNumber = '123456789012345';
      render(<Display value={longNumber} />);
      expect(screen.getByText(longNumber)).toBeInTheDocument();
    });
  });

  describe('accessibility', () => {
    it('should have role="status"', () => {
      render(<Display value="123" />);
      expect(screen.getByRole('status')).toBeInTheDocument();
    });

    it('should have aria-live="polite"', () => {
      render(<Display value="123" />);
      const display = screen.getByRole('status');
      expect(display).toHaveAttribute('aria-live', 'polite');
    });

    it('should have aria-label', () => {
      render(<Display value="123" />);
      expect(screen.getByLabelText('Calculator display')).toBeInTheDocument();
    });
  });

  describe('value updates', () => {
    it('should update when value changes', () => {
      const { rerender } = render(<Display value="5" />);
      expect(screen.getByText('5')).toBeInTheDocument();

      rerender(<Display value="10" />);
      expect(screen.getByText('10')).toBeInTheDocument();
      expect(screen.queryByText('5')).not.toBeInTheDocument();
    });

    it('should update from number to error', () => {
      const { rerender } = render(<Display value="42" />);
      expect(screen.getByText('42')).toBeInTheDocument();

      rerender(<Display value="Error" />);
      expect(screen.getByText('Error')).toBeInTheDocument();
    });

    it('should update from error to number', () => {
      const { rerender } = render(<Display value="Error" />);
      expect(screen.getByText('Error')).toBeInTheDocument();

      rerender(<Display value="7" />);
      expect(screen.getByText('7')).toBeInTheDocument();
    });
  });
});
