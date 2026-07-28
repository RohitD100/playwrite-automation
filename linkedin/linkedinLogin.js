const config = require("../config/env");
const logger = require("../utils/logger");
const selectors = require("./selectors");

async function login(page) {
  try {
    logger.info("Opening LinkedIn");

    await page.goto("https://www.linkedin.com");

    await page.waitForTimeout(5000);

    logger.info("Clicking login button");

    await page
      .getByRole(selectors.loginLink.role, {
        name: selectors.loginLink.name,
        exact: selectors.loginLink.exact,
      })
      .click();

    logger.info("Login page opened");

    await page.waitForTimeout(5000);

    // Email
    await page.locator(selectors.emailInput).fill(config.linkedinEmail);

    logger.info("Email filled");

    // Password
    await page.locator(selectors.passwordInput).fill(config.linkedinPassword);

    logger.info("Password filled");

    // Login button
    await page
      .getByRole(selectors.loginButton.role, {
        name: selectors.loginButton.name,
        exact: selectors.loginButton.exact,
      })
      .click();

    logger.info("Login button clicked");

    await page.waitForTimeout(10000);

    logger.info(`Current URL after login: ${page.url()}`);
  } catch (error) {
    logger.error("LinkedIn login failed", error);

    throw error;
  }
}

module.exports = {
  login,
};
