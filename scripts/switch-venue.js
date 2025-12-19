#!/usr/bin/env node

/**
 * Switch between small and large venue JSON files
 * Usage: node scripts/switch-venue.js [small|large]
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.join(__dirname, '../public');
const venueFile = path.join(publicDir, 'venue.json');
const smallVenueFile = path.join(publicDir, 'venue-small.json');
const largeVenueFile = path.join(publicDir, 'venue-large.json');

const arg = process.argv[2];

if (!arg || !['small', 'large'].includes(arg)) {
  console.error('Usage: node scripts/switch-venue.js [small|large]');
  process.exit(1);
}

// Backup current venue.json as venue-small.json if it doesn't exist
if (!fs.existsSync(smallVenueFile) && fs.existsSync(venueFile)) {
  fs.copyFileSync(venueFile, smallVenueFile);
  console.log('📦 Backed up current venue.json as venue-small.json');
}

// Switch to the requested venue
const sourceFile = arg === 'small' ? smallVenueFile : largeVenueFile;

if (!fs.existsSync(sourceFile)) {
  console.error(`❌ ${arg} venue file not found: ${sourceFile}`);
  process.exit(1);
}

fs.copyFileSync(sourceFile, venueFile);

const stats = fs.statSync(venueFile);
const sizeKB = (stats.size / 1024).toFixed(2);

console.log(`✅ Switched to ${arg} venue`);
console.log(`📄 File size: ${sizeKB} KB`);

// Count seats
const venueData = JSON.parse(fs.readFileSync(venueFile, 'utf-8'));
const totalSeats = venueData.sections.reduce((sum, s) => 
  sum + s.rows.reduce((rSum, r) => rSum + r.seats.length, 0), 0
);

console.log(`🪑 Total seats: ${totalSeats.toLocaleString()}`);
console.log(`🏟️  Venue: ${venueData.name}`);
