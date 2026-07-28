const config = require("../config/env");
const logger = require("../utils/logger");
const selectors = require("./selectors");

async function login(page) {
  try {
    logger.info("Opening LinkedIn");

    await page.goto("https://www.linkedin.com", {
      waitUntil: "domcontentloaded",
    });

    /*
          Check if already logged in.
          Persistent browser session can skip login.
        */
    await page.waitForTimeout(5000);

    const currentUrl = page.url();

    if (currentUrl.includes("/feed")) {
      logger.info("Already logged in");

      return true;
    }

    logger.info("Opening login page");

    await page
      .getByRole(selectors.loginLink.role, {
        name: selectors.loginLink.name,
        exact: selectors.loginLink.exact,
      })
      .click();

    await page.locator(selectors.emailInput).waitFor();

    // Email

    await page.locator(selectors.emailInput).fill(config.linkedinEmail);

    logger.info("Email filled");

    // Password

    await page.locator(selectors.passwordInput).fill(config.linkedinPassword);

    logger.info("Password filled");

    await page
      .getByRole(selectors.loginButton.role, {
        name: selectors.loginButton.name,
        exact: selectors.loginButton.exact,
      })
      .click();

    logger.info("Login submitted");

    await page
      .waitForURL("**/feed/**", {
        timeout: 30000,
      })
      .catch(() => {});

    logger.info(`Current URL: ${page.url()}`);

    return true;
  } catch (error) {
    logger.error("LinkedIn login failed", error);

    throw error;
  }
}

module.exports = {
  login,
};
