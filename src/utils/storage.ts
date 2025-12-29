import type { Flight } from '../types';

const STORAGE_KEY = 'flight_tracker_flights';

export const getFlights = (): Flight[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading flights:', error);
    return [];
  }
};

export const saveFlights = (flights: Flight[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(flights));
  } catch (error) {
    console.error('Error saving flights:', error);
  }
};

export const addFlight = (flight: Flight): void => {
  const flights = getFlights();
  flights.push(flight);
  saveFlights(flights);
};

export const deleteFlight = (id: string): void => {
  const flights = getFlights();
  const filtered = flights.filter(f => f.id !== id);
  saveFlights(filtered);
};
