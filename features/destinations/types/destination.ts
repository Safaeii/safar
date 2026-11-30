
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

export interface DestinationDetails {
  xid: string;
  name: string;
  rate?: string;
  kinds?: string;
  image?: string;

  point?: {
    lon: number;
    lat: number;
  };

  preview?: {
    source: string;
    width?: number;
    height?: number;
  };

  wikipedia?: string;

  wikipedia_extracts?: {
    title?: string;
    text?: string;
    html?: string;
  };

  otm?: string;
}


