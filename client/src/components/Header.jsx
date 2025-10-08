import React from 'react';
import { Code2, ArrowRight, Play } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-primary-600 rounded-lg">
              <Code2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Test Converter</h1>
              <p className="text-sm text-gray-500">Protractor → Playwright</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Play className="w-4 h-4" />
            <span>Local Development</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

