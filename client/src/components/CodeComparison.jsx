import React, { useState, useEffect } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { FileText, Eye, EyeOff } from 'lucide-react';

const CodeComparison = ({ uploadId }) => {
  const [comparisons, setComparisons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [showOriginal, setShowOriginal] = useState(true);

  useEffect(() => {
    // Mock data for demonstration - in real implementation, this would fetch from the server
    const mockComparisons = [
      {
        fileName: 'example.spec.js',
        original: `describe('Protractor Test', () => {
  it('should navigate to homepage', () => {
    browser.get('http://localhost:4200');
    expect(browser.getTitle()).toBe('My App');
    
    const header = element(by.css('h1'));
    expect(header.getText()).toBe('Welcome');
    
    const button = element(by.id('submit-btn'));
    button.click();
  });
});`,
        converted: `import { test, expect } from '@playwright/test';

test.describe('Protractor Test', () => {
  test('should navigate to homepage', async ({ page }) => {
    await page.goto('http://localhost:4200');
    await expect(page).toHaveTitle('My App');
    
    const header = page.locator('h1');
    await expect(header).toHaveText('Welcome');
    
    const button = page.locator('#submit-btn');
    await button.click();
  });
});`
      },
      {
        fileName: 'protractor.conf.js',
        original: `exports.config = {
  framework: 'jasmine',
  seleniumAddress: 'http://localhost:4444/wd/hub',
  specs: ['**/*.spec.js'],
  capabilities: {
    browserName: 'chrome'
  },
  jasmineNodeOpts: {
    defaultTimeoutInterval: 30000
  }
};`,
        converted: `// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:4200',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});`
      }
    ];

    setTimeout(() => {
      setComparisons(mockComparisons);
      setLoading(false);
    }, 1000);
  }, [uploadId]);

  if (loading) {
    return (
      <div className="card">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <span className="ml-3 text-gray-600">Loading comparison...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <FileText className="w-5 h-5 mr-2" />
          Code Comparison
        </h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowOriginal(!showOriginal)}
            className="btn-secondary flex items-center space-x-2"
          >
            {showOriginal ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showOriginal ? 'Hide' : 'Show'} Original</span>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex space-x-2 overflow-x-auto">
          {comparisons.map((comp, index) => (
            <button
              key={index}
              onClick={() => setSelectedFile(index)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${
                selectedFile === index
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {comp.fileName}
            </button>
          ))}
        </div>

        {selectedFile !== null && (
          <div className="border rounded-lg overflow-hidden">
            <div className="bg-gray-50 px-4 py-2 border-b">
              <h4 className="font-medium text-gray-900">
                {comparisons[selectedFile].fileName}
              </h4>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {showOriginal && (
                <div className="border-r">
                  <div className="bg-red-50 px-4 py-2 border-b">
                    <h5 className="text-sm font-medium text-red-800">Original (Protractor)</h5>
                  </div>
                  <SyntaxHighlighter
                    language="javascript"
                    style={tomorrow}
                    customStyle={{ margin: 0, fontSize: '14px' }}
                    showLineNumbers
                  >
                    {comparisons[selectedFile].original}
                  </SyntaxHighlighter>
                </div>
              )}
              
              <div className={showOriginal ? '' : 'col-span-2'}>
                <div className="bg-green-50 px-4 py-2 border-b">
                  <h5 className="text-sm font-medium text-green-800">Converted (Playwright)</h5>
                </div>
                <SyntaxHighlighter
                  language="javascript"
                  style={tomorrow}
                  customStyle={{ margin: 0, fontSize: '14px' }}
                  showLineNumbers
                >
                  {comparisons[selectedFile].converted}
                </SyntaxHighlighter>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CodeComparison;

