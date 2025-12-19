import React from 'react';
import { useSeatingStore } from '../store';
import { getPriceForTier } from '../types';

export const SelectionSummary: React.FC = () => {
  const { selectedSeats, clearSelection, getSubtotal } = useSeatingStore();
  const subtotal = getSubtotal();

  if (selectedSeats.length === 0) {
    return (
      <div className="selection-summary selection-summary--empty">
        <p className="selection-summary__placeholder">
          No seats selected. You can select up to 8 seats.
        </p>
      </div>
    );
  }

  return (
    <div className="selection-summary">
      <div className="selection-summary__header">
        <h3 className="selection-summary__title">
          Selected Seats ({selectedSeats.length}/8)
        </h3>
        <button
          className="selection-summary__clear"
          onClick={() => {
            clearSelection();
            (document.activeElement as HTMLElement)?.blur();
          }}
          onMouseDown={(e) => e.preventDefault()}
          aria-label="Clear all selected seats"
        >
          Clear All
        </button>
      </div>

      <ul className="selection-summary__list">
        {selectedSeats.map(seat => {
          const [sectionId, rowIndex, seatCol] = seat.id.split('-');
          const price = getPriceForTier(seat.priceTier);
          
          return (
            <li key={seat.id} className="selection-summary__item">
              <span className="selection-summary__seat-info">
                Section {sectionId}, Row {rowIndex}, Seat {seatCol}
              </span>
              <span className="selection-summary__price">${price}</span>
            </li>
          );
        })}
      </ul>

      <div className="selection-summary__total">
        <span className="selection-summary__total-label">Subtotal:</span>
        <span className="selection-summary__total-value">${subtotal}</span>
      </div>
    </div>
  );
};
