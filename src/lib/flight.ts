export interface FlightInfo {
  flightNumber: string;
  date: string;
  origin: string;
  destination: string;
  departureLocal: string;
  arrivalLocal: string;
}

export interface FlightProvider {
  lookup(flightNumber: string, date: string): Promise<FlightInfo | null>;
}

export class ManualProvider implements FlightProvider {
  async lookup(): Promise<null> {
    return null;
  }
}

interface AviationstackFlight {
  flight: { iata: string };
  departure: { iata: string; scheduled: string };
  arrival: { iata: string; scheduled: string };
}

interface AviationstackResponse {
  data?: AviationstackFlight[];
}

export class AviationstackProvider implements FlightProvider {
  constructor(private apiKey: string) {}

  async lookup(flightNumber: string, date: string): Promise<FlightInfo | null> {
    try {
      const response = await fetch(
        `https://api.aviationstack.com/v1/flights?access_key=${this.apiKey}&flight_iata=${flightNumber}&flight_date=${date}`
      );
      const data: AviationstackResponse = await response.json();
      if (!data.data || data.data.length === 0) return null;
      const flight = data.data[0];
      return {
        flightNumber: flight.flight.iata,
        date,
        origin: flight.departure.iata,
        destination: flight.arrival.iata,
        departureLocal: flight.departure.scheduled,
        arrivalLocal: flight.arrival.scheduled,
      };
    } catch {
      return null;
    }
  }
}

export function getFlightProvider(): FlightProvider {
  const key = process.env.AVIATIONSTACK_API_KEY;
  if (key) return new AviationstackProvider(key);
  return new ManualProvider();
}
