const fs = require('fs-extra');
const path = require('path');

// Conversion patterns for Protractor to Playwright
const conversionPatterns = {
  // Element locators
  'element\\(by\\.css\\(([^)]+)\\)\\)': 'page.locator(\'$1\')',
  'element\\(by\\.id\\(([^)]+)\\)\\)': 'page.locator(\'#$1\')',
  'element\\(by\\.className\\(([^)]+)\\)\\)': 'page.locator(\'.$1\')',
  'element\\(by\\.xpath\\(([^)]+)\\)\\)': 'page.locator(\'xpath=$1\')',
  'element\\(by\\.model\\(([^)]+)\\)\\)': 'page.locator(\'[ng-model="$1"]\')',
  'element\\(by\\.binding\\(([^)]+)\\)\\)': 'page.locator(\'[ng-bind="$1"]\')',
  'element\\(by\\.repeater\\(([^)]+)\\)\\)': 'page.locator(\'[ng-repeat="$1"]\')',
  'element\\(by\\.buttonText\\(([^)]+)\\)\\)': 'page.getByRole(\'button\', { name: \'$1\' })',
  'element\\(by\\.linkText\\(([^)]+)\\)\\)': 'page.getByRole(\'link\', { name: \'$1\' })',
  'element\\(by\\.partialButtonText\\(([^)]+)\\)\\)': 'page.getByRole(\'button\', { name: /$1/ })',
  'element\\(by\\.partialLinkText\\(([^)]+)\\)\\)': 'page.getByRole(\'link\', { name: /$1/ })',
  
  // Browser actions
  'browser\\.get\\(([^)]+)\\)': 'page.goto(\'$1\')',
  'browser\\.navigate\\(\\)\\.back\\(\\)': 'page.goBack()',
  'browser\\.navigate\\(\\)\\.forward\\(\\)': 'page.goForward()',
  'browser\\.navigate\\(\\)\\.refresh\\(\\)': 'page.reload()',
  'browser\\.getCurrentUrl\\(\\)': 'page.url()',
  'browser\\.getTitle\\(\\)': 'page.title()',
  'browser\\.sleep\\(([^)]+)\\)': 'page.waitForTimeout($1)',
  'browser\\.wait\\(([^)]+)\\)': 'page.waitForSelector(\'$1\')',
  
  // Element actions
  '\\.click\\(\\)': '.click()',
  '\\.sendKeys\\(([^)]+)\\)': '.fill(\'$1\')',
  '\\.clear\\(\\)': '.clear()',
  '\\.getText\\(\\)': '.textContent()',
  '\\.getAttribute\\(([^)]+)\\)': '.getAttribute(\'$1\')',
  '\\.isDisplayed\\(\\)': '.isVisible()',
  '\\.isEnabled\\(\\)': '.isEnabled()',
  '\\.isSelected\\(\\)': '.isChecked()',
  '\\.isPresent\\(\\)': '.count() > 0',
  
  // Waits
  'browser\\.wait\\(protractor\\.ExpectedConditions\\.elementToBeClickable\\(([^)]+)\\), ([^)]+)\\)': 
    'page.waitForSelector(\'$1\', { state: \'visible\' })',
  'browser\\.wait\\(protractor\\.ExpectedConditions\\.visibilityOf\\(([^)]+)\\), ([^)]+)\\)': 
    'page.waitForSelector(\'$1\', { state: \'visible\' })',
  'browser\\.wait\\(protractor\\.ExpectedConditions\\.invisibilityOf\\(([^)]+)\\), ([^)]+)\\)': 
    'page.waitForSelector(\'$1\', { state: \'hidden\' })',
  
  // Assertions
  'expect\\(([^)]+)\\)\\.toBe\\(([^)]+)\\)': 'expect($1).toBe($2)',
  'expect\\(([^)]+)\\)\\.toEqual\\(([^)]+)\\)': 'expect($1).toEqual($2)',
  'expect\\(([^)]+)\\)\\.toContain\\(([^)]+)\\)': 'expect($1).toContain($2)',
  'expect\\(([^)]+)\\)\\.toBeTruthy\\(\\)': 'expect($1).toBeTruthy()',
  'expect\\(([^)]+)\\)\\.toBeFalsy\\(\\)': 'expect($1).toBeFalsy()',
  
  // Page Object patterns
  'this\\.': 'this.',
  'PageObject': 'PageObject',
  'BasePage': 'BasePage'
};

// Imports to add
const playwrightImports = `import { test, expect } from '@playwright/test';
import { Page } from '@playwright/test';`;

const protractorImports = [
  'protractor',
  'jasmine',
  'jasmine-spec-reporter'
];

async function convertProtractorToPlaywright(projectDir, projectInfo) {
  const convertedFiles = [];
  
  // Convert configuration file
  if (projectInfo.hasConfig) {
    const configContent = convertConfigFile(projectDir);
    const configPath = path.join(projectDir, 'playwright.config.js');
    await fs.writeFile(configPath, configContent);
    convertedFiles.push({
      name: 'playwright.config.js',
      path: configPath,
      content: configContent
    });
  }
  
  // Convert test files
  for (const file of projectInfo.testFiles) {
    const filePath = path.join(projectDir, file);
    if (await fs.pathExists(filePath)) {
      try {
        const content = await fs.readFile(filePath, 'utf8');
        const convertedContent = convertTestFile(content, file);
        
        const newFileName = file.replace(/\.(js|ts)$/, '.spec.js');
        const newFilePath = path.join(projectDir, newFileName);
        
        // Write the converted file
        await fs.writeFile(newFilePath, convertedContent);
        
        convertedFiles.push({
          name: newFileName,
          path: newFilePath,
          content: convertedContent
        });
      } catch (error) {
        console.warn(`Error converting file ${file}:`, error.message);
      }
    }
  }
  
  // Create package.json
  const packageJson = createPackageJson();
  const packageJsonPath = path.join(projectDir, 'package.json');
  await fs.writeFile(packageJsonPath, JSON.stringify(packageJson, null, 2));
  convertedFiles.push({
    name: 'package.json',
    path: packageJsonPath,
    content: JSON.stringify(packageJson, null, 2)
  });
  
  // Create README
  const readme = createReadme();
  const readmePath = path.join(projectDir, 'README.md');
  await fs.writeFile(readmePath, readme);
  convertedFiles.push({
    name: 'README.md',
    path: readmePath,
    content: readme
  });
  
  return convertedFiles;
}

function convertConfigFile(projectDir) {
  return `// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like \`await page.goto('/')\`. */
    baseURL: 'http://localhost:4200',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});`;
}

function convertTestFile(content, fileName) {
  let converted = content;
  
  // Remove Protractor imports
  protractorImports.forEach(importName => {
    const importRegex = new RegExp(`import.*${importName}.*;?\\n?`, 'g');
    converted = converted.replace(importRegex, '');
  });
  
  // Add Playwright imports
  converted = playwrightImports + '\n\n' + converted;
  
  // Apply conversion patterns
  Object.entries(conversionPatterns).forEach(([pattern, replacement]) => {
    const regex = new RegExp(pattern, 'g');
    converted = converted.replace(regex, replacement);
  });
  
  // Convert describe/it blocks
  converted = convertJasmineBlocks(converted);
  
  // Convert beforeEach/afterEach
  converted = convertHooks(converted);
  
  // Clean up any remaining Protractor-specific code
  converted = cleanupProtractorCode(converted);
  
  return converted;
}

function convertJasmineBlocks(content) {
  // Convert describe blocks
  content = content.replace(/describe\s*\(\s*['"`]([^'"`]+)['"`]\s*,\s*\(\)\s*=>\s*{/g, 
    'test.describe(\'$1\', () => {');
  
  // Convert it blocks
  content = content.replace(/it\s*\(\s*['"`]([^'"`]+)['"`]\s*,\s*\(\)\s*=>\s*{/g, 
    'test(\'$1\', async ({ page }) => {');
  
  // Convert fit/fdescribe to test.only/describe.only
  content = content.replace(/fdescribe/g, 'test.describe.only');
  content = content.replace(/fit/g, 'test.only');
  content = content.replace(/xdescribe/g, 'test.describe.skip');
  content = content.replace(/xit/g, 'test.skip');
  
  return content;
}

function convertHooks(content) {
  // Convert beforeEach
  content = content.replace(/beforeEach\s*\(\s*\(\)\s*=>\s*{/g, 
    'test.beforeEach(async ({ page }) => {');
  
  // Convert afterEach
  content = content.replace(/afterEach\s*\(\s*\(\)\s*=>\s*{/g, 
    'test.afterEach(async ({ page }) => {');
  
  // Convert beforeAll/afterAll
  content = content.replace(/beforeAll\s*\(\s*\(\)\s*=>\s*{/g, 
    'test.beforeAll(async () => {');
  content = content.replace(/afterAll\s*\(\s*\(\)\s*=>\s*{/g, 
    'test.afterAll(async () => {');
  
  return content;
}

function cleanupProtractorCode(content) {
  // Remove browser.waitForAngular() calls
  content = content.replace(/browser\.waitForAngular\(\);\s*/g, '');
  
  // Remove protractor.ExpectedConditions references
  content = content.replace(/protractor\.ExpectedConditions\./g, '');
  
  // Clean up any remaining browser references that weren't converted
  content = content.replace(/browser\./g, 'page.');
  
  return content;
}

function createPackageJson() {
  return {
    "name": "playwright-converted-project",
    "version": "1.0.0",
    "description": "Converted from Protractor to Playwright",
    "main": "index.js",
    "scripts": {
      "test": "playwright test",
      "test:headed": "playwright test --headed",
      "test:ui": "playwright test --ui",
      "test:debug": "playwright test --debug",
      "report": "playwright show-report"
    },
    "keywords": ["playwright", "testing", "e2e"],
    "author": "",
    "license": "MIT",
    "devDependencies": {
      "@playwright/test": "^1.40.0"
    }
  };
}

function createReadme() {
  return `# Playwright Test Project

This project was converted from Protractor to Playwright.

## Getting Started

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Run tests:
   \`\`\`bash
   npm test
   \`\`\`

3. Run tests in headed mode:
   \`\`\`bash
   npm run test:headed
   \`\`\`

4. Open test UI:
   \`\`\`bash
   npm run test:ui
   \`\`\`

## Configuration

The project uses \`playwright.config.js\` for configuration. You can modify this file to adjust test settings, browsers, and other options.

## Test Structure

- Tests are located in the \`tests\` directory
- Each test file should end with \`.spec.js\`
- Use \`test.describe()\` for grouping tests
- Use \`test()\` for individual test cases

## Migration Notes

This project was automatically converted from Protractor. Please review the converted code and make any necessary adjustments:

- Element locators have been converted to Playwright syntax
- Browser actions have been updated to use Playwright's page object
- Waits and assertions have been converted to Playwright equivalents
- Some Protractor-specific features may need manual adjustment

For more information, visit the [Playwright documentation](https://playwright.dev/).`;
}

module.exports = {
  convertProtractorToPlaywright
};
