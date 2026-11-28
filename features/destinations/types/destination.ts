
export interface Destination {
  xid: string;
  name: string;
  dist: number;
  rate: number;
  osm?: string;
  wikidata?: string;
  kinds: string;
  point: {
    lon: number;
    lat: number;
  };
}


export interface DestinationsResponse {
  city: string;
  country: string;
  total: number;
  destinations: Destination[];
}
