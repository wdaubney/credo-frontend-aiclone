export type FloodSeverity = 'minor' | 'moderate' | 'severe';

export interface FloodZone {
  id: string;
  name: string;
  // Array of coordinates forming the polygon boundary [lat, lng]
  coordinates: [number, number][];
  severity: FloodSeverity;
  color: string;
  opacity: number;
}

export interface FloodScenario {
  id: string;
  name: string;
  description: string;
  zones: FloodZone[];
}
