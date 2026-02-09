/**
 * Tests for Button component
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button', () => {
  describe('rendering', () => {
    it('should render with value', () => {
      render(<Button value="5" onClick={() => {}} />);
      expect(screen.getByText('5')).toBeInTheDocument();
    });

    it('should render with aria-label', () => {
      render(<Button value="+" onClick={() => {}} />);
      expect(screen.getByLabelText('+')).toBeInTheDocument();
    });

    it('should have button type', () => {
      render(<Button value="5" onClick={() => {}} />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('type', 'button');
    });
  });

  describe('variants', () => {
    it('should apply number variant by default', () => {
      render(<Button value="5" onClick={() => {}} />);
      const button = screen.getByRole('button');
      expect(button.className).toContain('number');
    });

    it('should apply number variant when specified', () => {
      render(<Button value="5" onClick={() => {}} variant="number" />);
      const button = screen.getByRole('button');
      expect(button.className).toContain('number');
    });

    it('should apply operator variant', () => {
      render(<Button value="+" onClick={() => {}} variant="operator" />);
      const button = screen.getByRole('button');
      expect(button.className).toContain('operator');
    });

    it('should apply function variant', () => {
      render(<Button value="C" onClick={() => {}} variant="function" />);
      const button = screen.getByRole('button');
      expect(button.className).toContain('function');
    });
  });

  describe('interaction', () => {
    it('should call onClick with value when clicked', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();

      render(<Button value="5" onClick={handleClick} />);

      await user.click(screen.getByRole('button'));

      expect(handleClick).toHaveBeenCalledTimes(1);
      expect(handleClick).toHaveBeenCalledWith('5');
    });

    it('should call onClick with correct value for operator', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();

      render(<Button value="+" onClick={handleClick} variant="operator" />);

      await user.click(screen.getByRole('button'));

      expect(handleClick).toHaveBeenCalledWith('+');
    });

    it('should handle multiple clicks', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();

      render(<Button value="7" onClick={handleClick} />);

      await user.click(screen.getByRole('button'));
      await user.click(screen.getByRole('button'));
      await user.click(screen.getByRole('button'));

      expect(handleClick).toHaveBeenCalledTimes(3);
    });
  });
});
