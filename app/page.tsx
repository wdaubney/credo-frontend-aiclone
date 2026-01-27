'use client';

import { useState, useMemo, useRef } from 'react';
import dynamic from 'next/dynamic';
import { sampleInfrastructure } from '@/data/sampleInfrastructure';
import { floodingScenarios } from '@/data/floodingScenarios';
import NetworkControls from '@/components/NetworkControls';
import FloodingControls from '@/components/FloodingControls';
import DarkModeToggle from '@/components/DarkModeToggle';
import ExportControls from '@/components/ExportControls';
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
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeFloodScenario, setActiveFloodScenario] = useState(floodingScenarios[0]); // Default to "No Flooding"
  const mapContainerRef = useRef<HTMLDivElement>(null);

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
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Header */}
      <div className={`absolute top-0 left-0 right-0 border-b z-20 backdrop-blur-md shadow-md ${
        isDarkMode
          ? 'bg-gray-900/90 border-gray-700/50'
          : 'bg-white/90 border-gray-300/50'
      }`}>
        <div className="px-6 py-4">
          <div className="flex items-center justify-between gap-6">
            <div className="flex-1">
              <h1 className={`text-xl font-bold tracking-tight ${
                isDarkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Critical Infrastructure Map
              </h1>
              <p className={`text-sm mt-0.5 ${
                isDarkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Kings Lynn, Norfolk · Telecommunications · Power · Water
              </p>
            </div>
            <div className="flex items-center gap-3">
              <ExportControls
                networks={processedInfrastructure}
                activeNetworks={activeNetworks}
                floodScenario={activeFloodScenario}
                mapContainerRef={mapContainerRef}
                isDark={isDarkMode}
              />
              <DarkModeToggle isDark={isDarkMode} onToggle={toggleDarkMode} />
            </div>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div ref={mapContainerRef} className="absolute top-[81px] left-0 right-0 bottom-0">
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
      <div className={`absolute bottom-4 left-4 rounded-xl shadow-xl p-4 z-10 max-w-sm backdrop-blur-md border ${
        isDarkMode ? 'bg-gray-800/90 border-gray-700/50' : 'bg-white/90 border-gray-300/50'
      }`}>
        <div className="flex items-start gap-3">
          <div className={`text-2xl ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
            ℹ️
          </div>
          <div>
            <h3 className={`text-sm font-semibold mb-2 ${
              isDarkMode ? 'text-white' : 'text-gray-900'
            }`}>
              About This Map
            </h3>
            <p className={`text-xs leading-relaxed ${
              isDarkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Interactive visualization of critical infrastructure networks across Kings Lynn.
              Toggle flooding scenarios to simulate different events and observe how infrastructure
              assets respond. Flooded areas automatically go offline.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
