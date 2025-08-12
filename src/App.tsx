import React, { useState } from 'react';
import { Brain } from 'lucide-react';

import { ModelSelector } from './components/ModelSelector';
import { ParametersPanel } from './components/ParametersPanel';
import { PromptEditor } from './components/PromptEditor';
import { ChatInterface } from './components/ChatInterface';
import { ThemeToggle } from './components/ThemeToggle';

import { useTheme } from './hooks/useTheme';
import { useLocalStorage } from './hooks/useLocalStorage';

import { 
  mockModels, 
  mockTemplates, 
  mockParameters, 
  generateMockResponse,
  type Model, 
  type Template, 
  type Parameter 
} from './data/mockData';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

function App() {
  const { isDark, toggle: toggleTheme } = useTheme();
  const [selectedModel, setSelectedModel] = useLocalStorage<Model>('selectedModel', mockModels[0]);
  const [parameters, setParameters] = useLocalStorage<Parameter[]>('parameters', mockParameters);
  const [templates, setTemplates] = useLocalStorage<Template[]>('templates', mockTemplates);
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isModelSelectorOpen, setIsModelSelectorOpen] = useState(false);

  const handleParameterChange = (id: string, value: number) => {
    setParameters(prev => prev.map(param => 
      param.id === id ? { ...param, value } : param
    ));
  };

  const handleSaveTemplate = (name: string) => {
    if (prompt.trim()) {
      const newTemplate: Template = {
        id: `template-${Date.now()}`,
        name,
        content: prompt,
        category: 'Custom'
      };
      setTemplates(prev => [...prev, newTemplate]);
    }
  };

  const handleLoadTemplate = (template: Template) => {
    setPrompt(template.content);
  };

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await generateMockResponse(content);
      const assistantMessage: Message = {
        id: `msg-${Date.now()}-assistant`,
        role: 'assistant',
        content: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error generating response:', error);
      const errorMessage: Message = {
        id: `msg-${Date.now()}-error`,
        role: 'assistant',
        content: 'Sorry, I encountered an error while processing your request. Please try again.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendPrompt = () => {
    if (prompt.trim()) {
      handleSendMessage(prompt);
      setPrompt('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 transition-all duration-300">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                AI Interaction Prototype
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Advanced AI interface with model selection and parameter tuning
              </p>
            </div>
          </div>
          <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Model & Parameters */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                AI Model
              </label>
              <ModelSelector
                selectedModel={selectedModel}
                models={mockModels}
                onModelChange={setSelectedModel}
                isOpen={isModelSelectorOpen}
                onToggle={() => setIsModelSelectorOpen(!isModelSelectorOpen)}
              />
            </div>

            <ParametersPanel
              parameters={parameters}
              onParameterChange={handleParameterChange}
            />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Prompt Editor */}
            <PromptEditor
              value={prompt}
              onChange={setPrompt}
              templates={templates}
              onSaveTemplate={handleSaveTemplate}
              onLoadTemplate={handleLoadTemplate}
            />

            {/* Send Button */}
            <div className="flex justify-center">
              <button
                onClick={handleSendPrompt}
                disabled={!prompt.trim() || isLoading}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Generate Response
              </button>
            </div>

            {/* Chat Interface */}
            <ChatInterface
              messages={messages}
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 dark:text-gray-400">
          <p>AI Interaction Prototype - Built with React, TypeScript & Tailwind CSS</p>
          <p className="text-sm mt-1">
            Features: Model Selection • Parameter Tuning • Template System • Dark Mode • Export
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;