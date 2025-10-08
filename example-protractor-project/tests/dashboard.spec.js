describe('Dashboard Page Tests', () => {
  beforeEach(() => {
    browser.get('http://localhost:4200/dashboard');
  });

  it('should display dashboard header', () => {
    const header = element(by.css('h1'));
    expect(header.getText()).toBe('Dashboard');
  });

  it('should show user profile information', () => {
    const profileSection = element(by.css('.profile-section'));
    const userName = element(by.css('.user-name'));
    const userEmail = element(by.css('.user-email'));

    expect(profileSection.isDisplayed()).toBe(true);
    expect(userName.getText()).not.toBe('');
    expect(userEmail.getText()).toContain('@');
  });

  it('should display navigation menu', () => {
    const navMenu = element(by.css('.nav-menu'));
    const homeLink = element(by.linkText('Home'));
    const settingsLink = element(by.linkText('Settings'));
    const logoutLink = element(by.linkText('Logout'));

    expect(navMenu.isDisplayed()).toBe(true);
    expect(homeLink.isDisplayed()).toBe(true);
    expect(settingsLink.isDisplayed()).toBe(true);
    expect(logoutLink.isDisplayed()).toBe(true);
  });

  it('should navigate to settings page', () => {
    const settingsLink = element(by.linkText('Settings'));
    settingsLink.click();

    browser.wait(protractor.ExpectedConditions.urlContains('/settings'), 3000);
    expect(browser.getCurrentUrl()).toContain('/settings');
  });

  it('should logout successfully', () => {
    const logoutButton = element(by.buttonText('Logout'));
    logoutButton.click();

    browser.wait(protractor.ExpectedConditions.urlContains('/login'), 3000);
    expect(browser.getCurrentUrl()).toContain('/login');
  });
});

