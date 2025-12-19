#!/usr/bin/env node

/**
 * Generate a large venue JSON file with ~15,000 seats
 * Simulates a realistic arena layout with multiple sections
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
// Radius 18 (Diameter 36). Spacing 42 (Gap 6px).
// Max width section is 60 seats -> 60*42 = 2520 px wide.
// Left Column Start: 50.
// Right Column Start: 50 + 2520 + 80 (Gap) = 2650.

const SEATS_PER_ROW_WIDE = 60;
const SEATS_PER_ROW_NARROW = 50;
const SPACING = 42;
const COL_GAP = 100;

// Calculate starts to Center blocks within the column? 
// Or just left align them relative to column start? 
// Let's left align to simplify, or center within the 2520 width?
// Let's Center them. 
// Max Width: 2520.
// Narrow Width: 50*42 = 2100.
// Offset for Narrow: (2520 - 2100) / 2 = 210.

const COL_1_START = 50;
const COL_MAX_WIDTH = SEATS_PER_ROW_WIDE * SPACING; // 2520
const COL_2_START = COL_1_START + COL_MAX_WIDTH + COL_GAP; // 2670

const CENTER_OFFSET_NARROW = (COL_MAX_WIDTH - (SEATS_PER_ROW_NARROW * SPACING)) / 2; // 210

const SECTIONS = [
  // Block 1 (Rows 30) - Narrow
  { 
    id: 'A', label: 'Lower Bowl A', rows: 30, seatsPerRow: SEATS_PER_ROW_NARROW, 
    startX: COL_1_START + CENTER_OFFSET_NARROW, startY: 100, spacing: SPACING, priceTier: 1 
  },
  { 
    id: 'B', label: 'Lower Bowl B', rows: 30, seatsPerRow: SEATS_PER_ROW_NARROW, 
    startX: COL_2_START + CENTER_OFFSET_NARROW, startY: 100, spacing: SPACING, priceTier: 1 
  },
  
  // Block 2 (Rows 30) - Narrow
  // Y = 100 + (30 * 42) + 150 (Gap) = 1360 + 150 = 1510
  { 
    id: 'C', label: 'Lower Bowl C', rows: 30, seatsPerRow: SEATS_PER_ROW_NARROW, 
    startX: COL_1_START + CENTER_OFFSET_NARROW, startY: 1510, spacing: SPACING, priceTier: 2 
  },
  { 
    id: 'D', label: 'Lower Bowl D', rows: 30, seatsPerRow: SEATS_PER_ROW_NARROW, 
    startX: COL_2_START + CENTER_OFFSET_NARROW, startY: 1510, spacing: SPACING, priceTier: 2 
  },
  
  // Block 3 (Rows 40) - Wide
  // Y = 1510 + (30 * 42) + 150 = 2770 + 150 = 2920
  { 
    id: 'E', label: 'Upper Bowl E', rows: 40, seatsPerRow: SEATS_PER_ROW_WIDE, 
    startX: COL_1_START, startY: 2920, spacing: SPACING, priceTier: 3 
  },
  { 
    id: 'F', label: 'Upper Bowl F', rows: 40, seatsPerRow: SEATS_PER_ROW_WIDE, 
    startX: COL_2_START, startY: 2920, spacing: SPACING, priceTier: 3 
  },
  
  // Block 4 (Rows 35) - Wide
  // Y = 2920 + (40 * 42) + 150 = 4600 + 150 = 4750
  // Reduce width slightly for variation? Or keep Wide? Let's keep 55
  { 
    id: 'G', label: 'Upper Bowl G', rows: 35, seatsPerRow: 55, 
    startX: COL_1_START + ((COL_MAX_WIDTH - (55*SPACING))/2), startY: 4750, spacing: SPACING, priceTier: 4 
  },
  { 
    id: 'H', label: 'Upper Bowl H', rows: 35, seatsPerRow: 55, 
    startX: COL_2_START + ((COL_MAX_WIDTH - (55*SPACING))/2), startY: 4750, spacing: SPACING, priceTier: 4 
  },
];

const STATUSES = ['available', 'reserved', 'sold', 'held'];
const STATUS_WEIGHTS = [0.75, 0.10, 0.10, 0.05]; // 75% available, 10% reserved, 10% sold, 5% held

function getRandomStatus() {
  const random = Math.random();
  let cumulative = 0;
  
  for (let i = 0; i < STATUSES.length; i++) {
    cumulative += STATUS_WEIGHTS[i];
    if (random < cumulative) {
      return STATUSES[i];
    }
  }
  
  return 'available';
}

function generateVenue() {
  const venue = {
    venueId: 'arena-large-01',
    name: 'Grand Arena - 15K Capacity',
    map: { width: 5500, height: 6500 },
    sections: []
  };

  let totalSeats = 0;

  SECTIONS.forEach(sectionConfig => {
    const section = {
      id: sectionConfig.id,
      label: sectionConfig.label,
      transform: { x: 0, y: 0, scale: 1 },
      rows: []
    };

    for (let rowIndex = 1; rowIndex <= sectionConfig.rows; rowIndex++) {
      const row = {
        index: rowIndex,
        seats: []
      };

      for (let seatCol = 1; seatCol <= sectionConfig.seatsPerRow; seatCol++) {
        const seat = {
          id: `${sectionConfig.id}-${rowIndex}-${String(seatCol).padStart(2, '0')}`,
          col: seatCol,
          x: sectionConfig.startX + (seatCol - 1) * sectionConfig.spacing,
          y: sectionConfig.startY + (rowIndex - 1) * sectionConfig.spacing,
          priceTier: sectionConfig.priceTier,
          status: getRandomStatus()
        };

        row.seats.push(seat);
        totalSeats++;
      }

      section.rows.push(row);
    }

    venue.sections.push(section);
  });

  console.log(`Generated venue with ${totalSeats} seats across ${SECTIONS.length} sections`);
  
  return venue;
}

// Generate and save
const venue = generateVenue();
const outputPath = path.join(__dirname, '../public/venue-large.json');

fs.writeFileSync(outputPath, JSON.stringify(venue, null, 2));

console.log(`✅ Saved to: ${outputPath}`);
console.log(`📊 Total seats: ${venue.sections.reduce((sum, s) => sum + s.rows.reduce((rSum, r) => rSum + r.seats.length, 0), 0)}`);
