'use client';

import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { sampleInfrastructure } from '@/data/sampleInfrastructure';
import { floodingScenarios } from '@/data/floodingScenarios';
import NetworkControls from '@/components/NetworkControls';
import FloodingControls from '@/components/FloodingControls';
import DarkModeToggle from '@/components/DarkModeToggle';
import { InfrastructureType } from '@/types/infrastructure';
import { applyFloodingToNetworks } from '@/utils/flooding';

// Dynamically import the map component to avoid SSR issues with Leaflet
const InfrastructureMap = dynamic(
  () => import('@/components/InfrastructureMap'),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <div className="text-gray-500">Loading map...</div>
      </div>
    ),
  }
);

export default function Home() {
  const [activeNetworks, setActiveNetworks] = useState<Set<string>>(
    new Set(['telecom', 'power', 'water'])
  );
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeFloodScenario, setActiveFloodScenario] = useState(floodingScenarios[0]); // Default to "No Flooding"

  // Apply flooding effects to infrastructure based on active scenario
  const processedInfrastructure = useMemo(() => {
    return applyFloodingToNetworks(sampleInfrastructure, activeFloodScenario);
  }, [activeFloodScenario]);

  const toggleNetwork = (type: InfrastructureType) => {
    setActiveNetworks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(type)) {
        newSet.delete(type);
      } else {
        newSet.add(type);
      }
      return newSet;
    });
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const networkInfo = [
    { type: 'telecom' as InfrastructureType, color: '#3B82F6', icon: '📡', name: 'Telecommunications' },
    { type: 'power' as InfrastructureType, color: '#10B981', icon: '⚡', name: 'Power Grid' },
    { type: 'water' as InfrastructureType, color: '#06B6D4', icon: '💧', name: 'Water Supply' },
  ];

  return (
    <div className="relative w-screen h-screen">
      {/* Header */}
      <div className={`absolute top-0 left-0 right-0 border-b shadow-sm z-20 px-6 py-4 ${
        isDarkMode
          ? 'bg-gray-900 border-gray-700'
          : 'bg-white border-gray-200'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h1 className={`text-2xl font-bold ${
              isDarkMode ? 'text-gray-100' : 'text-gray-800'
            }`}>
              Critical Infrastructure Map - Kings Lynn, Norfolk
            </h1>
            <p className={`text-sm mt-1 ${
              isDarkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Visualizing telecommunications, power, and water networks with flooding scenarios
            </p>
          </div>
          <DarkModeToggle isDark={isDarkMode} onToggle={toggleDarkMode} />
        </div>
      </div>

      {/* Map Container */}
      <div className="absolute top-[88px] left-0 right-0 bottom-0">
        <InfrastructureMap
          networks={processedInfrastructure}
          activeNetworks={activeNetworks}
          isDark={isDarkMode}
          floodScenario={activeFloodScenario}
        />
      </div>

      {/* Network Controls */}
      <NetworkControls
        networks={networkInfo}
        activeNetworks={activeNetworks}
        onToggleNetwork={toggleNetwork}
        isDark={isDarkMode}
      />

      {/* Flooding Scenario Controls */}
      <FloodingControls
        scenarios={floodingScenarios}
        activeScenario={activeFloodScenario}
        onScenarioChange={setActiveFloodScenario}
        isDark={isDarkMode}
      />

      {/* Info Panel */}
      <div className={`absolute bottom-4 left-4 rounded-lg shadow-lg p-4 z-10 max-w-xs ${
        isDarkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <h3 className={`text-sm font-bold mb-2 ${
          isDarkMode ? 'text-gray-100' : 'text-gray-800'
        }`}>
          About
        </h3>
        <p className={`text-xs ${
          isDarkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          This map visualizes critical infrastructure networks including telecommunications,
          power distribution, and water supply systems. Use the flooding scenarios to simulate
          different flood events and see their impact on infrastructure. Assets in flooded areas
          automatically go offline.
        </p>
      </div>
    </div>
  );
}
