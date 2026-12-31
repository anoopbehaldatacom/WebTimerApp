export const REGIONS = ['Pacific', 'Asia', 'Europe', 'Africa', 'Americas'] as const;

export type Region = (typeof REGIONS)[number];

export type CityLocation = {
  id: string;
  country: string;
  city: string;
  timeZone: string;
  region: Region;
};

export const MAX_CLOCKS = 9;
export const DEFAULT_LOCATION_ID = 'nz-auckland';
export const STORAGE_KEY = 'world-clock.locations';

function place(
  id: string,
  country: string,
  city: string,
  timeZone: string,
  region: Region,
): CityLocation {
  return { id, country, city, timeZone, region };
}

export const locations: readonly CityLocation[] = [
  place('nz-auckland', 'New Zealand', 'Auckland', 'Pacific/Auckland', 'Pacific'),
  place('nz-wellington', 'New Zealand', 'Wellington', 'Pacific/Auckland', 'Pacific'),
  place('nz-christchurch', 'New Zealand', 'Christchurch', 'Pacific/Auckland', 'Pacific'),
  place('au-sydney', 'Australia', 'Sydney', 'Australia/Sydney', 'Pacific'),
  place('au-melbourne', 'Australia', 'Melbourne', 'Australia/Melbourne', 'Pacific'),
  place('au-brisbane', 'Australia', 'Brisbane', 'Australia/Brisbane', 'Pacific'),
  place('au-perth', 'Australia', 'Perth', 'Australia/Perth', 'Pacific'),
  place('au-adelaide', 'Australia', 'Adelaide', 'Australia/Adelaide', 'Pacific'),
  place('au-hobart', 'Australia', 'Hobart', 'Australia/Hobart', 'Pacific'),
  place('au-darwin', 'Australia', 'Darwin', 'Australia/Darwin', 'Pacific'),
  place('fj-suva', 'Fiji', 'Suva', 'Pacific/Fiji', 'Pacific'),
  place('pg-port-moresby', 'Papua New Guinea', 'Port Moresby', 'Pacific/Port_Moresby', 'Pacific'),
  place('ws-apia', 'Samoa', 'Apia', 'Pacific/Apia', 'Pacific'),
  place('pf-papeete', 'French Polynesia', 'Papeete', 'Pacific/Tahiti', 'Pacific'),
  place('gu-hagatna', 'Guam', 'Hagåtña', 'Pacific/Guam', 'Pacific'),

  place('in-new-delhi', 'India', 'New Delhi', 'Asia/Kolkata', 'Asia'),
  place('in-mumbai', 'India', 'Mumbai', 'Asia/Kolkata', 'Asia'),
  place('in-bengaluru', 'India', 'Bengaluru', 'Asia/Kolkata', 'Asia'),
  place('in-kolkata', 'India', 'Kolkata', 'Asia/Kolkata', 'Asia'),
  place('in-chennai', 'India', 'Chennai', 'Asia/Kolkata', 'Asia'),
  place('pk-karachi', 'Pakistan', 'Karachi', 'Asia/Karachi', 'Asia'),
  place('bd-dhaka', 'Bangladesh', 'Dhaka', 'Asia/Dhaka', 'Asia'),
  place('lk-colombo', 'Sri Lanka', 'Colombo', 'Asia/Colombo', 'Asia'),
  place('np-kathmandu', 'Nepal', 'Kathmandu', 'Asia/Kathmandu', 'Asia'),
  place('sg-singapore', 'Singapore', 'Singapore', 'Asia/Singapore', 'Asia'),
  place('my-kuala-lumpur', 'Malaysia', 'Kuala Lumpur', 'Asia/Kuala_Lumpur', 'Asia'),
  place('th-bangkok', 'Thailand', 'Bangkok', 'Asia/Bangkok', 'Asia'),
  place('vn-ho-chi-minh', 'Vietnam', 'Ho Chi Minh City', 'Asia/Ho_Chi_Minh', 'Asia'),
  place('id-jakarta', 'Indonesia', 'Jakarta', 'Asia/Jakarta', 'Asia'),
  place('ph-manila', 'Philippines', 'Manila', 'Asia/Manila', 'Asia'),
  place('cn-beijing', 'China', 'Beijing', 'Asia/Shanghai', 'Asia'),
  place('cn-shanghai', 'China', 'Shanghai', 'Asia/Shanghai', 'Asia'),
  place('hk-hong-kong', 'Hong Kong', 'Hong Kong', 'Asia/Hong_Kong', 'Asia'),
  place('tw-taipei', 'Taiwan', 'Taipei', 'Asia/Taipei', 'Asia'),
  place('jp-tokyo', 'Japan', 'Tokyo', 'Asia/Tokyo', 'Asia'),
  place('jp-osaka', 'Japan', 'Osaka', 'Asia/Tokyo', 'Asia'),
  place('kr-seoul', 'South Korea', 'Seoul', 'Asia/Seoul', 'Asia'),
  place('ae-dubai', 'UAE', 'Dubai', 'Asia/Dubai', 'Asia'),
  place('ae-abu-dhabi', 'UAE', 'Abu Dhabi', 'Asia/Dubai', 'Asia'),
  place('qa-doha', 'Qatar', 'Doha', 'Asia/Qatar', 'Asia'),
  place('sa-riyadh', 'Saudi Arabia', 'Riyadh', 'Asia/Riyadh', 'Asia'),
  place('il-jerusalem', 'Israel', 'Jerusalem', 'Asia/Jerusalem', 'Asia'),

  place('gb-london', 'United Kingdom', 'London', 'Europe/London', 'Europe'),
  place('ie-dublin', 'Ireland', 'Dublin', 'Europe/Dublin', 'Europe'),
  place('fr-paris', 'France', 'Paris', 'Europe/Paris', 'Europe'),
  place('de-berlin', 'Germany', 'Berlin', 'Europe/Berlin', 'Europe'),
  place('de-munich', 'Germany', 'Munich', 'Europe/Berlin', 'Europe'),
  place('nl-amsterdam', 'Netherlands', 'Amsterdam', 'Europe/Amsterdam', 'Europe'),
  place('es-madrid', 'Spain', 'Madrid', 'Europe/Madrid', 'Europe'),
  place('it-rome', 'Italy', 'Rome', 'Europe/Rome', 'Europe'),
  place('ch-zurich', 'Switzerland', 'Zurich', 'Europe/Zurich', 'Europe'),
  place('se-stockholm', 'Sweden', 'Stockholm', 'Europe/Stockholm', 'Europe'),
  place('no-oslo', 'Norway', 'Oslo', 'Europe/Oslo', 'Europe'),
  place('dk-copenhagen', 'Denmark', 'Copenhagen', 'Europe/Copenhagen', 'Europe'),
  place('fi-helsinki', 'Finland', 'Helsinki', 'Europe/Helsinki', 'Europe'),
  place('pl-warsaw', 'Poland', 'Warsaw', 'Europe/Warsaw', 'Europe'),
  place('gr-athens', 'Greece', 'Athens', 'Europe/Athens', 'Europe'),
  place('pt-lisbon', 'Portugal', 'Lisbon', 'Europe/Lisbon', 'Europe'),
  place('at-vienna', 'Austria', 'Vienna', 'Europe/Vienna', 'Europe'),
  place('be-brussels', 'Belgium', 'Brussels', 'Europe/Brussels', 'Europe'),
  place('cz-prague', 'Czechia', 'Prague', 'Europe/Prague', 'Europe'),
  place('tr-istanbul', 'Turkey', 'Istanbul', 'Europe/Istanbul', 'Europe'),
  place('ru-moscow', 'Russia', 'Moscow', 'Europe/Moscow', 'Europe'),
  place('ua-kyiv', 'Ukraine', 'Kyiv', 'Europe/Kyiv', 'Europe'),
  place('hu-budapest', 'Hungary', 'Budapest', 'Europe/Budapest', 'Europe'),

  place('za-johannesburg', 'South Africa', 'Johannesburg', 'Africa/Johannesburg', 'Africa'),
  place('za-cape-town', 'South Africa', 'Cape Town', 'Africa/Johannesburg', 'Africa'),
  place('eg-cairo', 'Egypt', 'Cairo', 'Africa/Cairo', 'Africa'),
  place('ke-nairobi', 'Kenya', 'Nairobi', 'Africa/Nairobi', 'Africa'),
  place('ng-lagos', 'Nigeria', 'Lagos', 'Africa/Lagos', 'Africa'),
  place('ma-casablanca', 'Morocco', 'Casablanca', 'Africa/Casablanca', 'Africa'),
  place('gh-accra', 'Ghana', 'Accra', 'Africa/Accra', 'Africa'),

  place('us-new-york', 'USA', 'New York', 'America/New_York', 'Americas'),
  place('us-los-angeles', 'USA', 'Los Angeles', 'America/Los_Angeles', 'Americas'),
  place('us-chicago', 'USA', 'Chicago', 'America/Chicago', 'Americas'),
  place('us-denver', 'USA', 'Denver', 'America/Denver', 'Americas'),
  place('us-phoenix', 'USA', 'Phoenix', 'America/Phoenix', 'Americas'),
  place('us-honolulu', 'USA', 'Honolulu', 'Pacific/Honolulu', 'Americas'),
  place('us-anchorage', 'USA', 'Anchorage', 'America/Anchorage', 'Americas'),
  place('us-miami', 'USA', 'Miami', 'America/New_York', 'Americas'),
  place('ca-toronto', 'Canada', 'Toronto', 'America/Toronto', 'Americas'),
  place('ca-vancouver', 'Canada', 'Vancouver', 'America/Vancouver', 'Americas'),
  place('ca-montreal', 'Canada', 'Montreal', 'America/Toronto', 'Americas'),
  place('mx-mexico-city', 'Mexico', 'Mexico City', 'America/Mexico_City', 'Americas'),
  place('br-sao-paulo', 'Brazil', 'São Paulo', 'America/Sao_Paulo', 'Americas'),
  place('br-rio', 'Brazil', 'Rio de Janeiro', 'America/Sao_Paulo', 'Americas'),
  place('ar-buenos-aires', 'Argentina', 'Buenos Aires', 'America/Argentina/Buenos_Aires', 'Americas'),
  place('cl-santiago', 'Chile', 'Santiago', 'America/Santiago', 'Americas'),
  place('pe-lima', 'Peru', 'Lima', 'America/Lima', 'Americas'),
  place('co-bogota', 'Colombia', 'Bogotá', 'America/Bogota', 'Americas'),
];

export const locationsById = new Map(locations.map((location) => [location.id, location]));

export const locationIdSet: ReadonlySet<string> = new Set(locationsById.keys());

export function locationLabel(location: CityLocation): string {
  return `${location.country} – ${location.city} (${location.timeZone})`;
}
