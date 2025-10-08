class LoginPage {
  constructor() {
    this.usernameField = element(by.id('username'));
    this.passwordField = element(by.id('password'));
    this.loginButton = element(by.css('.login-button'));
    this.errorMessage = element(by.css('.error-message'));
    this.forgotPasswordLink = element(by.linkText('Forgot Password?'));
  }

  async navigateToLogin() {
    await browser.get('http://localhost:4200/login');
  }

  async enterUsername(username) {
    await this.usernameField.sendKeys(username);
  }

  async enterPassword(password) {
    await this.passwordField.sendKeys(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async getErrorMessage() {
    return await this.errorMessage.getText();
  }

  async isErrorMessageDisplayed() {
    return await this.errorMessage.isDisplayed();
  }

  async clickForgotPassword() {
    await this.forgotPasswordLink.click();
  }

  async isLoginFormDisplayed() {
    return await this.usernameField.isDisplayed() && 
           await this.passwordField.isDisplayed() && 
           await this.loginButton.isDisplayed();
  }
}

module.exports = LoginPage;

