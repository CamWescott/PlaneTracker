import { useState, useEffect } from 'react';
import type { Flight } from './types';
import { FlightForm } from './components/FlightForm';
import { FlightList } from './components/FlightList';
import { FlightMap } from './components/FlightMap';
import { getFlights, saveFlights } from './utils/storage';
import './App.css';

type ViewMode = 'list' | 'map';

function App() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>('list');

  useEffect(() => {
    setFlights(getFlights());
  }, []);

  const handleAddFlight = (flight: Flight) => {
    const updatedFlights = [...flights, flight];
    setFlights(updatedFlights);
    saveFlights(updatedFlights);
  };

  const handleDeleteFlight = (id: string) => {
    const updatedFlights = flights.filter(f => f.id !== id);
    setFlights(updatedFlights);
    saveFlights(updatedFlights);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>✈️ Airplane Travel Tracker</h1>
        <p>Track and visualize your flight history</p>
      </header>

      <main className="app-main">
        <section className="form-section">
          <FlightForm onAddFlight={handleAddFlight} />
        </section>

        <section className="view-section">
          <div className="view-toggle">
            <button
              className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              List View
            </button>
            <button
              className={`toggle-btn ${viewMode === 'map' ? 'active' : ''}`}
              onClick={() => setViewMode('map')}
            >
              Map View
            </button>
          </div>

          {viewMode === 'list' ? (
            <FlightList flights={flights} onDeleteFlight={handleDeleteFlight} />
          ) : (
            <FlightMap flights={flights} />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
