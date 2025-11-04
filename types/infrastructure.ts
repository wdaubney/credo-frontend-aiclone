export type InfrastructureType = 'telecom' | 'power' | 'water';

export interface InfrastructureNode {
  id: string;
  type: InfrastructureType;
  name: string;
  lat: number;
  lng: number;
  status: 'operational' | 'degraded' | 'offline';
  capacity?: number;
  metadata?: Record<string, unknown>;
}

export interface InfrastructureLink {
  id: string;
  type: InfrastructureType;
  from: string;
  to: string;
  status: 'operational' | 'degraded' | 'offline';
  capacity?: number;
  metadata?: Record<string, unknown>;
}

export interface InfrastructureNetwork {
  type: InfrastructureType;
  nodes: InfrastructureNode[];
  links: InfrastructureLink[];
  color: string;
  icon: string;
}
