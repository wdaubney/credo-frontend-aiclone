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
    <div className={`absolute bottom-4 right-4 rounded-lg shadow-lg p-3 z-10 w-[200px] ${
      isDark ? 'bg-gray-800' : 'bg-white'
    }`}>
      <h3 className={`text-sm font-bold mb-2 ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>
        Flood Scenarios
      </h3>
      <div className="space-y-1">
        {scenarios.map(scenario => {
          const isActive = activeScenario.id === scenario.id;
          return (
            <button
              key={scenario.id}
              onClick={() => onScenarioChange(scenario)}
              className={`w-full text-left px-2 py-1.5 rounded transition-all text-xs ${
                isDark
                  ? isActive
                    ? 'bg-blue-900 hover:bg-blue-800 text-blue-100'
                    : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  : isActive
                  ? 'bg-blue-100 hover:bg-blue-200 text-blue-900'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
              }`}
            >
              <div className="font-medium">{scenario.name}</div>
            </button>
          );
        })}
      </div>

      {activeScenario.zones.length > 0 && (
        <div className={`mt-2 pt-2 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="text-[10px] space-y-1">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-2 rounded" style={{ backgroundColor: '#3B82F6', opacity: 0.5 }}></div>
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Minor</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-2 rounded" style={{ backgroundColor: '#F59E0B', opacity: 0.5 }}></div>
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Moderate</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-2 rounded" style={{ backgroundColor: '#EF4444', opacity: 0.5 }}></div>
              <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>Severe</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
