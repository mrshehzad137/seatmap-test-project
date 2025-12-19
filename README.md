# Event Seating Map Application

An interactive event seating map built with React, TypeScript, and Vite. Supports up to 15,000 seats with smooth performance, keyboard accessibility, and persistent seat selection.

## Features

✅ **Load and render venue data** from JSON with precise seat positioning  
✅ **Smooth performance** optimized for large arenas (15,000+ seats)  
✅ **Mouse and keyboard selection** with full accessibility support  
✅ **Seat details display** showing section, row, seat, price tier, and status  
✅ **8-seat selection limit** with live summary and subtotal  
✅ **localStorage persistence** - selections survive page reloads  
✅ **Full accessibility** - aria-labels, focus outlines, keyboard navigation  
✅ **Responsive design** - works on desktop and mobile viewports  
✅ **Dark/Light Mode** - theme toggle with WCAG compliant colors

## Tech Stack

- **React 19.2.0** with TypeScript (strict mode)
- **Vite 7.2.4** for fast development and optimized builds
- **Zustand 5.0.9** for state management with persistence
- **clsx 2.1.1** for conditional CSS classes
- **ESLint** with TypeScript and React plugins

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

```bash
npm install
# or
pnpm install
```

### Development

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
# or
pnpm build
```

### Lint

```bash
npm run lint
# or
pnpm lint
```

## Testing

Run End-to-End tests with Playwright:

```bash
# Run tests headless
npx playwright test

# Show test report
npx playwright show-report
```

## Venue Files

The application supports two venue configurations:

- **`venue-small.json`** - 44 seats (for testing)
- **`venue-large.json`** - 14,650 seats (performance testing)

### Switching Between Venues

Use the provided script to switch between small and large venues:

```bash
# Switch to small venue (44 seats)
node scripts/switch-venue.js small

# Switch to large venue (14,650 seats)
node scripts/switch-venue.js large
```

The active venue is always loaded from `public/venue.json`.

### Generating Custom Venues

You can regenerate the large venue with different parameters:

```bash
node scripts/generate-large-venue.js
```

Edit the `SECTIONS` configuration in the script to customize:
- Number of sections
- Rows per section
- Seats per row
- Positioning and spacing
- Price tiers

## Project Structure

```
src/
├── components/
│   ├── Seat.tsx              # Individual seat component (memoized)
│   ├── SeatingMap.tsx        # SVG seating map container
│   ├── SeatDetails.tsx       # Seat details panel
│   └── SelectionSummary.tsx  # Selection summary with subtotal
├── hooks/
│   └── useVenueData.ts       # Venue data loading hook
├── store.ts                  # Zustand state management
├── types.ts                  # TypeScript type definitions
├── App.tsx                   # Main application component
└── App.css                   # Application styles

public/
├── venue.json                # Active venue (symlink/copy)
├── venue-small.json          # Small test venue
└── venue-large.json          # Large performance test venue

scripts/
├── generate-large-venue.js   # Generate large venue JSON
└── switch-venue.js           # Switch between venues
```

## Performance Optimizations

- **React.memo** on Seat components to prevent unnecessary re-renders
- **useMemo** for seat data memoization
- **SVG rendering** for hardware-accelerated graphics
- **Selective Zustand subscriptions** to minimize re-renders
- **CSS transitions** using GPU-accelerated properties

## Accessibility

- Comprehensive `aria-label` on all interactive elements
- Visible focus outlines (2px solid with offset)
- Full keyboard navigation (Tab, Enter, Space)
- Semantic HTML with proper ARIA roles
- Screen reader compatible

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT


**Loom Video**
https://www.loom.com/share/91f1f92b17ec4df4aa854d8173a4b987
