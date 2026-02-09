/**
 * Tests for ButtonGrid component
 */

import { render, screen } from '@testing-library/react';
import { ButtonGrid } from './ButtonGrid';
import { Button } from '../Button/Button';

describe('ButtonGrid', () => {
  describe('rendering', () => {
    it('should render children', () => {
      render(
        <ButtonGrid>
          <Button value="1" onClick={() => {}} />
          <Button value="2" onClick={() => {}} />
        </ButtonGrid>
      );

      expect(screen.getByText('1')).toBeInTheDocument();
      expect(screen.getByText('2')).toBeInTheDocument();
    });

    it('should render multiple button rows', () => {
      render(
        <ButtonGrid>
          <Button value="7" onClick={() => {}} />
          <Button value="8" onClick={() => {}} />
          <Button value="9" onClick={() => {}} />
          <Button value="/" onClick={() => {}} variant="operator" />
          <Button value="4" onClick={() => {}} />
          <Button value="5" onClick={() => {}} />
          <Button value="6" onClick={() => {}} />
          <Button value="*" onClick={() => {}} variant="operator" />
        </ButtonGrid>
      );

      // Verify all buttons are rendered
      expect(screen.getByText('7')).toBeInTheDocument();
      expect(screen.getByText('8')).toBeInTheDocument();
      expect(screen.getByText('9')).toBeInTheDocument();
      expect(screen.getByText('/')).toBeInTheDocument();
      expect(screen.getByText('4')).toBeInTheDocument();
      expect(screen.getByText('5')).toBeInTheDocument();
      expect(screen.getByText('6')).toBeInTheDocument();
      expect(screen.getByText('*')).toBeInTheDocument();
    });

    it('should render a complete 4x4 grid', () => {
      render(
        <ButtonGrid>
          <Button value="7" onClick={() => {}} />
          <Button value="8" onClick={() => {}} />
          <Button value="9" onClick={() => {}} />
          <Button value="/" onClick={() => {}} variant="operator" />
          <Button value="4" onClick={() => {}} />
          <Button value="5" onClick={() => {}} />
          <Button value="6" onClick={() => {}} />
          <Button value="*" onClick={() => {}} variant="operator" />
          <Button value="1" onClick={() => {}} />
          <Button value="2" onClick={() => {}} />
          <Button value="3" onClick={() => {}} />
          <Button value="-" onClick={() => {}} variant="operator" />
          <Button value="0" onClick={() => {}} />
          <Button value="." onClick={() => {}} variant="function" />
          <Button value="=" onClick={() => {}} variant="function" />
          <Button value="+" onClick={() => {}} variant="operator" />
        </ButtonGrid>
      );

      // Verify all 16 buttons are rendered
      const buttons = screen.getAllByRole('button');
      expect(buttons).toHaveLength(16);
    });

    it('should render with non-button children', () => {
      render(
        <ButtonGrid>
          <div>Test content</div>
          <span>Another element</span>
        </ButtonGrid>
      );

      expect(screen.getByText('Test content')).toBeInTheDocument();
      expect(screen.getByText('Another element')).toBeInTheDocument();
    });

    it('should render with mixed content', () => {
      render(
        <ButtonGrid>
          <Button value="1" onClick={() => {}} />
          <div>Spacer</div>
          <Button value="2" onClick={() => {}} />
        </ButtonGrid>
      );

      expect(screen.getByText('1')).toBeInTheDocument();
      expect(screen.getByText('Spacer')).toBeInTheDocument();
      expect(screen.getByText('2')).toBeInTheDocument();
    });
  });

  describe('layout', () => {
    it('should have grid container class', () => {
      const { container } = render(
        <ButtonGrid>
          <Button value="1" onClick={() => {}} />
        </ButtonGrid>
      );

      const grid = container.firstChild as HTMLElement;
      expect(grid.className).toContain('grid');
    });
  });

  describe('empty state', () => {
    it('should render without children', () => {
      const { container } = render(<ButtonGrid>{null}</ButtonGrid>);

      expect(container.firstChild).toBeInTheDocument();
    });

    it('should render with empty children', () => {
      const { container } = render(<ButtonGrid>{[]}</ButtonGrid>);

      expect(container.firstChild).toBeInTheDocument();
    });
  });
});
