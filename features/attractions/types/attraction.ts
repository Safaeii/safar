


export interface OpenTripMapAttraction {
  xid: string;
  name: string;
  dist: number;
  kinds: string;
  point: {
    lon: number;
    lat: number;
  };
  image?: string;
  preview?: {
    source?: string;
    width?: number;
    height?: number;
  };
  wikipedia_extracts?: {
    title?: string;
    text?: string;
  };
}
