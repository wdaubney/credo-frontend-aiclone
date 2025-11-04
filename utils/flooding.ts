import { InfrastructureNetwork, InfrastructureNode } from '@/types/infrastructure';
import { FloodScenario } from '@/types/flooding';

// Ray casting algorithm to determine if a point is inside a polygon
export function isPointInPolygon(point: [number, number], polygon: [number, number][]): boolean {
  const [lat, lng] = point;
  let inside = false;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [lati, lngi] = polygon[i];
    const [latj, lngj] = polygon[j];

    const intersect =
      lngi > lng !== lngj > lng &&
      lat < ((latj - lati) * (lng - lngi)) / (lngj - lngi) + lati;

    if (intersect) inside = !inside;
  }

  return inside;
}

// Check if a node is flooded based on the current scenario
export function isNodeFlooded(node: InfrastructureNode, scenario: FloodScenario): boolean {
  if (!scenario || scenario.zones.length === 0) return false;

  const nodePoint: [number, number] = [node.lat, node.lng];

  return scenario.zones.some(zone => isPointInPolygon(nodePoint, zone.coordinates));
}

// Apply flooding effects to infrastructure networks
export function applyFloodingToNetworks(
  networks: InfrastructureNetwork[],
  scenario: FloodScenario
): InfrastructureNetwork[] {
  if (!scenario || scenario.zones.length === 0) {
    return networks;
  }

  return networks.map(network => ({
    ...network,
    nodes: network.nodes.map(node => {
      const flooded = isNodeFlooded(node, scenario);
      return {
        ...node,
        status: flooded ? 'offline' : node.status === 'offline' ? 'offline' : 'operational',
      };
    }),
    links: network.links.map(link => {
      const fromNode = network.nodes.find(n => n.id === link.from);
      const toNode = network.nodes.find(n => n.id === link.to);

      if (!fromNode || !toNode) return link;

      const fromFlooded = isNodeFlooded(fromNode, scenario);
      const toFlooded = isNodeFlooded(toNode, scenario);

      // If either end is flooded, the link goes offline
      if (fromFlooded || toFlooded) {
        return { ...link, status: 'offline' };
      }

      return link;
    }),
  }));
}
