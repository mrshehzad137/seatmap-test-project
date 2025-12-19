import React, { memo } from 'react';
import clsx from 'clsx';
import { useSeatingStore } from '../store';
import { getPriceForTier, getLabelForTier } from '../types';
import type { Seat as SeatType } from '../types';

interface SeatProps {
  seat: SeatType;
  sectionId: string;
  rowIndex: number;
}

const SeatComponent: React.FC<SeatProps> = ({ seat, sectionId, rowIndex }) => {
  const { selectedSeats, toggleSeatSelection, setFocusedSeat } = useSeatingStore();
  const seatRef = React.useRef<SVGCircleElement>(null);
  
  const isSelected = selectedSeats.some(s => s.id === seat.id);
  const isAvailable = seat.status === 'available';
  const isDisabled = !isAvailable && !isSelected;

  const handleClick = () => {
    if (isAvailable || isSelected) {
      toggleSeatSelection(seat);
      seatRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
      return;
    }

    const focusSeat = (r: number, c: number) => {
      const colStr = c.toString().padStart(2, '0');
      const targetId = `seat-${sectionId}-${r}-${colStr}`;
      const element = document.getElementById(targetId);
      if (element) {
        element.focus();
        e.preventDefault();
      }
    };

    switch (e.key) {
      case 'ArrowUp':
        focusSeat(rowIndex - 1, seat.col);
        break;
      case 'ArrowDown':
        focusSeat(rowIndex + 1, seat.col);
        break;
      case 'ArrowLeft':
        focusSeat(rowIndex, seat.col - 1);
        break;
      case 'ArrowRight':
        focusSeat(rowIndex, seat.col + 1);
        break;
    }
  };

  const handleFocus = () => {
    setFocusedSeat(seat);
  };

  const handleBlur = () => {
    setFocusedSeat(null);
  };

  const getSeatColor = () => {
    if (isSelected) return 'var(--color-selected)';
    if (seat.status === 'sold') return 'var(--color-sold)';
    if (seat.status === 'reserved') return 'var(--color-reserved)';
    if (seat.status === 'held') return 'var(--color-held)';
    return 'var(--color-available)';
  };

  const ariaLabel = `Section ${sectionId}, Row ${rowIndex}, Seat ${seat.col}, ${getLabelForTier(seat.priceTier)} tier, $${getPriceForTier(seat.priceTier)}, ${seat.status}${isSelected ? ', selected' : ''}`;

  return (
    <circle
      ref={seatRef}
      id={`seat-${sectionId}-${rowIndex}-${seat.col.toString().padStart(2, '0')}`}
      cx={seat.x}
      cy={seat.y}
      r={10}
      fill={getSeatColor()}
      stroke={isSelected ? 'var(--color-selected-stroke)' : 'var(--color-seat-stroke)'}
      strokeWidth={isSelected ? 2 : 1}
      className={clsx('seat', {
        'seat--available': isAvailable,
        'seat--selected': isSelected,
        'seat--disabled': isDisabled,
      })}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      onBlur={handleBlur}
      tabIndex={isDisabled ? -1 : 0}
      role="button"
      aria-label={ariaLabel}
      aria-pressed={isSelected}
      style={{ cursor: isDisabled ? 'not-allowed' : 'pointer' }}
    />
  );
};

export const Seat = memo(SeatComponent);
