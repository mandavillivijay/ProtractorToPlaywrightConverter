exports.config = {
  framework: 'jasmine',
  seleniumAddress: 'http://localhost:4444/wd/hub',
  specs: ['**/*.spec.js'],
  capabilities: {
    browserName: 'chrome',
    chromeOptions: {
      args: ['--headless', '--no-sandbox', '--disable-dev-shm-usage']
    }
  },
  jasmineNodeOpts: {
    defaultTimeoutInterval: 30000,
    showColors: true
  },
  onPrepare: function() {
    browser.ignoreSynchronization = true;
    browser.manage().window().maximize();
  }
};

