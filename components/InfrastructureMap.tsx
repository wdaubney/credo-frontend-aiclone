'use client';

import { useEffect, useState, useRef, useImperativeHandle, forwardRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Polygon, useMap } from 'react-leaflet';
import { Icon, LatLngExpression, Map as LeafletMap } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { InfrastructureNetwork, InfrastructureNode } from '@/types/infrastructure';
import { FloodScenario } from '@/types/flooding';

interface InfrastructureMapProps {
  networks: InfrastructureNetwork[];
  activeNetworks: Set<string>;
  isDark?: boolean;
  floodScenario?: FloodScenario;
  onAssetSelect?: (asset: InfrastructureNode) => void;
  highlightedAssets?: string[];
}

export interface InfrastructureMapRef {
  centerOnLocation: (lat: number, lng: number) => void;
}

function MapController({ mapRef }: { mapRef: React.MutableRefObject<LeafletMap | null> }) {
  const map = useMap();
  useEffect(() => {
    mapRef.current = map;
  }, [map, mapRef]);
  return null;
}

// Fix for default marker icons in Next.js
const createCustomIcon = (color: string, emoji: string) => {
  return new Icon({
    iconUrl: `data:image/svg+xml;utf8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="40" viewBox="0 0 32 40">
        <path fill="${color}" d="M16,0 C7.163,0 0,7.163 0,16 C0,24.837 16,40 16,40 S32,24.837 32,16 C32,7.163 24.837,0 16,0 Z"/>
        <text x="16" y="20" font-size="16" text-anchor="middle" fill="white">${emoji}</text>
      </svg>
    `)}`,
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -40],
  });
};

function MapContent({ networks, activeNetworks, floodScenario, onAssetSelect, highlightedAssets = [] }: InfrastructureMapProps) {
  // Filter active networks
  const visibleNetworks = networks.filter(network =>
    activeNetworks.has(network.type)
  );

  return (
    <>
      {/* Render flood zones first (below markers) */}
      {floodScenario && floodScenario.zones.map(zone => (
        <Polygon
          key={zone.id}
          positions={zone.coordinates}
          pathOptions={{
            color: zone.color,
            fillColor: zone.color,
            fillOpacity: zone.opacity,
            weight: 2,
            opacity: 0.8,
          }}
        >
          <Popup>
            <div className="text-sm">
              <div className="font-bold text-base mb-1">{zone.name}</div>
              <div className="text-gray-600">Severity: <span className="font-semibold capitalize">{zone.severity}</span></div>
              <div className="text-gray-600 mt-1 text-xs">{floodScenario.description}</div>
            </div>
          </Popup>
        </Polygon>
      ))}

      {/* Render infrastructure networks */}
      {visibleNetworks.map(network => (
        <div key={network.type}>
          {/* Render links/connections */}
          {network.links.map(link => {
            const fromNode = network.nodes.find(n => n.id === link.from);
            const toNode = network.nodes.find(n => n.id === link.to);

            if (!fromNode || !toNode) return null;

            const positions: LatLngExpression[] = [
              [fromNode.lat, fromNode.lng],
              [toNode.lat, toNode.lng],
            ];

            const linkColor =
              link.status === 'offline' ? '#EF4444' :
              link.status === 'degraded' ? '#F59E0B' :
              network.color;

            return (
              <Polyline
                key={link.id}
                positions={positions}
                color={linkColor}
                weight={3}
                opacity={0.6}
                dashArray={link.status === 'offline' ? '10, 10' : undefined}
              />
            );
          })}

          {/* Render nodes */}
          {network.nodes.map(node => {
            const isHighlighted = highlightedAssets.includes(node.id);
            const nodeColor =
              node.status === 'offline' ? '#EF4444' :
              node.status === 'degraded' ? '#F59E0B' :
              network.color;

            const icon = createCustomIcon(
              isHighlighted ? '#8B5CF6' : nodeColor,
              network.icon
            );

            const handleClick = () => {
              if (onAssetSelect) {
                onAssetSelect(node);
              }
            };

            return (
              <Marker
                key={node.id}
                position={[node.lat, node.lng]}
                icon={icon}
                eventHandlers={{
                  click: handleClick,
                }}
              >
                <Popup>
                  <div className="text-sm">
                    <div className="font-bold text-base mb-1">{node.name}</div>
                    <div className="text-gray-600">Type: {node.type}</div>
                    <div className="text-gray-600">Status:
                      <span className={`ml-1 font-semibold ${
                        node.status === 'operational' ? 'text-green-600' :
                        node.status === 'degraded' ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {node.status}
                      </span>
                    </div>
                    {node.capacity && (
                      <div className="text-gray-600">
                        Capacity: {node.capacity.toLocaleString()}
                      </div>
                    )}
                    <button
                      className="mt-2 w-full py-1.5 px-3 bg-blue-500 hover:bg-blue-600 text-white text-xs font-medium rounded transition-colors"
                      onClick={handleClick}
                    >
                      View Details
                    </button>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </div>
      ))}
    </>
  );
}

const InfrastructureMap = forwardRef<InfrastructureMapRef, InfrastructureMapProps>(
  function InfrastructureMap({ networks, activeNetworks, isDark = false, floodScenario, onAssetSelect, highlightedAssets = [] }, ref) {
    const [isClient, setIsClient] = useState(false);
    const mapRef = useRef<LeafletMap | null>(null);

    useEffect(() => {
      const timer = setTimeout(() => setIsClient(true), 0);
      return () => clearTimeout(timer);
    }, []);

    useImperativeHandle(ref, () => ({
      centerOnLocation: (lat: number, lng: number) => {
        if (mapRef.current) {
          mapRef.current.setView([lat, lng], 14, { animate: true });
        }
      },
    }));

    if (!isClient) {
      return (
        <div className={`w-full h-full flex items-center justify-center ${isDark ? 'bg-gray-900' : 'bg-gray-100'}`}>
          <div className={isDark ? 'text-gray-400' : 'text-gray-500'}>Loading map...</div>
        </div>
      );
    }

    // Center on Kings Lynn, Norfolk
    const center: LatLngExpression = [52.7531, 0.3979];

    // Different tile layers for light and dark mode
    const tileUrl = isDark
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

    const attribution = isDark
      ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

    return (
      <MapContainer
        center={center}
        zoom={12}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <MapController mapRef={mapRef} />
        <TileLayer
          attribution={attribution}
          url={tileUrl}
        />
        <MapContent
          networks={networks}
          activeNetworks={activeNetworks}
          floodScenario={floodScenario}
          onAssetSelect={onAssetSelect}
          highlightedAssets={highlightedAssets}
        />
      </MapContainer>
    );
  }
);

export default InfrastructureMap;
