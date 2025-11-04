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
    <div className={`absolute top-[104px] right-4 rounded-lg shadow-lg p-4 z-10 min-w-[200px] ${
      isDark ? 'bg-gray-800' : 'bg-white'
    }`}>
      <h3 className={`text-lg font-bold mb-3 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>
        Infrastructure Networks
      </h3>
      <div className="space-y-2">
        {networks.map(network => {
          const isActive = activeNetworks.has(network.type);
          return (
            <button
              key={network.type}
              onClick={() => onToggleNetwork(network.type)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-all border ${
                isDark
                  ? isActive
                    ? 'bg-gray-700 hover:bg-gray-600 border-gray-600'
                    : 'bg-gray-800 hover:bg-gray-700 border-gray-700'
                  : isActive
                  ? 'bg-gray-100 hover:bg-gray-200 border-gray-300'
                  : 'bg-white hover:bg-gray-50 border-gray-200'
              }`}
            >
              <div
                className="w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0"
                style={{
                  borderColor: network.color,
                  backgroundColor: isActive ? network.color : isDark ? '#1f2937' : 'white',
                }}
              >
                {isActive && (
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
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
              <span className={`text-sm font-medium capitalize ${
                isDark ? 'text-gray-200' : 'text-gray-700'
              }`}>
                {network.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className={`mt-4 pt-4 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className={`text-xs space-y-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span>Operational</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span>Degraded</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span>Offline</span>
          </div>
        </div>
      </div>
    </div>
  );
}
