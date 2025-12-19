import React, { useMemo } from 'react';
import { Seat } from './Seat';
import type { Venue } from '../types';

interface SeatingMapProps {
  venue: Venue;
}

export const SeatingMap: React.FC<SeatingMapProps> = ({ venue }) => {
  const { map, sections } = venue;

  // Memoize all seats to prevent unnecessary re-renders
  const allSeats = useMemo(() => {
    return sections.flatMap(section =>
      section.rows.flatMap(row =>
        row.seats.map(seat => ({
          seat,
          sectionId: section.id,
          rowIndex: row.index,
        }))
      )
    );
  }, [sections]);

  return (
    <div className="seating-map-container">
      <svg
        viewBox={`0 0 ${map.width} ${map.height}`}
        className="seating-map"
        role="application"
        aria-label={`Seating map for ${venue.name}`}
      >
        <title>{venue.name} Seating Map</title>
        
        {/* Section labels */}
        {sections.map(section => (
          <g key={section.id}>
            <text
              x={section.rows[0]?.seats[0]?.x ?? 0}
              y={(section.rows[0]?.seats[0]?.y ?? 0) - 20}
              className="section-label"
              fill="var(--color-text-secondary)"
              fontSize="14"
              fontWeight="600"
            >
              {section.label}
            </text>
          </g>
        ))}

        {/* Render all seats */}
        {allSeats.map(({ seat, sectionId, rowIndex }) => (
          <Seat
            key={seat.id}
            seat={seat}
            sectionId={sectionId}
            rowIndex={rowIndex}
          />
        ))}
      </svg>
    </div>
  );
};
