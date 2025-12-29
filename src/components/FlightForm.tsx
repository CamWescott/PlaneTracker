import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Flight } from '../types';
import { airlines } from '../data/airlines';
import { airports } from '../data/airports';

interface FlightFormProps {
  onAddFlight: (flight: Flight) => void;
}

export const FlightForm = ({ onAddFlight }: FlightFormProps) => {
  const [airline, setAirline] = useState('');
  const [date, setDate] = useState('');
  const [flightNumber, setFlightNumber] = useState('');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [seatNumber, setSeatNumber] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!airline || !date || !flightNumber || !origin || !destination) {
      alert('Please fill in all required fields');
      return;
    }

    const flight: Flight = {
      id: `${Date.now()}-${Math.random()}`,
      airline,
      date,
      flightNumber,
      origin,
      destination,
      seatNumber: seatNumber || undefined,
    };

    onAddFlight(flight);

    // Reset form
    setAirline('');
    setDate('');
    setFlightNumber('');
    setOrigin('');
    setDestination('');
    setSeatNumber('');
  };

  return (
    <form onSubmit={handleSubmit} className="flight-form">
      <h2>Add New Flight</h2>

      <div className="form-group">
        <label htmlFor="airline">Airline *</label>
        <select
          id="airline"
          value={airline}
          onChange={(e) => setAirline(e.target.value)}
          required
        >
          <option value="">Select an airline</option>
          {airlines.map((a) => (
            <option key={a.code} value={a.code}>
              {a.name} ({a.code})
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="date">Date of Travel *</label>
        <input
          type="date"
          id="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="flightNumber">Flight Number *</label>
        <input
          type="text"
          id="flightNumber"
          value={flightNumber}
          onChange={(e) => setFlightNumber(e.target.value)}
          placeholder="e.g., 123"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="origin">Origin Airport *</label>
        <select
          id="origin"
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
          required
        >
          <option value="">Select origin airport</option>
          {airports.map((a) => (
            <option key={a.code} value={a.code}>
              {a.code} - {a.city}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="destination">Destination Airport *</label>
        <select
          id="destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          required
        >
          <option value="">Select destination airport</option>
          {airports.map((a) => (
            <option key={a.code} value={a.code}>
              {a.code} - {a.city}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="seatNumber">Seat Number</label>
        <input
          type="text"
          id="seatNumber"
          value={seatNumber}
          onChange={(e) => setSeatNumber(e.target.value)}
          placeholder="e.g., 12A"
        />
      </div>

      <button type="submit" className="submit-btn">Add Flight</button>
    </form>
  );
};
