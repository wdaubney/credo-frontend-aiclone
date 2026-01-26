'use client';

import { useEffect, useState, useRef } from 'react';
import { InfrastructureNode, InfrastructureNetwork } from '@/types/infrastructure';

interface AssetDetailPanelProps {
  asset: InfrastructureNode | null;
  networks: InfrastructureNetwork[];
  isDark: boolean;
  onClose: () => void;
  onHighlightConnections: (nodeIds: string[]) => void;
  onCenterOnAsset: (lat: number, lng: number) => void;
}

interface ConnectedAsset {
  node: InfrastructureNode;
  linkStatus: 'operational' | 'degraded' | 'offline';
}

export default function AssetDetailPanel({
  asset,
  networks,
  isDark,
  onClose,
  onHighlightConnections,
  onCenterOnAsset,
}: AssetDetailPanelProps) {
  const [isVisible, setIsVisible] = useState(false);
  const prevAssetRef = useRef<InfrastructureNode | null>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;
    if (asset && !prevAssetRef.current) {
      timer = setTimeout(() => setIsVisible(true), 10);
      prevAssetRef.current = asset;
    } else if (!asset && prevAssetRef.current) {
      timer = setTimeout(() => setIsVisible(false), 0);
      prevAssetRef.current = null;
    } else if (asset && prevAssetRef.current && asset.id !== prevAssetRef.current.id) {
      prevAssetRef.current = asset;
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [asset]);

  if (!asset) return null;

  const network = networks.find(n => n.type === asset.type);
  const connectedAssets: ConnectedAsset[] = [];

  if (network) {
    const connectedLinks = network.links.filter(
      link => link.from === asset.id || link.to === asset.id
    );

    connectedLinks.forEach(link => {
      const connectedNodeId = link.from === asset.id ? link.to : link.from;
      const connectedNode = network.nodes.find(n => n.id === connectedNodeId);
      if (connectedNode) {
        connectedAssets.push({
          node: connectedNode,
          linkStatus: link.status,
        });
      }
    });
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
        return 'text-green-500';
      case 'degraded':
        return 'text-yellow-500';
      case 'offline':
        return 'text-red-500';
      default:
        return isDark ? 'text-gray-400' : 'text-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational':
        return '🟢';
      case 'degraded':
        return '🟡';
      case 'offline':
        return '🔴';
      default:
        return '⚪';
    }
  };

  const getNetworkIcon = (type: string) => {
    switch (type) {
      case 'telecom':
        return '📡';
      case 'power':
        return '⚡';
      case 'water':
        return '💧';
      default:
        return '📍';
    }
  };

  const getNetworkName = (type: string) => {
    switch (type) {
      case 'telecom':
        return 'Telecommunications';
      case 'power':
        return 'Power Grid';
      case 'water':
        return 'Water Supply';
      default:
        return type;
    }
  };

  const handleViewConnections = () => {
    const connectedIds = connectedAssets.map(ca => ca.node.id);
    onHighlightConnections([asset.id, ...connectedIds]);
  };

  const handleExportData = () => {
    const exportData = {
      asset: {
        id: asset.id,
        name: asset.name,
        type: asset.type,
        status: asset.status,
        coordinates: {
          latitude: asset.lat,
          longitude: asset.lng,
        },
        capacity: asset.capacity,
        metadata: asset.metadata,
      },
      network: {
        type: network?.type,
        name: getNetworkName(asset.type),
      },
      connectedAssets: connectedAssets.map(ca => ({
        id: ca.node.id,
        name: ca.node.name,
        status: ca.node.status,
        linkStatus: ca.linkStatus,
      })),
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `asset-${asset.id}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  return (
    <div
      className={`fixed top-[81px] right-0 bottom-0 w-96 z-30 transform transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div
        className={`h-full overflow-y-auto shadow-2xl border-l ${
          isDark
            ? 'bg-gray-900 border-gray-700'
            : 'bg-white border-gray-200'
        }`}
      >
        {/* Header */}
        <div
          className={`sticky top-0 z-10 px-4 py-4 border-b ${
            isDark
              ? 'bg-gray-900 border-gray-700'
              : 'bg-white border-gray-200'
          }`}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{getNetworkIcon(asset.type)}</span>
              <div>
                <h2
                  className={`text-lg font-bold ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {asset.name}
                </h2>
                <p
                  className={`text-xs ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  ID: {asset.id}
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className={`p-1 rounded-lg transition-colors ${
                isDark
                  ? 'hover:bg-gray-800 text-gray-400 hover:text-white'
                  : 'hover:bg-gray-100 text-gray-500 hover:text-gray-900'
              }`}
              aria-label="Close panel"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-6">
          {/* Status Section */}
          <section>
            <h3
              className={`text-sm font-semibold mb-3 ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Status
            </h3>
            <div
              className={`rounded-lg p-4 ${
                isDark ? 'bg-gray-800' : 'bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{getStatusIcon(asset.status)}</span>
                <span
                  className={`font-semibold capitalize ${getStatusColor(
                    asset.status
                  )}`}
                >
                  {asset.status}
                </span>
              </div>
              <p
                className={`text-xs mt-2 ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}
              >
                Last updated: {new Date().toLocaleString()}
              </p>
            </div>
          </section>

          {/* Details Section */}
          <section>
            <h3
              className={`text-sm font-semibold mb-3 ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Details
            </h3>
            <div
              className={`rounded-lg p-4 space-y-3 ${
                isDark ? 'bg-gray-800' : 'bg-gray-50'
              }`}
            >
              <div className="flex justify-between">
                <span
                  className={`text-sm ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  Type
                </span>
                <span
                  className={`text-sm font-medium ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {asset.type}
                </span>
              </div>
              <div className="flex justify-between">
                <span
                  className={`text-sm ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  Network
                </span>
                <span
                  className={`text-sm font-medium ${
                    isDark ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {getNetworkName(asset.type)}
                </span>
              </div>
              {asset.capacity && (
                <div className="flex justify-between">
                  <span
                    className={`text-sm ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}
                  >
                    Capacity
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {asset.capacity.toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* Coordinates Section */}
          <section>
            <h3
              className={`text-sm font-semibold mb-3 ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Location
            </h3>
            <div
              className={`rounded-lg p-4 ${
                isDark ? 'bg-gray-800' : 'bg-gray-50'
              }`}
            >
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span
                    className={`text-sm ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}
                  >
                    Latitude
                  </span>
                  <span
                    className={`text-sm font-mono ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {asset.lat.toFixed(4)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span
                    className={`text-sm ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}
                  >
                    Longitude
                  </span>
                  <span
                    className={`text-sm font-mono ${
                      isDark ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {asset.lng.toFixed(4)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => onCenterOnAsset(asset.lat, asset.lng)}
                className={`mt-3 w-full py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                  isDark
                    ? 'bg-gray-700 hover:bg-gray-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                }`}
              >
                Center on Map
              </button>
            </div>
          </section>

          {/* Connected Assets Section */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3
                className={`text-sm font-semibold ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                Connected Assets ({connectedAssets.length})
              </h3>
              {connectedAssets.length > 0 && (
                <button
                  onClick={handleViewConnections}
                  className={`text-xs font-medium transition-colors ${
                    isDark
                      ? 'text-blue-400 hover:text-blue-300'
                      : 'text-blue-600 hover:text-blue-700'
                  }`}
                >
                  Highlight All
                </button>
              )}
            </div>
            <div
              className={`rounded-lg overflow-hidden ${
                isDark ? 'bg-gray-800' : 'bg-gray-50'
              }`}
            >
              {connectedAssets.length === 0 ? (
                <p
                  className={`p-4 text-sm ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  No connected assets
                </p>
              ) : (
                <ul className="divide-y divide-gray-700">
                  {connectedAssets.map(({ node, linkStatus }) => (
                    <li
                      key={node.id}
                      className={`p-3 transition-colors cursor-pointer ${
                        isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                      }`}
                      onClick={() => onCenterOnAsset(node.lat, node.lng)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm">
                            {getStatusIcon(node.status)}
                          </span>
                          <span
                            className={`text-sm font-medium ${
                              isDark ? 'text-white' : 'text-gray-900'
                            }`}
                          >
                            {node.name}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className={`text-xs ${
                            isDark ? 'text-gray-400' : 'text-gray-500'
                          }`}
                        >
                          Link:
                        </span>
                        <span
                          className={`text-xs capitalize ${getStatusColor(
                            linkStatus
                          )}`}
                        >
                          {linkStatus}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          {/* Metadata Section */}
          {asset.metadata && Object.keys(asset.metadata).length > 0 && (
            <section>
              <h3
                className={`text-sm font-semibold mb-3 ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                Metadata
              </h3>
              <div
                className={`rounded-lg p-4 ${
                  isDark ? 'bg-gray-800' : 'bg-gray-50'
                }`}
              >
                <pre
                  className={`text-xs overflow-x-auto ${
                    isDark ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  {JSON.stringify(asset.metadata, null, 2)}
                </pre>
              </div>
            </section>
          )}

          {/* Action Buttons */}
          <section className="pt-2">
            <div className="flex gap-3">
              <button
                onClick={handleViewConnections}
                disabled={connectedAssets.length === 0}
                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-colors ${
                  connectedAssets.length === 0
                    ? isDark
                      ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : isDark
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                View on Map
              </button>
              <button
                onClick={handleExportData}
                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-colors ${
                  isDark
                    ? 'bg-gray-700 hover:bg-gray-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                }`}
              >
                Export Data
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
