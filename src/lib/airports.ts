export interface Airport {
  iata: string;
  name: string;
  city: string;
  country: string;
  tz: string;
  lat: number;
  lon: number;
}

export const AIRPORTS: Airport[] = [
  { iata: 'JFK', name: 'John F. Kennedy International', city: 'New York', country: 'US', tz: 'America/New_York', lat: 40.6413, lon: -73.7781 },
  { iata: 'LAX', name: 'Los Angeles International', city: 'Los Angeles', country: 'US', tz: 'America/Los_Angeles', lat: 33.9425, lon: -118.4081 },
  { iata: 'LHR', name: 'Heathrow Airport', city: 'London', country: 'GB', tz: 'Europe/London', lat: 51.4700, lon: -0.4543 },
  { iata: 'CDG', name: 'Charles de Gaulle Airport', city: 'Paris', country: 'FR', tz: 'Europe/Paris', lat: 49.0097, lon: 2.5479 },
  { iata: 'NRT', name: 'Narita International Airport', city: 'Tokyo', country: 'JP', tz: 'Asia/Tokyo', lat: 35.7719, lon: 140.3929 },
  { iata: 'SFO', name: 'San Francisco International', city: 'San Francisco', country: 'US', tz: 'America/Los_Angeles', lat: 37.6213, lon: -122.3790 },
  { iata: 'ORD', name: "O'Hare International Airport", city: 'Chicago', country: 'US', tz: 'America/Chicago', lat: 41.9742, lon: -87.9073 },
  { iata: 'ATL', name: 'Hartsfield-Jackson Atlanta International', city: 'Atlanta', country: 'US', tz: 'America/New_York', lat: 33.6407, lon: -84.4277 },
  { iata: 'DXB', name: 'Dubai International Airport', city: 'Dubai', country: 'AE', tz: 'Asia/Dubai', lat: 25.2532, lon: 55.3657 },
  { iata: 'SIN', name: 'Singapore Changi Airport', city: 'Singapore', country: 'SG', tz: 'Asia/Singapore', lat: 1.3644, lon: 103.9915 },
  { iata: 'HKG', name: 'Hong Kong International Airport', city: 'Hong Kong', country: 'HK', tz: 'Asia/Hong_Kong', lat: 22.3080, lon: 113.9185 },
  { iata: 'SYD', name: 'Sydney Kingsford Smith Airport', city: 'Sydney', country: 'AU', tz: 'Australia/Sydney', lat: -33.9399, lon: 151.1753 },
  { iata: 'MEL', name: 'Melbourne Airport', city: 'Melbourne', country: 'AU', tz: 'Australia/Melbourne', lat: -37.6690, lon: 144.8410 },
  { iata: 'AMS', name: 'Amsterdam Airport Schiphol', city: 'Amsterdam', country: 'NL', tz: 'Europe/Amsterdam', lat: 52.3086, lon: 4.7639 },
  { iata: 'FRA', name: 'Frankfurt Airport', city: 'Frankfurt', country: 'DE', tz: 'Europe/Berlin', lat: 50.0379, lon: 8.5622 },
  { iata: 'MAD', name: 'Adolfo Suárez Madrid-Barajas Airport', city: 'Madrid', country: 'ES', tz: 'Europe/Madrid', lat: 40.4936, lon: -3.5668 },
  { iata: 'BCN', name: 'Barcelona-El Prat Airport', city: 'Barcelona', country: 'ES', tz: 'Europe/Madrid', lat: 41.2971, lon: 2.0785 },
  { iata: 'FCO', name: 'Leonardo da Vinci International Airport', city: 'Rome', country: 'IT', tz: 'Europe/Rome', lat: 41.8003, lon: 12.2389 },
  { iata: 'IST', name: 'Istanbul Airport', city: 'Istanbul', country: 'TR', tz: 'Europe/Istanbul', lat: 41.2753, lon: 28.7519 },
  { iata: 'BOM', name: 'Chhatrapati Shivaji Maharaj International', city: 'Mumbai', country: 'IN', tz: 'Asia/Kolkata', lat: 19.0896, lon: 72.8656 },
  { iata: 'DEL', name: 'Indira Gandhi International Airport', city: 'Delhi', country: 'IN', tz: 'Asia/Kolkata', lat: 28.5561, lon: 77.1000 },
  { iata: 'PEK', name: 'Beijing Capital International Airport', city: 'Beijing', country: 'CN', tz: 'Asia/Shanghai', lat: 40.0799, lon: 116.6031 },
  { iata: 'PVG', name: 'Shanghai Pudong International Airport', city: 'Shanghai', country: 'CN', tz: 'Asia/Shanghai', lat: 31.1434, lon: 121.8052 },
  { iata: 'ICN', name: 'Incheon International Airport', city: 'Seoul', country: 'KR', tz: 'Asia/Seoul', lat: 37.4602, lon: 126.4407 },
  { iata: 'BKK', name: 'Suvarnabhumi Airport', city: 'Bangkok', country: 'TH', tz: 'Asia/Bangkok', lat: 13.6900, lon: 100.7501 },
  { iata: 'KUL', name: 'Kuala Lumpur International Airport', city: 'Kuala Lumpur', country: 'MY', tz: 'Asia/Kuala_Lumpur', lat: 2.7456, lon: 101.7099 },
  { iata: 'CGK', name: 'Soekarno-Hatta International Airport', city: 'Jakarta', country: 'ID', tz: 'Asia/Jakarta', lat: -6.1256, lon: 106.6558 },
  { iata: 'JNB', name: 'O.R. Tambo International Airport', city: 'Johannesburg', country: 'ZA', tz: 'Africa/Johannesburg', lat: -26.1392, lon: 28.2460 },
  { iata: 'GRU', name: 'São Paulo/Guarulhos International Airport', city: 'São Paulo', country: 'BR', tz: 'America/Sao_Paulo', lat: -23.4356, lon: -46.4731 },
  { iata: 'MEX', name: 'Benito Juárez International Airport', city: 'Mexico City', country: 'MX', tz: 'America/Mexico_City', lat: 19.4363, lon: -99.0721 },
  { iata: 'YYZ', name: 'Toronto Pearson International Airport', city: 'Toronto', country: 'CA', tz: 'America/Toronto', lat: 43.6777, lon: -79.6248 },
  { iata: 'YVR', name: 'Vancouver International Airport', city: 'Vancouver', country: 'CA', tz: 'America/Vancouver', lat: 49.1967, lon: -123.1815 },
  { iata: 'MIA', name: 'Miami International Airport', city: 'Miami', country: 'US', tz: 'America/New_York', lat: 25.7959, lon: -80.2870 },
  { iata: 'SEA', name: 'Seattle-Tacoma International Airport', city: 'Seattle', country: 'US', tz: 'America/Los_Angeles', lat: 47.4502, lon: -122.3088 },
  { iata: 'BOS', name: 'Logan International Airport', city: 'Boston', country: 'US', tz: 'America/New_York', lat: 42.3656, lon: -71.0096 },
  { iata: 'DCA', name: 'Ronald Reagan Washington National Airport', city: 'Washington DC', country: 'US', tz: 'America/New_York', lat: 38.8521, lon: -77.0377 },
  { iata: 'DFW', name: 'Dallas/Fort Worth International Airport', city: 'Dallas', country: 'US', tz: 'America/Chicago', lat: 32.8998, lon: -97.0403 },
  { iata: 'DEN', name: 'Denver International Airport', city: 'Denver', country: 'US', tz: 'America/Denver', lat: 39.8561, lon: -104.6737 },
  { iata: 'LAS', name: 'Harry Reid International Airport', city: 'Las Vegas', country: 'US', tz: 'America/Los_Angeles', lat: 36.0840, lon: -115.1537 },
  { iata: 'PHX', name: 'Phoenix Sky Harbor International Airport', city: 'Phoenix', country: 'US', tz: 'America/Phoenix', lat: 33.4373, lon: -112.0078 },
  { iata: 'MSP', name: 'Minneapolis-Saint Paul International Airport', city: 'Minneapolis', country: 'US', tz: 'America/Chicago', lat: 44.8848, lon: -93.2223 },
  { iata: 'DTW', name: 'Detroit Metropolitan Airport', city: 'Detroit', country: 'US', tz: 'America/Detroit', lat: 42.2162, lon: -83.3554 },
  { iata: 'EWR', name: 'Newark Liberty International Airport', city: 'Newark', country: 'US', tz: 'America/New_York', lat: 40.6895, lon: -74.1745 },
  { iata: 'IAD', name: 'Washington Dulles International Airport', city: 'Washington DC', country: 'US', tz: 'America/New_York', lat: 38.9445, lon: -77.4558 },
  { iata: 'IAH', name: 'George Bush Intercontinental Airport', city: 'Houston', country: 'US', tz: 'America/Chicago', lat: 29.9902, lon: -95.3368 },
  { iata: 'MCI', name: 'Kansas City International Airport', city: 'Kansas City', country: 'US', tz: 'America/Chicago', lat: 39.2976, lon: -94.7139 },
  { iata: 'SLC', name: 'Salt Lake City International Airport', city: 'Salt Lake City', country: 'US', tz: 'America/Denver', lat: 40.7884, lon: -111.9778 },
  { iata: 'PDX', name: 'Portland International Airport', city: 'Portland', country: 'US', tz: 'America/Los_Angeles', lat: 45.5887, lon: -122.5975 },
  { iata: 'SAN', name: 'San Diego International Airport', city: 'San Diego', country: 'US', tz: 'America/Los_Angeles', lat: 32.7338, lon: -117.1933 },
  { iata: 'TPA', name: 'Tampa International Airport', city: 'Tampa', country: 'US', tz: 'America/New_York', lat: 27.9755, lon: -82.5332 },
  { iata: 'AUS', name: 'Austin-Bergstrom International Airport', city: 'Austin', country: 'US', tz: 'America/Chicago', lat: 30.1975, lon: -97.6664 },
  { iata: 'BNA', name: 'Nashville International Airport', city: 'Nashville', country: 'US', tz: 'America/Chicago', lat: 36.1245, lon: -86.6782 },
  { iata: 'CLT', name: 'Charlotte Douglas International Airport', city: 'Charlotte', country: 'US', tz: 'America/New_York', lat: 35.2140, lon: -80.9431 },
  { iata: 'CVG', name: 'Cincinnati/Northern Kentucky International', city: 'Cincinnati', country: 'US', tz: 'America/New_York', lat: 39.0488, lon: -84.6678 },
  { iata: 'DAL', name: 'Dallas Love Field', city: 'Dallas', country: 'US', tz: 'America/Chicago', lat: 32.8471, lon: -96.8518 },
  { iata: 'HOU', name: 'William P. Hobby Airport', city: 'Houston', country: 'US', tz: 'America/Chicago', lat: 29.6454, lon: -95.2789 },
  { iata: 'IND', name: 'Indianapolis International Airport', city: 'Indianapolis', country: 'US', tz: 'America/Indiana/Indianapolis', lat: 39.7173, lon: -86.2944 },
  { iata: 'JAX', name: 'Jacksonville International Airport', city: 'Jacksonville', country: 'US', tz: 'America/New_York', lat: 30.4941, lon: -81.6879 },
  { iata: 'MKE', name: 'General Mitchell International Airport', city: 'Milwaukee', country: 'US', tz: 'America/Chicago', lat: 42.9472, lon: -87.8966 },
  { iata: 'MSY', name: 'Louis Armstrong New Orleans International', city: 'New Orleans', country: 'US', tz: 'America/Chicago', lat: 29.9934, lon: -90.2580 },
  { iata: 'OAK', name: 'Oakland International Airport', city: 'Oakland', country: 'US', tz: 'America/Los_Angeles', lat: 37.7213, lon: -122.2208 },
  { iata: 'OMA', name: 'Eppley Airfield', city: 'Omaha', country: 'US', tz: 'America/Chicago', lat: 41.3032, lon: -95.8941 },
  { iata: 'ONT', name: 'Ontario International Airport', city: 'Ontario', country: 'US', tz: 'America/Los_Angeles', lat: 34.0560, lon: -117.6012 },
  { iata: 'PBI', name: 'Palm Beach International Airport', city: 'West Palm Beach', country: 'US', tz: 'America/New_York', lat: 26.6832, lon: -80.0956 },
  { iata: 'PHL', name: 'Philadelphia International Airport', city: 'Philadelphia', country: 'US', tz: 'America/New_York', lat: 39.8744, lon: -75.2424 },
  { iata: 'PIT', name: 'Pittsburgh International Airport', city: 'Pittsburgh', country: 'US', tz: 'America/New_York', lat: 40.4915, lon: -80.2329 },
  { iata: 'RDU', name: 'Raleigh-Durham International Airport', city: 'Raleigh', country: 'US', tz: 'America/New_York', lat: 35.8776, lon: -78.7875 },
  { iata: 'SAT', name: 'San Antonio International Airport', city: 'San Antonio', country: 'US', tz: 'America/Chicago', lat: 29.5337, lon: -98.4698 },
  { iata: 'SMF', name: 'Sacramento International Airport', city: 'Sacramento', country: 'US', tz: 'America/Los_Angeles', lat: 38.6954, lon: -121.5908 },
  { iata: 'STL', name: 'St. Louis Lambert International Airport', city: 'St. Louis', country: 'US', tz: 'America/Chicago', lat: 38.7487, lon: -90.3700 },
  { iata: 'TUL', name: 'Tulsa International Airport', city: 'Tulsa', country: 'US', tz: 'America/Chicago', lat: 36.1984, lon: -95.8881 },
  { iata: 'BWI', name: 'Baltimore/Washington International Airport', city: 'Baltimore', country: 'US', tz: 'America/New_York', lat: 39.1754, lon: -76.6683 },
  { iata: 'MDW', name: 'Chicago Midway International Airport', city: 'Chicago', country: 'US', tz: 'America/Chicago', lat: 41.7868, lon: -87.7522 },
  { iata: 'SJC', name: 'San José Mineta International Airport', city: 'San Jose', country: 'US', tz: 'America/Los_Angeles', lat: 37.3626, lon: -121.9290 },
  { iata: 'BUF', name: 'Buffalo Niagara International Airport', city: 'Buffalo', country: 'US', tz: 'America/New_York', lat: 42.9405, lon: -78.7322 },
  { iata: 'ABQ', name: 'Albuquerque International Sunport', city: 'Albuquerque', country: 'US', tz: 'America/Denver', lat: 35.0402, lon: -106.6090 },
  { iata: 'ANC', name: 'Ted Stevens Anchorage International Airport', city: 'Anchorage', country: 'US', tz: 'America/Anchorage', lat: 61.1744, lon: -149.9964 },
  { iata: 'HNL', name: 'Daniel K. Inouye International Airport', city: 'Honolulu', country: 'US', tz: 'Pacific/Honolulu', lat: 21.3245, lon: -157.9251 },
  { iata: 'OGG', name: 'Kahului Airport', city: 'Maui', country: 'US', tz: 'Pacific/Honolulu', lat: 20.8986, lon: -156.4305 },
  { iata: 'MHT', name: 'Manchester-Boston Regional Airport', city: 'Manchester', country: 'US', tz: 'America/New_York', lat: 42.9326, lon: -71.4357 },
  { iata: 'PVD', name: 'T.F. Green Airport', city: 'Providence', country: 'US', tz: 'America/New_York', lat: 41.7276, lon: -71.4282 },
  { iata: 'ORF', name: 'Norfolk International Airport', city: 'Norfolk', country: 'US', tz: 'America/New_York', lat: 36.8976, lon: -76.0123 },
  { iata: 'RIC', name: 'Richmond International Airport', city: 'Richmond', country: 'US', tz: 'America/New_York', lat: 37.5052, lon: -77.3197 },
  { iata: 'ROC', name: 'Greater Rochester International Airport', city: 'Rochester', country: 'US', tz: 'America/New_York', lat: 43.1189, lon: -77.6724 },
  { iata: 'SYR', name: 'Syracuse Hancock International Airport', city: 'Syracuse', country: 'US', tz: 'America/New_York', lat: 43.1112, lon: -76.1063 },
  { iata: 'BDL', name: 'Bradley International Airport', city: 'Hartford', country: 'US', tz: 'America/New_York', lat: 41.9388, lon: -72.6832 },
  { iata: 'ALB', name: 'Albany International Airport', city: 'Albany', country: 'US', tz: 'America/New_York', lat: 42.7483, lon: -73.8017 },
  { iata: 'PWM', name: 'Portland International Jetport', city: 'Portland', country: 'US', tz: 'America/New_York', lat: 43.6462, lon: -70.3093 },
  { iata: 'BTV', name: 'Burlington International Airport', city: 'Burlington', country: 'US', tz: 'America/New_York', lat: 44.4719, lon: -73.1533 },
  { iata: 'ACK', name: 'Nantucket Memorial Airport', city: 'Nantucket', country: 'US', tz: 'America/New_York', lat: 41.2531, lon: -70.0602 },
  { iata: 'MVY', name: "Martha's Vineyard Airport", city: "Martha's Vineyard", country: 'US', tz: 'America/New_York', lat: 41.3931, lon: -70.6143 },
];

const airportMap = new Map<string, Airport>(AIRPORTS.map(a => [a.iata, a]));

export function getAirport(iata: string): Airport | undefined {
  return airportMap.get(iata.toUpperCase());
}

export function searchAirports(query: string): Airport[] {
  if (!query || query.length < 1) return [];
  const q = query.toLowerCase();
  return AIRPORTS.filter(a =>
    a.iata.toLowerCase().includes(q) ||
    a.name.toLowerCase().includes(q) ||
    a.city.toLowerCase().includes(q) ||
    a.country.toLowerCase().includes(q)
  ).slice(0, 10);
}
