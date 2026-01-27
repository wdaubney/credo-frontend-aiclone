'use client';

import { InfrastructureType } from '@/types/infrastructure';

interface NetworkControlsProps {
  networks: Array<{ type: InfrastructureType; color: string; icon: string; name: string }>;
  activeNetworks: Set<string>;
  onToggleNetwork: (type: InfrastructureType) => void;
  isDark?: boolean;
}

export default function NetworkControls({
  networks,
  activeNetworks,
  onToggleNetwork,
  isDark = false,
}: NetworkControlsProps) {
  return (
    <div className={`absolute top-[93px] right-4 rounded-xl shadow-xl p-4 z-10 w-64 backdrop-blur-md border ${
      isDark ? 'bg-gray-800/90 border-gray-700/50' : 'bg-white/90 border-gray-300/50'
    }`}>
      <h3 id="network-controls-heading" className={`text-sm font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
        Infrastructure Networks
      </h3>
      <div className="space-y-2" role="group" aria-labelledby="network-controls-heading">
        {networks.map(network => {
          const isActive = activeNetworks.has(network.type);
          return (
            <button
              key={network.type}
              onClick={() => onToggleNetwork(network.type)}
              aria-label={`Toggle ${network.name} network visibility`}
              aria-pressed={isActive}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isDark
                  ? isActive
                    ? 'bg-gray-700 hover:bg-gray-600'
                    : 'bg-gray-900/50 hover:bg-gray-700'
                  : isActive
                  ? 'bg-gray-50 hover:bg-gray-100'
                  : 'bg-gray-100/50 hover:bg-gray-50'
              }`}
            >
              <div
                className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 transition-all duration-200"
                style={{
                  backgroundColor: isActive ? network.color : isDark ? '#374151' : '#e5e7eb',
                }}
                aria-hidden="true"
              >
                {isActive && (
                  <svg
                    className="w-3.5 h-3.5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
              <span className="text-xl" role="img" aria-label={network.type}>
                {network.icon}
              </span>
              <span className={`text-sm font-medium flex-1 text-left ${
                isDark ? 'text-gray-100' : 'text-gray-800'
              }`}>
                {network.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className={`mt-4 pt-4 border-t ${isDark ? 'border-gray-700/50' : 'border-gray-300/50'}`}>
        <p className={`text-xs font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Asset Status
        </p>
        <div className={`text-xs space-y-1.5 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
            <span>Operational</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
            <span>Degraded</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
            <span>Offline</span>
          </div>
        </div>
      </div>
    </div>
  );
}
