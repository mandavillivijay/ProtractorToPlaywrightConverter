# Example Protractor Project

This is an example Protractor test project that can be used to test the Protractor to Playwright converter.

## Project Structure

```
example-protractor-project/
├── protractor.conf.js     # Protractor configuration
├── package.json           # Dependencies
├── tests/                 # Test files
│   ├── login.spec.js     # Login page tests
│   └── dashboard.spec.js # Dashboard page tests
├── pages/                 # Page Object Model
│   └── LoginPage.js      # Login page object
└── README.md             # This file
```

## Test Features

This example project includes:

- **Element Locators**: Various Protractor locator strategies
- **Browser Actions**: Navigation, form interactions, waits
- **Page Object Model**: Reusable page objects
- **Jasmine Framework**: Test structure with describe/it blocks
- **Assertions**: Expect statements for validation

## Usage

1. Install dependencies:
   ```bash
   npm install
   ```

2. Update webdriver:
   ```bash
   npm run webdriver:update
   ```

3. Start webdriver:
   ```bash
   npm run webdriver:start
   ```

4. Run tests:
   ```bash
   npm test
   ```

## Converting to Playwright

To test the converter:

1. Zip this entire project folder
2. Upload the ZIP file to the converter web application
3. Review the converted Playwright code
4. Download the converted project

## Test Scenarios

### Login Tests
- Form validation
- Error handling
- Successful login flow
- Navigation to other pages

### Dashboard Tests
- Page content verification
- Navigation menu testing
- User profile display
- Logout functionality

This example demonstrates common Protractor patterns that will be converted to equivalent Playwright syntax.

