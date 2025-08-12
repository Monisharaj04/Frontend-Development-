import React from 'react';
import { ChevronDown } from 'lucide-react';

interface Model {
  id: string;
  name: string;
  provider: string;
  description: string;
}

interface ModelSelectorProps {
  selectedModel: Model;
  models: Model[];
  onModelChange: (model: Model) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function ModelSelector({ selectedModel, models, onModelChange, isOpen, onToggle }: ModelSelectorProps) {
  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <div className="text-left">
          <div className="font-medium text-gray-900 dark:text-white">{selectedModel.name}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{selectedModel.provider}</div>
        </div>
        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 right-0 z-50 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg max-h-80 overflow-y-auto">
          {models.map((model) => (
            <button
              key={model.id}
              onClick={() => {
                onModelChange(model);
                onToggle();
              }}
              className="w-full text-left p-3 hover:bg-gray-50 dark:hover:bg-gray-700 focus:bg-gray-50 dark:focus:bg-gray-700 focus:outline-none first:rounded-t-lg last:rounded-b-lg"
              role="option"
              aria-selected={selectedModel.id === model.id}
            >
              <div className="font-medium text-gray-900 dark:text-white">{model.name}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{model.provider}</div>
              <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">{model.description}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}