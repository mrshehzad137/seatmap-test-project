import { useEffect } from 'react';
import { useSeatingStore } from '../store';
import type { Venue } from '../types';

export const useVenueData = () => {
  const setVenue = useSeatingStore(state => state.setVenue);
  const venue = useSeatingStore(state => state.venue);

  useEffect(() => {
    const loadVenue = async () => {
      try {
        const response = await fetch('/venue.json');
        if (!response.ok) {
          throw new Error('Failed to load venue data');
        }
        const data: Venue = await response.json();
        setVenue(data);
      } catch (error) {
        console.error('Error loading venue data:', error);
      }
    };

    if (!venue) {
      loadVenue();
    }
  }, [setVenue, venue]);

  return venue;
};
