import React from 'react';
import { useSeatingStore } from '../store';
import { getPriceForTier, getLabelForTier } from '../types';

export const SeatDetails: React.FC = () => {
  const focusedSeat = useSeatingStore(state => state.focusedSeat);

  if (!focusedSeat) {
    return (
      <div className="seat-details seat-details--empty">
        <p className="seat-details__placeholder">
          Click or focus on a seat to view details
        </p>
      </div>
    );
  }

  const [sectionId, rowIndex, seatCol] = focusedSeat.id.split('-');
  const price = getPriceForTier(focusedSeat.priceTier);
  const tierLabel = getLabelForTier(focusedSeat.priceTier);

  return (
    <div className="seat-details">
      <h3 className="seat-details__title">Seat Details</h3>
      <div className="seat-details__grid">
        <div className="seat-details__item">
          <span className="seat-details__label">Section:</span>
          <span className="seat-details__value">{sectionId}</span>
        </div>
        <div className="seat-details__item">
          <span className="seat-details__label">Row:</span>
          <span className="seat-details__value">{rowIndex}</span>
        </div>
        <div className="seat-details__item">
          <span className="seat-details__label">Seat:</span>
          <span className="seat-details__value">{seatCol}</span>
        </div>
        <div className="seat-details__item">
          <span className="seat-details__label">Price Tier:</span>
          <span className="seat-details__value">{tierLabel}</span>
        </div>
        <div className="seat-details__item">
          <span className="seat-details__label">Price:</span>
          <span className="seat-details__value">${price}</span>
        </div>
        <div className="seat-details__item">
          <span className="seat-details__label">Status:</span>
          <span className={`seat-details__value seat-details__value--${focusedSeat.status}`}>
            {focusedSeat.status}
          </span>
        </div>
      </div>
    </div>
  );
};
