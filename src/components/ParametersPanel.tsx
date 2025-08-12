import React from 'react';
import { Info } from 'lucide-react';

interface Parameter {
  id: string;
  name: string;
  value: number;
  min: number;
  max: number;
  step: number;
  description: string;
}

interface ParametersPanelProps {
  parameters: Parameter[];
  onParameterChange: (id: string, value: number) => void;
}

export function ParametersPanel({ parameters, onParameterChange }: ParametersPanelProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Parameters</h3>
      
      <div className="space-y-6">
        {parameters.map((param) => (
          <div key={param.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {param.name}
                </label>
                <div className="group relative">
                  <Info className="w-4 h-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-help" />
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 p-2 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    {param.description}
                  </div>
                </div>
              </div>
              <span className="text-sm font-mono text-gray-500 dark:text-gray-400">
                {param.value}
              </span>
            </div>
            
            <div className="relative">
              <input
                type="range"
                min={param.min}
                max={param.max}
                step={param.step}
                value={param.value}
                onChange={(e) => onParameterChange(param.id, parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
                aria-label={`${param.name} slider`}
              />
              <div className="flex justify-between text-xs text-gray-400 dark:text-gray-500 mt-1">
                <span>{param.min}</span>
                <span>{param.max}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}