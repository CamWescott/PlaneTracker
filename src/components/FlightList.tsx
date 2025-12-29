import type { Flight } from '../types';
import { airlines } from '../data/airlines';
import { airports } from '../data/airports';

interface FlightListProps {
  flights: Flight[];
  onDeleteFlight: (id: string) => void;
}

export const FlightList = ({ flights, onDeleteFlight }: FlightListProps) => {
  const getAirlineName = (code: string) => {
    return airlines.find(a => a.code === code)?.name || code;
  };

  const getAirportName = (code: string) => {
    const airport = airports.find(a => a.code === code);
    return airport ? `${airport.code} - ${airport.city}` : code;
  };

  const sortedFlights = [...flights].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (flights.length === 0) {
    return (
      <div className="flight-list empty">
        <p>No flights recorded yet. Add your first flight above!</p>
      </div>
    );
  }

  return (
    <div className="flight-list">
      <h2>Your Flights ({flights.length})</h2>
      <div className="flights-container">
        {sortedFlights.map((flight) => (
          <div key={flight.id} className="flight-card">
            <div className="flight-header">
              <div className="airline-info">
                <span className="airline-name">{getAirlineName(flight.airline)}</span>
                <span className="flight-number">{flight.airline}{flight.flightNumber}</span>
              </div>
              <button
                onClick={() => onDeleteFlight(flight.id)}
                className="delete-btn"
                title="Delete flight"
              >
                ×
              </button>
            </div>

            <div className="flight-route">
              <div className="airport">
                <span className="airport-code">{flight.origin}</span>
                <span className="airport-name">{getAirportName(flight.origin)}</span>
              </div>
              <div className="route-arrow">→</div>
              <div className="airport">
                <span className="airport-code">{flight.destination}</span>
                <span className="airport-name">{getAirportName(flight.destination)}</span>
              </div>
            </div>

            <div className="flight-details">
              <div className="detail">
                <span className="label">Date:</span>
                <span className="value">{new Date(flight.date).toLocaleDateString()}</span>
              </div>
              {flight.seatNumber && (
                <div className="detail">
                  <span className="label">Seat:</span>
                  <span className="value">{flight.seatNumber}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
