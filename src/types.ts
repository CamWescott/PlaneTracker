export interface Flight {
  id: string;
  airline: string;
  date: string;
  flightNumber: string;
  origin: string;
  destination: string;
  seatNumber?: string;
}

export interface Airline {
  code: string;
  name: string;
}

export interface Airport {
  code: string;
  name: string;
  city: string;
  lat: number;
  lon: number;
}
