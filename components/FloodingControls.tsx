'use client';

import { FloodScenario } from '@/types/flooding';

interface FloodingControlsProps {
  scenarios: FloodScenario[];
  activeScenario: FloodScenario;
  onScenarioChange: (scenario: FloodScenario) => void;
  isDark?: boolean;
}

export default function FloodingControls({
  scenarios,
  activeScenario,
  onScenarioChange,
  isDark = false,
}: FloodingControlsProps) {
  return (
    <div className={`absolute bottom-4 right-4 rounded-xl shadow-xl p-4 z-10 w-64 backdrop-blur-md border ${
      isDark ? 'bg-gray-800/90 border-gray-700/50' : 'bg-white/90 border-gray-300/50'
    }`}>
      <h3 id="flood-scenarios-heading" className={`text-sm font-semibold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
        Flood Scenarios
      </h3>
      <div className="space-y-2" role="group" aria-labelledby="flood-scenarios-heading">
        {scenarios.map(scenario => {
          const isActive = activeScenario.id === scenario.id;
          return (
            <button
              key={scenario.id}
              onClick={() => onScenarioChange(scenario)}
              aria-label={`Select ${scenario.name} flood scenario${isActive ? ', currently selected' : ''}`}
              aria-pressed={isActive}
              className={`w-full text-left px-3 py-2.5 rounded-lg transition-all duration-200 text-sm ${
                isDark
                  ? isActive
                    ? 'bg-blue-900 hover:bg-blue-800 text-blue-100'
                    : 'bg-gray-900/50 hover:bg-gray-700 text-gray-300'
                  : isActive
                  ? 'bg-blue-50 hover:bg-blue-100 text-blue-900'
                    : 'bg-gray-100/50 hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div className="font-medium">{scenario.name}</div>
            </button>
          );
        })}
      </div>

      {activeScenario.zones.length > 0 && (
        <div className={`mt-4 pt-4 border-t ${isDark ? 'border-gray-700/50' : 'border-gray-300/50'}`}>
          <p className={`text-xs font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Severity Levels
          </p>
          <div className="text-xs space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: '#3B82F6', opacity: 0.6 }}></div>
              <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>Minor</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: '#F59E0B', opacity: 0.6 }}></div>
              <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>Moderate</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: '#EF4444', opacity: 0.6 }}></div>
              <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>Severe</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
