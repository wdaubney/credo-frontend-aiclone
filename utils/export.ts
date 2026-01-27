import { InfrastructureNetwork, InfrastructureNode, InfrastructureLink } from '@/types/infrastructure';
import { FloodScenario } from '@/types/flooding';

export interface GeoJSONFeature {
  type: 'Feature';
  properties: Record<string, unknown>;
  geometry: {
    type: 'Point' | 'LineString';
    coordinates: number[] | number[][];
  };
}

export interface GeoJSONFeatureCollection {
  type: 'FeatureCollection';
  features: GeoJSONFeature[];
}

export interface ExportStatistics {
  totalNodes: number;
  totalLinks: number;
  operationalNodes: number;
  degradedNodes: number;
  offlineNodes: number;
  operationalLinks: number;
  degradedLinks: number;
  offlineLinks: number;
  byNetwork: {
    type: string;
    nodes: number;
    links: number;
    offlineNodes: number;
    offlineLinks: number;
  }[];
}

export function calculateStatistics(
  networks: InfrastructureNetwork[],
  activeNetworks: Set<string>
): ExportStatistics {
  const visibleNetworks = networks.filter(n => activeNetworks.has(n.type));
  
  let totalNodes = 0;
  let totalLinks = 0;
  let operationalNodes = 0;
  let degradedNodes = 0;
  let offlineNodes = 0;
  let operationalLinks = 0;
  let degradedLinks = 0;
  let offlineLinks = 0;
  
  const byNetwork: ExportStatistics['byNetwork'] = [];
  
  for (const network of visibleNetworks) {
    const networkOfflineNodes = network.nodes.filter(n => n.status === 'offline').length;
    const networkOfflineLinks = network.links.filter(l => l.status === 'offline').length;
    
    byNetwork.push({
      type: network.type,
      nodes: network.nodes.length,
      links: network.links.length,
      offlineNodes: networkOfflineNodes,
      offlineLinks: networkOfflineLinks,
    });
    
    totalNodes += network.nodes.length;
    totalLinks += network.links.length;
    
    for (const node of network.nodes) {
      if (node.status === 'operational') operationalNodes++;
      else if (node.status === 'degraded') degradedNodes++;
      else offlineNodes++;
    }
    
    for (const link of network.links) {
      if (link.status === 'operational') operationalLinks++;
      else if (link.status === 'degraded') degradedLinks++;
      else offlineLinks++;
    }
  }
  
  return {
    totalNodes,
    totalLinks,
    operationalNodes,
    degradedNodes,
    offlineNodes,
    operationalLinks,
    degradedLinks,
    offlineLinks,
    byNetwork,
  };
}

export function exportToCSV(
  networks: InfrastructureNetwork[],
  activeNetworks: Set<string>
): string {
  const visibleNetworks = networks.filter(n => activeNetworks.has(n.type));
  const rows: string[] = [];
  
  rows.push('Type,Category,ID,Name,Status,Latitude,Longitude,Capacity,From,To');
  
  for (const network of visibleNetworks) {
    for (const node of network.nodes) {
      rows.push([
        network.type,
        'node',
        node.id,
        `"${node.name}"`,
        node.status,
        node.lat.toString(),
        node.lng.toString(),
        node.capacity?.toString() || '',
        '',
        '',
      ].join(','));
    }
    
    for (const link of network.links) {
      rows.push([
        network.type,
        'link',
        link.id,
        '',
        link.status,
        '',
        '',
        link.capacity?.toString() || '',
        link.from,
        link.to,
      ].join(','));
    }
  }
  
  return rows.join('\n');
}

export function exportToJSON(
  networks: InfrastructureNetwork[],
  activeNetworks: Set<string>,
  scenario: FloodScenario
): string {
  const visibleNetworks = networks.filter(n => activeNetworks.has(n.type));
  
  const exportData = {
    exportDate: new Date().toISOString(),
    floodScenario: {
      id: scenario.id,
      name: scenario.name,
      description: scenario.description,
    },
    networks: visibleNetworks.map(network => ({
      type: network.type,
      color: network.color,
      icon: network.icon,
      nodes: network.nodes,
      links: network.links,
    })),
  };
  
  return JSON.stringify(exportData, null, 2);
}

export function exportToGeoJSON(
  networks: InfrastructureNetwork[],
  activeNetworks: Set<string>
): GeoJSONFeatureCollection {
  const visibleNetworks = networks.filter(n => activeNetworks.has(n.type));
  const features: GeoJSONFeature[] = [];
  
  for (const network of visibleNetworks) {
    for (const node of network.nodes) {
      features.push({
        type: 'Feature',
        properties: {
          id: node.id,
          name: node.name,
          networkType: network.type,
          nodeType: node.type,
          status: node.status,
          capacity: node.capacity,
          featureType: 'node',
        },
        geometry: {
          type: 'Point',
          coordinates: [node.lng, node.lat],
        },
      });
    }
    
    for (const link of network.links) {
      const fromNode = network.nodes.find(n => n.id === link.from);
      const toNode = network.nodes.find(n => n.id === link.to);
      
      if (fromNode && toNode) {
        features.push({
          type: 'Feature',
          properties: {
            id: link.id,
            networkType: network.type,
            linkType: link.type,
            status: link.status,
            capacity: link.capacity,
            from: link.from,
            to: link.to,
            featureType: 'link',
          },
          geometry: {
            type: 'LineString',
            coordinates: [
              [fromNode.lng, fromNode.lat],
              [toNode.lng, toNode.lat],
            ],
          },
        });
      }
    }
  }
  
  return {
    type: 'FeatureCollection',
    features,
  };
}

export function getAffectedAssets(
  networks: InfrastructureNetwork[],
  activeNetworks: Set<string>
): { nodes: InfrastructureNode[]; links: InfrastructureLink[] } {
  const visibleNetworks = networks.filter(n => activeNetworks.has(n.type));
  
  const offlineNodes: InfrastructureNode[] = [];
  const offlineLinks: InfrastructureLink[] = [];
  
  for (const network of visibleNetworks) {
    offlineNodes.push(...network.nodes.filter(n => n.status === 'offline'));
    offlineLinks.push(...network.links.filter(l => l.status === 'offline'));
  }
  
  return { nodes: offlineNodes, links: offlineLinks };
}

export function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadImage(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
