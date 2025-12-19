import { useEffect } from 'react';
import { useVenueData } from './hooks/useVenueData';
import { SeatingMap } from './components/SeatingMap';
import { SeatDetails } from './components/SeatDetails';
import { SelectionSummary } from './components/SelectionSummary';
import { ThemeToggle } from './components/ThemeToggle';
import { useThemeStore } from './store';
import './App.css';

function App() {
  const venue = useVenueData();
  const { theme } = useThemeStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  if (!venue) {
    return (
      <div className="app app--loading">
        <div className="loading">
          <div className="loading__spinner"></div>
          <p className="loading__text">Loading venue data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app__header" style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, right: 0 }}>
          <ThemeToggle />
        </div>
        <h1 className="app__title">{venue.name}</h1>
        <p className="app__subtitle">Select up to 8 seats for your event</p>
      </header>

      <div className="app__content">
        <div className="app__main">
          <SeatingMap venue={venue} />
        </div>

        <aside className="app__sidebar">
          <SeatDetails />
          <SelectionSummary />
        </aside>
      </div>

      <div className="app__legend">
        <h4 className="legend__title">Legend:</h4>
        <div className="legend__items">
          <div className="legend__item">
            <span className="legend__color legend__color--available"></span>
            <span className="legend__label">Available</span>
          </div>
          <div className="legend__item">
            <span className="legend__color legend__color--selected"></span>
            <span className="legend__label">Selected</span>
          </div>
          <div className="legend__item">
            <span className="legend__color legend__color--reserved"></span>
            <span className="legend__label">Reserved</span>
          </div>
          <div className="legend__item">
            <span className="legend__color legend__color--sold"></span>
            <span className="legend__label">Sold</span>
          </div>
          <div className="legend__item">
            <span className="legend__color legend__color--held"></span>
            <span className="legend__label">Held</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
