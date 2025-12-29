# Airplane Travel Tracker

A modern web application to track and visualize your airplane travel history.

## Features

### Current Features (v1.0)
- **Add Flights**: Record your flights with comprehensive details
  - Airline selection from major US carriers
  - Flight date, number, and airports
  - Optional seat number tracking
- **List View**: See all your flights in a clean, organized list
  - Sorted by date (newest first)
  - Flight details including airline, route, and seat
  - Delete flights you no longer want to track
- **Map View**: Visualize your flight routes on an interactive map
  - See all your flight paths drawn between airports
  - Click on routes and airports for more details
  - Interactive markers and popups
- **Data Persistence**: All flights are saved locally in your browser

### Future Features (Planned)
- Track flights by plane tail number
- Cross-airline tracking capabilities
- Flight statistics and analytics
- Export flight data
- Import flights from email confirmations

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool and dev server
- **Leaflet** - Interactive maps
- **LocalStorage** - Data persistence

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd PlaneTracker
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser to the URL shown (typically http://localhost:5173)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. **Add a Flight**
   - Select your airline from the dropdown
   - Enter the date of travel
   - Enter the flight number (just the number, e.g., "123")
   - Select origin and destination airports
   - Optionally enter your seat number
   - Click "Add Flight"

2. **View Your Flights**
   - Toggle between "List View" and "Map View"
   - In List View: see all flights chronologically, delete flights with the × button
   - In Map View: explore your travel routes on an interactive map

3. **Data Storage**
   - All flights are automatically saved to your browser's local storage
   - Data persists between sessions
   - Clear your browser data to reset the app

## Supported Airlines

- Alaska Airlines
- Allegiant Air
- American Airlines
- Delta Air Lines
- Frontier Airlines
- Hawaiian Airlines
- JetBlue Airways
- Southwest Airlines
- Spirit Airlines
- Sun Country Airlines
- United Airlines

## Supported Airports

30 major US airports including ATL, LAX, ORD, DFW, DEN, JFK, SFO, and more.

## Project Structure

```
PlaneTracker/
├── src/
│   ├── components/
│   │   ├── FlightForm.tsx      # Flight entry form
│   │   ├── FlightList.tsx      # List view component
│   │   └── FlightMap.tsx       # Map view component
│   ├── data/
│   │   ├── airlines.ts         # Airline data
│   │   └── airports.ts         # Airport data with coordinates
│   ├── utils/
│   │   └── storage.ts          # LocalStorage utilities
│   ├── types.ts                # TypeScript type definitions
│   ├── App.tsx                 # Main app component
│   ├── App.css                 # Styles
│   ├── main.tsx               # App entry point
│   └── index.css              # Global styles
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Contributing

This is a first iteration. Future contributions welcome for:
- Additional airlines and airports
- International airport support
- Tail number tracking
- Advanced analytics
- Better mobile experience

## License

MIT
