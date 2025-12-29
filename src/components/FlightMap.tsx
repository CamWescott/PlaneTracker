import { MapContainer, TileLayer, Polyline, Marker, Popup } from 'react-leaflet';
import type { Flight } from '../types';
import { airports } from '../data/airports';
import { airlines } from '../data/airlines';
import 'leaflet/dist/leaflet.css';

interface FlightMapProps {
  flights: Flight[];
}

export const FlightMap = ({ flights }: FlightMapProps) => {
  const getAirportCoords = (code: string): [number, number] | null => {
    const airport = airports.find(a => a.code === code);
    return airport ? [airport.lat, airport.lon] : null;
  };

  const getAirlineName = (code: string) => {
    return airlines.find(a => a.code === code)?.name || code;
  };

  const flightRoutes = flights
    .map(flight => {
      const origin = getAirportCoords(flight.origin);
      const destination = getAirportCoords(flight.destination);

      if (!origin || !destination) return null;

      return {
        flight,
        positions: [origin, destination] as [number, number][],
      };
    })
    .filter((route): route is NonNullable<typeof route> => route !== null);

  // Get unique airports from all flights
  const uniqueAirports = new Set<string>();
  flights.forEach(f => {
    uniqueAirports.add(f.origin);
    uniqueAirports.add(f.destination);
  });

  const airportMarkers = Array.from(uniqueAirports)
    .map(code => {
      const coords = getAirportCoords(code);
      const airport = airports.find(a => a.code === code);
      return coords && airport ? { code, coords, airport } : null;
    })
    .filter((marker): marker is NonNullable<typeof marker> => marker !== null);

  if (flights.length === 0) {
    return (
      <div className="flight-map empty">
        <p>No flights to display on map. Add flights to see your travel routes!</p>
      </div>
    );
  }

  // Calculate center of all flights
  const allLats = airportMarkers.map(m => m.coords[0]);
  const allLons = airportMarkers.map(m => m.coords[1]);
  const centerLat = allLats.reduce((a, b) => a + b, 0) / allLats.length;
  const centerLon = allLons.reduce((a, b) => a + b, 0) / allLons.length;

  return (
    <div className="flight-map">
      <h2>Flight Map</h2>
      <MapContainer
        center={[centerLat, centerLon]}
        zoom={4}
        style={{ height: '600px', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Draw flight routes */}
        {flightRoutes.map((route) => (
          <Polyline
            key={`route-${route.flight.id}`}
            positions={route.positions}
            color="#2563eb"
            weight={2}
            opacity={0.7}
          >
            <Popup>
              <div>
                <strong>{getAirlineName(route.flight.airline)} {route.flight.flightNumber}</strong>
                <br />
                {route.flight.origin} → {route.flight.destination}
                <br />
                {new Date(route.flight.date).toLocaleDateString()}
              </div>
            </Popup>
          </Polyline>
        ))}

        {/* Add airport markers */}
        {airportMarkers.map(({ code, coords, airport }) => (
          <Marker key={code} position={coords}>
            <Popup>
              <div>
                <strong>{airport.code}</strong>
                <br />
                {airport.name}
                <br />
                {airport.city}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
