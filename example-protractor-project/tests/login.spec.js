describe('Login Page Tests', () => {
  beforeEach(() => {
    browser.get('http://localhost:4200/login');
  });

  it('should display login form', () => {
    const usernameField = element(by.id('username'));
    const passwordField = element(by.id('password'));
    const loginButton = element(by.css('.login-button'));

    expect(usernameField.isDisplayed()).toBe(true);
    expect(passwordField.isDisplayed()).toBe(true);
    expect(loginButton.isDisplayed()).toBe(true);
  });

  it('should show error for invalid credentials', () => {
    const usernameField = element(by.id('username'));
    const passwordField = element(by.id('password'));
    const loginButton = element(by.css('.login-button'));

    usernameField.sendKeys('invalid@email.com');
    passwordField.sendKeys('wrongpassword');
    loginButton.click();

    const errorMessage = element(by.css('.error-message'));
    expect(errorMessage.isDisplayed()).toBe(true);
    expect(errorMessage.getText()).toContain('Invalid credentials');
  });

  it('should login successfully with valid credentials', () => {
    const usernameField = element(by.id('username'));
    const passwordField = element(by.id('password'));
    const loginButton = element(by.css('.login-button'));

    usernameField.sendKeys('test@example.com');
    passwordField.sendKeys('password123');
    loginButton.click();

    browser.wait(protractor.ExpectedConditions.urlContains('/dashboard'), 5000);
    expect(browser.getCurrentUrl()).toContain('/dashboard');
  });

  it('should navigate to forgot password page', () => {
    const forgotPasswordLink = element(by.linkText('Forgot Password?'));
    forgotPasswordLink.click();

    expect(browser.getCurrentUrl()).toContain('/forgot-password');
  });
});

